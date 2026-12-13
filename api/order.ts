import { createOrder } from '../services/api/modules/orders/order.service';
export interface Request {
    method?: string;
    body?: {
        cart?: unknown;
        customer_name?: unknown;
        payment_method?: unknown;
    };
}
export interface Response {
    status(n: number): Response;
    json(x: unknown): unknown;
}
export default async function handler(req: Request, res: Response) { if (req.method !== 'POST')
    return res.status(405).json({ error: 'Método no permitido' }); try {
    return res.status(200).json({ id: await createOrder(req.body?.cart, req.body?.customer_name, req.body?.payment_method) });
}
catch (e) {
    return res.status(400).json({ error: e instanceof Error ? e.message : 'No se pudo registrar el pedido' });
} }
