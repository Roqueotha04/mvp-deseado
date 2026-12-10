import type { Metadata } from "next";
import Image from "next/image";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Ingresar" };

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <div className="ticket-edge relative flex min-h-56 items-center justify-center overflow-hidden bg-coral bg-bottom lg:min-h-dvh">
        <Image
          src="/logo-deseado.jpg"
          alt="Deseado"
          width={655}
          height={655}
          priority
          className="w-72 sm:w-96"
        />
      </div>
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <h1 className="font-heading text-3xl font-semibold text-ink">Panel de gestión</h1>
          <p className="mt-2 mb-8 text-ink-soft">
            Pedidos mayoristas, minoristas y distribución, en un solo lugar.
          </p>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
