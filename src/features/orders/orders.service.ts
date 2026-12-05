import { db, check } from '../../lib/supabase';
export const finishOrder = async (id: string, decision: string) => check(await db.rpc('finish_order', { oid: id, decision }));
