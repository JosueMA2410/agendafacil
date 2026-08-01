create type reminder_status as enum ('sent', 'failed');

create table reminder_logs (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid not null references appointments(id) on delete cascade,
  sent_at timestamptz not null default now(),
  channel text not null default 'email',
  status reminder_status not null
);

create unique index reminder_logs_appointment_sent_idx on reminder_logs(appointment_id) where status = 'sent';
