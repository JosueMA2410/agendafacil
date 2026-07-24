export type Stage = "nuevo" | "contactado" | "propuesta" | "cliente";

export interface Contact {
  id: number;
  nombre: string;
  fechaNacimiento: string;
  telefono: string;
  email: string;
  notas: string;
  etapa: Stage;
  proximaCitaDate: string;
  proximaCitaTime: string;
}

export interface EventItem {
  id: number;
  date: string;
  time: string;
  title: string;
  contactId: number | null;
  notes: string;
}

export const STAGE_META: Record<Stage, { label: string; tagClass: string }> = {
  nuevo: { label: "Nuevo", tagClass: "tag-neutral" },
  contactado: { label: "Contactado", tagClass: "tag-accent-2" },
  propuesta: { label: "Propuesta", tagClass: "tag-outline" },
  cliente: { label: "Cliente", tagClass: "tag-accent" },
};

export const STAGES: Stage[] = ["nuevo", "contactado", "propuesta", "cliente"];
