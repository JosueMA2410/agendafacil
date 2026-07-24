"use client";

import { useState } from "react";
import { useCrm } from "@/lib/store";
import { STAGES, STAGE_META, type Stage } from "@/lib/types";
import { humanDate, pad2, toDateStr } from "@/lib/date-utils";
import { getNextAppointmentForClient } from "@/lib/derive";

const STAGE_FILTERS: { key: Stage | "all"; label: string }[] = [
  { key: "all", label: "Todos" },
  ...STAGES.map((s) => ({ key: s, label: STAGE_META[s].label })),
];

export default function ContactosPage() {
  const { contacts, events, loading, newContact, openContact } = useCrm();
  const [search, setSearch] = useState("");
  const [filterStage, setFilterStage] = useState<Stage | "all">("all");

  const now = new Date();
  const todayStr = toDateStr(now);
  const nowTime = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;

  const q = search.trim().toLowerCase();
  const filtered = contacts
    .filter((c) => filterStage === "all" || c.etapa === filterStage)
    .filter((c) => !q || c.nombre.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.telefono.includes(q));

  if (loading) return <div style={{ opacity: 0.55, fontSize: 13 }}>Cargando…</div>;

  return (
    <div>
      <div className="flex items-end justify-between" style={{ gap: "var(--space-4)", marginBottom: "var(--space-5)" }}>
        <h1 style={{ margin: 0 }}>Contactos</h1>
        <button className="btn btn-primary" onClick={newContact}>
          <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="10" y1="3" x2="10" y2="17" />
            <line x1="3" y1="10" x2="17" y2="10" />
          </svg>
          Nuevo contacto
        </button>
      </div>

      <div className="flex items-center flex-wrap" style={{ gap: "var(--space-4)", marginBottom: "var(--space-5)" }}>
        <div className="relative flex-1" style={{ minWidth: 220, maxWidth: 320 }}>
          <svg
            width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"
            style={{ position: "absolute", left: 9, top: "50%", transform: "translateY(-50%)", opacity: 0.5 }}
          >
            <circle cx="8.5" cy="8.5" r="6" />
            <line x1="13" y1="13" x2="18" y2="18" />
          </svg>
          <input
            className="input"
            style={{ paddingLeft: 32 }}
            placeholder="Buscar por nombre, email o teléfono"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="seg">
          {STAGE_FILTERS.map((f) => (
            <label className="seg-opt" key={f.key}>
              <input type="radio" name="stagefilter" checked={filterStage === f.key} onChange={() => setFilterStage(f.key)} />
              {f.label}
            </label>
          ))}
        </div>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Teléfono</th>
            <th>Email</th>
            <th>Próxima cita</th>
            <th>Etapa</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((c) => {
            const next = getNextAppointmentForClient(c.id, events, todayStr, nowTime);
            return (
              <tr key={c.id} className="cursor-pointer" onClick={() => openContact(c.id)}>
                <td style={{ fontWeight: 600 }}>{c.nombre}</td>
                <td>{c.telefono}</td>
                <td>{c.email}</td>
                <td>{next ? `${humanDate(next.date)}, ${next.time}` : "—"}</td>
                <td><span className={`tag ${STAGE_META[c.etapa].tagClass}`}>{STAGE_META[c.etapa].label}</span></td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {filtered.length === 0 && (
        <div style={{ padding: "var(--space-6) 0", fontSize: 13, opacity: 0.55, textAlign: "center" }}>
          No se encontraron contactos.
        </div>
      )}
    </div>
  );
}
