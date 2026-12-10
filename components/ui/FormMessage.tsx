interface FormMessageProps {
  message?: string;
}

export function FormMessage({ message }: FormMessageProps) {
  if (!message) return null;
  return (
    <p role="alert" className="rounded-xl bg-coral/10 px-4 py-3 text-sm font-medium text-coral-deep">
      {message}
    </p>
  );
}
