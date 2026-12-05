import { finishOrder } from './orders.service';
import { db, check } from '../../lib/supabase';
import { money } from '../../lib/money';
import type { AdminState } from '../admin/useAdmin';
export default function Orders({ state, tab }: {
    state: AdminState;
    tab: 'Pedidos' | 'Ventas';
}) { const { orders, busy, run, load } = state; return <>{orders.filter(o => tab === 'Pedidos' || o.status === 'paid').map(o => <article key={o.id}><b>{o.id.slice(0, 8)} · {money(o.total)} · {o.status}</b><p>{new Date(o.created_at).toLocaleString()}</p>{o.items.map(x => <p key={x.id}>{x.qty} × {x.name}</p>)}{o.status === 'pending' && ['paid', 'cancelled'].map(d => <button key={d} disabled={busy} onClick={() => run(async () => { await finishOrder(o.id, d); await load(); })}>{d === 'paid' ? 'Confirmar venta' : 'Cancelar pedido'}</button>)}</article>)}</>; }
