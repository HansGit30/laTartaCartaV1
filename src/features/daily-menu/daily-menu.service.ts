import { db, check } from '../../lib/supabase';
export const setDaily = async (id: string, daily: boolean) => check(await db.from('products').update({ daily }).eq('id', id));
