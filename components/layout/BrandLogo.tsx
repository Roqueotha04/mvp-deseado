import Image from "next/image";
import Link from "next/link";

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Deseado, ir al inicio" className={`block overflow-hidden ${className}`}>
      <Image
        src="/logo-deseado.jpg"
        alt="Deseado"
        width={655}
        height={655}
        priority
        className="h-full w-full object-cover"
      />
    </Link>
  );
}
