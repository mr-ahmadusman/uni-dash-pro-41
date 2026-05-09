import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AdminShell } from "@/components/layout/AdminShell";
import { ThemeProvider } from "@/context/theme";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/_admin")({
  component: AdminLayout,
});

function AdminLayout() {
  return (
    <ThemeProvider>
      <AdminShell>
        <Outlet />
      </AdminShell>
      <Toaster position="top-right" richColors />
    </ThemeProvider>
  );
}
