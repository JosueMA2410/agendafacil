import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/lib/database.types";
import type { AppointmentStatus, Contact, EventItem, Service, Stage } from "@/lib/types";

type ClientRow = Database["public"]["Tables"]["clients"]["Row"];
type AppointmentRow = Database["public"]["Tables"]["appointments"]["Row"];
type ServiceRow = Database["public"]["Tables"]["services"]["Row"];

function toContact(row: ClientRow): Contact {
  return {
    id: row.id,
    nombre: row.full_name,
    fechaNacimiento: row.birth_date ?? "",
    telefono: row.phone ?? "",
    email: row.email ?? "",
    notas: row.notes ?? "",
    etapa: row.stage as Stage,
  };
}

function toService(row: ServiceRow): Service {
  return {
    id: row.id,
    nombre: row.name,
    duracionMinutos: row.duration_minutes,
    precio: row.price != null ? Number(row.price) : null,
    activo: row.active,
  };
}

function toEvent(row: AppointmentRow): EventItem {
  const starts = new Date(row.starts_at);
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    id: row.id,
    date: `${starts.getFullYear()}-${pad(starts.getMonth() + 1)}-${pad(starts.getDate())}`,
    time: `${pad(starts.getHours())}:${pad(starts.getMinutes())}`,
    endsAt: row.ends_at,
    contactId: row.client_id,
    serviceId: row.service_id,
    notes: row.notes ?? "",
    status: row.status as AppointmentStatus,
  };
}

export interface Business {
  id: string;
  name: string;
  timezone: string;
  reminderHoursBefore: number;
}

function toBusiness(row: Database["public"]["Tables"]["businesses"]["Row"]): Business {
  return {
    id: row.id,
    name: row.name,
    timezone: row.timezone,
    reminderHoursBefore: row.reminder_hours_before,
  };
}

export async function fetchBusinessId(): Promise<string> {
  const supabase = createClient();
  const { data, error } = await supabase.from("businesses").select("id").limit(1).single();
  if (error || !data) throw new Error("No se encontró el negocio configurado.");
  return data.id;
}

export async function fetchBusiness(): Promise<Business> {
  const supabase = createClient();
  const { data, error } = await supabase.from("businesses").select("*").limit(1).single();
  if (error || !data) throw new Error("No se encontró el negocio configurado.");
  return toBusiness(data);
}

export async function updateBusiness(
  id: string,
  patch: { name?: string; timezone?: string; reminderHoursBefore?: number }
): Promise<Business> {
  const supabase = createClient();
  const dbPatch: Database["public"]["Tables"]["businesses"]["Update"] = {};
  if (patch.name !== undefined) dbPatch.name = patch.name;
  if (patch.timezone !== undefined) dbPatch.timezone = patch.timezone;
  if (patch.reminderHoursBefore !== undefined) dbPatch.reminder_hours_before = patch.reminderHoursBefore;

  const { data, error } = await supabase.from("businesses").update(dbPatch).eq("id", id).select().single();
  if (error) throw error;
  return toBusiness(data);
}

export async function fetchClients(): Promise<Contact[]> {
  const supabase = createClient();
  const { data, error } = await supabase.from("clients").select("*").order("full_name");
  if (error) throw error;
  return (data ?? []).map(toContact);
}

export async function fetchServices(): Promise<Service[]> {
  const supabase = createClient();
  const { data, error } = await supabase.from("services").select("*").order("name");
  if (error) throw error;
  return (data ?? []).map(toService);
}

export async function fetchAppointments(): Promise<EventItem[]> {
  const supabase = createClient();
  const { data, error } = await supabase.from("appointments").select("*").order("starts_at");
  if (error) throw error;
  return (data ?? []).map(toEvent);
}

export async function insertClient(businessId: string, nombre: string): Promise<Contact> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("clients")
    .insert({ business_id: businessId, full_name: nombre, stage: "nuevo" })
    .select()
    .single();
  if (error) throw error;
  return toContact(data);
}

export async function updateClient(id: string, patch: Partial<Contact>): Promise<Contact> {
  const supabase = createClient();
  const dbPatch: Database["public"]["Tables"]["clients"]["Update"] = {};
  if (patch.nombre !== undefined) dbPatch.full_name = patch.nombre;
  if (patch.fechaNacimiento !== undefined) dbPatch.birth_date = patch.fechaNacimiento || null;
  if (patch.telefono !== undefined) dbPatch.phone = patch.telefono;
  if (patch.email !== undefined) dbPatch.email = patch.email;
  if (patch.notas !== undefined) dbPatch.notes = patch.notas;
  if (patch.etapa !== undefined) dbPatch.stage = patch.etapa;

  const { data, error } = await supabase.from("clients").update(dbPatch).eq("id", id).select().single();
  if (error) throw error;
  return toContact(data);
}

export async function deleteClient(id: string): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.from("clients").delete().eq("id", id);
  if (error) throw error;
}

export async function insertService(
  businessId: string,
  input: { nombre: string; duracionMinutos: number; precio: number | null }
): Promise<Service> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("services")
    .insert({
      business_id: businessId,
      name: input.nombre,
      duration_minutes: input.duracionMinutos,
      price: input.precio,
    })
    .select()
    .single();
  if (error) throw error;
  return toService(data);
}

export async function updateService(id: string, patch: Partial<Service>): Promise<Service> {
  const supabase = createClient();
  const dbPatch: Database["public"]["Tables"]["services"]["Update"] = {};
  if (patch.nombre !== undefined) dbPatch.name = patch.nombre;
  if (patch.duracionMinutos !== undefined) dbPatch.duration_minutes = patch.duracionMinutos;
  if (patch.precio !== undefined) dbPatch.price = patch.precio;
  if (patch.activo !== undefined) dbPatch.active = patch.activo;

  const { data, error } = await supabase.from("services").update(dbPatch).eq("id", id).select().single();
  if (error) throw error;
  return toService(data);
}

export async function insertAppointment(
  businessId: string,
  input: { clientId: string; serviceId: string | null; date: string; time: string; durationMinutes: number; notes: string }
): Promise<EventItem> {
  const supabase = createClient();
  const startsAt = new Date(`${input.date}T${input.time}:00`);
  const endsAt = new Date(startsAt.getTime() + input.durationMinutes * 60000);

  const { data, error } = await supabase
    .from("appointments")
    .insert({
      business_id: businessId,
      client_id: input.clientId,
      service_id: input.serviceId,
      starts_at: startsAt.toISOString(),
      ends_at: endsAt.toISOString(),
      notes: input.notes,
    })
    .select()
    .single();
  if (error) throw error;
  return toEvent(data);
}

export async function updateAppointment(
  id: string,
  input: { clientId: string; serviceId: string | null; date: string; time: string; durationMinutes: number; notes: string }
): Promise<EventItem> {
  const supabase = createClient();
  const startsAt = new Date(`${input.date}T${input.time}:00`);
  const endsAt = new Date(startsAt.getTime() + input.durationMinutes * 60000);

  const { data, error } = await supabase
    .from("appointments")
    .update({
      client_id: input.clientId,
      service_id: input.serviceId,
      starts_at: startsAt.toISOString(),
      ends_at: endsAt.toISOString(),
      notes: input.notes,
    })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return toEvent(data);
}

export async function deleteService(id: string): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.from("services").delete().eq("id", id);
  if (error) throw error;
}

export async function deleteAppointment(id: string): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.from("appointments").delete().eq("id", id);
  if (error) throw error;
}
