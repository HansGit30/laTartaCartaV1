import {db,check} from '../../lib/supabase';
import type {PrintJob,PrinterConfig} from './printing.types';
export async function reprint(id:string){check(await db.rpc('request_reprint',{oid:id}));}
export async function jobs(id:string){return check(await db.from('print_jobs').select('id,order_id,status,error,created_at').eq('order_id',id).order('created_at',{ascending:false}).limit(5)) as PrintJob[];}
export async function getConfig(){return check(await db.from('print_station').select('*').eq('id',1).single()) as PrinterConfig;}
export async function saveConfig(primary:string,fallback:string){check(await db.rpc('set_print_station',{p:primary,f:fallback}));}
