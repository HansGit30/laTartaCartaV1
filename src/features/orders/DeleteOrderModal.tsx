
import { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { Order } from '../../types/domain';
import type { AdminState } from '../admin/useAdmin';
import { money } from '../../lib/money';
import { removeOrder } from './orders.service';

export default function DeleteOrderModal({
    order,
    state,
    onClose
}: {
    order: Order;
    state: AdminState;
    onClose: () => void;
}) {
    const isSale = order.status === 'paid';

    const [restore, R] = useState(false);
    const [reason, S] = useState('');
    const [busy, B] = useState(false);
    const [error, E] = useState('');

    const lock = useRef(false);

    async function remove() {
        if (lock.current) return;

        if (!reason.trim()) {
            E('Debes indicar el motivo.');
            return;
        }

        lock.current = true;
        B(true);
        E('');

        try {
            await removeOrder(
                order.id,
                isSale && restore,
                reason
            );

            state.Q(
                isSale
                    ? 'Venta anulada correctamente.'
                    : 'Pedido eliminado correctamente.'
            );

            onClose();

            try {
                await state.load();
            } catch {
                state.Q('Operación registrada. Actualiza el listado.');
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
                className="om-modal om-delete-modal"
                role="dialog"
                aria-modal="true"
                aria-label="Confirmar eliminación"
            >
                <header className="om-header">
                    <div>
                        <small>LA TARTA</small>
                        <h2>
                            {isSale
                                ? 'Eliminar venta'
                                : 'Eliminar pedido'}
                        </h2>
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

                    <p>
                        ¿Estás seguro de eliminar este registro?
                    </p>

                    <div className="om-summary">
                        <strong>
                            {order.customer_name ||
                                `Pedido #${order.id.slice(0, 8)}`}
                        </strong>

                        {order.items.map((x, i) => (
                            <p key={i}>
                                {x.qty} × {x.name}
                            </p>
                        ))}

                        <strong>{money(order.total)}</strong>
                    </div>

                    {isSale && (
                        <label className="om-check">
                            <input
                                type="checkbox"
                                checked={restore}
                                onChange={e =>
                                    R(e.target.checked)
                                }
                            />

                            <span>
                                Devolver los productos al inventario
                            </span>
                        </label>
                    )}

                    <label>
                        Motivo de eliminación

                        <textarea
                            value={reason}
                            onChange={e => S(e.target.value)}
                            placeholder="Ej. Pedido duplicado"
                            rows={3}
                        />
                    </label>

                    {isSale && (
                        <small>
                            La venta dejará de contabilizarse.
                            Su historial se conservará.
                            No se realizará una devolución de dinero automática.
                        </small>
                    )}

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
                        Volver
                    </button>

                    <button
                        className="om-danger"
                        disabled={busy || !reason.trim()}
                        onClick={remove}
                    >
                        {busy ? 'Procesando...' : 'Eliminar'}
                    </button>
                </footer>
            </section>
        </div>,
        document.body
    );
}
