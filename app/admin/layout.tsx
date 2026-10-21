import { AdminShell } from "@/components/shell/admin-shell";

export const metadata = { title: { default: "Admin", template: "%s · SGSF Admin" } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
