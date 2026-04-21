import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class ZadarmaApi implements ICredentialType {
	name = 'zadarmaApi';
	displayName = 'Zadarma Credentials Token API';
	icon: Icon = { light: 'file:../nodes/Zadarma/icons/zadarma.svg', dark: 'file:../nodes/Zadarma/icons/zadarma.dark.svg' };
	documentationUrl = 'https://my.zadarma.com/marketplace/';

	properties: INodeProperties[] = [
		{
			displayName: 'Token Key',
			name: 'tokenKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description: 'Add Token Key value',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			qs: {
				'api_key': '={{$credentials.tokenKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			method: 'GET',
			baseURL: 'https://my.zadarma.com',
			url: '/marketplace/handlers/n8n/auth',
		},
	};
}
