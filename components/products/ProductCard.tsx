import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/db/schema";
import { formatCurrency } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  const specs = [product.volumeMl && `${product.volumeMl} ml`, product.caffeineMg && `${product.caffeineMg} mg cafeína`]
    .filter(Boolean)
    .join(" · ");

  return (
    <Link
      href={`/productos/${product.id}`}
      className={`group flex gap-4 rounded-2xl border border-line bg-paper p-4 transition-colors hover:border-sky ${
        product.isActive ? "" : "opacity-60"
      }`}
    >
      <div className="img-shimmer relative size-20 shrink-0 overflow-hidden rounded-xl">
        {product.imageUrl && (
          <Image src={product.imageUrl} alt={`Lata de ${product.name}`} fill sizes="80px" className="object-cover" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-heading text-lg font-semibold text-ink group-hover:text-sky">{product.name}</h2>
          {!product.isActive && (
            <span className="shrink-0 rounded-full bg-ink/8 px-2 py-0.5 text-xs font-semibold text-ink-soft">Pausado</span>
          )}
        </div>
        {specs && <p className="text-xs text-ink-soft">{specs}</p>}
        <dl className="mt-2 flex gap-5 text-sm">
          <div>
            <dt className="text-xs text-ink-soft">Minorista</dt>
            <dd className="font-semibold tabular-nums">{formatCurrency(product.retailPriceCents)}</dd>
          </div>
          {product.wholesalePriceCents && (
            <div>
              <dt className="text-xs text-ink-soft">Mayorista</dt>
              <dd className="font-semibold tabular-nums">{formatCurrency(product.wholesalePriceCents)}</dd>
            </div>
          )}
        </dl>
      </div>
    </Link>
  );
}
