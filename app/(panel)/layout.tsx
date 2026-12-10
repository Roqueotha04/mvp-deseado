import { AppShell } from "@/components/layout/AppShell";
import { requireAdmin } from "@/lib/auth/dal";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return <AppShell adminName={admin.name}>{children}</AppShell>;
}
