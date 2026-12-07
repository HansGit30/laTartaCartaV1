import { useMemo, useState } from 'react';
import type { AdminState } from '../../admin/useAdmin';
import type { MovementKind } from '../inventory.types';
import { registerMovement } from '../inventory.service';

export default function MovementForm({ state, kind, onCompleted }: { state: AdminState; kind: MovementKind; onCompleted?: () => void }) {
  const [id, I] = useState(''); const [qty, N] = useState(''); const [reason, R] = useState(''); const [notes, T] = useState('');
  const [picker, P] = useState(false); const [search, S] = useState(''); const [category, C] = useState('Todos');
  const product = state.products.find(p => p.id === id); const n = Number(qty);
  const valid = !!product && Number.isSafeInteger(n) && n > 0 && !!reason && (kind === 'in' || product.stock >= n);
  const reasons = kind === 'in' ? ['Producción del día', 'Reposición', 'Devolución'] : kind === 'out' ? ['Consumo interno', 'Donación', 'Retiro'] : ['Vencimiento', 'Producto dañado', 'Error de producción', 'Mala conservación'];
  const categories = useMemo(() => ['Todos', ...Array.from(new Set(state.products.map(p => p.category).filter(Boolean)))], [state.products]);
  const results = state.products.filter(p => p.name.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()) && (category === 'Todos' || p.category === category));
  const label = kind === 'in' ? 'Ingreso' : kind === 'out' ? 'Salida' : 'Merma';
  async function submit(e: React.FormEvent) { e.preventDefault(); if (!valid) return; await state.run(async () => { await registerMovement(id, kind, n, reason, notes); N(''); R(''); T(''); await state.load(); state.Q('Movimiento registrado correctamente'); onCompleted?.(); }); }
  return <>
    <form className="movement-form" onSubmit={submit}>
      <h3>Registrar {label.toLocaleLowerCase()}</h3>
      <label>Producto
        <button type="button" className="inv-product-picker-trigger" onClick={() => P(true)}>{product ? `${product.name} · ${product.stock} und.` : 'Buscar y seleccionar producto'} <span>⌕</span></button>
      </label>
      <label>Cantidad<input required type="number" min="1" step="1" value={qty} onChange={e => N(e.target.value)} /></label>
      <label>Motivo<select required value={reason} onChange={e => R(e.target.value)}><option value="">Seleccionar motivo</option>{reasons.map(r => <option key={r}>{r}</option>)}</select></label>
      <label>Observaciones<textarea value={notes} onChange={e => T(e.target.value)} placeholder="Detalle adicional (opcional)" /></label>
      {product && <p>Stock actual: <b>{product.stock}</b> · Stock final: <b>{product.stock + (kind === 'in' ? 1 : -1) * (Number.isFinite(n) ? n : 0)}</b></p>}
      {product && kind !== 'in' && n > product.stock && <p role="alert">Stock insuficiente.</p>}
      <button type="submit" disabled={!valid || state.busy}>{state.busy ? 'Registrando...' : `Registrar ${label.toLocaleLowerCase()}`}</button>
    </form>
    {picker && <div className="inv-modal-backdrop inv-picker-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) P(false); }}><section className="inv-modal inv-picker-modal" role="dialog" aria-modal="true" aria-labelledby="inv-picker-title"><header className="inv-modal-header"><div><span className="inv-eyebrow">SELECCIÓN DE PRODUCTO</span><h2 id="inv-picker-title">Buscar producto</h2></div><button type="button" className="inv-close" onClick={() => P(false)} aria-label="Cerrar">×</button></header><div className="inv-modal-content"><div className="inventory-filters"><input autoFocus placeholder="Escribe el nombre del producto..." value={search} onChange={e => S(e.target.value)} /><select value={category} onChange={e => C(e.target.value)} aria-label="Filtrar categoría">{categories.map(c => <option key={c}>{c}</option>)}</select></div><div className="inv-product-results">{results.map(p => <button type="button" key={p.id} className="inv-product-result" onClick={() => { I(p.id); P(false); }}><span><strong>{p.name}</strong><small>{p.category}</small></span><b>{p.stock} und.</b></button>)}{!results.length && <p>No se encontraron productos.</p>}</div></div></section></div>}
  </>;
}
