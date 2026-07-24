"use client";

import { useCrm } from "@/lib/store";

export function EventDialog() {
  const { dialogMode, dialogDraft, contacts, closeDialog, updateDialogField, saveDialog, deleteDialogEvent } = useCrm();
  if (!dialogMode || !dialogDraft) return null;

  return (
    <div className="dialog-backdrop" onClick={closeDialog}>
      <div className="dialog" onClick={(e) => e.stopPropagation()} style={{ animation: "dialogIn 0.15s ease-out" }}>
        <div className="dialog-title">{dialogMode === "edit" ? "Editar evento" : "Nuevo evento"}</div>

        <div className="field">
          <label>Título</label>
          <input className="input" value={dialogDraft.title} onChange={(e) => updateDialogField("title", e.target.value)} />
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
          <label>Contacto</label>
          <select
            className="input"
            value={dialogDraft.contactId}
            onChange={(e) => updateDialogField("contactId", e.target.value === "" ? "" : Number(e.target.value))}
          >
            <option value="">Sin contacto</option>
            {contacts.map((c) => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>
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
          <button className="btn btn-primary" onClick={saveDialog}>Guardar</button>
        </div>
      </div>
    </div>
  );
}
