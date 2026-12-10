import {
  boolean,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const customerSegmentEnum = pgEnum("customer_segment", [
  "retail",
  "wholesale",
  "distributor",
]);

export const orderTypeEnum = pgEnum("order_type", [
  "retail",
  "wholesale",
  "distribution",
]);

export const orderChannelEnum = pgEnum("order_channel", [
  "admin_panel",
  "whatsapp",
  "instagram",
  "web",
  "phone",
]);

export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "confirmed",
  "preparing",
  "in_transit",
  "delivered",
  "cancelled",
]);

export const orderEventKindEnum = pgEnum("order_event_kind", [
  "created",
  "status_changed",
  "items_updated",
  "note_added",
]);

export const actorTypeEnum = pgEnum("actor_type", ["admin", "chatbot", "system"]);

const timestamps = {
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp({ withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

export const admins = pgTable("admins", {
  id: uuid().primaryKey().defaultRandom(),
  email: text().notNull().unique(),
  name: text().notNull(),
  passwordHash: text().notNull(),
  ...timestamps,
});

export const products = pgTable("products", {
  id: uuid().primaryKey().defaultRandom(),
  slug: text().notNull().unique(),
  name: text().notNull(),
  description: text(),
  caffeineMg: integer(),
  volumeMl: integer(),
  retailPriceCents: integer().notNull(),
  wholesalePriceCents: integer(),
  imageUrl: text(),
  isActive: boolean().notNull().default(true),
  ...timestamps,
});

export const customers = pgTable(
  "customers",
  {
    id: uuid().primaryKey().defaultRandom(),
    name: text().notNull(),
    segment: customerSegmentEnum().notNull().default("retail"),
    phone: text().unique(),
    instagramHandle: text().unique(),
    email: text(),
    address: text(),
    city: text(),
    notes: text(),
    ...timestamps,
  },
  (table) => [index("customers_name_idx").on(table.name)],
);

export const orders = pgTable(
  "orders",
  {
    id: uuid().primaryKey().defaultRandom(),
    number: integer().notNull().unique().generatedAlwaysAsIdentity(),
    customerId: uuid()
      .notNull()
      .references(() => customers.id, { onDelete: "restrict" }),
    type: orderTypeEnum().notNull(),
    channel: orderChannelEnum().notNull(),
    status: orderStatusEnum().notNull().default("pending"),
    deliveryAddress: text(),
    notes: text(),
    totalCents: integer().notNull(),
    ...timestamps,
  },
  (table) => [
    index("orders_status_idx").on(table.status),
    index("orders_customer_idx").on(table.customerId),
    index("orders_created_at_idx").on(table.createdAt),
  ],
);

export const orderItems = pgTable(
  "order_items",
  {
    id: uuid().primaryKey().defaultRandom(),
    orderId: uuid()
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    productId: uuid()
      .notNull()
      .references(() => products.id, { onDelete: "restrict" }),
    productName: text().notNull(),
    quantity: integer().notNull(),
    unitPriceCents: integer().notNull(),
  },
  (table) => [index("order_items_order_idx").on(table.orderId)],
);

export const orderEvents = pgTable(
  "order_events",
  {
    id: uuid().primaryKey().defaultRandom(),
    orderId: uuid()
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    kind: orderEventKindEnum().notNull(),
    fromStatus: orderStatusEnum(),
    toStatus: orderStatusEnum(),
    actorType: actorTypeEnum().notNull(),
    actorName: text().notNull(),
    note: text(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("order_events_order_idx").on(table.orderId)],
);

export type Product = typeof products.$inferSelect;
export type Customer = typeof customers.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
export type OrderEvent = typeof orderEvents.$inferSelect;
export type CustomerSegment = (typeof customerSegmentEnum.enumValues)[number];
export type OrderType = (typeof orderTypeEnum.enumValues)[number];
export type OrderChannel = (typeof orderChannelEnum.enumValues)[number];
export type OrderStatus = (typeof orderStatusEnum.enumValues)[number];
export type ActorType = (typeof actorTypeEnum.enumValues)[number];
