import type { INodeProperties } from 'n8n-workflow';

export const facebookDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['facebook'] } },
		options: [
			{
				name: 'Get Page',
				value: 'getPage',
				action: 'Get facebook page',
				description: 'Retrieve a public Facebook Page',
			},
			{
				name: 'Get Post',
				value: 'getPost',
				action: 'Get facebook post',
				description: 'Retrieve a public Facebook post or reel',
			},
			{
				name: 'Get Posts',
				value: 'getPosts',
				action: 'Get facebook page posts',
				description: 'List the latest posts of a public Facebook Page',
			},
			{
				name: 'Get Transcript',
				value: 'getTranscript',
				action: 'Get facebook video transcript',
				description: 'Retrieve the transcript as text, SRT, WebVTT or timed segments',
			},
		],
		default: 'getPage',
	},
	{
		displayName: 'Facebook Page URL',
		name: 'url',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. https://www.facebook.com/n8nio',
		description: 'Public URL of the Facebook Page',
		displayOptions: { show: { resource: ['facebook'], operation: ['getPage', 'getPosts'] } },
	},
	{
		displayName: 'Facebook Post URL',
		name: 'url',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. https://www.facebook.com/reel/123',
		description: 'Public URL of the Facebook post',
		displayOptions: { show: { resource: ['facebook'], operation: ['getPost', 'getTranscript'] } },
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
		displayOptions: { show: { resource: ['facebook'], operation: ['getTranscript'] } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: { show: { resource: ['facebook'], operation: ['getPosts'] } },
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: {
				resource: ['facebook'],
				operation: ['getPage', 'getPost', 'getPosts', 'getTranscript'],
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add option',
		default: {},
		displayOptions: { show: { resource: ['facebook'], operation: ['getPage'] } },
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
		displayOptions: { show: { resource: ['facebook'], operation: ['getPost'] } },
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
		displayOptions: { show: { resource: ['facebook'], operation: ['getPosts'] } },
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
		displayOptions: { show: { resource: ['facebook'], operation: ['getTranscript'] } },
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
];
