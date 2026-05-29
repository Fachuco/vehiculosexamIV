create extension if not exists "pgcrypto";

create table if not exists public.used_vehicles (
  id uuid primary key default gen_random_uuid(),
  brand text not null,
  model text not null,
  year integer not null check (year between 1990 and 2027),
  kilometers integer not null check (kilometers >= 0),
  fuel_type text not null check (fuel_type in ('Gasolina', 'Diesel', 'Híbrido', 'Eléctrico', 'GNV')),
  transmission text not null check (transmission in ('Manual', 'Automática', 'CVT')),
  color text not null,
  image_url text,
  acquisition_cost numeric(12, 2) not null check (acquisition_cost >= 0),
  margin_rate numeric(6, 4) not null default 0.35,
  list_price numeric(12, 2) not null,
  expected_profit numeric(12, 2) not null,
  status text not null default 'available' check (status in ('available', 'reserved', 'sold')),
  notes text,
  acquired_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.vehicle_sales (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid not null references public.used_vehicles(id),
  vehicle_name text,
  buyer_name text not null,
  buyer_email text,
  acquisition_cost numeric(12, 2) not null,
  sale_price numeric(12, 2) not null check (sale_price >= 0),
  profit_amount numeric(12, 2) not null,
  margin_rate numeric(6, 4) not null,
  sold_at timestamptz not null default now()
);

create unique index if not exists used_vehicles_seed_unique
on public.used_vehicles (brand, model, year);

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

alter table public.used_vehicles enable row level security;
alter table public.vehicle_sales enable row level security;

drop policy if exists "Lectura pública de vehículos" on public.used_vehicles;
create policy "Lectura pública de vehículos"
on public.used_vehicles
for select
to anon, authenticated
using (true);

drop policy if exists "Lectura pública de ventas" on public.vehicle_sales;
create policy "Lectura pública de ventas"
on public.vehicle_sales
for select
to anon, authenticated
using (true);

drop policy if exists "Demo permite registrar vehículos" on public.used_vehicles;
create policy "Demo permite registrar vehículos"
on public.used_vehicles
for insert
to anon, authenticated
with check (true);

grant execute on function public.register_vehicle_sale(uuid, text, text, numeric) to anon, authenticated;

insert into public.used_vehicles (
  brand,
  model,
  year,
  kilometers,
  fuel_type,
  transmission,
  color,
  image_url,
  acquisition_cost,
  margin_rate,
  list_price,
  expected_profit,
  status,
  notes
)
values
  (
    'Toyota',
    'Corolla XEI',
    2019,
    68000,
    'Gasolina',
    'Automática',
    'Gris plata',
    'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80',
    10200,
    0.35,
    13770,
    3570,
    'available',
    'Historial de mantenimiento completo y carrocería sin choques estructurales.'
  ),
  (
    'Suzuki',
    'Vitara GLX',
    2021,
    41500,
    'Gasolina',
    'Manual',
    'Blanco',
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80',
    14500,
    0.35,
    19575,
    5075,
    'reserved',
    'SUV familiar con inspección mecánica aprobada.'
  )
on conflict (brand, model, year) do nothing;
