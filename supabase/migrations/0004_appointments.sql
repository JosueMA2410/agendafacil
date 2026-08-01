create type appointment_status as enum ('scheduled', 'completed', 'cancelled', 'no_show');

create table appointments (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  client_id uuid not null references clients(id) on delete cascade,
  service_id uuid references services(id) on delete set null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status appointment_status not null default 'scheduled',
  notes text,
  created_at timestamptz not null default now(),
  constraint ends_after_starts check (ends_at > starts_at)
);

create index appointments_business_id_idx on appointments(business_id);
create index appointments_starts_at_idx on appointments(starts_at);
create index appointments_client_id_idx on appointments(client_id);
