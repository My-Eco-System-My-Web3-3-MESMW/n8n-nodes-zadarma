import {
	INodeType,
	INodeTypeDescription,
	IWebhookFunctions,
	IHookFunctions,
	NodeConnectionTypes,
	IWebhookResponseData,
	LoggerProxy,
} from 'n8n-workflow';

import {
	zadarmaApiRequest
} from './api/client';
import { registerWebhook, deleteWebhook } from './api/webhooks';

export class ZadarmaTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Zadarma Trigger',
		name: 'zadarmaTrigger',
		icon: { light: 'file:icons/zadarma.svg', dark: 'file:icons/zadarma.dark.svg' },
		group: ['trigger'],
		version: 1,
		subtitle: '={{$parameter["webhook"]}}',
		description: 'Receives Zadarma webhooks',
		defaults: {
			name: 'Zadarma Trigger',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		credentials: [
			{
				name: 'zadarmaApi',
				required: true,
			},
		],
		webhooks: [
			{
				name: 'default',
				httpMethod: 'POST',
				path: 'zadarma',
				responseMode: 'onReceived',
			},
		],
		properties: [
			{
				displayName: 'Webhook',
				name: 'webhook',
				type: 'options',
				options: [
					{ name: 'Notify Answered Outgoing Call', value: 'notify_out_answer' },
					{ name: 'Notify Call Answer', value: 'notify_answer' },
					{ name: 'Notify Call End', value: 'notify_end' },
					{ name: 'Notify Facebook Messenger', value: 'notify_facebook_messenger' },
					{ name: 'Notify Missed Call', value: 'notify_missed' },
					{ name: 'Notify Outgoing Call End', value: 'notify_out_end' },
					{ name: 'Notify Outgoing Call Start', value: 'notify_out_start' },
					{ name: 'Notify Outgoing Missed Call', value: 'notify_out_missed' },
					{ name: 'Notify SMS', value: 'notify_sms' },
					{ name: 'Notify Start', value: 'notify_start' },
				],
				default: 'notify_start',
				required: true,
			},
			{
				displayName: 'Environment',
				name: 'environment',
				type: 'options',
				options: [
					{ name: 'Production', value: 'production' },
					{ name: 'Test', value: 'test' },
				],
				default: 'test',
			},
		],
	};

	webhookMethods = {
		default: {
			async create(this: IHookFunctions): Promise<boolean> {
				const env = this.getNodeParameter('environment', 0);
				const webhookUrl = this.getNodeWebhookUrl('default') as string;
				const webhook = this.getNodeParameter('webhook') as string;
				const registerResp = await registerWebhook.call(this, webhookUrl, webhook);
				// console.log('Webhook was registered:', registerResp);
				LoggerProxy.debug('[ZadarmaTrigger] Webhook registered', registerResp);

				// Send test webhook if environment = test
				if (env === 'test') {
					const testResp = await zadarmaApiRequest.call(this, 'webhook', 'GET', {},
						{
							callback_url: webhookUrl,
							webhook,
						}
					)
					LoggerProxy.debug('[ZadarmaTrigger] Test webhook data received', testResp);
				}

				return true;
			},

			async delete(this: IHookFunctions): Promise<boolean> {
				const webhook = this.getNodeParameter('webhook') as string;
				const deleteResp = await deleteWebhook.call(this, webhook);
				// console.log('Webhook was deleted:', deleteResp);
				LoggerProxy.debug('[ZadarmaTrigger] Webhook deleted', deleteResp);
				// LoggerProxy.info('[MyNode] Webhook called');
				// LoggerProxy.debug('[MyNode] Body');
				// LoggerProxy.error('[MyNode] Invalid signature');
				return true;
			},

			async checkExists(): Promise<boolean> {
				return false;
			},
		},
	};

	async webhook(this: IWebhookFunctions): Promise<IWebhookResponseData> {
		return {
			workflowData: [
				[
					{
						json: this.getBodyData(),
					},
				],
			],
		};
	}
}