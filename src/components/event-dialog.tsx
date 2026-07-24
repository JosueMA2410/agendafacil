"use client";

import { useCrm } from "@/lib/store";

export function EventDialog() {
  const { dialogMode, dialogDraft, contacts, services, closeDialog, updateDialogField, saveDialog, deleteDialogEvent } = useCrm();
  if (!dialogMode || !dialogDraft) return null;

  const canSave = dialogDraft.contactId !== "";

  return (
    <div className="dialog-backdrop" onClick={closeDialog}>
      <div className="dialog" onClick={(e) => e.stopPropagation()} style={{ animation: "dialogIn 0.15s ease-out" }}>
        <div className="dialog-title">{dialogMode === "edit" ? "Editar cita" : "Nueva cita"}</div>

        <div className="field">
          <label>Cliente</label>
          <select
            className="input"
            value={dialogDraft.contactId}
            onChange={(e) => updateDialogField("contactId", e.target.value)}
          >
            <option value="">Selecciona un cliente</option>
            {contacts.map((c) => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>Servicio</label>
          <select
            className="input"
            value={dialogDraft.serviceId}
            onChange={(e) => updateDialogField("serviceId", e.target.value)}
          >
            <option value="">Sin servicio (60 min por defecto)</option>
            {services.filter((s) => s.activo).map((s) => (
              <option key={s.id} value={s.id}>{s.nombre} ({s.duracionMinutos} min)</option>
            ))}
          </select>
        </div>

        <div className="flex" style={{ gap: "var(--space-3)" }}>
          <div className="field flex-1">
            <label>Fecha</label>
            <input className="input" type="date" value={dialogDraft.date} onChange={(e) => updateDialogField("date", e.target.value)} />
          </div>
          <div className="field flex-1">
            <label>Hora</label>
            <input className="input" type="time" value={dialogDraft.time} onChange={(e) => updateDialogField("time", e.target.value)} />
          </div>
        </div>

        <div className="field">
          <label>Notas</label>
          <textarea className="input" rows={3} value={dialogDraft.notes} onChange={(e) => updateDialogField("notes", e.target.value)} />
        </div>

        <div className="dialog-actions">
          {dialogMode === "edit" && (
            <button className="btn btn-ghost" onClick={deleteDialogEvent} style={{ marginRight: "auto" }}>Eliminar</button>
          )}
          <button className="btn btn-secondary" onClick={closeDialog}>Cancelar</button>
          <button className="btn btn-primary" onClick={saveDialog} disabled={!canSave}>Guardar</button>
        </div>
      </div>
    </div>
  );
}
