import { IDataObject } from 'n8n-workflow';

export type ZadarmaHttpMethod = 'GET' | 'POST' | 'DELETE';

export interface ZadarmaRequestOptions {
	method?: ZadarmaHttpMethod;
	body?: IDataObject;
	qs?: IDataObject;
}

export interface RegisterWebhookPayload extends IDataObject {
	callback_url: string;
	webhook: string;
}

export interface DeleteWebhookQuery extends IDataObject {
	webhook: string;
}