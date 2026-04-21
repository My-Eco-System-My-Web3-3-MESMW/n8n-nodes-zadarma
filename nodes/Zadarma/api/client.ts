import {
	IExecuteFunctions,
	IHookFunctions,
	IHttpRequestOptions,
	IDataObject,
	NodeApiError
} from 'n8n-workflow';

import {
	ZadarmaHttpMethod
} from './types';

const BASE_URL = 'https://my.zadarma.com';

export async function zadarmaApiRequest(
	this: IExecuteFunctions | IHookFunctions,
	endpoint: string,
	method: ZadarmaHttpMethod = 'POST',
	body: IDataObject = {},
	qs: IDataObject = {},
) {
	const options: IHttpRequestOptions = {
		method,
		url: `/marketplace/handlers/n8n/${endpoint}`,
		baseURL: BASE_URL,
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
		},
		body,
		qs,
		json: true,
	};

	try {
		return this.helpers.httpRequestWithAuthentication.call(
			this,
			'zadarmaCredentials',
			options,
		);
	} catch (error) {
		throw new NodeApiError(this.getNode(), error);
	}
}