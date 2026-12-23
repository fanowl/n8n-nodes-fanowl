// Runs the built node against the synthetic examples of FanOwl's public OpenAPI. No network, no credits.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';

const require = createRequire(import.meta.url);
const { FanOwl } = require('../dist/nodes/FanOwl/FanOwl.node.js');
const { OPERATIONS } = require('../dist/nodes/FanOwl/shared/operations.js');
const fixtures = JSON.parse(readFileSync(new URL('./fixtures.json', import.meta.url), 'utf8'));
const node = new FanOwl();
const { properties } = node.description;

const visible = (p, resource, operation) => {
	const show = p.displayOptions?.show ?? {};
	return (
		(!show.resource || show.resource.includes(resource)) &&
		(!show.operation || show.operation.includes(operation))
	);
};
const resources = properties.find((p) => p.name === 'resource').options.map((o) => o.value);
const declared = resources.flatMap((r) =>
	properties
		.find((p) => p.name === 'operation' && visible(p, r))
		.options.map((o) => `${r}:${o.value}`),
);

async function run(key, params = {}, respond, { continueOnFail = false } = {}) {
	const [resource, operation] = key.split(':');
	const op = OPERATIONS[key];
	const values = { resource, operation, ...params };
	if (op.input && !(op.input.field in values)) values[op.input.field] = 'example';
	const calls = [];
	const ctx = {
		getInputData: () => [{ json: {} }],
		getNodeParameter: (name, _i, fallback) => {
			if (name in values) return values[name];
			const p = properties.find((x) => x.name === name && visible(x, resource, operation));
			return p ? p.default : fallback;
		},
		getNode: () => ({
			id: '1',
			name: 'FanOwl',
			type: 'fanOwl',
			typeVersion: 1,
			position: [0, 0],
			parameters: {},
		}),
		continueOnFail: () => continueOnFail,
		helpers: {
			httpRequestWithAuthentication: async (_credential, options) => {
				calls.push({ path: options.url, qs: { ...options.qs } });
				return respond
					? respond(calls.length, options)
					: structuredClone(fixtures[options.url].example);
			},
			returnJsonArray: (rows) => rows.map((json) => ({ json })),
			constructExecutionMetaData: (rows, { itemData }) =>
				rows.map((r) => ({ ...r, pairedItem: itemData })),
		},
	};
	const [rows] = await node.execute.call(ctx);
	return { rows: rows.map((r) => r.json), calls };
}

test('every operation in the menu has an endpoint, and the reverse', () => {
	assert.deepEqual([...declared].sort(), Object.keys(OPERATIONS).sort());
});

for (const key of Object.keys(OPERATIONS)) {
	const op = OPERATIONS[key];
	test(`${key} matches the API contract`, async () => {
		const { params } = fixtures[op.path];
		const [resource, operation] = key.split(':');
		for (const { param } of op.input?.targets ?? [])
			assert.ok(param in params, `${param} is not a parameter`);
		if (op.page) assert.ok(op.page.param in params, `${op.page.param} is not a parameter`);
		for (const name of Object.keys(op.fixed ?? {}))
			assert.ok(name in params, `${name} is not a parameter`);
		const options =
			properties.find((p) => p.name === 'options' && visible(p, resource, operation))?.options ??
			[];
		for (const o of options) {
			assert.ok(o.name in params, `option ${o.name} is not a parameter`);
			if (o.options && params[o.name])
				for (const { value } of o.options)
					assert.ok(params[o.name].includes(value), `${o.name}=${value}`);
		}
	});
	test(`${key} returns rows from the example`, async () => {
		const { rows, calls } = await run(key, { limit: 1 });
		assert.equal(calls.length, 1);
		assert.equal(rows.length, 1);
		if (op.simplify && !op.transcript) {
			const filled = Object.values(rows[0]).filter((v) => v !== null).length;
			const total = Object.keys(op.simplify).length;
			assert.ok(total <= 10, 'Simplify returns at most 10 fields');
			if (process.env.SHOW) {
				const empty = Object.keys(rows[0]).filter((k) => rows[0][k] === null);
				if (empty.length) console.log(key, 'null:', empty.join(', '));
			}
			assert.ok(filled >= total / 2, `only ${filled} of ${total} fields filled`);
		}
	});
}

test('follows the cursor until the limit and asks for no page more', async () => {
	const respond = (n) => ({
		aweme_list: Array.from({ length: 20 }, (_, i) => ({ aweme_id: `${n}-${i}` })),
		max_cursor: n * 100,
		has_more: 1,
	});
	const { rows, calls } = await run('tiktok:getVideos', { limit: 45 }, respond);
	assert.equal(rows.length, 45);
	assert.deepEqual(
		calls.map((c) => c.qs.max_cursor),
		[undefined, 100, 200],
	);
});

test('stops when the API says there is no more, or gives an empty page', async () => {
	const last = await run('tiktok:getVideos', {}, () => ({
		aweme_list: [{ aweme_id: '1' }],
		max_cursor: 5,
		has_more: 0,
	}));
	assert.equal(last.calls.length, 1);
	const empty = await run('x:getPosts', {}, () => ({ tweets: [], cursor: 'abc' }));
	assert.deepEqual([empty.calls.length, empty.rows.length], [1, 0]);
	const same = await run('x:getPosts', {}, () => ({ tweets: [{ rest_id: '1' }], cursor: 'abc' }));
	assert.equal(same.calls.length, 2);
});

test('picks the query parameter from the value', async () => {
	const qs = async (key, params) => (await run(key, { limit: 1, ...params })).calls[0].qs;
	assert.equal(
		(await qs('adLibrary:getFacebookCompanyAds', { page: '20531316728' })).pageId,
		'20531316728',
	);
	assert.equal((await qs('adLibrary:getFacebookCompanyAds', { page: 'Nike' })).companyName, 'Nike');
	assert.equal(
		(await qs('adLibrary:getGoogleCompanyAds', { advertiser: 'example.com' })).domain,
		'example.com',
	);
	assert.equal(
		(await qs('youtube:getChannel', { handle: 'UCexampleexampleexample0' })).channelId,
		'UCexampleexampleexample0',
	);
});

test('sends options, drops empty ones and keeps the raw response without Simplify', async () => {
	const { rows, calls } = await run('youtube:searchVideos', {
		query: ' cats ',
		limit: 1,
		simplify: false,
		options: { region: '', sortBy: 'popular', max_credits: 3 },
	});
	assert.deepEqual(calls[0].qs, {
		type: 'videos',
		sortBy: 'popular',
		max_credits: 3,
		query: 'cats',
	});
	assert.ok('viewCountText' in rows[0]);
});

test('returns transcripts in the chosen format', async () => {
	const { rows, calls } = await run('youtube:getTranscript', { format: 'srt' }, () => ({
		url: 'u',
		language: 'en',
		formatted: { format: 'srt', content: '1\n00:00', segments: null, items: null },
		_meta: { status: 'ok' },
	}));
	assert.equal(calls[0].qs.format, 'srt');
	assert.equal(rows[0].content, '1\n00:00');
});

test('gives dates as ISO 8601 and fills in the URL of a transcript', async () => {
	const at = async (key, item) => (await run(key, {}, () => item)).rows[0];
	assert.equal((await at('threads:getPosts', { posts: [{ taken_at: 1797537498 }] })).createdAt, '2026-12-17T19:58:18.000Z');
	const x = await at('x:getProfile', { core: { created_at: 'Wed Dec 19 20:20:32 +0000 2007' } });
	assert.equal(x.createdAt, '2007-12-19T20:20:32.000Z');
	const tiktok = await at('tiktok:getVideos', { aweme_list: [{ create_time_utc: '2026-12-23T06:36:25.000Z' }] });
	assert.equal(tiktok.createdAt, '2026-12-23T06:36:25.000Z');
	const transcript = await run('x:getTranscript', { url: 'https://x.com/a/status/1' }, () => ({ formatted: { content: 'hi' } }));
	assert.equal(transcript.rows[0].url, 'https://x.com/a/status/1');
});

test('says when the answer is empty or private', async () => {
	const { rows } = await run('tiktok:getProfile', {}, () => ({
		user: {},
		_meta: { status: 'private' },
	}));
	assert.equal(rows[0].status, 'private');
});

test('shows the message of the API, and continues on fail', async () => {
	const fail = () => {
		throw Object.assign(new Error('Request failed with status code 402'), {
			response: {
				status: 402,
				data: {
					error: 'insufficient_credits',
					message: 'Not enough credits.',
					_meta: { request_id: 'r1' },
				},
			},
		});
	};
	await assert.rejects(run('tiktok:getProfile', {}, fail), (e) => {
		assert.equal(e.message, 'Not enough credits.');
		assert.match(e.description, /insufficient_credits \(request r1\)/);
		return true;
	});
	const { rows } = await run('tiktok:getProfile', {}, fail, { continueOnFail: true });
	assert.deepEqual(rows, [{ error: 'Not enough credits.' }]);
	await assert.rejects(run('tiktok:getProfile', { handle: '  ' }), /"handle" field is empty/);
});
