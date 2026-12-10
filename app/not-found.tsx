import { LinkButton } from "@/components/ui/LinkButton";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-heading text-6xl font-semibold text-coral">404</p>
      <h1 className="font-heading text-2xl font-semibold text-ink">No encontramos esa página</h1>
      <p className="text-ink-soft">Puede que el pedido o el cliente ya no exista.</p>
      <LinkButton href="/">Volver al inicio</LinkButton>
    </main>
  );
}
