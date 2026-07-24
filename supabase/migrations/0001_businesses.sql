create table businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  timezone text not null default 'America/Costa_Rica',
  reminder_hours_before int not null default 24,
  created_at timestamptz not null default now()
);

insert into businesses (name) values ('Mi Negocio');
