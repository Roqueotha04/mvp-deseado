import Link from "next/link";
import { orderStatusEnum } from "@/lib/db/schema";
import { ORDER_STATUS_LABELS } from "@/lib/orders/labels";
import { buildOrderFilterHref, type OrderFilters } from "@/lib/orders/order-filters";

const chipClasses = "shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors";
const activeChipClasses = "bg-ink text-paper";
const idleChipClasses = "border border-line bg-paper text-ink-soft hover:border-ink/40 hover:text-ink";

export function StatusFilterChips({ filters }: { filters: OrderFilters }) {
  const chips = [
    { label: "Todos", href: buildOrderFilterHref({ ...filters, status: undefined }), isActive: !filters.status },
    ...orderStatusEnum.enumValues.map((status) => ({
      label: ORDER_STATUS_LABELS[status],
      href: buildOrderFilterHref({ ...filters, status }),
      isActive: filters.status === status,
    })),
  ];

  return (
    <nav aria-label="Filtrar por estado" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {chips.map((chip) => (
        <Link
          key={chip.label}
          href={chip.href}
          aria-current={chip.isActive ? "page" : undefined}
          className={`${chipClasses} ${chip.isActive ? activeChipClasses : idleChipClasses}`}
        >
          {chip.label}
        </Link>
      ))}
    </nav>
  );
}
