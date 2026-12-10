import "./load-env";
import { hashPassword } from "@/lib/auth/password";
import { getDb } from "@/lib/db/client";
import { admins, products } from "@/lib/db/schema";
import { DESEADO_CATALOG } from "./data/deseado-catalog";

function readRequiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Falta ${name} en .env.local`);
  return value;
}

async function seedAdmin() {
  const email = readRequiredEnv("ADMIN_EMAIL").toLowerCase();
  const passwordHash = await hashPassword(readRequiredEnv("ADMIN_PASSWORD"));
  const name = process.env.ADMIN_NAME ?? "Administración Deseado";

  await getDb()
    .insert(admins)
    .values({ email, name, passwordHash })
    .onConflictDoUpdate({ target: admins.email, set: { name, passwordHash } });

  console.log(`Admin listo: ${email}`);
}

async function seedCatalog() {
  const inserted = await getDb()
    .insert(products)
    .values([...DESEADO_CATALOG])
    .onConflictDoNothing({ target: products.slug })
    .returning({ name: products.name });

  console.log(`Productos nuevos: ${inserted.length} de ${DESEADO_CATALOG.length}`);
}

async function seed() {
  await seedAdmin();
  await seedCatalog();
}

seed().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
