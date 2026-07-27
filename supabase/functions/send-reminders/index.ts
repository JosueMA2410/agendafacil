import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

Deno.serve(async (req) => {
  const authHeader = req.headers.get("Authorization") ?? "";
  const expected = `Bearer ${Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")}`;
  if (authHeader !== expected) {
    return new Response("Unauthorized", { status: 401 });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );
  const resend = new Resend(Deno.env.get("RESEND_API_KEY")!);
  const fromEmail = Deno.env.get("REMINDER_FROM_EMAIL")!;

  const { data: business } = await supabase.from("businesses").select("*").limit(1).single();
  const windowHours = business?.reminder_hours_before ?? 24;
  const windowEnd = new Date(Date.now() + windowHours * 60 * 60 * 1000).toISOString();

  const { data: appointments, error } = await supabase
    .from("appointments")
    .select("id, starts_at, clients(full_name, email), services(name)")
    .eq("status", "scheduled")
    .lte("starts_at", windowEnd)
    .gte("starts_at", new Date().toISOString());

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  let sent = 0;
  let skipped = 0;

  for (const appt of appointments ?? []) {
    const client = appt.clients as unknown as { full_name: string; email: string | null } | null;
    const service = appt.services as unknown as { name: string } | null;

    if (!client?.email) {
      skipped++;
      continue;
    }

    const { data: existing } = await supabase
      .from("reminder_logs")
      .select("id")
      .eq("appointment_id", appt.id)
      .eq("status", "sent")
      .maybeSingle();

    if (existing) {
      skipped++;
      continue;
    }

    const when = new Date(appt.starts_at).toLocaleString("es-CR", {
      dateStyle: "full",
      timeStyle: "short",
    });
    const subject = "Recordatorio de tu cita";
    const text = service
      ? `Hola ${client.full_name}, te recordamos tu cita de "${service.name}" el ${when}.`
      : `Hola ${client.full_name}, te recordamos tu cita el ${when}.`;

    try {
      await resend.emails.send({ from: fromEmail, to: client.email, subject, text });
      await supabase.from("reminder_logs").insert({ appointment_id: appt.id, status: "sent" });
      sent++;
    } catch {
      await supabase.from("reminder_logs").insert({ appointment_id: appt.id, status: "failed" });
    }
  }

  return Response.json({ sent, skipped, checked: appointments?.length ?? 0 });
});
