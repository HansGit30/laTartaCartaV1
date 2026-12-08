import { useEffect, useRef, useState } from 'react';
import type { Order } from '../../types/domain';
import { money } from '../../lib/money';
import './order-alerts.css';

export default function OrderAlerts({orders,onView}:{orders:Order[];onView:(id:string)=>void}) {
 const seen=useRef<Set<string>|null>(null);
 const [queue,setQueue]=useState<Order[]>([]);
 useEffect(()=>{
   if(!seen.current){seen.current=new Set(orders.map(o=>o.id));return;}
   const fresh=orders.filter(o=>!seen.current!.has(o.id)&&o.status==='pending');
   orders.forEach(o=>seen.current!.add(o.id));
   setQueue(q=>[...q.filter(x=>orders.some(o=>o.id===x.id && o.status==='pending')),...fresh]);
 },[orders]);
 const order=queue[0];
 if(!order)return null;
 const dismiss=()=>setQueue(q=>q.slice(1));
 return <section className="lt-order-alert" role="status" aria-live="polite">
 <div className="lt-order-heading"><span aria-hidden="true">🔔</span><strong>¡Nuevo pedido recibido!</strong><button aria-label="Cerrar aviso" onClick={dismiss}>×</button></div>
 <small>Pedido {order.id.slice(0,8)} · {queue.length} aviso(s)</small>
 <div className="lt-order-items">{order.items.map((item,i)=><div key={i}>{item.qty} × {item.name}</div>)}</div>
 <div className="lt-order-total"><span>Pendiente</span><strong>{money(order.total)}</strong></div>
 <button className="lt-order-view" onClick={()=>{onView(order.id);dismiss();}}>Ver pedido</button>
 </section>;
}
