"use client";

import { useEffect, useState } from "react";
import { fetchBusiness, updateBusiness, type Business } from "@/lib/data";

const TIMEZONES = [
  "America/Costa_Rica",
  "America/Mexico_City",
  "America/Bogota",
  "America/Lima",
  "America/Santiago",
  "America/Argentina/Buenos_Aires",
  "America/New_York",
];

export default function ConfiguracionPage() {
  const [business, setBusiness] = useState<Business | null>(null);
  const [name, setName] = useState("");
  const [timezone, setTimezone] = useState("");
  const [reminderHours, setReminderHours] = useState("24");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    (async () => {
      const b = await fetchBusiness();
      setBusiness(b);
      setName(b.name);
      setTimezone(b.timezone);
      setReminderHours(String(b.reminderHoursBefore));
    })();
  }, []);

  const save = async () => {
    if (!business) return;
    setSaving(true);
    setSaved(false);
    const updated = await updateBusiness(business.id, {
      name,
      timezone,
      reminderHoursBefore: Number(reminderHours) || 24,
    });
    setBusiness(updated);
    setSaving(false);
    setSaved(true);
  };

  if (!business) return <div style={{ opacity: 0.55, fontSize: 13 }}>Cargando…</div>;

  return (
    <div>
      <h1 style={{ marginBottom: "var(--space-5)" }}>Configuración</h1>

      <div className="flex flex-col" style={{ maxWidth: 420, gap: "var(--space-4)" }}>
        <div className="field">
          <label>Nombre del negocio</label>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div className="field">
          <label>Zona horaria</label>
          <select className="input" value={timezone} onChange={(e) => setTimezone(e.target.value)}>
            {TIMEZONES.map((tz) => (
              <option key={tz} value={tz}>{tz}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>Horas de antelación del recordatorio</label>
          <input
            className="input"
            type="number"
            min={1}
            max={72}
            value={reminderHours}
            onChange={(e) => setReminderHours(e.target.value)}
          />
        </div>

        <div className="flex items-center" style={{ gap: "var(--space-3)" }}>
          <button className="btn btn-primary" onClick={save} disabled={saving}>
            {saving ? "Guardando..." : "Guardar cambios"}
          </button>
          {saved && <span style={{ fontSize: 13, opacity: 0.6 }}>Guardado.</span>}
        </div>
      </div>
    </div>
  );
}
