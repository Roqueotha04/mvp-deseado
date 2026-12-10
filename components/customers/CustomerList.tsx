import Link from "next/link";
import type { Customer } from "@/lib/db/schema";
import { CUSTOMER_SEGMENT_LABELS } from "@/lib/orders/labels";

export function CustomerList({ customers }: { customers: readonly Customer[] }) {
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
      {customers.map((customer) => (
        <li key={customer.id}>
          <Link
            href={`/clientes/${customer.id}`}
            className="flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-cream sm:px-5"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-ink">{customer.name}</p>
              <p className="truncate text-sm text-ink-soft">
                {[customer.phone, customer.instagramHandle && `@${customer.instagramHandle}`, customer.city]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-sky/10 px-2.5 py-1 text-xs font-semibold text-sky">
              {CUSTOMER_SEGMENT_LABELS[customer.segment]}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
