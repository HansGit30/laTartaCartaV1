
import { useState } from 'react';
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
    const [tab, T] = useState<Tab>('Dashboard');
    const [selected, setSelected] = useState<string | null>(null);

    if (!configured) {
        return (
            <main>
                Configura .env.local y reinicia Vite.
            </main>
        );
    }

    if (!state.session || !state.admin) {
        return <Login state={state} />;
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
