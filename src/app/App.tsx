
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
    const tab = tabFromPath(location.pathname);
    const T = (next: Tab) => navigate(tabPaths[next]);
    const [selected, setSelected] = useState<string | null>(null);

    if (!configured) {
        return (
            <main>
                Configura .env.local y reinicia Vite.
            </main>
        );
    }

    if (!state.authReady) {
        return <main className="login" role="status">Verificando sesión…</main>;
    }
    if (!state.session || !state.admin) {
        if (location.pathname !== '/login') {
            return <Navigate to="/login" replace state={{ from: location.pathname }} />;
        }
        return <Login state={state} />;
    }
    if (!tab) {
        const from = location.state?.from;
        const target = typeof from === 'string' && tabFromPath(from) ? from : '/dashboard';
        return <Navigate to={target} replace />;
    }

    return (
        <AdminLayout
            tab={tab}
            onTab={next => { setSelected(null); T(next); }}
            busy={state.busy}
            msg={state.msg}
            onRefresh={() => state.run(state.load)}
        >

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

        </AdminLayout>
    );
}
