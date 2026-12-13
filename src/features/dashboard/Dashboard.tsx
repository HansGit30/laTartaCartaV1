
import { useEffect, useState } from 'react';
import { money } from '../../lib/money';
import type { AdminState } from '../admin/useAdmin';
import './dashboard.css';

const zone = 'America/Lima';

const dayKey = (date: Date) =>
    new Intl.DateTimeFormat('en-CA', {
        timeZone: zone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).format(date);

const paths = [
    'M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10',
    'M12 7C9 4 5 4 3 5v14c3-1 6-1 9 2 3-3 6-3 9-2V5c-2-1-6-1-9 2v14',
    'M4 8h16l1 13H3z M8 9V6a4 4 0 018 0v3',
    'M3 6h18 M9 6V3h6v3 M5 6l1 15h12l1-15 M10 10v7 M14 10v7'
];

type DashboardProps = {
    state: AdminState;
    onOpenInventory: () => void;
};

export default function Dashboard({
    state,
    onOpenInventory
}: DashboardProps) {

    const { products, orders, movements } = state;

    const [now, setNow] = useState(() => new Date());
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const id = setInterval(
            () => setNow(new Date()),
            30000
        );

        return () => clearInterval(id);
    }, []);

    const today = dayKey(now);

    const paid = orders.filter(o => o.status === 'paid');

    const daily = paid
        .filter(o => dayKey(new Date(o.created_at)) === today)
        .reduce((s, o) => s + Number(o.total), 0);

    const stats = [
        {
            name: 'Productos en stock',
            value: products.reduce((s, p) => s + p.stock, 0),
            desc: 'Unidades disponibles'
        },
        {
            name: 'Carta del día',
            value: products.filter(p => p.daily).length,
            desc: 'Productos en carta'
        },
        {
            name: 'Pedidos pendientes',
            value: orders.filter(o => o.status === 'pending').length,
            desc: 'Por atender'
        },
        {
            name: 'Mermas de hoy',
            value: movements
                .filter(m =>
                    m.movement_type === 'loss' &&
                    dayKey(new Date(m.created_at)) === today
                )
                .reduce((a, m) => a + Math.abs(m.delta), 0),
            desc: 'Unidades perdidas'
        }
    ];

    const inventoryAlerts = products
        .filter(p => p.active && p.stock <= 3)
        .sort((a, b) => a.stock - b.stock)
        .slice(0, 5);

    return (
        <div className="dash-mobile-first">

            {/* VENTA DIARIA */}

            <div className="dash-daily">

                <div className="dash-kicker">
                    VENTA DIARIA
                    <span
                        className="dash-dot"
                        aria-hidden="true"
                    />
                </div>

                <div className="dash-amount-row">

                    <strong className="dash-amount">
                        {visible ? money(daily) : 'S/ ••••'}
                    </strong>

                    <button
                        type="button"
                        className="dash-eye"
                        aria-label={
                            visible
                                ? 'Ocultar venta diaria'
                                : 'Mostrar venta diaria'
                        }
                        onClick={() => setVisible(v => !v)}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            width="19"
                            height="19"
                            aria-hidden="true"
                        >
                            <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
                            <circle cx="12" cy="12" r="3" />

                            {!visible && (
                                <path d="M3 3l18 18" />
                            )}
                        </svg>
                    </button>

                </div>

                <small>
                    Ventas confirmadas de hoy ·{' '}
                    {now.toLocaleDateString('es-PE', {
                        timeZone: zone,
                        day: 'numeric',
                        month: 'long'
                    })}
                </small>

            </div>

            {/* RESUMEN DE ACTIVIDAD */}

            <h3 className="dash-summary-title">
                Resumen de actividad
            </h3>

            <div className="dash-stat-grid">

                {stats.map((item, i) => (
                    <article
                        className="dash-stat"
                        key={item.name}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            width="23"
                            height="23"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d={paths[i]} />
                        </svg>

                        <strong>{item.value}</strong>

                        <h4>{item.name}</h4>

                        <small>{item.desc}</small>

                    </article>
                ))}

            </div>

            {/* ALERTAS DE INVENTARIO */}

            <section className="inventory-alerts">

                <div className="inventory-alerts-header">

                    <h3>Alertas de inventario</h3>

                    <button
                        type="button"
                        className="inventory-view-all"
                        onClick={onOpenInventory}
                    >
                        Ver todo
                    </button>

                </div>

                <div className="inventory-alerts-list">

                    {inventoryAlerts.map(p => (

                        <div
                            className="inventory-alert-row"
                            key={p.id}
                        >

                            <div className={`inventory-alert-icon ${
                                p.stock <= 0
                                    ? 'critical'
                                    : 'warning'
                            }`}>

                                <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M7 7l10 10M7 17h10V7" />
                                </svg>

                            </div>

                            <div className="inventory-alert-info">

                                <strong>{p.name}</strong>

                                <small>
                                    {p.stock <= 0
                                        ? 'Sin disponibilidad'
                                        : 'Stock bajo'}
                                </small>

                            </div>

                            <div className={`inventory-alert-stock ${
                                p.stock <= 0
                                    ? 'critical'
                                    : 'warning'
                            }`}>

                                <strong>{p.stock} und.</strong>

                                <small>
                                    {p.stock <= 0
                                        ? 'Agotado'
                                        : 'Disponible'}
                                </small>

                            </div>

                        </div>

                    ))}

                    {inventoryAlerts.length === 0 && (
                        <div className="inventory-alert-empty">
                            No hay alertas de inventario.
                        </div>
                    )}

                </div>

            </section>

            {/* PEDIDOS RECIENTES */}

            <article className="dash-recent-orders">

                <h3>Pedidos recientes</h3>

                <div className="dash-recent-scroll">

                    <table className="dash-table">

                        <thead>
                            <tr>
                                <th>Cliente</th>
                                <th>Fecha</th>
                                <th>Total</th>
                                <th>Estado</th>
                            </tr>
                        </thead>

                        <tbody>

                            {orders.slice(0, 8).map(o => (

                                <tr key={o.id}>

                                    <td className="dash-order-id">{o.customer_name || "No registrado"}<br/><small>#{o.id.slice(0, 8)}</small></td>

                                    <td>
                                        {new Date(o.created_at)
                                            .toLocaleDateString('es-PE', {
                                                timeZone: zone
                                            })}
                                    </td>

                                    <td className="dash-order-total">{money(o.total)}</td>

                                    <td>
                                        <span className={`dash-order-status ${o.status}`}>{{
                                            pending: 'Pendiente',
                                            paid: 'Confirmado',
                                            cancelled: 'Cancelado'
                                        }[o.status]}</span>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                    {!orders.length && (
                        <p className="muted">
                            Todavía no hay pedidos.
                        </p>
                    )}

                </div>

            </article>

        </div>
    );
}
