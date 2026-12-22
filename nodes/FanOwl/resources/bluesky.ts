import type { INodeProperties } from 'n8n-workflow';

export const blueskyDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['bluesky'] } },
		options: [
			{
				name: 'Get Posts',
				value: 'getPosts',
				action: 'Get bluesky posts',
				description: 'List the latest posts of a Bluesky account',
			},
			{
				name: 'Get Profile',
				value: 'getProfile',
				action: 'Get bluesky profile',
				description: 'Retrieve a Bluesky profile with its follower counts',
			},
			{
				name: 'Search Posts',
				value: 'searchPosts',
				action: 'Search bluesky posts',
				description: 'Search public Bluesky posts by keyword',
			},
		],
		default: 'getPosts',
	},
	{
		displayName: 'Handle',
		name: 'handle',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. bsky.app',
		description: 'Handle of the account',
		displayOptions: { show: { resource: ['bluesky'], operation: ['getPosts', 'getProfile'] } },
	},
	{
		displayName: 'Search Query',
		name: 'query',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. automation',
		description: 'Words to search for',
		displayOptions: { show: { resource: ['bluesky'], operation: ['searchPosts'] } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: { show: { resource: ['bluesky'], operation: ['getPosts', 'searchPosts'] } },
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: { resource: ['bluesky'], operation: ['getPosts', 'getProfile', 'searchPosts'] },
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: { show: { resource: ['bluesky'], operation: ['getPosts'] } },
		options: [
			{
				displayName: 'Filter',
				name: 'filter',
				type: 'options',
				options: [
					{ name: 'Posts and Threads', value: 'posts_and_author_threads' },
					{ name: 'Posts With Media', value: 'posts_with_media' },
					{ name: 'Posts With Replies', value: 'posts_with_replies' },
					{ name: 'Posts With Video', value: 'posts_with_video' },
					{ name: 'Posts Without Replies', value: 'posts_no_replies' },
				],
				default: 'posts_with_replies',
				description: 'Which posts to return',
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
		displayOptions: { show: { resource: ['bluesky'], operation: ['getProfile'] } },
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
		displayOptions: { show: { resource: ['bluesky'], operation: ['searchPosts'] } },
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
				displayName: 'Sort By',
				name: 'sort',
				type: 'options',
				options: [
					{ name: 'Latest', value: 'latest' },
					{ name: 'Top', value: 'top' },
				],
				default: 'top',
				description: 'Order of the results',
			},
		],
	},
];
