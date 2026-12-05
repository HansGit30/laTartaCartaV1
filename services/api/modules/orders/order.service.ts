import { createClient } from '@supabase/supabase-js';
export async function createOrder(cart: unknown) { if (!Array.isArray(cart) || cart.length < 1 || cart.length > 30 || cart.some(x => !x || !Number.isInteger(x.qty) || x.qty < 1 || x.qty > 100 || typeof x.id !== 'string' || !/^\w{8}-\w{4}-\w{4}-\w{4}-\w{12}$/.test(x.id)))
    throw new Error('Carrito inválido'); const db = createClient(process.env.VITE_SUPABASE_URL!, process.env.VITE_SUPABASE_ANON_KEY!); const { data, error } = await db.rpc('create_order', { cart }); if (error)
    throw new Error(error.message); return data; }
