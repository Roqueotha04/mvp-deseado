"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isNavigationItemActive, NAVIGATION_ITEMS } from "./navigation-items";

export function SidebarNavigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Secciones" className="flex flex-col gap-1">
      {NAVIGATION_ITEMS.map((item) => {
        const isActive = isNavigationItemActive(item.href, pathname);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`rounded-xl px-4 py-2.5 font-heading text-lg font-medium transition-colors ${
              isActive ? "bg-paper text-coral-deep" : "text-paper/85 hover:bg-paper/12 hover:text-paper"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
