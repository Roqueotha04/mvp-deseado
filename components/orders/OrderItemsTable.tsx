import type { OrderItem } from "@/lib/db/schema";
import { formatCurrency } from "@/lib/format";

interface OrderItemsTableProps {
  items: readonly OrderItem[];
  totalCents: number;
}

export function OrderItemsTable({ items, totalCents }: OrderItemsTableProps) {
  const totalCans = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <table className="w-full text-left">
      <caption className="sr-only">Productos del pedido</caption>
      <thead>
        <tr className="border-b border-line text-xs font-semibold tracking-wide text-ink-soft uppercase">
          <th scope="col" className="pb-2 font-semibold">Sabor</th>
          <th scope="col" className="pb-2 text-right font-semibold">Latas</th>
          <th scope="col" className="hidden pb-2 text-right font-semibold sm:table-cell">Precio x lata</th>
          <th scope="col" className="pb-2 text-right font-semibold">Subtotal</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {items.map((item) => (
          <tr key={item.id}>
            <td className="py-3 font-medium text-ink">{item.productName}</td>
            <td className="py-3 text-right tabular-nums">{item.quantity}</td>
            <td className="hidden py-3 text-right text-ink-soft tabular-nums sm:table-cell">
              {formatCurrency(item.unitPriceCents)}
            </td>
            <td className="py-3 text-right font-medium tabular-nums">
              {formatCurrency(item.unitPriceCents * item.quantity)}
            </td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr className="border-t-2 border-ink/80">
          <th scope="row" className="pt-3 font-heading text-lg font-semibold">Total</th>
          <td className="pt-3 text-right font-semibold tabular-nums">{totalCans}</td>
          <td className="hidden sm:table-cell" />
          <td className="pt-3 text-right font-heading text-xl font-semibold tabular-nums">
            {formatCurrency(totalCents)}
          </td>
        </tr>
      </tfoot>
    </table>
  );
}
