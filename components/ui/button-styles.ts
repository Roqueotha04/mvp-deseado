export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

const baseClasses =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-[transform,box-shadow,background-color] disabled:cursor-not-allowed disabled:opacity-60";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-sun text-ink shadow-offset hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-offset-pressed",
  secondary: "border border-ink/25 bg-paper text-ink hover:border-ink/50",
  danger: "border border-coral/40 bg-paper text-coral-deep hover:bg-coral hover:text-paper",
  ghost: "text-ink-soft hover:bg-ink/5 hover:text-ink",
};

export function buttonClasses(variant: ButtonVariant = "primary", className = ""): string {
  return `${baseClasses} ${variantClasses[variant]} ${className}`;
}
