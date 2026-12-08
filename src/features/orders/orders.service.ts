
import { db, check } from '../../lib/supabase';

export const finishOrder = async (
    id: string,
    decision: string
) => check(
    await db.rpc('finish_order', {
        oid: id,
        decision
    })
);

export async function editOrder(
    id: string,
    items: { id: string; qty: number }[],
    customer: string,
    payment: string,
    delivery: string
) {
    return check(
        await db.rpc('edit_order', {
            oid: id,
            cart: items,
            customer,
            payment,
            delivery
        })
    );
}

export async function removeOrder(
    id: string,
    restoreStock: boolean,
    reason: string
) {
    return check(
        await db.rpc('remove_order', {
            oid: id,
            restore_stock: restoreStock,
            motive: reason
        })
    );
}
