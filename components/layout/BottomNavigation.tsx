"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isNavigationItemActive, NAVIGATION_ITEMS } from "./navigation-items";

export function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Secciones"
      className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-coral-deep/30 bg-coral pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      {NAVIGATION_ITEMS.map((item) => {
        const isActive = isNavigationItemActive(item.href, pathname);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`flex h-14 items-center justify-center font-heading text-sm font-medium ${
              isActive ? "text-sun" : "text-paper/85"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
