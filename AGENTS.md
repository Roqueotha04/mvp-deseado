# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
> `middleware` ahora es `proxy.ts` (runtime Node). `cookies()`, `params` y `searchParams` son async. `PageProps<"/ruta">` lo genera el build.

# Deseado — Sistema de gestión

Panel interno para que Deseado (cold brew en lata) deje las planillas de Excel: un admin inicia sesión, carga productos y clientes, arma pedidos (minoristas, mayoristas, distribución) y sigue su estado con trazabilidad completa. Próxima etapa: endpoint para un chatbot de WhatsApp/Instagram que levante y modifique pedidos.

> **Precedencia ante conflicto:** las skills (`.claude/skills/`) mandan primero, luego `CLAUDE.md`, y por último este `AGENTS.md`. Las reglas de *landing* de `landing-generator` y las *standing defaults* de landings de `frontend-design` **no aplican** a este proyecto: no es una landing. `frontend-design`, `impeccable` y `design-taste-frontend` sirven como checklist de calidad de UI.

## Regla #0 — Clean code, sin excepciones
- Nombres descriptivos en todo (variables, funciones, componentes, archivos).
- Componentes y módulos pequeños, de una sola responsabilidad.
- Sin comentarios en el código; el código se explica solo.
- Si una solución rápida ensucia el código, no se usa: se busca la versión limpia.

## Stack
Next.js 16 (App Router, Server Components + Server Actions) + React 19 + Tailwind CSS 4 + TypeScript + Zod 4 + Drizzle ORM + Neon Postgres (`@neondatabase/serverless`, driver HTTP) + `jose` (sesión JWT en cookie).
- Versiones congeladas: nunca downgradear Next/React/Tailwind/TS. Verificar peer deps antes de agregar librerías.
- Gestor de paquetes: **pnpm**. No introducir lockfiles de `npm`/`yarn`.
- Tailwind 4: tema en `app/globals.css` (`:root` + `@theme inline`). No hay `tailwind.config.ts`.
- **No** es export estático: hay servidor, base de datos y sesión. No volver a poner `output: 'export'`.
- Alias `@/*` → raíz del proyecto.

## Arquitectura
```
app/
  login/                 login (pública)
  (panel)/               todo lo protegido; layout.tsx llama requireAdmin()
    page.tsx             tablero
    pedidos/ · pedidos/nuevo/ · pedidos/[id]/ · pedidos/[id]/editar/
    clientes/ · clientes/nuevo/ · clientes/[id]/ · clientes/[id]/editar/
    productos/ · productos/nuevo/ · productos/[id]/
actions/                 Server Actions ("use server"): auth, orders, customers, products
lib/
  db/                    schema.ts (Drizzle) · client.ts (getDb lazy) · errors.ts
  auth/                  password (scrypt) · session-token (jose) · session (cookies) · dal (requireAdmin)
  orders/                status (máquina de estados) · labels · pricing · order-schema (Zod)
                         order-queries · order-mutations · order-filters · actor
  customers/ · products/ mismo patrón: *-schema, *-queries, *-mutations
components/
  ui/ layout/ orders/ customers/ products/ dashboard/ auth/
scripts/                 seed.ts · import-shopify-products.ts · data/
proxy.ts                 redirección optimista a /login sin sesión
```
- Las rutas **solo componen**: leen datos con `*-queries` y renderizan componentes.
- Las **reglas de negocio viven en `lib/`**, nunca en actions ni componentes. Las Server Actions solo: verifican sesión → validan con Zod → llaman a `lib/*-mutations` → `revalidatePath`/`redirect`.
- Toda mutación de pedidos recibe un `Actor` (`admin` | `chatbot` | `system`) y deja un evento en `order_events`. El futuro endpoint del chatbot debe reutilizar `lib/orders/order-mutations.ts` tal cual, con `actor.type = "chatbot"`.
- Server Components por defecto; `"use client"` solo para formularios con estado (`useActionState`) o navegación activa (`usePathname`).
- Los módulos de queries importan `server-only`. `lib/db/client.ts`, `lib/auth/password.ts` y las mutaciones no, porque los usan los scripts de `tsx`.

## Dominio
- **Pedido**: `type` (retail | wholesale | distribution), `channel` (admin_panel | whatsapp | instagram | web | phone), `status`.
- **Estados** (`lib/orders/status.ts`): pending → confirmed → preparing → in_transit → delivered; cancelled desde pending/confirmed/preparing. Los productos solo se modifican en pending/confirmed (`canEditItems`). Esa es la condición que va a usar el chatbot.
- **Precios**: en centavos (`*_cents`, enteros). Precio por lata minorista y mayorista; mayorista y distribución usan el mayorista. El servidor siempre recalcula precios desde la base; nunca confía en el cliente.
- **Ítems**: guardan `productName` y `unitPriceCents` como snapshot del momento del pedido.
- **Clientes**: teléfono normalizado `+549…` e Instagram sin `@` en minúscula, ambos únicos: son las claves con las que el chatbot va a identificar al cliente.
- Cambio de estado: un solo `UPDATE … WHERE status = actual` + `INSERT` del evento en un CTE (atómico, sin carreras). Crear/editar ítems usa `db.batch` (transacción HTTP de Neon).

## Base de datos
- Variables en `.env.local` (ver `.env.example`): `DATABASE_URL`, `SESSION_SECRET` (≥32 chars), `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`.
- `pnpm db:push` aplica el esquema · `pnpm db:seed` crea/actualiza el admin y el catálogo base · `pnpm db:import-products [--dry-run]` sincroniza fotos y descripciones desde la tienda Shopify (no pisa precios).

## Ejecución — alcance estricto
- La **única** verificación permitida es `pnpm build`.
- **Prohibido sin pedido explícito**: `pnpm dev`, abrir navegador, screenshots, o correr scripts contra la base.

## Diseño
- Mobile-first y responsive sin excepción. En mobile la navegación es una barra inferior; en desktop, sidebar.
- Listas de datos (pedidos, clientes): filas apiladas legibles en mobile, no carrusel (es una herramienta de trabajo, no una landing).
- Paleta del logo: coral `--coral` (marco de navegación), amarillo `--sun` (acción principal), azul `--sky` (acento y sombra desplazada), crema `--cream` (fondo), tinta `--ink` (texto y títulos).
- Fuentes: Fredoka (títulos) + DM Sans (texto y cifras con `tabular-nums`).
- Elemento distintivo: sombra desplazada azul (`shadow-offset`) en el botón principal y el paso actual del recorrido del pedido. No repartirla en otros lados.
- Copy en español argentino (voseo), verbos concretos en botones ("Crear pedido", "Despachar").
