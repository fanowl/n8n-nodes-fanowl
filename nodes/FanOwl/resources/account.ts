import type { INodeProperties } from 'n8n-workflow';

export const accountDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['account'] } },
		options: [
			{
				name: 'Get Credit Balance',
				value: 'getCredits',
				action: 'Get credit balance',
				description: 'Retrieve the credits left in your account. Free.',
			},
		],
		default: 'getCredits',
	},
];
