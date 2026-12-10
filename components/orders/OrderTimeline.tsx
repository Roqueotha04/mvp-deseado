import type { OrderEvent } from "@/lib/db/schema";
import { formatDateTime } from "@/lib/format";
import { describeEventActor, describeOrderEvent } from "@/lib/orders/event-descriptions";

export function OrderTimeline({ events }: { events: readonly OrderEvent[] }) {
  return (
    <ol className="relative flex flex-col gap-5 border-l-2 border-dashed border-ink/15 pl-5">
      {events.map((event) => (
        <li key={event.id} className="relative">
          <span
            aria-hidden
            className={`absolute top-1.5 -left-[1.6rem] size-3 rounded-full ring-4 ring-paper ${
              event.kind === "status_changed" ? "bg-sky" : "bg-sun"
            }`}
          />
          <p className="font-semibold text-ink">{describeOrderEvent(event)}</p>
          {event.note && <p className="mt-0.5 text-ink">{event.note}</p>}
          <p className="mt-0.5 text-xs text-ink-soft">
            {formatDateTime(event.createdAt)} · {describeEventActor(event)}
          </p>
        </li>
      ))}
    </ol>
  );
}
