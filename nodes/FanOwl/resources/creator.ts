import type { INodeProperties } from 'n8n-workflow';

export const creatorDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['creator'] } },
		options: [
			{
				name: 'Get Accounts',
				value: 'getAccounts',
				action: 'Get creator accounts',
				description:
					'List the accounts a creator links to across platforms, starting from one profile',
			},
			{
				name: 'Look Up Username',
				value: 'lookUp',
				action: 'Look up creator username',
				description: 'Check which platforms have a profile with this username',
			},
		],
		default: 'getAccounts',
	},
	{
		displayName: 'Profile URL',
		name: 'url',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. https://www.youtube.com/@n8n-io',
		description: 'Profile of the creator on TikTok, Instagram, YouTube or Bluesky',
		displayOptions: { show: { resource: ['creator'], operation: ['getAccounts'] } },
	},
	{
		displayName: 'Username',
		name: 'handle',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. n8n_io',
		description: 'Username of the account, with or without @',
		displayOptions: { show: { resource: ['creator'], operation: ['lookUp'] } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: { show: { resource: ['creator'], operation: ['getAccounts'] } },
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: { show: { resource: ['creator'], operation: ['getAccounts'] } },
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: { show: { resource: ['creator'], operation: ['getAccounts'] } },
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
		displayOptions: { show: { resource: ['creator'], operation: ['lookUp'] } },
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
			{
				displayName: 'Platforms',
				name: 'platforms',
				type: 'string',
				default: '',
				placeholder: 'e.g. tiktok,youtube',
				description: 'Comma-separated platforms: tiktok, instagram, youtube, bluesky',
			},
		],
	},
];
