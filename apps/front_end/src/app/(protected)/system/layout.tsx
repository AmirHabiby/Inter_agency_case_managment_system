import type { Metadata } from "next";
import type { ReactNode } from "react";
import AppSidebar from "@/components/AppSidebar";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SidebarProvider } from "@/components/ui/sidebar";
import { cookies } from "next/headers";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "System Dashboard",
};

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const cookieStore = cookies();
  const defaultOpen =
    (await cookieStore).get("sidebar_state")?.value === "true";

  return (
    <>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <SidebarProvider defaultOpen={defaultOpen}>
          <div className="flex min-h-screen w-full bg-background antialiased">
            <AppSidebar />
            <main className="w-full flex-1">
              <Navbar />
              <div className="px-4">{children}</div>
            </main>
          </div>
        </SidebarProvider>
      </ThemeProvider>
    </>
  );
}
