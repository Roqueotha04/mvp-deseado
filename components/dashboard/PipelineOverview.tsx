import Link from "next/link";
import type { OrderStatus } from "@/lib/db/schema";
import { ORDER_STATUS_LABELS } from "@/lib/orders/labels";
import { ORDER_STATUS_FLOW } from "@/lib/orders/status";
import { STATUS_DOT_CLASSES } from "@/components/orders/status-styles";

interface PipelineOverviewProps {
  countByStatus: Partial<Record<OrderStatus, number>>;
}

export function PipelineOverview({ countByStatus }: PipelineOverviewProps) {
  return (
    <ol aria-label="Pedidos por estado" className="grid grid-cols-2 gap-2 sm:grid-cols-5">
      {ORDER_STATUS_FLOW.map((status) => (
        <li key={status}>
          <Link
            href={`/pedidos?estado=${status}`}
            className="group flex h-full flex-col rounded-2xl border border-line bg-paper px-4 py-4 transition-colors hover:border-sky"
          >
            <span className="flex items-center gap-2 text-sm font-medium text-ink-soft group-hover:text-ink">
              <span aria-hidden className={`size-2 rounded-full ${STATUS_DOT_CLASSES[status]}`} />
              {ORDER_STATUS_LABELS[status]}
            </span>
            <span className="mt-2 font-heading text-4xl font-semibold text-ink tabular-nums">
              {countByStatus[status] ?? 0}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
