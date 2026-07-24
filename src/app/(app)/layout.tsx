import type { ReactNode } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { ContactDrawer } from "@/components/contact-drawer";
import { EventDialog } from "@/components/event-dialog";
import { CrmProvider } from "@/lib/store";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <CrmProvider>
      <div
        className="flex"
        style={{ height: "100vh", background: "var(--color-bg)", color: "var(--color-text)", fontFamily: "var(--font-body)", overflow: "hidden" }}
      >
        <AppSidebar />
        <div className="flex-1 overflow-y-auto" style={{ padding: "var(--space-8)" }}>
          {children}
        </div>
      </div>
      <ContactDrawer />
      <EventDialog />
    </CrmProvider>
  );
}
