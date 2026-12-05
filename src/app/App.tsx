import OrderAlerts from '../features/orders/OrderAlerts';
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
export default function App() { const state = useAdmin(); const [tab, T] = useState<Tab>('Dashboard'); if (!configured)
    return <main>Configura .env.local y reinicia Vite.</main>; if (!state.session || !state.admin)
    return <Login state={state}/>; return <AdminLayout tab={tab} onTab={T} busy={state.busy} msg={state.msg} onRefresh={() => state.run(state.load)}><OrderAlerts orders={state.orders} onView={() => T('Pedidos')}/>{tab === 'Dashboard' && <Dashboard state={state}/>}{(tab === 'Productos'||tab==='Bebidas'||tab==='Helados') && <Products key={tab} state={state} category={tab==='Productos'?'Postres':tab}/>}{tab === 'Carta del día' && <DailyMenu state={state}/>}{tab === 'Vitrinas' && <Showcases state={state}/>}{tab === 'Inventario' && <Inventory state={state}/>}{tab === 'Pedidos' && <Orders state={state} tab='Pedidos'/>}{tab === 'Ventas' && <Sales state={state}/>}</AdminLayout>; }
