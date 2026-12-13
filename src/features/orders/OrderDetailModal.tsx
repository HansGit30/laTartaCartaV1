import {useState,useRef} from 'react';
import {createPortal} from 'react-dom';
import type {Order} from '../../types/domain';
import type {AdminState} from '../admin/useAdmin';
import {money} from '../../lib/money';
import {finishOrder} from './orders.service';
import {reprint} from '../printing/printing.service';
import PrintStatus from '../printing/PrintStatus';
export default function OrderDetailModal({order,state,onClose}:{order:Order;state:AdminState;onClose:()=>void}){
 const [busy,B]=useState(false),[error,E]=useState('');const lock=useRef(false);
 const d=order as Order & {customer_name?:string;payment_method?:string;delivery_type?:string};
 async function action(kind:'paid'|'cancelled'|'reprint'){
 if(lock.current)return;if(kind==='cancelled'&&!window.confirm('¿Cancelar este pedido?'))return;
 lock.current=true;B(true);E('');try{if(kind==='reprint'){await reprint(order.id);state.Q('Reimpresión en cola.');}else{await finishOrder(order.id,kind);state.Q(kind==='paid'?'Venta registrada. Ticket en cola de impresión.':'Pedido cancelado.');onClose();try{await state.load()}catch{state.Q('Operación registrada; actualiza el listado.')}}}catch(e){E(e&&typeof e==='object'&&'message' in e?String(e.message):String(e))}finally{lock.current=false;B(false)}}
 return createPortal(<div className="lt-overlay"><section className="lt-modal" role="dialog" aria-modal="true" aria-label="Detalle del pedido"><header><div><small>LA TARTA</small><h2>Pedido #{order.id.slice(0,8)}</h2></div><button className="lt-close" disabled={busy} onClick={onClose} aria-label="Cerrar">×</button></header><div className="lt-body"><p>{new Date(order.created_at).toLocaleString('es-PE')}</p><p>Estado: {({pending:'Pendiente',paid:'Pagado',cancelled:'Cancelado'})[order.status]}</p><p>Cliente: {d.customer_name || "No registrado"}</p><p>Pago: {d.payment_method || "No registrado"}</p>{d.delivery_type&&<p>Entrega: {d.delivery_type}</p>}<div className="lt-table"><table><thead><tr><th>Producto</th><th>Cant.</th><th>Precio</th><th>Subtotal</th></tr></thead><tbody>{order.items.map((x,i)=><tr key={i}><td>{x.name}</td><td>{x.qty}</td><td>{money(x.price)}</td><td>{money(x.qty*x.price)}</td></tr>)}</tbody></table></div><div className="lt-total">Total <strong>{money(order.total)}</strong></div>{order.status==='paid'&&<PrintStatus orderId={order.id}/ >}{error&&<p role="alert" className="lt-error">{error}</p>}</div><footer>{order.status==='pending'&&<><button className="lt-primary" disabled={busy} onClick={()=>action('paid')}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9V3h12v6M6 17H3V9h18v8h-3"/><path d="M6 14h12v7H6z"/></svg> {busy?'Procesando…':'Confirmar venta'}</button><button className="lt-danger" disabled={busy} onClick={()=>action('cancelled')}>Cancelar pedido</button></>}{order.status==='paid'&&<button className="lt-primary" disabled={busy} onClick={()=>action('reprint')}>Reimprimir nota de venta</button>}</footer></section></div>,document.body);
}
