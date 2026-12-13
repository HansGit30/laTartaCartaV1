import { createClient } from '@supabase/supabase-js';
export async function createOrder(cart: unknown, customerName: unknown, paymentMethod: unknown) {
    if (typeof customerName !== "string" || !customerName.trim() || customerName.trim().length > 100) throw new Error("Nombre inválido");
    if (typeof paymentMethod !== "string" || !["Yape / Plin", "Tarjeta", "Efectivo"].includes(paymentMethod)) throw new Error("Método de pago inválido");
 if (!Array.isArray(cart) || cart.length < 1 || cart.length > 30 || cart.some(x => !x || !Number.isInteger(x.qty) || x.qty < 1 || x.qty > 100 || typeof x.id !== 'string' || !/^\w{8}-\w{4}-\w{4}-\w{4}-\w{12}$/.test(x.id)))
    throw new Error('Carrito inválido'); const db = createClient(process.env.VITE_SUPABASE_URL!, process.env.VITE_SUPABASE_ANON_KEY!); const { data, error } = await db.rpc('create_order', { cart, customer_name: customerName.trim(), payment_method: paymentMethod }); if (error)
    throw new Error(error.message); return data; }
