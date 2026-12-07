import { useState } from 'react';
import type { AdminState } from '../admin/useAdmin';
import type { InventoryTab } from './inventory.types';
import InventoryStats from './components/InventoryStats';
import StockTable from './components/StockTable';
import MovementForm from './components/MovementForm';
import KardexTable from './components/KardexTable';
import './Inventory.css';

type Access = { tab: InventoryTab; title: string; description: string; icon: string };
const accesses: Access[] = [
  { tab: 'Stock', title: 'Stock', description: 'Consultar existencias', icon: '▤' },
  { tab: 'Ingresos', title: 'Ingresos', description: 'Registrar entradas', icon: '↓' },
  { tab: 'Salidas', title: 'Salidas', description: 'Registrar salidas', icon: '↑' },
  { tab: 'Mermas', title: 'Mermas', description: 'Registrar pérdidas', icon: '!' },
  { tab: 'Kardex', title: 'Kardex', description: 'Historial de movimientos', icon: '↻' },
];

export default function Inventory({ state }: { state: AdminState }) {
  const [active, setActive] = useState<InventoryTab | null>(null);
  const title = active === 'Ingresos' ? 'Registrar ingreso' : active === 'Salidas' ? 'Registrar salida' : active === 'Mermas' ? 'Registrar merma' : active;

  return (
    <section className="inv-page">
      <div className="inv-intro">
        <div><span className="inv-eyebrow">LA TARTA · CONTROL DE EXISTENCIAS</span><h2>Inventario</h2><p>Gestiona el stock y registra los movimientos de tus productos.</p></div>
      </div>

      <InventoryStats state={state} />

      <div className="inv-section-heading"><div><h3>Accesos rápidos</h3><p>Selecciona una operación para continuar.</p></div></div>
      <div className="inv-access-grid">
        {accesses.map((item) => (
          <button type="button" className={`inv-access-card ${item.tab === 'Stock' ? 'inv-access-stock' : ''} ${item.tab === 'Kardex' ? 'inv-access-wide' : ''}`} key={item.tab} onClick={() => setActive(item.tab)}>
            <span className="inv-access-icon" aria-hidden="true">{item.icon}</span>
            <span className="inv-access-copy"><strong>{item.title}</strong><small>{item.description}</small></span>
            <span className="inv-access-arrow" aria-hidden="true">↗</span>
          </button>
        ))}
      </div>

      {active && (
        <div className="inv-modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setActive(null); }}>
          <section className="inv-modal" role="dialog" aria-modal="true" aria-labelledby="inv-modal-title">
            <header className="inv-modal-header"><div><span className="inv-eyebrow">LA TARTA · INVENTARIO</span><h2 id="inv-modal-title">{title}</h2></div><button type="button" className="inv-close" aria-label="Cerrar" onClick={() => setActive(null)}>×</button></header>
            <div className="inv-modal-content">
              {active === 'Stock' && <StockTable products={state.products} />}
              {active === 'Kardex' && <KardexTable state={state} />}
              {(active === 'Ingresos' || active === 'Salidas' || active === 'Mermas') && <MovementForm key={active} state={state} kind={active === 'Ingresos' ? 'in' : active === 'Salidas' ? 'out' : 'loss'} onCompleted={() => setActive(null)} />}
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
