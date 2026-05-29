create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $fn$
begin
  new.updated_at = now();
  return new;
end;
$fn$;

drop trigger if exists set_used_vehicles_updated_at on public.used_vehicles;

create trigger set_used_vehicles_updated_at
before update on public.used_vehicles
for each row
execute function public.set_updated_at();

create or replace function public.register_vehicle_sale(
  p_vehicle_id uuid,
  p_buyer_name text,
  p_buyer_email text,
  p_sale_price numeric
)
returns public.vehicle_sales
language plpgsql
security definer
set search_path = public
as $fn$
declare
  v_vehicle public.used_vehicles%rowtype;
  v_sale public.vehicle_sales%rowtype;
begin
  select *
  into v_vehicle
  from public.used_vehicles
  where id = p_vehicle_id
  for update;

  if not found then
    raise exception 'Vehículo no encontrado';
  end if;

  if v_vehicle.status = 'sold' then
    raise exception 'El vehículo ya fue vendido';
  end if;

  insert into public.vehicle_sales (
    vehicle_id,
    vehicle_name,
    buyer_name,
    buyer_email,
    acquisition_cost,
    sale_price,
    profit_amount,
    margin_rate
  )
  values (
    v_vehicle.id,
    concat(v_vehicle.brand, ' ', v_vehicle.model, ' ', v_vehicle.year),
    trim(p_buyer_name),
    nullif(trim(coalesce(p_buyer_email, '')), ''),
    v_vehicle.acquisition_cost,
    p_sale_price,
    round(p_sale_price - v_vehicle.acquisition_cost, 2),
    round((p_sale_price - v_vehicle.acquisition_cost) / nullif(v_vehicle.acquisition_cost, 0), 4)
  )
  returning * into v_sale;

  update public.used_vehicles
  set status = 'sold'
  where id = v_vehicle.id;

  return v_sale;
end;
$fn$;

grant execute on function public.register_vehicle_sale(uuid, text, text, numeric) to anon, authenticated;
