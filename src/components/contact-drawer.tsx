"use client";

import { useCrm } from "@/lib/store";
import { computeAge, initials } from "@/lib/date-utils";
import type { Stage } from "@/lib/types";

export function ContactDrawer() {
  const { contacts, selectedContactId, closeDrawer, deleteSelected, updateSelField } = useCrm();
  const contact = contacts.find((c) => c.id === selectedContactId);
  if (!contact) return null;

  const age = computeAge(contact.fechaNacimiento);
  const edadLabel = age != null ? `${age} años` : "Fecha de nacimiento no registrada";

  return (
    <>
      <div
        className="fixed inset-0"
        style={{ background: "color-mix(in srgb, #000000 55%, transparent)", zIndex: 20 }}
        onClick={closeDrawer}
      />
      <div
        className="fixed top-0 right-0 bottom-0 flex flex-col w-full sm:w-[400px]"
        style={{
          background: "var(--color-bg)",
          borderLeft: "2px solid var(--color-divider)",
          boxShadow: "var(--shadow-lg)",
          zIndex: 21,
          animation: "drawerIn 0.18s ease-out",
        }}
      >
        <div
          className="flex items-center"
          style={{ gap: "var(--space-3)", padding: "var(--space-4)", borderBottom: "2px solid var(--color-divider)" }}
        >
          <div
            className="flex items-center justify-center flex-none"
            style={{ width: 40, height: 40, borderRadius: 11, background: "var(--color-accent)", color: "var(--color-ink)", fontFamily: "var(--font-heading)", fontWeight: 800 }}
          >
            {initials(contact.nombre)}
          </div>
          <div className="flex-1 min-w-0">
            <div style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: 16 }}>{contact.nombre}</div>
            <div style={{ fontSize: 12, opacity: 0.6 }}>{edadLabel}</div>
          </div>
          <button className="btn btn-icon btn-secondary" onClick={closeDrawer} aria-label="Cerrar">
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="3" x2="17" y2="17" />
              <line x1="17" y1="3" x2="3" y2="17" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto flex flex-col" style={{ padding: "var(--space-4)", gap: "var(--space-4)" }}>
          <div className="field">
            <label>Nombre</label>
            <input className="input" value={contact.nombre} onChange={(e) => updateSelField("nombre", e.target.value)} />
          </div>
          <div className="field">
            <label>Etapa</label>
            <select className="input" value={contact.etapa} onChange={(e) => updateSelField("etapa", e.target.value as Stage)}>
              <option value="nuevo">Nuevo</option>
              <option value="contactado">Contactado</option>
              <option value="propuesta">Propuesta</option>
              <option value="cliente">Cliente</option>
            </select>
          </div>
          <div className="field">
            <label>Teléfono</label>
            <input className="input" value={contact.telefono} onChange={(e) => updateSelField("telefono", e.target.value)} />
          </div>
          <div className="field">
            <label>Email</label>
            <input className="input" value={contact.email} onChange={(e) => updateSelField("email", e.target.value)} />
          </div>
          <div className="field">
            <label>Fecha de nacimiento</label>
            <input className="input" type="date" value={contact.fechaNacimiento} onChange={(e) => updateSelField("fechaNacimiento", e.target.value)} />
          </div>
          <div className="field">
            <label>Notas</label>
            <textarea className="input" rows={4} value={contact.notas} onChange={(e) => updateSelField("notas", e.target.value)} />
          </div>
        </div>

        <div className="flex justify-between" style={{ padding: "var(--space-4)", borderTop: "2px solid var(--color-divider)" }}>
          <button className="btn btn-ghost" onClick={deleteSelected}>Eliminar contacto</button>
          <button className="btn btn-secondary" onClick={closeDrawer}>Cerrar</button>
        </div>
      </div>
    </>
  );
}
