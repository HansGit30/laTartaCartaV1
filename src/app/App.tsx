
import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { tabPaths, tabFromPath } from './routes';
import { configured } from '../lib/supabase';
import { useAdmin } from '../features/admin/useAdmin';
import type { Tab } from '../types/domain';

import AdminLayout from '../components/AdminLayout';
import Login from '../features/auth/Login';
import Orders from '../features/orders/Orders';
import Sales from '../features/sales/Sales';
import Dashboard from '../features/dashboard/Dashboard';
import Products from '../features/products/Products';
import DailyMenu from '../features/daily-menu/DailyMenu';
import Showcases from '../features/showcases/Showcases';
import Inventory from '../features/inventory/Inventory';
import OrderAlerts from '../features/orders/OrderAlerts';
import Offers from '../features/offers/Offers';

export default function App() {

    const state = useAdmin();
    const location = useLocation();
    const navigate = useNavigate();
    const routeTab = tabFromPath(location.pathname);
    const tab = routeTab ?? 'Dashboard';
    const pending = !state.authReady;
    const T = (next: Tab) => navigate(tabPaths[next]);
    const [selected, setSelected] = useState<string | null>(null);

    if (!configured) {
        return (
            <main>
                Configura .env.local y reinicia Vite.
            </main>
        );
    }

    if (pending && location.pathname === '/login') return null;
    if (!pending && (!state.session || !state.admin)) {
        if (location.pathname !== '/login') {
            return <Navigate to="/login" replace state={{ from: location.pathname }} />;
        }
        return <Login state={state} />;
    }
    if (!pending && !routeTab) {
        const from = location.state?.from;
        const target = typeof from === 'string' && tabFromPath(from) ? from : '/dashboard';
        return <Navigate to={target} replace />;
    }

    return (
        <div ref={el => { if (el) el.toggleAttribute('inert', pending); }} aria-busy={pending}>
        <AdminLayout
            tab={tab}
            onTab={next => { setSelected(null); T(next); }}
            busy={pending || state.busy}
            msg={pending ? '' : state.msg}
            onRefresh={() => state.run(state.load)}
        >

            {pending ? (
                tab === 'Dashboard' ? (
                    <div className="dash-mobile-first">
                        <div className="dash-daily">
                            <div className="dash-kicker">VENTA DIARIA</div>
                            <div className="dash-amount-row"><strong className="dash-amount">—</strong></div>
                            <small>Ventas confirmadas de hoy</small>
                        </div>
                        <h3 className="dash-summary-title">Resumen de actividad</h3>
                        <div className="dash-stat-grid">
                            {['Productos en stock', 'Carta del día', 'Pedidos pendientes', 'Mermas de hoy'].map(name => (
                                <article className="dash-stat" key={name}><strong>—</strong><h4>{name}</h4></article>
                            ))}
                        </div>
                        <section className="inventory-alerts"><h3>Alertas de inventario</h3></section>
                    </div>
                ) : null
            ) : (<>
            {/* Notificaciones de pedidos */}
            <OrderAlerts
                orders={state.orders}
                onView={id => { setSelected(id); T('Pedidos'); }}
            />

            {/* Panel de control */}
            {tab === 'Dashboard' && (
                <Dashboard
                    state={state}
                    onOpenInventory={() => T('Inventario')}
                />
            )}

            {/* Productos, bebidas y helados */}
            {tab === 'Productos' && (
                <Products state={state} />
            )}

            {/* Carta del día */}
            {tab === 'Carta del día' && (
                <DailyMenu state={state} />
            )}

            {/* Ofertas */}
            {tab === 'Ofertas' && (
                <Offers />
            )}

            {/* Vitrinas */}
            {tab === 'Vitrinas' && (
                <Showcases state={state} />
            )}

            {/* Inventario */}
            {tab === 'Inventario' && (
                <Inventory state={state} />
            )}

            {/* Pedidos */}
            {tab === 'Pedidos' && (
                <Orders
                    state={state}
                    tab="Pedidos" selectedOrderId={selected} onCloseOrder={() => setSelected(null)}
                />
            )}

            {/* Ventas */}
            {tab === 'Ventas' && (
                <Sales state={state} />
            )}

            </>)}
        </AdminLayout>
        </div>
    );
}
