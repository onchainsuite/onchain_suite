"use client";

import type { ReactNode } from "react";

import { AppSidebar } from "@/dashboard/components/layout";
import { SidebarProvider } from "@/ui/sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />

      {children}
    </SidebarProvider>
  );
}
