import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class FanOwlApi implements ICredentialType {
	name = 'fanOwlApi';

	displayName = 'FanOwl API';

	icon: Icon = {
		light: 'file:../nodes/FanOwl/fanowl.svg',
		dark: 'file:../nodes/FanOwl/fanowl.dark.svg',
	};

	documentationUrl = 'https://fanowl.dev/docs';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description: 'Create a key in the FanOwl dashboard: https://fanowl.dev/app',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'x-api-key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.fanowl.dev',
			url: '/v1/account/whoami',
			method: 'GET',
		},
	};
}
