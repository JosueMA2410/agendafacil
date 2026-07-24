"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { MOCK_CONTACTS, MOCK_EVENTS } from "./mock-data";
import type { Contact, EventItem, Stage } from "./types";

export interface EventDraft {
  id: number | null;
  title: string;
  date: string;
  time: string;
  contactId: number | "";
  notes: string;
}

interface CrmState {
  contacts: Contact[];
  events: EventItem[];
  selectedContactId: number | null;
  dialogMode: "new" | "edit" | null;
  dialogDraft: EventDraft | null;
}

interface CrmActions {
  openContact: (id: number) => void;
  closeDrawer: () => void;
  newContact: () => void;
  deleteSelected: () => void;
  updateSelField: <K extends keyof Contact>(field: K, value: Contact[K]) => void;
  setContactStage: (id: number, stage: Stage) => void;
  openNewEvent: (dateStr: string) => void;
  openEditEvent: (ev: EventItem) => void;
  closeDialog: () => void;
  updateDialogField: <K extends keyof EventDraft>(field: K, value: EventDraft[K]) => void;
  saveDialog: () => void;
  deleteDialogEvent: () => void;
}

type CrmContextValue = CrmState & CrmActions;

const CrmContext = createContext<CrmContextValue | null>(null);

export function CrmProvider({ children }: { children: ReactNode }) {
  const [contacts, setContacts] = useState<Contact[]>(MOCK_CONTACTS);
  const [events, setEvents] = useState<EventItem[]>(MOCK_EVENTS);
  const [selectedContactId, setSelectedContactId] = useState<number | null>(null);
  const [dialogMode, setDialogMode] = useState<"new" | "edit" | null>(null);
  const [dialogDraft, setDialogDraft] = useState<EventDraft | null>(null);

  const openContact = (id: number) => setSelectedContactId(id);
  const closeDrawer = () => setSelectedContactId(null);

  const newContact = () => {
    const maxId = contacts.reduce((m, c) => Math.max(m, c.id), 0);
    const c: Contact = {
      id: maxId + 1,
      nombre: "Nuevo contacto",
      fechaNacimiento: "",
      telefono: "",
      email: "",
      notas: "",
      etapa: "nuevo",
      proximaCitaDate: "",
      proximaCitaTime: "",
    };
    setContacts((prev) => [...prev, c]);
    setSelectedContactId(c.id);
  };

  const deleteSelected = () => {
    setContacts((prev) => prev.filter((c) => c.id !== selectedContactId));
    setSelectedContactId(null);
  };

  const updateSelField: CrmActions["updateSelField"] = (field, value) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === selectedContactId ? { ...c, [field]: value } : c))
    );
  };

  const setContactStage = (id: number, stage: Stage) => {
    setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, etapa: stage } : c)));
  };

  const openNewEvent = (dateStr: string) => {
    setDialogMode("new");
    setDialogDraft({ id: null, title: "", date: dateStr, time: "09:00", contactId: "", notes: "" });
  };

  const openEditEvent = (ev: EventItem) => {
    setDialogMode("edit");
    setDialogDraft({
      id: ev.id,
      title: ev.title,
      date: ev.date,
      time: ev.time,
      contactId: ev.contactId ?? "",
      notes: ev.notes || "",
    });
  };

  const closeDialog = () => {
    setDialogMode(null);
    setDialogDraft(null);
  };

  const updateDialogField: CrmActions["updateDialogField"] = (field, value) => {
    setDialogDraft((prev) => (prev ? { ...prev, [field]: value } : prev));
  };

  const saveDialog = () => {
    if (!dialogDraft || !dialogDraft.title.trim()) return;
    const contactId = dialogDraft.contactId === "" ? null : Number(dialogDraft.contactId);
    if (dialogMode === "new") {
      const maxId = events.reduce((m, ev) => Math.max(m, ev.id), 0);
      setEvents((prev) => [
        ...prev,
        { id: maxId + 1, date: dialogDraft.date, time: dialogDraft.time, title: dialogDraft.title, contactId, notes: dialogDraft.notes },
      ]);
    } else {
      setEvents((prev) =>
        prev.map((ev) =>
          ev.id === dialogDraft.id
            ? { ...ev, date: dialogDraft.date, time: dialogDraft.time, title: dialogDraft.title, contactId, notes: dialogDraft.notes }
            : ev
        )
      );
    }
    closeDialog();
  };

  const deleteDialogEvent = () => {
    if (!dialogDraft) return;
    setEvents((prev) => prev.filter((ev) => ev.id !== dialogDraft.id));
    closeDialog();
  };

  const value: CrmContextValue = {
    contacts,
    events,
    selectedContactId,
    dialogMode,
    dialogDraft,
    openContact,
    closeDrawer,
    newContact,
    deleteSelected,
    updateSelField,
    setContactStage,
    openNewEvent,
    openEditEvent,
    closeDialog,
    updateDialogField,
    saveDialog,
    deleteDialogEvent,
  };

  return <CrmContext.Provider value={value}>{children}</CrmContext.Provider>;
}

export function useCrm() {
  const ctx = useContext(CrmContext);
  if (!ctx) throw new Error("useCrm debe usarse dentro de <CrmProvider>");
  return ctx;
}
