import { MONTH_SHORT } from "./date-utils";
import type { Contact, EventItem, Service } from "./types";

export interface AugmentedEvent extends EventItem {
  dayNum: number;
  monthShort: string;
  contactName: string;
  title: string;
}

export function eventTitle(ev: EventItem, contacts: Contact[], services: Service[]): string {
  const contact = contacts.find((c) => c.id === ev.contactId);
  const service = ev.serviceId ? services.find((s) => s.id === ev.serviceId) : undefined;
  const clientPart = contact ? contact.nombre : "Cliente";
  return service ? `${clientPart} — ${service.nombre}` : clientPart;
}

export function augmentEvent(ev: EventItem, contacts: Contact[], services: Service[]): AugmentedEvent {
  const [, m, d] = ev.date.split("-").map(Number);
  const contact = contacts.find((c) => c.id === ev.contactId);
  return {
    ...ev,
    dayNum: d,
    monthShort: MONTH_SHORT[m - 1],
    contactName: contact ? contact.nombre : "Sin contacto",
    title: eventTitle(ev, contacts, services),
  };
}

export function getUpcomingEvents(
  events: EventItem[],
  contacts: Contact[],
  services: Service[],
  todayStr: string,
  nowTime: string
): AugmentedEvent[] {
  return [...events]
    .filter((ev) => ev.status === "scheduled")
    .filter((ev) => ev.date > todayStr || (ev.date === todayStr && ev.time >= nowTime))
    .sort((a, b) => (a.date === b.date ? a.time.localeCompare(b.time) : a.date.localeCompare(b.date)))
    .map((ev) => augmentEvent(ev, contacts, services));
}

export interface NextAppointment {
  date: string;
  time: string;
}

export function getNextAppointmentForClient(
  clientId: string,
  events: EventItem[],
  todayStr: string,
  nowTime: string
): NextAppointment | null {
  const upcoming = events
    .filter((ev) => ev.contactId === clientId && ev.status === "scheduled")
    .filter((ev) => ev.date > todayStr || (ev.date === todayStr && ev.time >= nowTime))
    .sort((a, b) => (a.date === b.date ? a.time.localeCompare(b.time) : a.date.localeCompare(b.date)));
  const next = upcoming[0];
  return next ? { date: next.date, time: next.time } : null;
}
