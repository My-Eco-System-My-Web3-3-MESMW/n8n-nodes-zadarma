export const operationsData: Record<string, string[]> = {
	create_callback: ['phone_number', 'internal_number'],
	create_customer: [
		'name','work_phone','personal_phone','type','status','comment',
		'email_work','email_personal','skype','telegram','viber','whatsapp','responsible_user'
	],
	create_customer_feed: ['id', 'content'],
	create_event: ['title','description','type','start','end','is_all_day','responsible_user','phone_number'],
	create_lead: [
		'name','source','status','comment','work_phone','personal_phone',
		'email_work','email_personal','skype','telegram','viber','whatsapp','responsible_user'
	],
	create_sms: ['phone_number','sender','message'],
	get_account_info: [],
	get_customer_id_by_phone: ['phone_number'],
	get_customer_id_list_by_phone: ['phone_number'],
	get_lead_id_by_phone: ['phone_number'],
	get_lead_id_list_by_phone: ['phone_number'],
	get_sms_senders_list: ['phone_number'],
	receive_facebook_message: ['senderPsid','senderFullName','messageText','time'],
	update_customer: [
		'id','name','work_phone','personal_phone','type','status','comment',
		'email_work','email_personal','skype','telegram','viber','whatsapp','responsible_user'
	],
	update_event: ['id','title','description','type','start','end','is_all_day','responsible_user','phone_number'],
	update_lead: [
		'id','name','source','status','comment','work_phone','personal_phone',
		'email_work','email_personal','skype','telegram','viber','whatsapp','responsible_user'
	],
	auth: [],
}