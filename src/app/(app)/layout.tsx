import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { AppSidebar } from "@/components/app-sidebar";
import { ContactDrawer } from "@/components/contact-drawer";
import { EventDialog } from "@/components/event-dialog";
import { CrmProvider } from "@/lib/store";
import { createClient } from "@/lib/supabase/server";
import { logout } from "./actions";

export default async function AppLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <CrmProvider>
      <div
        className="flex"
        style={{ height: "100vh", background: "var(--color-bg)", color: "var(--color-text)", fontFamily: "var(--font-body)", overflow: "hidden" }}
      >
        <AppSidebar userEmail={user.email ?? ""} logoutAction={logout} />
        <div className="flex-1 overflow-y-auto" style={{ padding: "var(--space-8)" }}>
          {children}
        </div>
      </div>
      <ContactDrawer />
      <EventDialog />
    </CrmProvider>
  );
}
