import {
	IDataObject,
	INodeExecutionData,
	IExecuteFunctions,
	INodeType,
	INodeTypeDescription,
	NodeConnectionTypes,
	LoggerProxy,
	NodeApiError
} from 'n8n-workflow';
import { zadarmaApiRequest } from './api/client';
import { zadarmaProperties } from './Zadarma.properties';
import { operationsData } from './Zadarma.operations';

export class Zadarma implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Zadarma',
		name: 'zadarma',
		icon: { light: 'file:icons/zadarma.svg', dark: 'file:icons/zadarma.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description: 'Zadarma official n8n integration node',
		defaults: {
			name: 'Zadarma',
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
		properties: zadarmaProperties
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const operation = this.getNodeParameter('operation', 0) as string;
		const operationParams: string[] = operationsData[operation];
		const returnData: IDataObject[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const data: IDataObject = {};
				for (const param of operationParams) {
					data[param] = this.getNodeParameter(param, i);
				}
				const responseData = await zadarmaApiRequest.call(
					this,
					operation,
					'POST',
					data,
				);
				LoggerProxy.debug('[ZadarmaNode] response', responseData);
				returnData.push(responseData as IDataObject);
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						error: error instanceof Error ? error.message : 'Unknown error',
					});
					continue;
				}
				throw new NodeApiError(this.getNode(), error);
			}
		}

		return [this.helpers.returnJsonArray(returnData)];
	}
}