"use client";

import { useState } from "react";
import { useCrm } from "@/lib/store";
import type { Service } from "@/lib/types";

interface ServiceFormState {
  id: string | null;
  nombre: string;
  duracionMinutos: string;
  precio: string;
}

const EMPTY_FORM: ServiceFormState = { id: null, nombre: "", duracionMinutos: "30", precio: "" };

export default function ServiciosPage() {
  const { services, loading, createService, editService, removeService } = useCrm();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<ServiceFormState>(EMPTY_FORM);

  const openNew = () => {
    setForm(EMPTY_FORM);
    setOpen(true);
  };

  const openEdit = (s: Service) => {
    setForm({ id: s.id, nombre: s.nombre, duracionMinutos: String(s.duracionMinutos), precio: s.precio != null ? String(s.precio) : "" });
    setOpen(true);
  };

  const save = async () => {
    if (!form.nombre.trim()) return;
    const input = {
      nombre: form.nombre,
      duracionMinutos: Number(form.duracionMinutos) || 30,
      precio: form.precio.trim() === "" ? null : Number(form.precio),
    };
    if (form.id) {
      await editService(form.id, input);
    } else {
      await createService(input);
    }
    setOpen(false);
  };

  const toggleActive = (s: Service) => editService(s.id, { activo: !s.activo });

  const remove = (s: Service) => {
    if (window.confirm(`¿Eliminar el servicio "${s.nombre}"? Esta acción no se puede deshacer.`)) {
      removeService(s.id);
    }
  };

  if (loading) return <div style={{ opacity: 0.55, fontSize: 13 }}>Cargando…</div>;

  return (
    <div>
      <div className="flex items-end justify-between" style={{ gap: "var(--space-4)", marginBottom: "var(--space-5)" }}>
        <h1 style={{ margin: 0 }}>Servicios</h1>
        <button className="btn btn-primary" onClick={openNew}>
          <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="10" y1="3" x2="10" y2="17" />
            <line x1="3" y1="10" x2="17" y2="10" />
          </svg>
          Nuevo servicio
        </button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Duración</th>
            <th>Precio</th>
            <th>Estado</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {services.map((s) => (
            <tr key={s.id}>
              <td style={{ fontWeight: 600 }}>{s.nombre}</td>
              <td>{s.duracionMinutos} min</td>
              <td>{s.precio != null ? `₡${s.precio.toLocaleString("es-CR")}` : "—"}</td>
              <td>
                <span className={`tag ${s.activo ? "tag-accent" : "tag-neutral"}`}>{s.activo ? "Activo" : "Inactivo"}</span>
              </td>
              <td className="flex" style={{ gap: "var(--space-2)" }}>
                <button className="btn btn-secondary" style={{ fontSize: 12, padding: "4px 10px" }} onClick={() => openEdit(s)}>Editar</button>
                <button className="btn btn-secondary" style={{ fontSize: 12, padding: "4px 10px" }} onClick={() => toggleActive(s)}>
                  {s.activo ? "Desactivar" : "Activar"}
                </button>
                <button
                  className="btn btn-secondary"
                  style={{ fontSize: 12, padding: "4px 10px", color: "var(--color-accent-2)" }}
                  onClick={() => remove(s)}
                  title="Eliminar servicio"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {services.length === 0 && (
        <div style={{ padding: "var(--space-6) 0", fontSize: 13, opacity: 0.55, textAlign: "center" }}>
          Todavía no hay servicios. Crea el primero.
        </div>
      )}

      {open && (
        <div className="dialog-backdrop" onClick={() => setOpen(false)}>
          <div className="dialog" onClick={(e) => e.stopPropagation()} style={{ animation: "dialogIn 0.15s ease-out" }}>
            <div className="dialog-title">{form.id ? "Editar servicio" : "Nuevo servicio"}</div>
            <div className="field">
              <label>Nombre</label>
              <input className="input" value={form.nombre} onChange={(e) => setForm((f) => ({ ...f, nombre: e.target.value }))} />
            </div>
            <div className="flex" style={{ gap: "var(--space-3)" }}>
              <div className="field flex-1">
                <label>Duración (min)</label>
                <input className="input" type="number" min={5} step={5} value={form.duracionMinutos} onChange={(e) => setForm((f) => ({ ...f, duracionMinutos: e.target.value }))} />
              </div>
              <div className="field flex-1">
                <label>Precio (₡)</label>
                <input className="input" type="number" min={0} value={form.precio} onChange={(e) => setForm((f) => ({ ...f, precio: e.target.value }))} />
              </div>
            </div>
            <div className="dialog-actions">
              <button className="btn btn-secondary" onClick={() => setOpen(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={save}>Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
