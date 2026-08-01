"use client";

import { useState } from "react";
import { useCrm } from "@/lib/store";
import { STAGES, STAGE_META, type Stage } from "@/lib/types";
import { humanDate, pad2, toDateStr } from "@/lib/date-utils";
import { getNextAppointmentForClient } from "@/lib/derive";

export default function PipelinePage() {
  const { contacts, events, loading, openContact, setContactStage } = useCrm();
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<Stage | null>(null);

  const now = new Date();
  const todayStr = toDateStr(now);
  const nowTime = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;

  if (loading) return <div style={{ opacity: 0.55, fontSize: 13 }}>Cargando…</div>;

  return (
    <div>
      <h1 style={{ marginBottom: "var(--space-5)" }}>Pipeline</h1>
      <div className="flex items-start" style={{ gap: "var(--space-4)" }}>
        {STAGES.map((stage) => {
          const items = contacts.filter((c) => c.etapa === stage);
          return (
            <div
              key={stage}
              style={{
                flex: 1,
                minWidth: 240,
                background: "var(--color-surface)",
                padding: 12,
                borderRadius: "var(--radius-lg)",
                outline: dragOverStage === stage ? "2px dashed var(--color-accent)" : "2px solid transparent",
                outlineOffset: -2,
              }}
              onDragOver={(e) => {
                e.preventDefault();
                if (dragOverStage !== stage) setDragOverStage(stage);
              }}
              onDrop={(e) => {
                e.preventDefault();
                if (draggingId != null) setContactStage(draggingId, stage);
                setDraggingId(null);
                setDragOverStage(null);
              }}
            >
              <div
                className="flex justify-between items-baseline"
                style={{ marginBottom: "var(--space-3)", paddingBottom: "var(--space-2)", borderBottom: "2px solid var(--color-divider)" }}
              >
                <span style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                  {STAGE_META[stage].label}
                </span>
                <span style={{ fontSize: 12, opacity: 0.55 }}>{items.length}</span>
              </div>
              <div className="flex flex-col" style={{ gap: "var(--space-3)", minHeight: 60 }}>
                {items.map((c) => {
                  const next = getNextAppointmentForClient(c.id, events, todayStr, nowTime);
                  return (
                    <div
                      key={c.id}
                      className="card elev-sm"
                      draggable
                      onDragStart={(e) => {
                        setDraggingId(c.id);
                        e.dataTransfer.effectAllowed = "move";
                      }}
                      onClick={() => openContact(c.id)}
                      style={{ cursor: "grab" }}
                    >
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{c.nombre}</div>
                      <div style={{ fontSize: 12, opacity: 0.6 }}>{c.telefono}</div>
                      <div style={{ fontSize: 11.5, opacity: 0.55 }}>
                        {next ? `${humanDate(next.date)}, ${next.time}` : "—"}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
