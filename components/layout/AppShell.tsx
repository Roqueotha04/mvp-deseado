import type { ReactNode } from "react";
import { BottomNavigation } from "./BottomNavigation";
import { BrandLogo } from "./BrandLogo";
import { LogoutButton } from "./LogoutButton";
import { SidebarNavigation } from "./SidebarNavigation";

interface AppShellProps {
  adminName: string;
  children: ReactNode;
}

export function AppShell({ adminName, children }: AppShellProps) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[15rem_1fr]">
      <aside className="ticket-edge sticky top-0 hidden h-dvh flex-col bg-coral bg-bottom px-4 pt-6 pb-8 lg:flex">
        <BrandLogo className="mb-8 h-14 w-44" />
        <SidebarNavigation />
        <div className="mt-auto px-4 text-paper">
          <p className="text-xs text-paper/70">Sesión de</p>
          <p className="mb-2 font-semibold">{adminName}</p>
          <LogoutButton className="text-paper/85" />
        </div>
      </aside>

      <header className="ticket-edge flex items-center justify-between bg-coral bg-bottom px-4 pt-3 pb-4 lg:hidden">
        <BrandLogo className="h-10 w-32" />
        <LogoutButton className="text-paper" />
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 pt-6 pb-24 sm:px-6 lg:px-10 lg:pt-10 lg:pb-12">
        {children}
      </main>

      <BottomNavigation />
    </div>
  );
}
