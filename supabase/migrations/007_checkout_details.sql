begin;
create or replace function public.create_order(cart jsonb, customer_name text, payment_method text) returns uuid language plpgsql security definer set search_path='' as $$
declare r record; p public.products%rowtype; total numeric:=0; lines jsonb:='[]'; oid uuid;
begin
 if customer_name is null or char_length(btrim(customer_name)) not between 1 and 100 then raise exception 'Nombre inválido'; end if;
 if payment_method is null or payment_method not in ('Yape / Plin','Tarjeta','Efectivo') then raise exception 'Método de pago inválido'; end if;
 if jsonb_typeof(cart) is distinct from 'array' or jsonb_array_length(cart) not between 1 and 30 then raise exception 'Carrito inválido'; end if;
 for r in select (x->>'id')::uuid id,sum((x->>'qty')::integer) qty from jsonb_array_elements(cart) x group by 1 order by 1 loop
 if r.qty is null or r.qty not between 1 and 100 then raise exception 'Cantidad inválida'; end if;
 select * into p from public.products where id=r.id for update;
 if not found or not p.active or not p.daily or p.price is null or p.stock<r.qty then raise exception 'Producto no disponible'; end if;
 total:=total+p.price*r.qty; lines:=lines||jsonb_build_array(jsonb_build_object('id',p.id,'name',p.name,'qty',r.qty,'price',p.price));
 end loop;
 insert into public.orders(total,items,customer_name,payment_method) values(total,lines,btrim(customer_name),payment_method) returning id into oid; return oid;
end $$;
revoke all on function public.create_order(jsonb,text,text) from public;
grant execute on function public.create_order(jsonb,text,text) to anon,authenticated;
commit;
