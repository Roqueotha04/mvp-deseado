import Link from "next/link";
import { MonthSummary } from "@/components/dashboard/MonthSummary";
import { PipelineOverview } from "@/components/dashboard/PipelineOverview";
import { OrderList } from "@/components/orders/OrderList";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/LinkButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { requireAdmin } from "@/lib/auth/dal";
import { getDashboardSummary } from "@/lib/orders/order-queries";

export default async function DashboardPage() {
  const [admin, summary] = await Promise.all([requireAdmin(), getDashboardSummary()]);
  const firstName = admin.name.split(" ")[0];

  return (
    <>
      <PageHeader
        eyebrow="Inicio"
        title={`Hola, ${firstName}`}
        description="Así vienen los pedidos hoy. Tocá un estado para ver cuáles son."
        actions={<LinkButton href="/pedidos/nuevo">Nuevo pedido</LinkButton>}
      />
      <div className="flex flex-col gap-6">
        <PipelineOverview countByStatus={summary.countByStatus} />
        <MonthSummary orderCount={summary.monthOrderCount} revenueCents={summary.monthRevenueCents} />
        <section>
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="font-heading text-xl font-semibold text-ink">Últimos pedidos</h2>
            <Link href="/pedidos" className="text-sm font-semibold text-sky hover:underline">
              Ver todos
            </Link>
          </div>
          {summary.recentOrders.length > 0 ? (
            <OrderList orders={summary.recentOrders} />
          ) : (
            <EmptyState
              title="Todavía no hay pedidos"
              description="Cuando cargues el primero, lo vas a ver acá con su estado."
              action={<LinkButton href="/pedidos/nuevo">Cargar el primer pedido</LinkButton>}
            />
          )}
        </section>
      </div>
    </>
  );
}
