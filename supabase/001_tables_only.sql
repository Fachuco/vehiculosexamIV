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
