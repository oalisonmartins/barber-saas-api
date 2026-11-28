import { sql } from "drizzle-orm";
import {
  boolean,
  integer,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";

export const haircuts = pgTable(
  "haircuts",
  {
    id: uuid().defaultRandom().primaryKey(),
    name: text().notNull(),
    priceInCents: integer("price_in_cents").notNull(),
    isActive: boolean("is_active").default(true).notNull(),
    userId: text("user_id").notNull(),
    createdAt: timestamp("created_at").default(sql`now()`).notNull(),
    updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
  },
  (table) => [unique("haircuts_user_id_key").on(table.userId)],
);

export const services = pgTable(
  "services",
  {
    id: uuid().defaultRandom().primaryKey(),
    customerName: text("customer_name").notNull(),
    haircutId: text("haircut_id").notNull(),
    userId: text("user_id").notNull(),
    createdAt: timestamp("created_at").default(sql`now()`).notNull(),
    updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
  },
  (table) => [
    unique("services_haircut_id_key").on(table.haircutId),
    unique("services_user_id_key").on(table.userId),
  ],
);

export const subscriptions = pgTable(
  "subscriptions",
  {
    id: uuid().defaultRandom().primaryKey(),
    status: text().notNull(),
    priceId: text().notNull(),
    userId: text("user_id").notNull(),
    createdAt: timestamp("created_at").default(sql`now()`).notNull(),
    updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
  },
  (table) => [unique("subscriptions_user_id_key").on(table.userId)],
);

export const users = pgTable(
  "users",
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
  (table) => [unique("users_email_key").on(table.email)],
);
