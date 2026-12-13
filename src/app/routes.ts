import type { Tab } from '../types/domain';
export const tabPaths: Record<Tab, string> = {
    Dashboard: '/dashboard', Productos: '/productos',
    Bebidas: '/productos', Helados: '/productos',
    'Carta del día': '/carta-del-dia', Ofertas: '/ofertas',
    Vitrinas: '/vitrinas', Inventario: '/inventario',
    Pedidos: '/pedidos', Ventas: '/ventas'
};
export function tabFromPath(path: string): Tab | undefined {
    const normalized = path.replace(/\/+$/, '') || '/';
    return (Object.keys(tabPaths) as Tab[]).find(tab => tabPaths[tab] === normalized);
}
