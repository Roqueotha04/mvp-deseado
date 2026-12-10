import type { Metadata } from "next";
import { DM_Sans, Fredoka } from "next/font/google";
import "./globals.css";

const headingFont = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-heading-face",
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Deseado · Gestión", template: "%s · Deseado" },
  description: "Pedidos, clientes y productos de Deseado en un solo lugar.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${headingFont.variable} ${bodyFont.variable} h-full antialiased`}>
      <body className="min-h-full font-body">{children}</body>
    </html>
  );
}
