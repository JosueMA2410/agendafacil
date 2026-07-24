"use client";

import { useCrm } from "@/lib/store";
import { STAGES, STAGE_META } from "@/lib/types";
import { pad2, toDateStr } from "@/lib/date-utils";
import { getUpcomingEvents } from "@/lib/derive";

export default function DashboardPage() {
  const { contacts, services, events, loading, newContact, openEditEvent } = useCrm();

  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Buenos días" : hour < 19 ? "Buenas tardes" : "Buenas noches";
  const todayLabel = now.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
  const todayStr = toDateStr(now);
  const nowTime = `${pad2(hour)}:${pad2(now.getMinutes())}`;

  const upcoming = getUpcomingEvents(events, contacts, services, todayStr, nowTime).slice(0, 5);

  const realMonday = new Date(now);
  realMonday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const realSunday = new Date(realMonday);
  realSunday.setDate(realMonday.getDate() + 6);
  const rmStr = toDateStr(realMonday);
  const rsStr = toDateStr(realSunday);

  const statCitasSemana = events.filter((ev) => ev.date >= rmStr && ev.date <= rsStr).length;
  const statNuevos = contacts.filter((c) => c.etapa === "nuevo").length;
  const statClientes = contacts.filter((c) => c.etapa === "cliente").length;
  const totalContacts = contacts.length;

  const pipelineSummary = STAGES.map((key) => {
    const count = contacts.filter((c) => c.etapa === key).length;
    return { key, label: STAGE_META[key].label, count, pct: totalContacts ? Math.round((count / totalContacts) * 100) : 0 };
  });

  if (loading) return <div style={{ opacity: 0.55, fontSize: 13 }}>Cargando…</div>;

  return (
    <div>
      <div className="flex items-end justify-between" style={{ gap: "var(--space-4)", marginBottom: "var(--space-6)" }}>
        <div>
          <h1 style={{ marginBottom: 2, textTransform: "capitalize" }}>{greeting}</h1>
          <div style={{ fontSize: 13, opacity: 0.6, textTransform: "capitalize" }}>{todayLabel}</div>
        </div>
        <button className="btn btn-primary" onClick={newContact}>
          <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="10" y1="3" x2="10" y2="17" />
            <line x1="3" y1="10" x2="17" y2="10" />
          </svg>
          Nuevo contacto
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4" style={{ gap: "var(--space-4)", marginBottom: "var(--space-6)" }}>
        <div className="card">
          <div className="card-kicker">Contactos</div>
          <div className="card-title" style={{ fontSize: 30 }}>{totalContacts}</div>
          <div className="card-body">en tu cartera</div>
        </div>
        <div className="card">
          <div className="card-kicker">Citas esta semana</div>
          <div className="card-title" style={{ fontSize: 30 }}>{statCitasSemana}</div>
          <div className="card-body">programadas</div>
        </div>
        <div className="card">
          <div className="card-kicker">Nuevos leads</div>
          <div className="card-title" style={{ fontSize: 30 }}>{statNuevos}</div>
          <div className="card-body">por contactar</div>
        </div>
        <div className="card">
          <div className="card-kicker">Clientes activos</div>
          <div className="card-title" style={{ fontSize: 30 }}>{statClientes}</div>
          <div className="card-body">con contrato</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr]" style={{ gap: "var(--space-6)" }}>
        <div>
          <h3 style={{ marginBottom: "var(--space-3)" }}>Próximas citas</h3>
          <div className="flex flex-col">
            {upcoming.map((ev) => (
              <div
                key={ev.id}
                className="flex items-center cursor-pointer"
                style={{ gap: "var(--space-3)", padding: "var(--space-3) 0", borderBottom: "1px solid var(--color-divider)" }}
                onClick={() => openEditEvent(ev)}
              >
                <div className="flex-none text-center" style={{ width: 52 }}>
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: 15 }}>{ev.dayNum}</div>
                  <div style={{ fontSize: 10, textTransform: "uppercase", opacity: 0.55 }}>{ev.monthShort}</div>
                </div>
                <div className="flex-1 min-w-0">
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{ev.title}</div>
                  <div style={{ fontSize: 12, opacity: 0.6 }}>{ev.time} · {ev.contactName}</div>
                </div>
              </div>
            ))}
            {upcoming.length === 0 && (
              <div style={{ padding: "var(--space-4) 0", fontSize: 13, opacity: 0.55 }}>No hay citas próximas.</div>
            )}
          </div>
        </div>
        <div>
          <h3 style={{ marginBottom: "var(--space-3)" }}>Pipeline</h3>
          <div className="flex flex-col" style={{ gap: "var(--space-3)" }}>
            {pipelineSummary.map((p) => (
              <div key={p.key}>
                <div className="flex justify-between" style={{ fontSize: 13, marginBottom: 4 }}>
                  <span>{p.label}</span>
                  <span style={{ fontWeight: 600 }}>{p.count}</span>
                </div>
                <div style={{ height: 6, background: "var(--color-surface)" }}>
                  <div style={{ height: 6, background: "var(--color-accent)", width: `${p.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
