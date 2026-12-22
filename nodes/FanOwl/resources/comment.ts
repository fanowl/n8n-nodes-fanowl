import type { INodeProperties } from 'n8n-workflow';

export const commentDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['comment'] } },
		options: [
			{
				name: 'Analyze',
				value: 'analyze',
				action: 'Analyze comments',
				description:
					'Summarize the comments of a post with AI: sentiment, topics, questions and complaints',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many comments',
				description: 'List the comments of a post on any supported platform, in one shape',
			},
		],
		default: 'analyze',
	},
	{
		displayName: 'Post URL',
		name: 'url',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. https://www.tiktok.com/@user/video/123',
		description: 'URL of a TikTok, YouTube, Instagram, Facebook or Threads post',
		displayOptions: { show: { resource: ['comment'], operation: ['analyze', 'getAll'] } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: { show: { resource: ['comment'], operation: ['getAll'] } },
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: { show: { resource: ['comment'], operation: ['getAll'] } },
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: { show: { resource: ['comment'], operation: ['analyze'] } },
		options: [
			{
				displayName: 'Max Comments',
				name: 'max_comments',
				type: 'number',
				typeOptions: { minValue: 1 },
				default: 100,
				description: 'Most comments to analyze',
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
				displayName: 'Summary Language',
				name: 'language',
				type: 'string',
				default: '',
				placeholder: 'e.g. en',
				description: 'Two-letter code of the language to write the summary in',
			},
		],
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: { show: { resource: ['comment'], operation: ['getAll'] } },
		options: [
			{
				displayName: 'Include Replies',
				name: 'include_replies',
				type: 'boolean',
				default: false,
				description: 'Whether to return the replies of each comment',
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
				displayName: 'Order',
				name: 'order',
				type: 'options',
				options: [
					{ name: 'Newest', value: 'newest' },
					{ name: 'Top', value: 'top' },
				],
				default: 'top',
				description: 'Order of the comments. Only YouTube uses it.',
			},
		],
	},
];
