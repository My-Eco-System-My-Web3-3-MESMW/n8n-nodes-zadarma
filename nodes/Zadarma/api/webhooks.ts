import { IHookFunctions } from 'n8n-workflow';
import { zadarmaApiRequest } from './client';
import { RegisterWebhookPayload, DeleteWebhookQuery } from './types';

export async function registerWebhook(
	this: IHookFunctions,
	webhookUrl: string,
	webhook: string,
) {
	const payload: RegisterWebhookPayload = { callback_url: webhookUrl, webhook };

	return zadarmaApiRequest.call(this, 'webhook', 'POST', payload);
}

export async function deleteWebhook(
	this: IHookFunctions,
	webhook: string,
) {
	const query: DeleteWebhookQuery = { webhook };
	return zadarmaApiRequest.call(this, 'webhook', 'DELETE', {}, query);
}