begin;
alter table public.inventory_movements add column if not exists movement_type text not null default 'legacy', add column if not exists previous_stock integer, add column if not exists new_stock integer, add column if not exists reason text, add column if not exists notes text, add column if not exists created_by uuid, add column if not exists order_id uuid;
create or replace function public.log_stock() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if new.stock<>old.stock then
 insert into public.inventory_movements(product_id,delta,previous_stock,new_stock,movement_type,reason,notes,created_by,order_id) values(new.id,new.stock-old.stock,old.stock,new.stock,coalesce(nullif(current_setting('tarta.kind',true),''),'adjustment'),coalesce(nullif(current_setting('tarta.reason',true),''),'Ajuste directo'),nullif(current_setting('tarta.notes',true),''),auth.uid(),nullif(current_setting('tarta.order',true),'')::uuid);
 end if; return new;
end $$;
create or replace function public.register_movement(pid uuid, kind text, qty integer, motive text, detail text default '') returns void language plpgsql security definer set search_path='' as $$
begin
 if not public.is_admin() then raise exception 'Sin permiso'; end if;
 if kind is null or kind not in ('in','out','loss') or qty is null or qty<=0 or nullif(trim(motive),'') is null then raise exception 'Movimiento inválido'; end if;
 perform set_config('tarta.kind',kind,true); perform set_config('tarta.reason',motive,true); perform set_config('tarta.notes',coalesce(detail,''),true); perform set_config('tarta.order','',true);
 update public.products set stock=stock+case when kind='in' then qty else -qty end where id=pid and (kind='in' or stock>=qty);
 if not found then raise exception 'Producto inexistente o stock insuficiente'; end if;
end $$;
revoke all on function public.register_movement(uuid,text,integer,text,text) from public;
grant execute on function public.register_movement(uuid,text,integer,text,text) to authenticated;
create or replace function public.finish_order(oid uuid, decision text) returns void language plpgsql security definer set search_path='' as $$
declare o public.orders%rowtype; r jsonb;
begin
 if not public.is_admin() then raise exception 'Sin permiso'; end if;
 if decision is null or decision not in ('paid','cancelled') then raise exception 'Estado inválido'; end if;
 select * into o from public.orders where id=oid for update;
 if not found or o.status<>'pending' then raise exception 'Pedido no pendiente'; end if;
 if decision='paid' then
 perform set_config('tarta.kind','sale',true); perform set_config('tarta.reason','Venta confirmada',true); perform set_config('tarta.notes','',true); perform set_config('tarta.order',oid::text,true);
 for r in select value from jsonb_array_elements(o.items) order by value->>'id' loop
 update public.products set stock=stock-(r->>'qty')::integer where id=(r->>'id')::uuid and stock >= (r->>'qty')::integer;
 if not found then raise exception 'Stock insuficiente'; end if;
 end loop; end if;
 update public.orders set status=decision where id=oid;
end $$;
-- Bloquear escrituras directas de stock desde clientes, incluso administradores.
revoke update, insert on public.products from authenticated, anon;
grant update (name,category,description,price,active,daily,image_url,shape,color,accent_color) on public.products to authenticated;
grant insert (name,category,description,price,active,daily,image_url,shape,color,accent_color) on public.products to authenticated;
commit;
