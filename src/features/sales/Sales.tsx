import Orders from '../orders/Orders';
import type { AdminState } from '../admin/useAdmin';
export default function Sales({ state }: {
    state: AdminState;
}) { return <Orders state={state} tab='Ventas'/>; }
