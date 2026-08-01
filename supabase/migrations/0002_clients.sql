create extension if not exists pg_trgm;

create table clients (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  full_name text not null,
  phone text,
  email text,
  notes text,
  stage text not null default 'nuevo' check (stage in ('nuevo', 'contactado', 'propuesta', 'cliente')),
  birth_date date,
  created_at timestamptz not null default now()
);

create index clients_business_id_idx on clients(business_id);
create index clients_full_name_idx on clients using gin (full_name gin_trgm_ops);
