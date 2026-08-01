"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const NAV_ITEMS: { href: string; label: string; icon: ReactNode }[] = [
  {
    href: "/",
    label: "Resumen",
    icon: (
      <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="2" width="7" height="7" />
        <rect x="11" y="2" width="7" height="7" />
        <rect x="2" y="11" width="7" height="7" />
        <rect x="11" y="11" width="7" height="7" />
      </svg>
    ),
  },
  {
    href: "/contactos",
    label: "Contactos",
    icon: (
      <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="7" cy="6" r="3" />
        <path d="M1 18c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
        <circle cx="15" cy="7" r="2.4" />
        <path d="M13.3 12.7c2.6.3 4.7 2.2 4.7 5.3" />
      </svg>
    ),
  },
  {
    href: "/pipeline",
    label: "Pipeline",
    icon: (
      <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="2" width="4.5" height="16" />
        <rect x="7.75" y="2" width="4.5" height="11" />
        <rect x="13.5" y="2" width="4.5" height="7" />
      </svg>
    ),
  },
  {
    href: "/agenda",
    label: "Agenda",
    icon: (
      <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="3.5" width="16" height="14.5" rx="0" />
        <line x1="2" y1="7.5" x2="18" y2="7.5" />
        <line x1="6" y1="1.5" x2="6" y2="5" />
        <line x1="14" y1="1.5" x2="14" y2="5" />
      </svg>
    ),
  },
  {
    href: "/servicios",
    label: "Servicios",
    icon: (
      <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="10" cy="10" r="8" />
        <path d="M10 6v4l3 2" />
      </svg>
    ),
  },
  {
    href: "/configuracion",
    label: "Configuración",
    icon: (
      <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="10" cy="10" r="2.6" />
        <path d="M10 2.5v2.2M10 15.3v2.2M17.5 10h-2.2M4.7 10H2.5M15.1 4.9l-1.5 1.5M6.4 13.6l-1.5 1.5M15.1 15.1l-1.5-1.5M6.4 6.4L4.9 4.9" />
      </svg>
    ),
  },
];

export function AppSidebar({
  userEmail,
  logoutAction,
}: {
  userEmail: string;
  logoutAction: () => Promise<void>;
}) {
  const pathname = usePathname();

  return (
    <div
      className="hidden md:flex flex-none flex-col box-border"
      style={{
        width: 240,
        borderRight: "2px solid var(--color-divider)",
        padding: "var(--space-4)",
        gap: "var(--space-8)",
      }}
    >
      <div className="flex items-center" style={{ gap: 10 }}>
        <div
          className="flex items-center justify-center flex-none"
          style={{ width: 34, height: 34, borderRadius: 10, background: "var(--color-accent)" }}
        >
          <svg width="16" height="16" viewBox="0 0 64 64" fill="none">
            <path d="M18 33 L27 42 L47 20" stroke="var(--color-ink)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: 19, letterSpacing: "-0.02em" }}>
            AgendaFácil
          </div>
          <div style={{ fontSize: 11, color: "var(--color-text)", opacity: 0.55, marginTop: -2 }}>
            CRM &amp; Agenda
          </div>
        </div>
      </div>
      <nav className="flex flex-col" style={{ gap: "var(--space-1)" }}>
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center"
              style={{
                gap: 10,
                border: "none",
                cursor: "pointer",
                font: "600 13.5px var(--font-heading)",
                padding: "9px 11px",
                borderRadius: "var(--radius-sm)",
                textAlign: "left",
                justifyContent: "flex-start",
                background: active ? "var(--color-accent)" : "transparent",
                color: active ? "var(--color-ink)" : "var(--color-text)",
                textDecoration: "none",
              }}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div
        className="flex flex-col mt-auto"
        style={{ gap: "var(--space-3)", paddingTop: "var(--space-4)", borderTop: "2px solid var(--color-divider)" }}
      >
        <div className="flex items-center" style={{ gap: "var(--space-2)" }}>
          <div
            className="flex items-center justify-center flex-none"
            style={{
              width: 32,
              height: 32,
              borderRadius: 9,
              background: "var(--color-accent)",
              color: "var(--color-ink)",
              fontFamily: "var(--font-heading)",
              fontWeight: 800,
              fontSize: 13,
            }}
          >
            {userEmail.slice(0, 2).toUpperCase()}
          </div>
          <div style={{ fontSize: 12.5, lineHeight: 1.3, minWidth: 0 }}>
            <div style={{ fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{userEmail}</div>
            <div style={{ opacity: 0.55 }}>Mi negocio</div>
          </div>
        </div>
        <form action={logoutAction}>
          <button className="btn btn-secondary btn-block" type="submit" style={{ fontSize: 12.5 }}>
            Cerrar sesión
          </button>
        </form>
      </div>
    </div>
  );
}
