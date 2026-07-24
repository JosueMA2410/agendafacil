create table services (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  name text not null,
  duration_minutes int not null default 30,
  price numeric(10,2),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create index services_business_id_idx on services(business_id);
