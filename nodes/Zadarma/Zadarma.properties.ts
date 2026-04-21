import { INodeProperties } from 'n8n-workflow';

export const zadarmaProperties: INodeProperties[] = [
	{
		displayName: 'Phone Number',
		name: 'phone_number',
		type: 'string',
		default: '',
		placeholder: '123456789',
		description: 'Phone number field',
		displayOptions: {
			show: {
				operation: ['create_callback', 'create_event', 'create_sms', 'get_customer_id_by_phone', 'get_customer_id_list_by_phone', 'get_lead_id_by_phone', 'get_lead_id_list_by_phone', 'get_sms_senders_list', 'update_event'],
			},
		},
	},
	{
		displayName: 'Internal Number',
		name: 'internal_number',
		type: 'string',
		default: '',
		placeholder: '123456789',
		description: 'Internal number field',
		displayOptions: {
			show: {
				operation: ['create_callback'],
			},
		},
	},
	{
		displayName: 'ID',
		name: 'id',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'ID number',
		displayOptions: {
			show: {
				operation: ['create_customer_feed', 'update_customer', 'update_event', 'update_lead'],
			},
		},
	},
	{
		displayName: 'Content',
		name: 'content',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Content field',
		displayOptions: {
			show: {
				operation: ['create_customer_feed'],
			},
		},
	},
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Name field',
		displayOptions: {
			show: {
				operation: ['create_customer', 'create_lead', 'update_customer', 'update_lead'],
			},
		},
	},
	{
		displayName: 'Work Phone',
		name: 'work_phone',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Work phone number',
		displayOptions: {
			show: {
				operation: ['create_customer', 'create_lead', 'update_customer', 'update_lead'],
			},
		},
	},
	{
		displayName: 'Personal Phone',
		name: 'personal_phone',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Personal phone number',
		displayOptions: {
			show: {
				operation: ['create_customer', 'create_lead', 'update_customer', 'update_lead'],
			},
		},
	},
	{
		displayName: 'Type',
		name: 'type',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Type field',
		displayOptions: {
			show: {
				operation: ['create_customer', 'create_event', 'update_customer', 'update_event'],
			},
		},
	},
	{
		displayName: 'Status',
		name: 'status',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Status field',
		displayOptions: {
			show: {
				operation: ['create_customer', 'create_lead', 'update_customer', 'update_lead'],
			},
		},
	},
	{
		displayName: 'Comment',
		name: 'comment',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Comment field',
		displayOptions: {
			show: {
				operation: ['create_customer', 'create_lead', 'update_customer', 'update_lead'],
			},
		},
	},
	{
		displayName: 'Email Work',
		name: 'email_work',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Email work field',
		displayOptions: {
			show: {
				operation: ['create_customer', 'create_lead', 'update_customer', 'update_lead'],
			},
		},
	},
	{
		displayName: 'Email Personal',
		name: 'email_personal',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Email personal field',
		displayOptions: {
			show: {
				operation: ['create_customer', 'create_lead', 'update_customer', 'update_lead'],
			},
		},
	},
	{
		displayName: 'Skype',
		name: 'skype',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Skype field',
		displayOptions: {
			show: {
				operation: ['create_customer', 'create_lead', 'update_customer', 'update_lead'],
			},
		},
	},
	{
		displayName: 'Telegram',
		name: 'telegram',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Telegram field',
		displayOptions: {
			show: {
				operation: ['create_customer', 'create_lead', 'update_customer', 'update_lead'],
			},
		},
	},
	{
		displayName: 'Viber',
		name: 'viber',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Viber field',
		displayOptions: {
			show: {
				operation: ['create_customer', 'create_lead', 'update_customer', 'update_lead'],
			},
		},
	},
	{
		displayName: 'WhatsApp',
		name: 'whatsapp',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'WhatsApp field',
		displayOptions: {
			show: {
				operation: ['create_customer', 'create_lead', 'update_customer', 'update_lead'],
			},
		},
	},
	{
		displayName: 'Responsible User',
		name: 'responsible_user',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Responsible user field',
		displayOptions: {
			show: {
				operation: ['create_customer', 'create_event', 'create_lead', 'update_customer', 'update_event', 'update_lead'],
			},
		},
	},
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Title field',
		displayOptions: {
			show: {
				operation: ['create_event', 'update_event'],
			},
		},
		required: true,
	},
	{
		displayName: 'Description',
		name: 'description',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Description field',
		displayOptions: {
			show: {
				operation: ['create_event', 'update_event'],
			},
		},
		required: true,
	},
	{
		displayName: 'Start',
		name: 'start',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Start field',
		displayOptions: {
			show: {
				operation: ['create_event', 'update_event'],
			},
		},
	},
	{
		displayName: 'End',
		name: 'end',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'End field',
		displayOptions: {
			show: {
				operation: ['create_event', 'update_event'],
			},
		},
	},
	{
		displayName: 'Is All Day',
		name: 'is_all_day',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Is all day field',
		displayOptions: {
			show: {
				operation: ['create_event', 'update_event'],
			},
		},
	},
	{
		displayName: 'Sender Psid',
		name: 'senderPsid',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Sender Psid field',
		displayOptions: {
			show: {
				operation: ['receive_facebook_message'],
			},
		},
	},
	{
		displayName: 'Sender Full Name',
		name: 'senderFullName',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Sender full name field',
		displayOptions: {
			show: {
				operation: ['receive_facebook_message'],
			},
		},
	},
	{
		displayName: 'Message Text',
		name: 'messageText',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Message text field',
		displayOptions: {
			show: {
				operation: ['receive_facebook_message'],
			},
		},
	},
	{
		displayName: 'Time',
		name: 'time',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Time field',
		displayOptions: {
			show: {
				operation: ['receive_facebook_message'],
			},
		},
	},
	{
		displayName: 'Sender',
		name: 'sender',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Sender field',
		displayOptions: {
			show: {
				operation: ['create_sms'],
			},
		},
	},
	{
		displayName: 'Message',
		name: 'message',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Message field',
		displayOptions: {
			show: {
				operation: ['create_sms'],
			},
		},
	},
	{
		displayName: 'Source',
		name: 'source',
		type: 'string',
		default: '',
		placeholder: '',
		description: 'Source field',
		displayOptions: {
			show: {
				operation: ['create_lead', 'update_lead'],
			},
		},
	},
	{
		displayName: 'Resource',
		name: 'resource',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Zadarma Integration',
				value: 'zadarmaIntegration',
			},
		],
		default: 'zadarmaIntegration',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: [
					'zadarmaIntegration',
				],
			},
		},
		options: [
			{
				name: 'Create Callback',
				value: 'create_callback',
				action: 'Create callback',
				description: 'Create callback request',
			},
			{
				name: 'Create Customer',
				value: 'create_customer',
				action: 'Create customer',
				description: 'Create Teamsale customer',
			},
			{
				name: 'Create Event',
				value: 'create_event',
				action: 'Create event',
				description: 'Create Teamsale event',
			},
			{
				name: 'Create Feed',
				value: 'create_customer_feed',
				action: 'Create feed',
				description: 'Create a customer\'s feed',
			},
			{
				name: 'Create Lead',
				value: 'create_lead',
				action: 'Create lead',
				description: 'Create Teamsale lead',
			},
			{
				name: 'Create SMS',
				value: 'create_sms',
				action: 'Create SMS',
				description: 'Create SMS request',
			},
			{
				name: 'Get Account Info',
				value: 'get_account_info',
				action: 'Get account info',
				description: 'Get account info request',
			},
			{
				name: 'Get Customer By Phone Number',
				value: 'get_customer_id_by_phone',
				action: 'Get customer by phone number',
				description: 'Get Teamsale customer ID by phone number',
			},
			{
				name: 'Get Lead By Phone Number',
				value: 'get_lead_id_by_phone',
				action: 'Get lead by phone number',
				description: 'Get Teamsale lead ID by phone number',
			},
			{
				name: 'Get List Of Customers By Phone Number',
				value: 'get_customer_id_list_by_phone',
				action: 'Get list of customers by phone number',
				description: 'Get list of customers by phone number request',
			},
			{
				name: 'Get SMS Senders List',
				value: 'get_sms_senders_list',
				action: 'Get SMS senders list',
				description: 'Get SMS senders list request',
			},
			{
				name: 'List Customers By Phone Number',
				value: 'get_lead_id_list_by_phone',
				action: 'List customers by phone number',
				description: 'Get list of Teamsale leads by phone number',
			},
			{
				name: 'Receive FB Message',
				value: 'receive_facebook_message',
				action: 'Receive FB message',
				description: 'Get Facebook message request',
			},
			{
				name: 'Update Customer',
				value: 'update_customer',
				action: 'Update customer',
				description: 'Update Teamsale customer',
			},
			{
				name: 'Update Event',
				value: 'update_event',
				action: 'Update event',
				description: 'Update Teamsale event',
			},
			{
				name: 'Update Lead',
				value: 'update_lead',
				action: 'Update lead',
				description: 'Update Teamsale lead',
			},
			{
				name: 'Verify Authentication',
				value: 'auth',
				action: 'Verify authentication',
				description: 'Verify authentication action request',
			},
		],
		default: 'auth',
	}
]