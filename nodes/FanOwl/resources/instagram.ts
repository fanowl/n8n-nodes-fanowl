import type { INodeProperties } from 'n8n-workflow';

export const instagramDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['instagram'] } },
		options: [
			{
				name: 'Get Post',
				value: 'getPost',
				action: 'Get instagram post',
				description: 'Retrieve a public Instagram post or reel',
			},
			{
				name: 'Get Posts',
				value: 'getPosts',
				action: 'Get instagram posts',
				description: 'List the latest posts of a public Instagram account',
			},
			{
				name: 'Get Profile',
				value: 'getProfile',
				action: 'Get instagram profile',
				description: 'Retrieve a public Instagram profile',
			},
			{
				name: 'Get Reels',
				value: 'getReels',
				action: 'Get instagram reels',
				description: 'List the latest reels of a public Instagram account',
			},
			{
				name: 'Get Transcript',
				value: 'getTranscript',
				action: 'Get instagram reel transcript',
				description: 'Retrieve the transcript as text, SRT, WebVTT or timed segments',
			},
			{
				name: 'Search Reels',
				value: 'searchReels',
				action: 'Search instagram reels',
				description: 'Search public Instagram reels by keyword',
			},
		],
		default: 'getPost',
	},
	{
		displayName: 'Instagram Post URL',
		name: 'url',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. https://www.instagram.com/reel/ABC123',
		description: 'Public URL of the Instagram post',
		displayOptions: { show: { resource: ['instagram'], operation: ['getPost', 'getTranscript'] } },
	},
	{
		displayName: 'Username',
		name: 'handle',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. n8n_io',
		description: 'Username of the account, with or without @',
		displayOptions: {
			show: { resource: ['instagram'], operation: ['getPosts', 'getProfile', 'getReels'] },
		},
	},
	{
		displayName: 'Search Query',
		name: 'query',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. automation',
		description: 'Words to search for',
		displayOptions: { show: { resource: ['instagram'], operation: ['searchReels'] } },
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
		displayOptions: { show: { resource: ['instagram'], operation: ['getTranscript'] } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: {
			show: { resource: ['instagram'], operation: ['getPosts', 'getReels', 'searchReels'] },
		},
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: {
				resource: ['instagram'],
				operation: [
					'getPost',
					'getPosts',
					'getProfile',
					'getReels',
					'getTranscript',
					'searchReels',
				],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: { show: { resource: ['instagram'], operation: ['getPost'] } },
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
		displayOptions: { show: { resource: ['instagram'], operation: ['getPosts'] } },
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
		displayOptions: { show: { resource: ['instagram'], operation: ['getProfile'] } },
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
		displayOptions: { show: { resource: ['instagram'], operation: ['getReels'] } },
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
		displayOptions: { show: { resource: ['instagram'], operation: ['getTranscript'] } },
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
		displayOptions: { show: { resource: ['instagram'], operation: ['searchReels'] } },
		options: [
			{
				displayName: 'Date Posted',
				name: 'date_posted',
				type: 'options',
				options: [
					{ name: 'Last Day', value: 'last-day' },
					{ name: 'Last Hour', value: 'last-hour' },
					{ name: 'Last Month', value: 'last-month' },
					{ name: 'Last Week', value: 'last-week' },
					{ name: 'Last Year', value: 'last-year' },
				],
				default: 'last-month',
				description: 'Only reels posted in this window',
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
