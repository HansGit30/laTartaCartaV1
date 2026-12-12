begin;
create table if not exists public.offers (
 id uuid primary key default gen_random_uuid(), name text not null check(length(trim(name)) between 1 and 120), description text not null default '', price numeric(10,2) not null check(price>0), regular_price numeric(10,2) check(regular_price is null or regular_price>=price), image_url text not null, active boolean not null default false, created_at timestamptz not null default now()
);
alter table public.offers enable row level security;
grant select on public.offers to anon, authenticated;
grant insert, update, delete on public.offers to authenticated;
drop policy if exists offers_read on public.offers;
create policy offers_read on public.offers for select using(active or public.is_admin());
drop policy if exists offers_admin on public.offers;
create policy offers_admin on public.offers for all to authenticated using(public.is_admin()) with check(public.is_admin());
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values ('offer-images','offer-images',true,5242880,array['image/jpeg','image/png','image/webp']) on conflict(id) do nothing;
drop policy if exists offer_image_read on storage.objects;
create policy offer_image_read on storage.objects for select using(bucket_id='offer-images');
drop policy if exists offer_image_insert on storage.objects;
create policy offer_image_insert on storage.objects for insert to authenticated with check(bucket_id='offer-images' and public.is_admin());
do $$ begin if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='offers') then alter publication supabase_realtime add table public.offers; end if; end $$;
commit;
