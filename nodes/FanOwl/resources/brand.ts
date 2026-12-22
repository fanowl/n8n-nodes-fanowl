import type { INodeProperties } from 'n8n-workflow';

export const brandDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['brand'] } },
		options: [
			{
				name: 'Get Mentions',
				value: 'getMentions',
				action: 'Get brand mentions',
				description:
					'List recent public posts that name a brand on YouTube, TikTok, Threads and Bluesky',
			},
		],
		default: 'getMentions',
	},
	{
		displayName: 'Brand',
		name: 'brand',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. n8n',
		description: 'Name of the brand',
		displayOptions: { show: { resource: ['brand'], operation: ['getMentions'] } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: { show: { resource: ['brand'], operation: ['getMentions'] } },
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: { show: { resource: ['brand'], operation: ['getMentions'] } },
		options: [
			{
				displayName: 'Days',
				name: 'days',
				type: 'number',
				typeOptions: { minValue: 1, maxValue: 30 },
				default: 7,
				description: 'How many days to look back, from 1 to 30',
			},
			{
				displayName: 'Domain',
				name: 'domain',
				type: 'string',
				default: '',
				placeholder: 'e.g. example.com',
				description: 'Website of the brand, to match links too',
			},
			{
				displayName: 'Handles',
				name: 'handles',
				type: 'string',
				default: '',
				placeholder: 'e.g. n8n_io',
				description: 'Comma-separated handles of the brand',
			},
			{
				displayName: 'Label With AI',
				name: 'labels',
				type: 'boolean',
				default: true,
				description:
					'Whether to label each mention with sentiment, question, complaint and purchase intent',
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
			{
				displayName: 'Platforms',
				name: 'platforms',
				type: 'string',
				default: '',
				placeholder: 'e.g. youtube,tiktok',
				description: 'Comma-separated platforms: youtube, tiktok, threads, bluesky, instagram',
			},
		],
	},
];
