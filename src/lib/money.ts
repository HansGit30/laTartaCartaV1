export const money = (n: number | null) => n == null ? 'Por definir' : `S/ ${Number(n).toFixed(2)}`;
