create extension if not exists "pgcrypto";

create table if not exists public.freight_records (
  id text primary key default gen_random_uuid()::text,
  date date,
  partner_code text,
  partner_name text not null,
  invoice_number text not null,
  company text,
  carrier text not null,
  direction text not null,
  invoice_value numeric(14, 2),
  quote_value numeric(14, 2),
  quote_number text,
  fob_freight_included text,
  weight numeric(14, 3),
  volumes numeric(14, 3),
  quote_owner text,
  pickup_date date,
  pickup_status text,
  delivery_forecast date,
  delivery_date date,
  result text,
  delivery_status text,
  delay_days integer default 0,
  cte_number text,
  cte_value numeric(14, 2),
  conference_status text default 'Pendente',
  conference_percent numeric(8, 2),
  difference_value numeric(14, 2),
  divergence_resolved text default 'Nao',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by text,
  updated_by text
);

create table if not exists public.demo_users (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  email text not null unique,
  role text not null check (role in ('read', 'write', 'power')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists freight_records_date_idx on public.freight_records (date desc);
create index if not exists freight_records_invoice_idx on public.freight_records (invoice_number);
create index if not exists freight_records_carrier_idx on public.freight_records (carrier);
create index if not exists freight_records_conference_idx on public.freight_records (conference_status);
create index if not exists freight_records_delivery_idx on public.freight_records (delivery_status);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_freight_records_updated_at on public.freight_records;
create trigger set_freight_records_updated_at
before update on public.freight_records
for each row execute function public.set_updated_at();
