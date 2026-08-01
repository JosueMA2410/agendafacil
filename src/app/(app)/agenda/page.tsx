"use client";

import { useState } from "react";
import { useCrm } from "@/lib/store";
import { WD_SHORT, addDays, humanDate, mondayOf, pad2, toDateStr } from "@/lib/date-utils";
import { augmentEvent, getUpcomingEvents } from "@/lib/derive";

export default function AgendaPage() {
  const { contacts, services, events, loading, openNewEvent, openEditEvent } = useCrm();
  const [viewMode, setViewMode] = useState<"semana" | "mes">("mes");
  const [weekOffset, setWeekOffset] = useState(0);
  const [monthOffset, setMonthOffset] = useState(0);

  const now = new Date();
  const todayStr = toDateStr(now);
  const nowTime = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;

  const monday = addDays(mondayOf(now), weekOffset * 7);
  const sunday = addDays(monday, 6);
  const weekDays = Array.from({ length: 7 }).map((_, i) => {
    const date = addDays(monday, i);
    const dateStr = toDateStr(date);
    const isToday = dateStr === todayStr;
    const dayEvents = events
      .filter((ev) => ev.date === dateStr)
      .sort((a, b) => a.time.localeCompare(b.time))
      .map((ev) => augmentEvent(ev, contacts, services));
    return { dateStr, short: WD_SHORT[i], dayNum: date.getDate(), isToday, events: dayEvents };
  });
  const weekRangeLabel = `${humanDate(toDateStr(monday))} – ${humanDate(toDateStr(sunday))}`;

  const firstOfMonth = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
  const daysInMonth = new Date(firstOfMonth.getFullYear(), firstOfMonth.getMonth() + 1, 0).getDate();
  const leadingBlanks = (firstOfMonth.getDay() + 6) % 7;
  const gridStart = addDays(firstOfMonth, -leadingBlanks);
  const totalCells = Math.ceil((leadingBlanks + daysInMonth) / 7) * 7;
  const monthCells = Array.from({ length: totalCells }).map((_, i) => {
    const date = addDays(gridStart, i);
    const dateStr = toDateStr(date);
    const dayEvents = events
      .filter((ev) => ev.date === dateStr)
      .sort((a, b) => a.time.localeCompare(b.time))
      .map((ev) => augmentEvent(ev, contacts, services));
    return {
      dateStr,
      dayNum: date.getDate(),
      isToday: dateStr === todayStr,
      isCurrentMonth: date.getMonth() === firstOfMonth.getMonth(),
      events: dayEvents,
    };
  });
  const monthLabelRaw = firstOfMonth.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
  const monthLabel = monthLabelRaw.charAt(0).toUpperCase() + monthLabelRaw.slice(1);

  const upcoming = getUpcomingEvents(events, contacts, services, todayStr, nowTime).slice(0, 6);

  if (loading) return <div style={{ opacity: 0.55, fontSize: 13 }}>Cargando…</div>;

  return (
    <div>
      <div className="flex items-end justify-between flex-wrap" style={{ gap: "var(--space-4)", marginBottom: "var(--space-5)" }}>
        <div>
          <h1 style={{ marginBottom: 2 }}>Agenda</h1>
          <div style={{ fontSize: 13, opacity: 0.6, textTransform: viewMode === "mes" ? "capitalize" : "none" }}>
            {viewMode === "mes" ? monthLabel : weekRangeLabel}
          </div>
        </div>
        <div className="flex items-center flex-wrap" style={{ gap: "var(--space-2)" }}>
          <div className="seg">
            <label className="seg-opt">
              <input type="radio" name="agendaview" checked={viewMode === "semana"} onChange={() => setViewMode("semana")} />
              Semana
            </label>
            <label className="seg-opt">
              <input type="radio" name="agendaview" checked={viewMode === "mes"} onChange={() => setViewMode("mes")} />
              Mes
            </label>
          </div>
          <button
            className="btn btn-secondary btn-icon"
            onClick={() => (viewMode === "mes" ? setMonthOffset((m) => m - 1) : setWeekOffset((w) => w - 1))}
            aria-label="Anterior"
          >
            <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="12,4 6,10 12,16" /></svg>
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => {
              setWeekOffset(0);
              setMonthOffset(0);
            }}
          >
            Hoy
          </button>
          <button
            className="btn btn-secondary btn-icon"
            onClick={() => (viewMode === "mes" ? setMonthOffset((m) => m + 1) : setWeekOffset((w) => w + 1))}
            aria-label="Siguiente"
          >
            <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="8,4 14,10 8,16" /></svg>
          </button>
          <button className="btn btn-primary" onClick={() => openNewEvent(toDateStr(new Date()))}>
            <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="10" y1="3" x2="10" y2="17" />
              <line x1="3" y1="10" x2="17" y2="10" />
            </svg>
            Nuevo evento
          </button>
        </div>
      </div>

      <div className="flex items-start" style={{ gap: "var(--space-4)" }}>
        {viewMode === "semana" ? (
          <div className="flex-1 grid grid-cols-7" style={{ gap: "var(--space-2)" }}>
            {weekDays.map((day) => (
              <div
                key={day.dateStr}
                style={{ background: "var(--color-surface)", borderRadius: "var(--radius-md)", padding: 10, display: "flex", flexDirection: "column", gap: 8, minHeight: 180 }}
              >
                <div style={{ borderBottom: day.isToday ? "2px solid var(--color-accent)" : "2px solid var(--color-divider)", paddingBottom: 6, marginBottom: 2 }}>
                  <div style={{ fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.05em", opacity: 0.6 }}>{day.short}</div>
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: 17 }}>{day.dayNum}</div>
                </div>
                <div className="flex flex-col" style={{ gap: 5, minHeight: 40 }}>
                  {day.events.map((ev) => (
                    <div
                      key={ev.id}
                      style={{ background: "var(--color-bg)", borderRadius: "var(--radius-sm)", borderLeft: "3px solid var(--color-accent)", padding: "5px 7px", fontSize: 11.5, cursor: "pointer" }}
                      onClick={() => openEditEvent(ev)}
                    >
                      <div style={{ fontWeight: 600 }}>{ev.time}</div>
                      <div style={{ opacity: 0.75 }}>{ev.title}</div>
                    </div>
                  ))}
                </div>
                <button
                  className="btn btn-ghost"
                  style={{ fontSize: 11, padding: "4px 0", justifyContent: "flex-start" }}
                  onClick={() => openNewEvent(day.dateStr)}
                >
                  + evento
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex-1">
            <div className="grid grid-cols-7" style={{ gap: 6, marginBottom: 6 }}>
              {WD_SHORT.map((wd) => (
                <div key={wd} style={{ fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.05em", opacity: 0.55, textAlign: "center" }}>
                  {wd}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7" style={{ gap: 6 }}>
              {monthCells.map((day) => {
                const visibleEvents = day.events.slice(0, 3);
                const extra = day.events.length - visibleEvents.length;
                return (
                  <div
                    key={day.dateStr}
                    onClick={() => openNewEvent(day.dateStr)}
                    style={{
                      background: day.isCurrentMonth ? "var(--color-surface)" : "transparent",
                      borderRadius: "var(--radius-md)",
                      padding: 8,
                      minHeight: 96,
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                      cursor: "pointer",
                      opacity: day.isCurrentMonth ? 1 : 0.35,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontWeight: 700,
                        fontSize: 12.5,
                        width: 20,
                        height: 20,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 6,
                        background: day.isToday ? "var(--color-accent)" : "transparent",
                        color: day.isToday ? "var(--color-ink)" : "var(--color-text)",
                      }}
                    >
                      {day.dayNum}
                    </div>
                    <div className="flex flex-col" style={{ gap: 3 }}>
                      {visibleEvents.map((ev) => (
                        <div
                          key={ev.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            openEditEvent(ev);
                          }}
                          style={{
                            background: "var(--color-bg)",
                            borderRadius: "var(--radius-sm)",
                            borderLeft: "3px solid var(--color-accent)",
                            padding: "2px 6px",
                            fontSize: 10.5,
                            lineHeight: 1.3,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            cursor: "pointer",
                          }}
                        >
                          <span style={{ fontWeight: 600 }}>{ev.time}</span> {ev.title}
                        </div>
                      ))}
                      {extra > 0 && <div style={{ fontSize: 10, opacity: 0.55, paddingLeft: 6 }}>+{extra} más</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex-none hidden lg:block" style={{ width: 240, borderLeft: "2px solid var(--color-divider)", paddingLeft: "var(--space-4)" }}>
          <h4 style={{ marginBottom: "var(--space-3)" }}>Próximas citas</h4>
          <div className="flex flex-col">
            {upcoming.map((ev) => (
              <div
                key={ev.id}
                style={{ padding: "var(--space-2) 0", borderBottom: "1px solid var(--color-divider)", cursor: "pointer" }}
                onClick={() => openEditEvent(ev)}
              >
                <div style={{ fontSize: 12, opacity: 0.55 }}>{humanDate(ev.date)} · {ev.time}</div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{ev.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
