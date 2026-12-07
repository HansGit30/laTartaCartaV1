import { useMemo, useState } from 'react';
import type { Product } from '../../../types/domain';
export default function StockTable({ products }: { products: Product[] }) {
  const [q, Q] = useState('');
  const [category, C] = useState('Todos');
  const categories = useMemo(() => ['Todos', ...Array.from(new Set(products.map(p => p.category).filter(Boolean)))], [products]);
  const rows = products.filter(p => p.name.toLocaleLowerCase().includes(q.trim().toLocaleLowerCase()) && (category === 'Todos' || p.category === category));
  return <>
    <div className="inventory-filters">
      <input autoFocus placeholder="Buscar producto por nombre..." value={q} onChange={e => Q(e.target.value)} />
      <select value={category} onChange={e => C(e.target.value)} aria-label="Filtrar por categoría">{categories.map(c => <option key={c}>{c}</option>)}</select>
    </div>
    <div className="table-scroll"><table className="dash-table"><thead><tr><th>Producto</th><th>Categoría</th><th>Stock</th><th>Estado</th></tr></thead><tbody>
      {rows.map(p => <tr key={p.id}><td>{p.name}</td><td>{p.category}</td><td>{p.stock} und.</td><td><span className={'stock-state ' + (p.stock === 0 ? 'empty' : p.stock <= 3 ? 'low' : 'ok')}>{p.stock === 0 ? 'Agotado' : p.stock <= 3 ? 'Stock bajo' : 'Disponible'}</span></td></tr>)}
    </tbody></table>{!rows.length && <p>Sin productos que coincidan con la búsqueda.</p>}</div>
  </>;
}
