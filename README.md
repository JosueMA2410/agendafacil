# AgendaFácil

App de agenda de citas y base de datos de clientes para negocios basados en citas (clínicas
odontológicas, fotógrafos, etc.). Uso interno de un solo negocio, con recordatorios automáticos
por email antes de cada cita.

Ver la spec completa en `docs/specs/2026-07-23-agendafacil.md` y el plan de implementación en
`docs/plans/2026-07-23-agendafacil-mvp.md` del template madre.

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- Supabase (Postgres + Auth + RLS + Edge Functions)
- Resend (email transaccional)
- Diseño visual propio ("Modernist Dark": Archivo, fondo oscuro, acentos pastel mint/coral/amarillo/lavanda, esquinas redondeadas) — ver `src/app/globals.css`

## Cómo correr el proyecto

```bash
npm install
cp .env.example .env.local   # completar con las credenciales del proyecto Supabase
npm run dev
```

Abrir `http://localhost:3000` — redirige a `/login`. El usuario se crea manualmente desde
Supabase Dashboard → Authentication → Users → Add user (no hay self-signup público, es MVP de
uso interno).

## Variables de entorno

Ver `.env.example`. Las de `NEXT_PUBLIC_*` y `SUPABASE_SERVICE_ROLE_KEY` van en `.env.local`
(nunca se commitea). Las de la Edge Function (`RESEND_API_KEY`, `REMINDER_FROM_EMAIL`) se
configuran del lado de Supabase con:

```bash
npx supabase secrets set RESEND_API_KEY=<key> REMINDER_FROM_EMAIL=<email>
```

## Base de datos

Migraciones en `supabase/migrations/` (numeradas, se aplican en orden). Para aplicar cambios a
un proyecto Supabase ya vinculado:

```bash
npx supabase link --project-ref <project-ref>
npx supabase db push
```

Tablas: `businesses` (config, una sola fila), `clients`, `services`, `appointments`,
`reminder_logs`. RLS: cualquier usuario autenticado puede leer/escribir todo excepto
`reminder_logs`, que solo la gestiona la Edge Function vía `service_role` — **no** modificar
`reminder_logs` desde el cliente.

## Recordatorios automáticos

La Edge Function `supabase/functions/send-reminders` revisa cada hora las citas `scheduled`
dentro de la ventana configurada en Configuración (`reminder_hours_before`, default 24h), envía
un email por Resend y registra en `reminder_logs` para no duplicar envíos.

- Desplegar cambios: `npx supabase functions deploy send-reminders`
- Programada en Supabase Dashboard → Integrations → Cron Jobs (requiere extensiones `pg_cron` y
  `pg_net` activas en Database → Extensions), llamando la función cada hora con header
  `Authorization: Bearer <service_role/secret key>`.
- Invocar manualmente para probar:
  ```bash
  curl -X POST "https://<project-ref>.supabase.co/functions/v1/send-reminders" \
    -H "Authorization: Bearer <service_role/secret key>" \
    -H "apikey: <anon key>"
  ```

## Notas técnicas

- Next.js 16 usa el archivo `src/proxy.ts` (no `middleware.ts`) para el middleware de sesión —
  convención nueva de esta versión.
- `node_modules` y `.next` viven en el disco externo del proyecto; si aparecen errores raros de
  build o "command not found: next", puede ser corrupción por el filesystem exFAT del disco —
  reinstalar `node_modules` suele arreglarlo.
