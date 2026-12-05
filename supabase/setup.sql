-- Ejecutar una vez en un proyecto nuevo.
create table public.admins (id uuid primary key references auth.users(id) on delete cascade);
create function public.is_admin() returns boolean language sql stable security definer set search_path = '' as $$ select exists(select 1 from public.admins where id=auth.uid()) $$;
create table public.products (id uuid primary key default gen_random_uuid(), name text not null, category text not null, description text not null default '', price numeric(10,2) check(price>=0), stock integer not null default 0 check(stock>=0), active boolean not null default true, daily boolean not null default false, image_url text, shape text not null default 'cake-slice', color text not null default '#9b6745', accent_color text not null default '#f3dfbc');
create table public.layouts (id text primary key check(id='current'), shelves jsonb not null);
insert into public.layouts values ('current','{"normal":[[null,null,null],[null,null],[null]],"fria":[[null,null,null],[null,null,null,null],[null,null,null],[null,null,null,null]]}');
create table public.orders (id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(), status text not null default 'pending' check(status in ('pending','paid','cancelled')), total numeric(12,2) not null, items jsonb not null);
create table public.inventory_movements (id bigint generated always as identity primary key, product_id uuid references public.products(id), delta integer not null, created_at timestamptz default now());
create function public.log_stock() returns trigger language plpgsql security definer set search_path='' as $$ begin if new.stock<>old.stock then insert into public.inventory_movements(product_id,delta) values(new.id,new.stock-old.stock); end if; return new; end $$;
create trigger stock_log after update on public.products for each row execute function public.log_stock();
alter table public.admins enable row level security;
alter table public.products enable row level security;
alter table public.layouts enable row level security;
alter table public.orders enable row level security;
alter table public.inventory_movements enable row level security;
create policy product_read on public.products for select using ((active and daily) or public.is_admin());
create policy product_admin on public.products for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy layout_read on public.layouts for select using(true);
create policy layout_admin on public.layouts for update to authenticated using(public.is_admin()) with check(public.is_admin());
create policy order_read on public.orders for select to authenticated using(public.is_admin());
create policy movement_read on public.inventory_movements for select to authenticated using(public.is_admin());
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('product-images','product-images',true,5242880,array['image/jpeg','image/png','image/webp']);
create policy image_read on storage.objects for select using(bucket_id='product-images');
create policy image_write on storage.objects for insert to authenticated with check(bucket_id='product-images' and public.is_admin());
create function public.create_order(cart jsonb) returns uuid language plpgsql security definer set search_path='' as $$
declare r record; p public.products%rowtype; total numeric:=0; lines jsonb:='[]'; oid uuid;
begin
 if jsonb_typeof(cart) is distinct from 'array' or jsonb_array_length(cart) not between 1 and 30 then raise exception 'Carrito inválido'; end if;
 for r in select (x->>'id')::uuid id,sum((x->>'qty')::integer) qty from jsonb_array_elements(cart) x group by 1 order by 1 loop
 if r.qty is null or r.qty not between 1 and 100 then raise exception 'Cantidad inválida'; end if;
 select * into p from public.products where id=r.id for update;
 if not found or not p.active or not p.daily or p.price is null or p.stock<r.qty then raise exception 'Producto no disponible'; end if;
 total:=total+p.price*r.qty; lines:=lines||jsonb_build_array(jsonb_build_object('id',p.id,'name',p.name,'qty',r.qty,'price',p.price));
 end loop;
 insert into public.orders(total,items) values(total,lines) returning id into oid; return oid;
end $$;
revoke all on function public.create_order(jsonb) from public;
grant execute on function public.create_order(jsonb) to anon,authenticated;
create function public.finish_order(oid uuid, decision text) returns void language plpgsql security definer set search_path='' as $$
declare o public.orders%rowtype; r jsonb;
begin if not public.is_admin() then raise exception 'Sin permiso'; end if;
 if decision not in ('paid','cancelled') then raise exception 'Estado inválido'; end if;
 select * into o from public.orders where id=oid for update;
 if not found or o.status<>'pending' then raise exception 'Pedido no pendiente'; end if;
 if decision='paid' then for r in select value from jsonb_array_elements(o.items) order by value->>'id' loop
 update public.products set stock=stock-(r->>'qty')::integer where id=(r->>'id')::uuid and stock >= (r->>'qty')::integer;
 if not found then raise exception 'Stock insuficiente'; end if; end loop; end if;
 update public.orders set status=decision where id=oid;
end $$;
revoke all on function public.finish_order(uuid,text) from public;
grant execute on function public.finish_order(uuid,text) to authenticated;

insert into public.products(name,category,price,shape) values
('Helado de maracuyá','Helados',10,'cup-dessert'),
('Helado de lúcuma','Helados',10,'cup-dessert'),
('Helado de arándano','Helados',10,'cup-dessert'),
('Helado de chocolate','Helados',10,'cup-dessert'),
('Helado de Oreo','Helados',10,'cup-dessert'),
('Torta tres leches','Tortas y postres',8,'cake-slice'),
('Crema volteada','Tortas y postres',7,'cup-dessert'),
('Pionono de durazno','Tortas y postres',7,'roll-cake'),
('Brownie','Tortas y postres',6,'brownie-box'),
('Pie de limón','Tortas y postres',7,'cake-slice'),
('Torta Sublime','Tortas y postres',8,'cake-slice'),
('Torta chocolúcuma','Tortas y postres',8,'cake-slice'),
('Torta de chocolate','Tortas y postres',9,'cake-slice'),
('Torta Ébano','Tortas y postres',9,'cake-slice'),
('Queque de plátano','Tortas y postres',4,'cake-slice'),
('Queque de higo','Tortas y postres',4,'cake-slice'),
('Torta Selva Negra','Tortas y postres',9,'cake-slice'),
('Torta de zanahoria','Tortas y postres',null,'cake-slice'),
('Cheesecake de Oreo','Tortas y postres',null,'cake-slice'),
('Cheesecake de maracuyá','Tortas y postres',null,'cake-slice'),
('Mil hojas','Repostería',5,'millefeuille'),
('Alfajores','Repostería',5.5,'alfajor'),
('Pay','Repostería',4,'cake-slice'),
('Croissant mixto','Repostería',10,'roll-cake'),
('Croissant solo','Repostería',6,'roll-cake'),
('Galletas','Repostería',6,'alfajor');
