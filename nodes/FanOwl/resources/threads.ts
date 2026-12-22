import type { INodeProperties } from 'n8n-workflow';

export const threadsDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['threads'] } },
		options: [
			{
				name: 'Get Posts',
				value: 'getPosts',
				action: 'Get threads posts',
				description: 'List the latest posts of a Threads account',
			},
			{
				name: 'Get Profile',
				value: 'getProfile',
				action: 'Get threads profile',
				description: 'Retrieve a Threads profile',
			},
			{
				name: 'Search Posts',
				value: 'searchPosts',
				action: 'Search threads posts',
				description: 'Search public Threads posts by keyword',
			},
		],
		default: 'getPosts',
	},
	{
		displayName: 'Username',
		name: 'handle',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. n8n_io',
		description: 'Username of the account, with or without @',
		displayOptions: { show: { resource: ['threads'], operation: ['getPosts', 'getProfile'] } },
	},
	{
		displayName: 'Search Query',
		name: 'query',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. automation',
		description: 'Words to search for',
		displayOptions: { show: { resource: ['threads'], operation: ['searchPosts'] } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: { show: { resource: ['threads'], operation: ['getPosts', 'searchPosts'] } },
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: { resource: ['threads'], operation: ['getPosts', 'getProfile', 'searchPosts'] },
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: { show: { resource: ['threads'], operation: ['getPosts'] } },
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
		displayOptions: { show: { resource: ['threads'], operation: ['getProfile'] } },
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
		displayOptions: { show: { resource: ['threads'], operation: ['searchPosts'] } },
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
];
