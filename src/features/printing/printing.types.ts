export interface PrintJob {id:string;order_id:string;status:'pending'|'processing'|'sent'|'error'|'uncertain';error:string|null;created_at:string}
export interface PrinterConfig {primary:string;fallback:string;available:string[];last_seen:string}
