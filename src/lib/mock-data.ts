import type { Contact, EventItem } from "./types";

export const MOCK_CONTACTS: Contact[] = [
  { id: 1, nombre: "Lucía Fernández", fechaNacimiento: "1988-04-12", telefono: "555-0142", email: "lucia.fernandez@mail.com", notas: "Renovación de contrato en septiembre.", etapa: "cliente", proximaCitaDate: "2026-07-23", proximaCitaTime: "10:00" },
  { id: 2, nombre: "Marcos Ibáñez", fechaNacimiento: "1979-11-02", telefono: "555-0198", email: "marcos.ibanez@mail.com", notas: "Esperando aprobación de presupuesto.", etapa: "propuesta", proximaCitaDate: "2026-07-24", proximaCitaTime: "15:30" },
  { id: 3, nombre: "Elena Ruiz", fechaNacimiento: "1995-06-30", telefono: "555-0110", email: "elena.ruiz@mail.com", notas: "Interesada en el plan anual.", etapa: "contactado", proximaCitaDate: "2026-07-27", proximaCitaTime: "09:00" },
  { id: 4, nombre: "Tomás Herrera", fechaNacimiento: "1990-01-19", telefono: "555-0176", email: "tomas.herrera@mail.com", notas: "Contacto vía formulario web.", etapa: "nuevo", proximaCitaDate: "2026-07-23", proximaCitaTime: "13:00" },
  { id: 5, nombre: "Paula Navarro", fechaNacimiento: "1985-09-08", telefono: "555-0155", email: "paula.navarro@mail.com", notas: "Cliente desde 2023, muy satisfecha.", etapa: "cliente", proximaCitaDate: "2026-07-29", proximaCitaTime: "11:00" },
  { id: 6, nombre: "Diego Salas", fechaNacimiento: "1993-03-25", telefono: "555-0133", email: "diego.salas@mail.com", notas: "Pidió una llamada de seguimiento.", etapa: "nuevo", proximaCitaDate: "2026-07-24", proximaCitaTime: "17:00" },
  { id: 7, nombre: "Carla Ortiz", fechaNacimiento: "1982-12-05", telefono: "555-0121", email: "carla.ortiz@mail.com", notas: "Comparando con la competencia.", etapa: "propuesta", proximaCitaDate: "2026-07-28", proximaCitaTime: "16:00" },
  { id: 8, nombre: "Andrés Molina", fechaNacimiento: "1991-07-14", telefono: "555-0187", email: "andres.molina@mail.com", notas: "Reunión inicial muy positiva.", etapa: "contactado", proximaCitaDate: "2026-07-30", proximaCitaTime: "10:30" },
  { id: 9, nombre: "Sofía Campos", fechaNacimiento: "1997-02-27", telefono: "555-0164", email: "sofia.campos@mail.com", notas: "Solicitó factura anticipada.", etapa: "cliente", proximaCitaDate: "2026-07-25", proximaCitaTime: "12:00" },
  { id: 10, nombre: "Iván Rojas", fechaNacimiento: "1986-10-09", telefono: "555-0199", email: "ivan.rojas@mail.com", notas: "Referido por Paula Navarro.", etapa: "nuevo", proximaCitaDate: "2026-07-31", proximaCitaTime: "14:00" },
];

export const MOCK_EVENTS: EventItem[] = [
  { id: 1, date: "2026-07-20", time: "09:00", title: "Llamada de seguimiento", contactId: null, notes: "Revisar pipeline semanal con el equipo." },
  { id: 2, date: "2026-07-21", time: "11:00", title: "Reunión inicial", contactId: 8, notes: "Presentar propuesta de servicios." },
  { id: 3, date: "2026-07-22", time: "16:00", title: "Seguimiento propuesta", contactId: 7, notes: "" },
  { id: 4, date: "2026-07-23", time: "10:00", title: "Cita con Lucía Fernández", contactId: 1, notes: "Renovación de contrato." },
  { id: 5, date: "2026-07-23", time: "13:00", title: "Primer contacto", contactId: 4, notes: "Presentación de servicios." },
  { id: 6, date: "2026-07-24", time: "09:00", title: "Revisión mensual de cuentas", contactId: null, notes: "" },
  { id: 7, date: "2026-07-24", time: "15:30", title: "Cita con Marcos Ibáñez", contactId: 2, notes: "Confirmar presupuesto." },
  { id: 8, date: "2026-07-24", time: "17:00", title: "Llamada con Diego Salas", contactId: 6, notes: "" },
  { id: 9, date: "2026-07-25", time: "12:00", title: "Cita con Sofía Campos", contactId: 9, notes: "Enviar factura." },
  { id: 10, date: "2026-07-27", time: "09:00", title: "Cita con Elena Ruiz", contactId: 3, notes: "" },
  { id: 11, date: "2026-07-28", time: "16:00", title: "Cita con Carla Ortiz", contactId: 7, notes: "" },
  { id: 12, date: "2026-07-29", time: "11:00", title: "Cita con Paula Navarro", contactId: 5, notes: "Revisión anual." },
  { id: 13, date: "2026-07-30", time: "10:30", title: "Cita con Andrés Molina", contactId: 8, notes: "" },
  { id: 14, date: "2026-07-31", time: "14:00", title: "Cita con Iván Rojas", contactId: 10, notes: "Primera reunión, referido." },
];
