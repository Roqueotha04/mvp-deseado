export interface NavigationItem {
  href: string;
  label: string;
}

export const NAVIGATION_ITEMS: readonly NavigationItem[] = [
  { href: "/", label: "Inicio" },
  { href: "/pedidos", label: "Pedidos" },
  { href: "/clientes", label: "Clientes" },
  { href: "/productos", label: "Productos" },
];

export function isNavigationItemActive(itemHref: string, pathname: string): boolean {
  if (itemHref === "/") return pathname === "/";
  return pathname.startsWith(itemHref);
}
