import type { INodeProperties } from 'n8n-workflow';

export const linkedinDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['linkedin'] } },
		options: [
			{
				name: 'Get Company',
				value: 'getCompany',
				action: 'Get linkedin company',
				description: 'Retrieve a LinkedIn company page',
			},
			{
				name: 'Get Company Posts',
				value: 'getCompanyPosts',
				action: 'Get linkedin company posts',
				description: 'List the latest public posts of a LinkedIn company',
			},
			{
				name: 'Get Post',
				value: 'getPost',
				action: 'Get linkedin post',
				description: 'Retrieve a public LinkedIn post',
			},
			{
				name: 'Get Profile',
				value: 'getProfile',
				action: 'Get linkedin profile',
				description: 'Retrieve the public LinkedIn profile of a person',
			},
		],
		default: 'getCompany',
	},
	{
		displayName: 'LinkedIn Company URL',
		name: 'url',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. https://www.linkedin.com/company/n8n',
		description: 'Public URL of the LinkedIn company',
		displayOptions: {
			show: { resource: ['linkedin'], operation: ['getCompany', 'getCompanyPosts'] },
		},
	},
	{
		displayName: 'LinkedIn Post URL',
		name: 'url',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. https://www.linkedin.com/posts/example',
		description: 'Public URL of the LinkedIn post',
		displayOptions: { show: { resource: ['linkedin'], operation: ['getPost'] } },
	},
	{
		displayName: 'LinkedIn Profile URL',
		name: 'url',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. https://www.linkedin.com/in/example',
		description: 'Public URL of the LinkedIn profile',
		displayOptions: { show: { resource: ['linkedin'], operation: ['getProfile'] } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: { show: { resource: ['linkedin'], operation: ['getCompanyPosts'] } },
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: { resource: ['linkedin'], operation: ['getCompany', 'getPost', 'getProfile'] },
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: { show: { resource: ['linkedin'], operation: ['getCompany'] } },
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
		displayOptions: { show: { resource: ['linkedin'], operation: ['getCompanyPosts'] } },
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
		displayOptions: { show: { resource: ['linkedin'], operation: ['getPost'] } },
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
		displayOptions: { show: { resource: ['linkedin'], operation: ['getProfile'] } },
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
