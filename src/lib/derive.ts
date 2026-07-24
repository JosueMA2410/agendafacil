import { MONTH_SHORT } from "./date-utils";
import type { Contact, EventItem } from "./types";

export interface AugmentedEvent extends EventItem {
  dayNum: number;
  monthShort: string;
  contactName: string;
}

export function augmentEvent(ev: EventItem, contacts: Contact[]): AugmentedEvent {
  const [, m, d] = ev.date.split("-").map(Number);
  const contact = ev.contactId != null ? contacts.find((c) => c.id === ev.contactId) : undefined;
  return {
    ...ev,
    dayNum: d,
    monthShort: MONTH_SHORT[m - 1],
    contactName: contact ? contact.nombre : "Sin contacto",
  };
}

export function getUpcomingEvents(
  events: EventItem[],
  contacts: Contact[],
  todayStr: string,
  nowTime: string
): AugmentedEvent[] {
  return [...events]
    .filter((ev) => ev.date > todayStr || (ev.date === todayStr && ev.time >= nowTime))
    .sort((a, b) => (a.date === b.date ? a.time.localeCompare(b.time) : a.date.localeCompare(b.date)))
    .map((ev) => augmentEvent(ev, contacts));
}
