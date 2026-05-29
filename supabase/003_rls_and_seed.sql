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
