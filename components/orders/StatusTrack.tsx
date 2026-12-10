import type { OrderStatus } from "@/lib/db/schema";
import { ORDER_STATUS_LABELS } from "@/lib/orders/labels";
import { ORDER_STATUS_FLOW } from "@/lib/orders/status";

type StepState = "done" | "current" | "upcoming";

const STEP_CLASSES: Record<StepState, string> = {
  done: "bg-sky text-paper",
  current: "bg-sun text-ink shadow-offset",
  upcoming: "bg-paper text-ink-soft border border-dashed border-ink/25",
};

function resolveStepState(stepIndex: number, currentIndex: number): StepState {
  if (stepIndex < currentIndex) return "done";
  if (stepIndex === currentIndex) return "current";
  return "upcoming";
}

export function StatusTrack({ status }: { status: OrderStatus }) {
  if (status === "cancelled") {
    return (
      <p className="rounded-2xl bg-ink/5 px-5 py-4 font-heading text-lg font-medium text-ink-soft">
        Este pedido fue cancelado.
      </p>
    );
  }

  const currentIndex = ORDER_STATUS_FLOW.indexOf(status);

  return (
    <ol aria-label="Recorrido del pedido" className="flex gap-1.5 overflow-x-auto pb-1 sm:gap-2">
      {ORDER_STATUS_FLOW.map((step, stepIndex) => {
        const state = resolveStepState(stepIndex, currentIndex);
        return (
          <li
            key={step}
            aria-current={state === "current" ? "step" : undefined}
            className={`min-w-28 flex-1 rounded-xl px-3 py-2.5 text-center text-sm font-semibold whitespace-nowrap ${STEP_CLASSES[state]}`}
          >
            {ORDER_STATUS_LABELS[step]}
          </li>
        );
      })}
    </ol>
  );
}
