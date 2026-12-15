import { sql } from "drizzle-orm";
import { boolean, date, integer, pgEnum, pgTable, text, time, timestamp, unique, uuid } from "drizzle-orm/pg-core";

export const appointmentStatus = pgEnum("appointment_status", ["pending", "completed"]);

export const haircuts = pgTable("haircuts", {
  id: uuid().defaultRandom().primaryKey(),
  name: text().notNull(),
  durationInMinutes: integer("duration_in_minutes").notNull().default(30),
  priceInCents: integer("price_in_cents").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  barbershopId: uuid("barbershop_id")
    .notNull()
    .references(() => barbershops.id),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
});

export const appointments = pgTable("appointments", {
  id: uuid().defaultRandom().primaryKey(),
  customerName: text("customer_name").notNull(),
  status: appointmentStatus().default("pending"),
  date: date({ mode: "string" }).notNull(),
  time: time().notNull(),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
  haircutId: uuid("haircut_id")
    .notNull()
    .references(() => haircuts.id),
  barbershopId: uuid("barbershop_id")
    .notNull()
    .references(() => barbershops.id),
});

export const subscriptions = pgTable(
  "subscriptions",
  {
    id: uuid().defaultRandom().primaryKey(),
    status: text().notNull(),
    priceId: text("price_id").notNull(),
    createdAt: timestamp("created_at").default(sql`now()`).notNull(),
    updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
    barbershopId: uuid("barbershop_id")
      .notNull()
      .references(() => barbershops.id),
  },
  (table) => [unique("subscriptions_barbershop_id_key").on(table.barbershopId)],
);

export const barbershops = pgTable(
  "barbershops",
  {
    id: uuid().defaultRandom().primaryKey(),
    name: text().notNull(),
    email: text().notNull(),
    address: text(),
    passwordHash: text("password_hash").notNull(),
    stripeCustomerId: text("stripe_customer_id"),
    createdAt: timestamp("created_at").default(sql`now()`).notNull(),
    updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
  },
  (table) => [unique("barbershops_email_key").on(table.email)],
);
