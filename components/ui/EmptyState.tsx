import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-ink/20 bg-paper/60 px-6 py-12 text-center">
      <p className="font-heading text-xl font-semibold text-ink">{title}</p>
      <p className="mx-auto mt-2 max-w-sm text-ink-soft">{description}</p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}
