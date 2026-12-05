import { createClient } from '@supabase/supabase-js';
const url = import.meta.env.VITE_SUPABASE_URL, key = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const configured = Boolean(url && key);
export const db = createClient(url || 'https://example.supabase.co', key || 'not-configured');
export function check<T>(r: {
    data: T;
    error: unknown;
}): T { if (r.error)
    throw r.error; return r.data; }
