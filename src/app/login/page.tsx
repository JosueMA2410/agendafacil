"use client";

import { useActionState } from "react";
import { login } from "./actions";

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(login, { error: "" });

  return (
    <div className="flex items-center justify-center" style={{ minHeight: "100vh", background: "var(--color-bg)" }}>
      <form
        action={formAction}
        className="flex flex-col"
        style={{ width: "min(360px, 90vw)", gap: "var(--space-4)", padding: "var(--space-6)", background: "var(--color-surface)" }}
      >
        <div>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: 24, letterSpacing: "-0.02em" }}>
            AgendaFácil
          </div>
          <div style={{ fontSize: 13, opacity: 0.6, marginTop: 2 }}>Iniciá sesión para continuar</div>
        </div>

        <div className="field">
          <label>Email</label>
          <input className="input" type="email" name="email" required autoFocus />
        </div>
        <div className="field">
          <label>Contraseña</label>
          <input className="input" type="password" name="password" required />
        </div>

        {state.error && (
          <div style={{ fontSize: 13, color: "var(--color-accent-700)" }}>{state.error}</div>
        )}

        <button className="btn btn-primary" type="submit" disabled={pending} style={{ justifyContent: "center" }}>
          {pending ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </div>
  );
}
