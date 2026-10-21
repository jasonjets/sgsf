import { PortalShell } from "@/components/shell/portal-shell";

export const metadata = { title: { default: "Portal", template: "%s · SHINE Portal" } };

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return <PortalShell>{children}</PortalShell>;
}
