
import { useState } from 'react';
import { money } from '../../lib/money';
import type { AdminState } from '../admin/useAdmin';
import type { Order } from '../../types/domain';

import OrderDetailModal from './OrderDetailModal';
import EditOrderModal from './EditOrderModal';
import DeleteOrderModal from './DeleteOrderModal';
import PrinterSettings from '../printing/PrinterSettings';

import './orders.css';

export default function Orders({
    state,
    tab,
    selectedOrderId,
    onCloseOrder
}: {
    state: AdminState;
    tab: 'Pedidos' | 'Ventas';
    selectedOrderId?: string | null;
    onCloseOrder?: () => void;
}) {

    const [local, setLocal] =
        useState<string | null>(null);

    const [settings, S] = useState(false);

    const [menu, M] =
        useState<string | null>(null);

    const [editing, E] =
        useState<Order | null>(null);

    const [deleting, D] =
        useState<Order | null>(null);

    const orders = state.orders.filter(o =>
        !o.deleted_at &&
        (tab === 'Pedidos' || o.status === 'paid')
    );

    const order = orders.find(
        o => o.id === (selectedOrderId ?? local)
    );

    const labels = {
        pending: 'Pendiente',
        paid: 'Pagado',
        cancelled: 'Cancelado'
    };

    return (
        <section
            className="lt-orders"
            onClick={() => M(null)}
        >

            {tab === 'Pedidos' && (
                <button
                    className="lt-secondary"
                    onClick={() => S(true)}
                >
                    ⚙ Configuración de impresión
                </button>
            )}

            <div className="lt-order-grid">

                {!orders.length && (
                    <p>No hay registros disponibles.</p>
                )}

                {orders.map(o => {

                    const canEdit =
                        tab === 'Pedidos' &&
                        o.status === 'pending';

                    const canDelete =
                        tab === 'Ventas' ||
                        o.status !== 'paid';

                    return (
                        <article
                            className="lt-order-card"
                            key={o.id}
                        >
                            <header>

                                <strong>
                                    {o.customer_name ||
                                        'Cliente no registrado'}
                                </strong>

                                <div className="om-card-actions">

                                    <span>
                                        {labels[o.status]}
                                    </span>

                                    {(canEdit || canDelete) && (
                                        <div
                                            className="om-menu"
                                            onClick={e =>
                                                e.stopPropagation()
                                            }
                                        >
                                            <button
                                                className="om-menu-trigger"
                                                aria-label="Opciones"
                                                aria-expanded={menu === o.id}
                                                onClick={() =>
                                                    M(
                                                        menu === o.id
                                                            ? null
                                                            : o.id
                                                    )
                                                }
                                            >
                                                <svg
                                                    width="20"
                                                    height="20"
                                                    viewBox="0 0 24 24"
                                                    fill="currentColor"
                                                >
                                                    <circle cx="12" cy="5" r="1.8"/>
                                                    <circle cx="12" cy="12" r="1.8"/>
                                                    <circle cx="12" cy="19" r="1.8"/>
                                                </svg>
                                            </button>

                                            {menu === o.id && (
                                                <div className="om-dropdown">

                                                    {canEdit && (
                                                        <button
                                                            onClick={() => {
                                                                M(null);
                                                                E(o);
                                                            }}
                                                        >
                                                            <svg
                                                                width="17"
                                                                height="17"
                                                                viewBox="0 0 24 24"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                strokeWidth="1.7"
                                                            >
                                                                <path d="M12 20h9"/>
                                                                <path d="M16 3a2 2 0 0 1 3 3L8 17l-4 1 1-4Z"/>
                                                            </svg>
                                                            Editar pedido
                                                        </button>
                                                    )}

                                                    {canDelete && (
                                                        <button
                                                            className="om-delete-option"
                                                            onClick={() => {
                                                                M(null);
                                                                D(o);
                                                            }}
                                                        >
                                                            <svg
                                                                width="17"
                                                                height="17"
                                                                viewBox="0 0 24 24"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                strokeWidth="1.7"
                                                            >
                                                                <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>
                                                            </svg>

                                                            {tab === 'Ventas'
                                                                ? 'Eliminar venta'
                                                                : 'Eliminar pedido'}
                                                        </button>
                                                    )}

                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </header>

                            <small>
                                {new Date(o.created_at)
                                    .toLocaleString('es-PE')}
                            </small>

                            <p>Pedido #{o.id.slice(0, 8)} · Pago: {o.payment_method || 'No registrado'}</p>
                            {o.items.map((x, i) => (
                                <p key={i}>
                                    {x.qty} × {x.name} · {money(x.price)} c/u · {money(x.qty * x.price)}
                                </p>
                            ))}

                            <footer>
                                <strong>
                                    {money(o.total)}
                                </strong>

                                <button
                                    className="lt-primary"
                                    onClick={() => {
                                        onCloseOrder?.();
                                        setLocal(o.id);
                                    }}
                                >
                                    {tab === 'Ventas'
                                        ? 'Ver venta'
                                        : 'Ver pedido'}
                                </button>
                            </footer>
                        </article>
                    );
                })}
            </div>

            {order && (
                <OrderDetailModal
                    key={order.id}
                    order={order}
                    state={state}
                    onClose={() => {
                        setLocal(null);
                        onCloseOrder?.();
                    }}
                />
            )}

            {settings && (
                <PrinterSettings
                    onClose={() => S(false)}
                />
            )}

            {editing && (
                <EditOrderModal
                    order={editing}
                    state={state}
                    onClose={() => E(null)}
                />
            )}

            {deleting && (
                <DeleteOrderModal
                    order={deleting}
                    state={state}
                    onClose={() => D(null)}
                />
            )}

        </section>
    );
}
