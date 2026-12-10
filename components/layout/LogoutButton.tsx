import { logout } from "@/actions/auth";

export function LogoutButton({ className = "" }: { className?: string }) {
  return (
    <form action={logout}>
      <button type="submit" className={`text-sm font-medium underline-offset-4 hover:underline ${className}`}>
        Cerrar sesión
      </button>
    </form>
  );
}
