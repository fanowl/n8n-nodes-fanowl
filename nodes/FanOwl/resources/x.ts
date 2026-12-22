import type { INodeProperties } from 'n8n-workflow';

export const xDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['x'] } },
		options: [
			{
				name: 'Get Post',
				value: 'getPost',
				action: 'Get x post',
				description: 'Retrieve a public X post',
			},
			{
				name: 'Get Posts',
				value: 'getPosts',
				action: 'Get x posts',
				description: 'List the public posts of an X account',
			},
			{
				name: 'Get Profile',
				value: 'getProfile',
				action: 'Get x profile',
				description: 'Retrieve an X profile',
			},
			{
				name: 'Get Transcript',
				value: 'getTranscript',
				action: 'Get x video transcript',
				description: 'Retrieve the transcript as text, SRT, WebVTT or timed segments',
			},
		],
		default: 'getPost',
	},
	{
		displayName: 'X Post URL',
		name: 'url',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. https://x.com/user/status/123',
		description: 'Public URL of the X post',
		displayOptions: { show: { resource: ['x'], operation: ['getPost', 'getTranscript'] } },
	},
	{
		displayName: 'Username',
		name: 'handle',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. n8n_io',
		description: 'Username of the account, with or without @',
		displayOptions: { show: { resource: ['x'], operation: ['getPosts', 'getProfile'] } },
	},
	{
		displayName: 'Format',
		name: 'format',
		type: 'options',
		options: [
			{ name: 'SRT', value: 'srt' },
			{ name: 'Text', value: 'text' },
			{ name: 'Timed Segments', value: 'segments' },
			{ name: 'WebVTT', value: 'vtt' },
		],
		default: 'text',
		description: 'Format of the transcript',
		displayOptions: { show: { resource: ['x'], operation: ['getTranscript'] } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: { show: { resource: ['x'], operation: ['getPosts'] } },
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: { resource: ['x'], operation: ['getPost', 'getPosts', 'getProfile', 'getTranscript'] },
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: { show: { resource: ['x'], operation: ['getPost'] } },
		options: [
			{
				displayName: 'Max Credits',
				name: 'max_credits',
				type: 'number',
				typeOptions: { minValue: 1 },
				default: 10,
				description:
					'Most credits each request may spend. If it could cost more, it fails without charging.',
			},
		],
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: { show: { resource: ['x'], operation: ['getPosts'] } },
		options: [
			{
				displayName: 'Max Credits',
				name: 'max_credits',
				type: 'number',
				typeOptions: { minValue: 1 },
				default: 10,
				description:
					'Most credits each request may spend. If it could cost more, it fails without charging.',
			},
		],
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: { show: { resource: ['x'], operation: ['getProfile'] } },
		options: [
			{
				displayName: 'Max Credits',
				name: 'max_credits',
				type: 'number',
				typeOptions: { minValue: 1 },
				default: 10,
				description:
					'Most credits each request may spend. If it could cost more, it fails without charging.',
			},
		],
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: { show: { resource: ['x'], operation: ['getTranscript'] } },
		options: [
			{
				displayName: 'Allow Long Transcription',
				name: 'allow_long_transcription',
				type: 'boolean',
				default: false,
				description:
					'Whether to raise the AI transcription limit from 2 to 15 minutes. AI transcription costs 2 credits per started minute.',
			},
			{
				displayName: 'Language',
				name: 'language',
				type: 'string',
				default: '',
				placeholder: 'e.g. en',
				description:
					'Two-letter code of the caption track to pick, such as en or es. It never translates.',
			},
			{
				displayName: 'Max Credits',
				name: 'max_credits',
				type: 'number',
				typeOptions: { minValue: 1 },
				default: 10,
				description:
					'Most credits each request may spend. If it could cost more, it fails without charging.',
			},
		],
	},
];
