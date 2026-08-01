"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  deleteAppointment,
  deleteClient,
  deleteService,
  fetchAppointments,
  fetchBusinessId,
  fetchClients,
  fetchServices,
  insertAppointment,
  insertClient,
  insertService,
  updateAppointment,
  updateClient,
  updateService,
} from "./data";
import type { Contact, EventItem, Service, Stage } from "./types";

const DEFAULT_DURATION_MINUTES = 60;

export interface EventDraft {
  id: string | null;
  date: string;
  time: string;
  contactId: string;
  serviceId: string;
  notes: string;
}

interface CrmState {
  loading: boolean;
  error: string | null;
  contacts: Contact[];
  services: Service[];
  events: EventItem[];
  selectedContactId: string | null;
  dialogMode: "new" | "edit" | null;
  dialogDraft: EventDraft | null;
}

interface CrmActions {
  openContact: (id: string) => void;
  closeDrawer: () => void;
  newContact: () => Promise<void>;
  deleteSelected: () => Promise<void>;
  updateSelField: <K extends keyof Contact>(field: K, value: Contact[K]) => Promise<void>;
  setContactStage: (id: string, stage: Stage) => Promise<void>;
  openNewEvent: (dateStr: string) => void;
  openEditEvent: (ev: EventItem) => void;
  closeDialog: () => void;
  updateDialogField: <K extends keyof EventDraft>(field: K, value: EventDraft[K]) => void;
  saveDialog: () => Promise<void>;
  deleteDialogEvent: () => Promise<void>;
  createService: (input: { nombre: string; duracionMinutos: number; precio: number | null }) => Promise<void>;
  editService: (id: string, patch: Partial<Service>) => Promise<void>;
  removeService: (id: string) => Promise<void>;
}

type CrmContextValue = CrmState & CrmActions;

const CrmContext = createContext<CrmContextValue | null>(null);

export function CrmProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [businessId, setBusinessId] = useState<string | null>(null);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [selectedContactId, setSelectedContactId] = useState<string | null>(null);
  const [dialogMode, setDialogMode] = useState<"new" | "edit" | null>(null);
  const [dialogDraft, setDialogDraft] = useState<EventDraft | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [bId, clientsData, servicesData, eventsData] = await Promise.all([
          fetchBusinessId(),
          fetchClients(),
          fetchServices(),
          fetchAppointments(),
        ]);
        setBusinessId(bId);
        setContacts(clientsData);
        setServices(servicesData);
        setEvents(eventsData);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Error cargando datos.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const openContact = (id: string) => setSelectedContactId(id);
  const closeDrawer = () => setSelectedContactId(null);

  const newContact = async () => {
    if (!businessId) return;
    const c = await insertClient(businessId, "Nuevo contacto");
    setContacts((prev) => [...prev, c]);
    setSelectedContactId(c.id);
  };

  const deleteSelected = async () => {
    if (!selectedContactId) return;
    await deleteClient(selectedContactId);
    setContacts((prev) => prev.filter((c) => c.id !== selectedContactId));
    setSelectedContactId(null);
  };

  const updateSelField: CrmActions["updateSelField"] = async (field, value) => {
    if (!selectedContactId) return;
    setContacts((prev) => prev.map((c) => (c.id === selectedContactId ? { ...c, [field]: value } : c)));
    await updateClient(selectedContactId, { [field]: value } as Partial<Contact>);
  };

  const setContactStage = async (id: string, stage: Stage) => {
    setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, etapa: stage } : c)));
    await updateClient(id, { etapa: stage });
  };

  const openNewEvent = (dateStr: string) => {
    setDialogMode("new");
    setDialogDraft({ id: null, date: dateStr, time: "09:00", contactId: "", serviceId: "", notes: "" });
  };

  const openEditEvent = (ev: EventItem) => {
    setDialogMode("edit");
    setDialogDraft({
      id: ev.id,
      date: ev.date,
      time: ev.time,
      contactId: ev.contactId,
      serviceId: ev.serviceId ?? "",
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

  const saveDialog = async () => {
    if (!dialogDraft || !businessId || !dialogDraft.contactId) return;
    const service = dialogDraft.serviceId ? services.find((s) => s.id === dialogDraft.serviceId) : undefined;
    const durationMinutes = service?.duracionMinutos ?? DEFAULT_DURATION_MINUTES;
    const input = {
      clientId: dialogDraft.contactId,
      serviceId: dialogDraft.serviceId || null,
      date: dialogDraft.date,
      time: dialogDraft.time,
      durationMinutes,
      notes: dialogDraft.notes,
    };

    if (dialogMode === "new") {
      const ev = await insertAppointment(businessId, input);
      setEvents((prev) => [...prev, ev]);
    } else if (dialogDraft.id) {
      const ev = await updateAppointment(dialogDraft.id, input);
      setEvents((prev) => prev.map((e) => (e.id === ev.id ? ev : e)));
    }
    closeDialog();
  };

  const deleteDialogEvent = async () => {
    if (!dialogDraft?.id) return;
    await deleteAppointment(dialogDraft.id);
    setEvents((prev) => prev.filter((e) => e.id !== dialogDraft.id));
    closeDialog();
  };

  const createService: CrmActions["createService"] = async (input) => {
    if (!businessId) return;
    const s = await insertService(businessId, input);
    setServices((prev) => [...prev, s]);
  };

  const editService: CrmActions["editService"] = async (id, patch) => {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
    await updateService(id, patch);
  };

  const removeService: CrmActions["removeService"] = async (id) => {
    await deleteService(id);
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  const value: CrmContextValue = {
    loading,
    error,
    contacts,
    services,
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
    createService,
    editService,
    removeService,
  };

  return <CrmContext.Provider value={value}>{children}</CrmContext.Provider>;
}

export function useCrm() {
  const ctx = useContext(CrmContext);
  if (!ctx) throw new Error("useCrm debe usarse dentro de <CrmProvider>");
  return ctx;
}
