
begin;

alter table public.orders
    add column if not exists customer_name text,
    add column if not exists payment_method text,
    add column if not exists delivery_type text,
    add column if not exists deleted_at timestamptz,
    add column if not exists deleted_by uuid,
    add column if not exists deletion_reason text;

-- EDITAR PEDIDO PENDIENTE

create or replace function public.edit_order(
    oid uuid,
    cart jsonb,
    customer text,
    payment text,
    delivery text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
    o public.orders%rowtype;
    p public.products%rowtype;
    r record;
    new_total numeric := 0;
    new_items jsonb := '[]'::jsonb;
begin
    if not public.is_admin() then
        raise exception 'Sin permiso';
    end if;

    select * into o
    from public.orders
    where id = oid
    for update;

    if not found
        or o.status <> 'pending'
        or o.deleted_at is not null then
        raise exception 'El pedido no puede editarse';
    end if;

    if jsonb_typeof(cart) is distinct from 'array'
        or jsonb_array_length(cart) not between 1 and 30 then
        raise exception 'Carrito inválido';
    end if;

    for r in
        select
            (x->>'id')::uuid as id,
            sum((x->>'qty')::integer) as qty
        from jsonb_array_elements(cart) x
        group by 1
        order by 1
    loop

        if r.qty is null or r.qty not between 1 and 100 then
            raise exception 'Cantidad inválida';
        end if;

        select * into p
        from public.products
        where id = r.id
        for update;

        if not found
            or not p.active
            or p.price is null
            or p.stock < r.qty then
            raise exception 'Producto no disponible o stock insuficiente';
        end if;

        new_total := new_total + p.price * r.qty;

        new_items := new_items || jsonb_build_array(
            jsonb_build_object(
                'id', p.id,
                'name', p.name,
                'qty', r.qty,
                'price', p.price
            )
        );

    end loop;

    update public.orders
    set
        items = new_items,
        total = new_total,
        customer_name = nullif(trim(customer), ''),
        payment_method = nullif(trim(payment), ''),
        delivery_type = nullif(trim(delivery), '')
    where id = oid;
end;
$$;

-- ELIMINAR PEDIDO O ANULAR VENTA

create or replace function public.remove_order(
    oid uuid,
    restore_stock boolean,
    motive text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
    o public.orders%rowtype;
    r jsonb;
begin
    if not public.is_admin() then
        raise exception 'Sin permiso';
    end if;

    if nullif(trim(motive), '') is null then
        raise exception 'Indica el motivo';
    end if;

    select * into o
    from public.orders
    where id = oid
    for update;

    if not found or o.deleted_at is not null then
        raise exception 'Registro no disponible';
    end if;

    perform id
    from public.print_jobs
    where order_id = oid
    for update;

    if exists (
        select 1
        from public.print_jobs
        where order_id = oid
        and status in ('processing', 'uncertain')
    ) then
        raise exception
            'Verifica la impresión antes de eliminar la venta';
    end if;

    if o.status = 'paid' and restore_stock then

        perform set_config(
            'tarta.kind', 'in', true
        );

        perform set_config(
            'tarta.reason', 'Anulación de venta', true
        );

        perform set_config(
            'tarta.notes', motive, true
        );

        perform set_config(
            'tarta.order', oid::text, true
        );

        for r in
            select value
            from jsonb_array_elements(o.items)
            order by value->>'id'
        loop
            update public.products
            set stock = stock + (r->>'qty')::integer
            where id = (r->>'id')::uuid;

            if not found then
                raise exception 'Producto inexistente';
            end if;
        end loop;

    end if;

    update public.print_jobs
    set
        status = 'error',
        error = 'Operación anulada'
    where order_id = oid
    and status = 'pending';

    update public.orders
    set
        status = 'cancelled',
        deleted_at = now(),
        deleted_by = auth.uid(),
        deletion_reason = motive
    where id = oid;

end;
$$;

revoke all on function
    public.edit_order(uuid,jsonb,text,text,text)
from public;

revoke all on function
    public.remove_order(uuid,boolean,text)
from public;

grant execute on function
    public.edit_order(uuid,jsonb,text,text,text)
to authenticated;

grant execute on function
    public.remove_order(uuid,boolean,text)
to authenticated;

commit;
