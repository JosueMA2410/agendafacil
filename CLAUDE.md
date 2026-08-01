@AGENTS.md

# AgendaFácil

Subproyecto del template madre (`../../CLAUDE.md`) — hereda sus reglas de seguridad, git y
calidad. Este archivo solo agrega lo específico de AgendaFácil.

## Qué es

Agenda de citas + base de datos de clientes para un solo negocio (clínicas odontológicas,
fotógrafos, etc.). Ver spec en `../../docs/specs/2026-07-23-agendafacil.md` y plan en
`../../docs/plans/2026-07-23-agendafacil-mvp.md`.

## Stack y estructura

Next.js 16 (App Router) + Supabase + Tailwind v4. Ver `README.md` para cómo correrlo y
`src/lib/data.ts` para toda la capa de acceso a datos (mapea columnas en inglés de Supabase a
campos en español que usa la UI).

## Reglas específicas de este proyecto

- **`src/proxy.ts`, no `middleware.ts`** — Next.js 16 renombró la convención. No revertir.
- **`reminder_logs` nunca se escribe desde el cliente** — solo la Edge Function
  `send-reminders` (vía `service_role`) la toca. La RLS de esa tabla ya lo fuerza.
- **`appointments.client_id` es obligatorio** — toda cita debe tener un cliente asociado (no
  hay "eventos internos" sin cliente, a diferencia del diseño Modernist original importado).
- **`node_modules` y `.next` en disco externo (exFAT)** — si `next` deja de encontrarse o el
  build falla raro, sospechar de corrupción del filesystem antes que del código. Ver nota en
  README.
- **Antes de tocar Supabase en producción**: este proyecto comparte el mismo proyecto Supabase
  (`kuexgdbvacazeeoqmvwv`) que Momentum AI CRM — decisión explícita del founder (2026-07-24), no
  un error. Verificar nombres de tabla nuevos contra `src/lib/database.types.ts` (regenerar con
  `npx supabase gen types typescript --linked`) antes de crear migraciones, para evitar choques.

## Diseño visual

Basado en el sistema "Modernist" importado de Claude Design (proyecto
`84bf4d61-4435-4f83-913c-2192985b056a`, archivo `CRM.dc.html`), reskineado en 2026-07-30 a una
variante oscura ("Modernist Dark": fondo casi negro, esquinas redondeadas, acentos pastel
mint/coral/amarillo/lavanda) inspirada en una referencia visual del founder. Tokens y clases
portadas a CSS plano en `src/app/globals.css` (sin shadcn/ui — este proyecto usa clases custom
`.btn`, `.card`, `.tag`, `.table`, `.dialog`, `.field`, `.input`, `.seg` en vez de componentes de
shadcn). Logo/favicon en `src/app/{favicon.ico,icon.svg,apple-icon.png}`.
