import { formatCurrency } from "@/lib/format";

interface MonthSummaryProps {
  orderCount: number;
  revenueCents: number;
}

export function MonthSummary({ orderCount, revenueCents }: MonthSummaryProps) {
  return (
    <section
      aria-label="Resumen del mes"
      className="flex flex-col gap-4 rounded-2xl bg-sky px-6 py-5 text-paper sm:flex-row sm:items-center sm:gap-10"
    >
      <p className="font-heading text-lg font-medium text-paper/90">Este mes</p>
      <p>
        <span className="block font-heading text-3xl font-semibold tabular-nums">{orderCount}</span>
        <span className="text-sm text-paper/80">pedidos (sin cancelados)</span>
      </p>
      <p>
        <span className="block font-heading text-3xl font-semibold tabular-nums">
          {formatCurrency(revenueCents)}
        </span>
        <span className="text-sm text-paper/80">vendidos</span>
      </p>
    </section>
  );
}
