export interface Product {
    id: string;
    name: string;
    category: string;
    description: string;
    price: number | null;
    stock: number;
    active: boolean;
    daily: boolean;
    image_url: string | null;
    shape: string;
    color: string;
    accent_color: string;
}
export type ProductDraft = Omit<Product, 'id' | 'price' | 'stock' | 'image_url'> & {
    id?: string;
    price: number | string | null;
    stock: number | string;
    image_url?: string | null;
};
export type Layout = Record<string, (string | null)[][]>;

export interface Order {
    id: string;
    created_at: string;
    status: 'pending' | 'paid' | 'cancelled';
    total: number;

    customer_name?: string | null;
    payment_method?: string | null;
    delivery_type?: string | null;

    deleted_at?: string | null;
    deleted_by?: string | null;
    deletion_reason?: string | null;

    items: {
        id: string;
        name: string;
        qty: number;
        price: number;
    }[];
}

export interface Movement {
    id: number;
    product_id: string;
    delta: number;
    movement_type: string;
    previous_stock: number | null;
    new_stock: number | null;
    reason: string | null;
    notes: string | null;
    created_by: string | null;
    order_id: string | null;
    created_at: string;
}
export type Tab = 'Dashboard' | 'Bebidas' | 'Helados' | 'Productos' | 'Carta del día' | 'Ofertas' |'Vitrinas' | 'Inventario' | 'Pedidos' | 'Ventas';
