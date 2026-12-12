import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { db } from '../../lib/supabase';
import './offers.css';
type Offer = {id:string; name:string; description:string; price:number; regular_price:number|null; image_url:string; active:boolean};
const empty = {name:'',description:'',price:'',regular_price:'',active:false};
const money = (n:number) => `S/ ${Number(n).toFixed(2)}`;
export default function Offers(){
 const [rows,setRows]=useState<Offer[]>([]), [draft,setDraft]=useState(empty), [editing,setEditing]=useState<Offer|null>(null), [file,setFile]=useState<File|null>(null), [busy,setBusy]=useState(false), [msg,setMsg]=useState(''), [version,setVersion]=useState(0);
 async function load(){const {data,error}=await db.from('offers').select('*').order('created_at',{ascending:false});if(error){setMsg(error.message);return;}setRows(data as Offer[]);}
 useEffect(()=>{void load();},[]);
 function reset(){setEditing(null);setDraft(empty);setFile(null);setVersion(v=>v+1);}
 function edit(o:Offer){setEditing(o);setDraft({name:o.name,description:o.description,price:String(o.price),regular_price:o.regular_price===null?'':String(o.regular_price),active:o.active});setFile(null);setVersion(v=>v+1);setMsg('');}
 async function save(e:FormEvent){e.preventDefault();if(busy)return;setBusy(true);setMsg('');try{
 const price=Number(draft.price), regular=draft.regular_price.trim()?Number(draft.regular_price):null;
 if(!draft.name.trim()||!Number.isFinite(price)||price<=0||(regular!==null&&(!Number.isFinite(regular)||regular<price)))throw Error('Revisa el nombre y los precios.');
 let image_url=editing?.image_url||'';
 if(file){const ext:Record<string,string>={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'};if(!ext[file.type]||file.size>5242880)throw Error('Usa JPG, PNG o WEBP de hasta 5 MB.');const path=`${crypto.randomUUID()}.${ext[file.type]}`;const {error}=await db.storage.from('offer-images').upload(path,file);if(error)throw error;image_url=db.storage.from('offer-images').getPublicUrl(path).data.publicUrl;}
 if(!image_url)throw Error('Selecciona una imagen.');
 const payload={name:draft.name.trim(),description:draft.description.trim(),price,regular_price:regular,image_url,active:draft.active};
 const {error}=await (editing?db.from('offers').update(payload).eq('id',editing.id):db.from('offers').insert(payload));if(error)throw error;reset();await load();setMsg('Oferta guardada.');
 }catch(e){setMsg((e as {message?:string}).message||'No se pudo guardar.');}finally{setBusy(false);}}
 async function change(o:Offer,remove=false){if(busy|| (remove&&!window.confirm(`¿Eliminar ${o.name}?`)))return;setBusy(true);setMsg('');try{const {error}=await (remove?db.from('offers').delete().eq('id',o.id):db.from('offers').update({active:!o.active}).eq('id',o.id));if(error)throw error;if(editing?.id===o.id)reset();await load();}catch(e){setMsg((e as {message?:string}).message||'Error');}finally{setBusy(false);}}
 return <section className="offers-admin"><h2>Ofertas</h2><p>Publica promociones en la carta 3D.</p><form onSubmit={save}><h3>{editing?'Editar oferta':'Nueva oferta'}</h3><label>Imagen<input key={version} type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>setFile(e.target.files?.[0]||null)}/></label>{editing&&<img className="offer-preview" src={editing.image_url} alt="Imagen actual"/>}<label>Nombre<input required maxLength={120} value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})}/></label><label>Descripción<textarea value={draft.description} onChange={e=>setDraft({...draft,description:e.target.value})}/></label><div className="offer-prices"><label>Precio de oferta (S/)<input required type="number" min="0.01" step="0.01" value={draft.price} onChange={e=>setDraft({...draft,price:e.target.value})}/></label><label>Precio regular (opcional)<input type="number" min="0.01" step="0.01" value={draft.regular_price} onChange={e=>setDraft({...draft,regular_price:e.target.value})}/></label></div><label className="offer-check"><input type="checkbox" checked={draft.active} onChange={e=>setDraft({...draft,active:e.target.checked})}/> Publicar en la carta</label><div><button disabled={busy} type="submit">Guardar oferta</button> {editing&&<button disabled={busy} type="button" onClick={reset}>Cancelar</button>}</div></form><p role="status">{msg}</p><div className="offer-grid">{rows.map(o=><article key={o.id}><img src={o.image_url} alt={o.name}/><div><h3>{o.name}</h3><p>{o.description}</p><strong>{money(o.price)}</strong> {o.regular_price!==null&&<del>{money(o.regular_price)}</del>}<p>{o.active?'Activa':'Inactiva'}</p><button disabled={busy} onClick={()=>edit(o)}>Editar</button> <button disabled={busy} onClick={()=>void change(o)}>{o.active?'Desactivar':'Activar'}</button> <button disabled={busy} onClick={()=>void change(o,true)}>Eliminar</button></div></article>)}</div></section>;
}
