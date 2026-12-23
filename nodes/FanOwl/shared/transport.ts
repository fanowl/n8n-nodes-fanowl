import {
	NodeApiError,
	NodeOperationError,
	type IDataObject,
	type IExecuteFunctions,
	type JsonObject,
} from 'n8n-workflow';
import { OPERATIONS, type SimplifyMap } from './operations';

const API_BASE_URL = 'https://api.fanowl.dev';

/** Follows a dotted path; `a.b|c` tries each path and keeps the first value found. */
function pick(source: unknown, paths: string): unknown {
	for (const path of paths.split('|')) {
		let value: unknown = source;
		for (const key of path.split('.')) {
			value =
				value !== null && typeof value === 'object'
					? (value as Record<string, unknown>)[key]
					: undefined;
		}
		if (value !== undefined && value !== null) return value;
	}
	return null;
}

/** Platforms give dates as Unix seconds, "Wed Dec 19 20:20:32 +0000 2007" or ISO 8601: always ISO. */
function toIsoDate(value: unknown): unknown {
	const date =
		typeof value === 'number'
			? new Date(value * 1000)
			: typeof value === 'string' && /^[A-Z][a-z]{2} [A-Z][a-z]{2} \d/.test(value)
				? new Date(value)
				: undefined;
	return date && !Number.isNaN(date.getTime()) ? date.toISOString() : value;
}

function simplify(source: IDataObject, map: SimplifyMap): IDataObject {
	const out: IDataObject = {};
	for (const [key, paths] of Object.entries(map)) {
		const value = pick(source, paths);
		out[key] = (key.endsWith('At') ? toIsoDate(value) : value) as IDataObject;
	}
	return out;
}

/**
 * The API answers every error as {"error": code, "message", "_meta": {"request_id"}};
 * surface that text instead of a generic "Request failed".
 */
function toNodeError(ctx: IExecuteFunctions, error: unknown, itemIndex: number): NodeApiError {
	type HttpError = JsonObject & { response?: { body?: unknown; data?: unknown } };
	const err = error as HttpError & { cause?: HttpError };
	let body: unknown =
		err.response?.body ??
		err.response?.data ??
		err.cause?.response?.body ??
		err.cause?.response?.data;
	if (typeof body === 'string') {
		try {
			body = JSON.parse(body);
		} catch {
			// not JSON: keep n8n's own message
		}
	}
	const message = pick(body, 'message') as string | null;
	const code = pick(body, 'error') as string | null;
	const requestId = pick(body, '_meta.request_id') as string | null;
	// n8n's authenticated request helper has usually wrapped it already, with a
	// generic message per HTTP status; replace that with the API's own text.
	const nodeError =
		error instanceof NodeApiError ? error : new NodeApiError(ctx.getNode(), err, { itemIndex });
	if (message) nodeError.message = message;
	if (code) {
		nodeError.description = `Error code: ${code}${requestId ? ` (request ${requestId})` : ''}`;
	}
	return nodeError;
}

async function apiRequest(
	this: IExecuteFunctions,
	path: string,
	qs: IDataObject,
	itemIndex: number,
): Promise<IDataObject> {
	try {
		return (await this.helpers.httpRequestWithAuthentication.call(this, 'fanOwlApi', {
			method: 'GET',
			baseURL: API_BASE_URL,
			url: path,
			headers: { Accept: 'application/json' },
			qs,
			json: true,
			// AI transcripts and cross-platform operations can take over a minute.
			timeout: 180000,
		})) as IDataObject;
	} catch (error) {
		throw toNodeError(this, error, itemIndex);
	}
}

/** Runs the selected operation for one input item and returns its output rows. */
export async function runOperation(this: IExecuteFunctions, i: number): Promise<IDataObject[]> {
	const resource = this.getNodeParameter('resource', i) as string;
	const name = this.getNodeParameter('operation', i) as string;
	const operation = OPERATIONS[`${resource}:${name}`];
	if (!operation) {
		throw new NodeOperationError(this.getNode(), `Unknown operation: ${resource} ${name}`, {
			itemIndex: i,
		});
	}

	const qs: IDataObject = { ...operation.fixed };
	for (const [key, value] of Object.entries(
		this.getNodeParameter('options', i, {}) as IDataObject,
	)) {
		if (value !== '' && value !== null && value !== undefined) qs[key] = value;
	}
	if (operation.input) {
		const { field, targets } = operation.input;
		const value = String(this.getNodeParameter(field, i) ?? '').trim();
		if (!value) {
			throw new NodeOperationError(this.getNode(), `The "${field}" field is empty`, {
				itemIndex: i,
			});
		}
		const target = targets.find(({ match }) => !match || match.test(value));
		if (target) qs[target.param] = value;
	}
	if (operation.transcript) qs.format = this.getNodeParameter('format', i, 'text') as string;

	const map =
		operation.simplify && (this.getNodeParameter('simplify', i, true) as boolean)
			? operation.simplify
			: undefined;
	const shape = (row: IDataObject) => (map ? simplify(row, map) : row);

	if (!operation.list) {
		const response = await apiRequest.call(this, operation.path, qs, i);
		const status = pick(response, '_meta.status');
		const row = shape(response);
		// Some transcript responses leave out the URL that was asked for.
		if (map && operation.transcript) row.url ??= qs.url;
		// "empty" and "private" are free answers without data: say so in the simplified output.
		return [map && status && status !== 'ok' ? { ...row, status: status as string } : row];
	}

	const limit = this.getNodeParameter('limit', i, 50) as number;
	const rows: IDataObject[] = [];
	const { page } = operation;
	for (;;) {
		const response = await apiRequest.call(this, operation.path, qs, i);
		const found = (response[operation.list] as IDataObject[] | null) ?? [];
		rows.push(...found);
		if (!page || rows.length >= limit || !found.length) break;
		if (page.more && !response[page.more]) break;
		const next = response[page.next] as string | number | null | undefined;
		if (next === null || next === undefined || next === '' || next === qs[page.param]) break;
		qs[page.param] = next;
	}
	return rows.slice(0, limit).map(shape);
}
