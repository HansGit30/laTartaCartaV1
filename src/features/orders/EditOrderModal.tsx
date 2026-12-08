
import { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { Order } from '../../types/domain';
import type { AdminState } from '../admin/useAdmin';
import { money } from '../../lib/money';
import { editOrder } from './orders.service';

export default function EditOrderModal({
    order,
    state,
    onClose
}: {
    order: Order;
    state: AdminState;
    onClose: () => void;
}) {
    const [customer, C] = useState(
        order.customer_name ?? ''
    );

    const [payment, P] = useState(
        order.payment_method ?? ''
    );

    const [delivery, D] = useState(
        order.delivery_type ?? ''
    );

    const [items, I] = useState(
        order.items.map(x => ({ ...x }))
    );

    const [productId, S] = useState('');
    const [busy, B] = useState(false);
    const [error, E] = useState('');

    const lock = useRef(false);

    const products = state.products.filter(
        p => p.active && p.price !== null
    );

    function price(id: string) {
        return Number(
            products.find(p => p.id === id)?.price ?? 0
        );
    }

    const total = items.reduce(
        (sum, x) => sum + x.qty * price(x.id),
        0
    );

    function addProduct() {
        const p = products.find(
            x => x.id === productId
        );

        if (!p) return;

        I(current => {
            if (current.some(x => x.id === p.id)) {
                return current.map(x =>
                    x.id === p.id
                        ? { ...x, qty: x.qty + 1 }
                        : x
                );
            }

            return [
                ...current,
                {
                    id: p.id,
                    name: p.name,
                    price: Number(p.price),
                    qty: 1
                }
            ];
        });

        S('');
    }

    async function save() {
        if (lock.current) return;

        if (!items.length) {
            E('Agrega al menos un producto.');
            return;
        }

        lock.current = true;
        B(true);
        E('');

        try {
            await editOrder(
                order.id,
                items.map(x => ({
                    id: x.id,
                    qty: x.qty
                })),
                customer,
                payment,
                delivery
            );

            state.Q('Pedido actualizado correctamente.');
            onClose();

            try {
                await state.load();
            } catch {
                state.Q('Pedido guardado. Actualiza el listado.');
            }
        } catch (e) {
            E(
                typeof e === 'object' &&
                e && 'message' in e
                    ? String(e.message)
                    : String(e)
            );
        } finally {
            lock.current = false;
            B(false);
        }
    }

    return createPortal(
        <div className="om-overlay">
            <section
                className="om-modal"
                role="dialog"
                aria-modal="true"
                aria-label="Editar pedido"
            >
                <header className="om-header">
                    <div>
                        <small>LA TARTA</small>
                        <h2>Editar pedido</h2>
                    </div>

                    <button
                        className="om-close"
                        disabled={busy}
                        onClick={onClose}
                        aria-label="Cerrar"
                    >
                        ×
                    </button>
                </header>

                <div className="om-body">

                    <label>
                        Nombre del cliente
                        <input
                            value={customer}
                            onChange={e => C(e.target.value)}
                            placeholder="Nombre del cliente"
                        />
                    </label>

                    <label>
                        Método de pago
                        <select
                            value={payment}
                            onChange={e => P(e.target.value)}
                        >
                            <option value="">
                                Seleccionar
                            </option>

                            {payment &&
                                !['Yape / Plin', 'Tarjeta', 'Efectivo']
                                    .includes(payment) && (
                                <option value={payment}>
                                    {payment}
                                </option>
                            )}

                            <option>Yape / Plin</option>
                            <option>Tarjeta</option>
                            <option>Efectivo</option>
                        </select>
                    </label>

                    <label>
                        Modalidad de entrega
                        <select
                            value={delivery}
                            onChange={e => D(e.target.value)}
                        >
                            <option value="">
                                Seleccionar
                            </option>

                            {delivery &&
                                !['Recojo en tienda', 'Delivery']
                                    .includes(delivery) && (
                                <option value={delivery}>
                                    {delivery}
                                </option>
                            )}

                            <option>Recojo en tienda</option>
                            <option>Delivery</option>
                        </select>
                    </label>

                    <h3>Productos</h3>

                    {items.map(x => (
                        <div
                            className="om-product"
                            key={x.id}
                        >
                            <div>
                                <strong>{x.name}</strong>
                                <small>
                                    {money(price(x.id))}
                                </small>
                            </div>

                            <input
                                type="number"
                                min="1"
                                max="100"
                                value={x.qty}
                                aria-label={`Cantidad de ${x.name}`}
                                onChange={e => {
                                    const qty = Math.max(
                                        1,
                                        Math.min(
                                            100,
                                            Math.trunc(
                                                Number(e.target.value) || 1
                                            )
                                        )
                                    );

                                    I(current =>
                                        current.map(item =>
                                            item.id === x.id
                                                ? { ...item, qty }
                                                : item
                                        )
                                    );
                                }}
                            />

                            <button
                                className="om-trash"
                                aria-label="Quitar producto"
                                onClick={() =>
                                    I(current =>
                                        current.filter(
                                            p => p.id !== x.id
                                        )
                                    )
                                }
                            >
                                ×
                            </button>
                        </div>
                    ))}

                    <div className="om-add">
                        <select
                            value={productId}
                            onChange={e => S(e.target.value)}
                        >
                            <option value="">
                                Seleccionar producto
                            </option>

                            {products.map(p => (
                                <option
                                    key={p.id}
                                    value={p.id}
                                >
                                    {p.name} — {money(Number(p.price))}
                                </option>
                            ))}
                        </select>

                        <button
                            className="lt-primary"
                            onClick={addProduct}
                            disabled={!productId || busy}
                        >
                            Agregar
                        </button>
                    </div>

                    <small>
                        Se aplicarán los precios actuales del catálogo.
                    </small>

                    <div className="om-total">
                        <span>Total</span>
                        <strong>{money(total)}</strong>
                    </div>

                    {error && (
                        <p className="om-error">{error}</p>
                    )}
                </div>

                <footer className="om-footer">
                    <button
                        className="lt-secondary"
                        disabled={busy}
                        onClick={onClose}
                    >
                        Cancelar
                    </button>

                    <button
                        className="lt-primary"
                        disabled={busy}
                        onClick={save}
                    >
                        {busy ? 'Guardando...' : 'Guardar cambios'}
                    </button>
                </footer>
            </section>
        </div>,
        document.body
    );
}
