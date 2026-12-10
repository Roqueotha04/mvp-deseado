export function normalizePhone(phone: string): string {
  return `+${phone.replace(/\D/g, "")}`;
}

export function normalizeInstagramHandle(handle: string): string {
  return handle.trim().replace(/^@/, "").toLowerCase();
}
