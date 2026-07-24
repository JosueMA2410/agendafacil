export type Stage = "nuevo" | "contactado" | "propuesta" | "cliente";

export interface Contact {
  id: string;
  nombre: string;
  fechaNacimiento: string;
  telefono: string;
  email: string;
  notas: string;
  etapa: Stage;
}

export interface Service {
  id: string;
  nombre: string;
  duracionMinutos: number;
  precio: number | null;
  activo: boolean;
}

export type AppointmentStatus = "scheduled" | "completed" | "cancelled" | "no_show";

export interface EventItem {
  id: string;
  date: string;
  time: string;
  endsAt: string;
  contactId: string;
  serviceId: string | null;
  notes: string;
  status: AppointmentStatus;
}

export const STAGE_META: Record<Stage, { label: string; tagClass: string }> = {
  nuevo: { label: "Nuevo", tagClass: "tag-neutral" },
  contactado: { label: "Contactado", tagClass: "tag-accent-2" },
  propuesta: { label: "Propuesta", tagClass: "tag-outline" },
  cliente: { label: "Cliente", tagClass: "tag-accent" },
};

export const STAGES: Stage[] = ["nuevo", "contactado", "propuesta", "cliente"];
