export type MovementKind = 'in' | 'out' | 'loss';
export type InventoryTab = 'Stock' | 'Ingresos' | 'Salidas' | 'Mermas' | 'Kardex';
export const movementLabels: Record<string,string> = {in:'Ingreso',out:'Salida',loss:'Merma',sale:'Venta',legacy:'Histórico',adjustment:'Ajuste'};
