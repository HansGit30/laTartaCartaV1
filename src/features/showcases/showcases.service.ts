import { db, check } from '../../lib/supabase';
import type { Layout } from '../../types/domain';
export const publishLayout = async (layout: Layout) => check(await db.from('layouts').update({ shelves: layout }).eq('id', 'current'));
