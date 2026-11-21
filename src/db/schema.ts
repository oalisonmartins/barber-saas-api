import { relations } from "drizzle-orm/_relations";
import {
  pgTable,
  unique,
  integer,
  varchar,
  text,
  timestamp,
  boolean,
} from "drizzle-orm/pg-core";

export const userTable = pgTable("users", {
  id: text().primaryKey(),
  name: text().notNull(),
  email: text().notNull().unique(),
  address: text(),
  passwordHash: text("password_hash").notNull(),
  stripeCustomerId: text("stripe_customer_id"),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

export const userRelations = relations(userTable, ({ many, one }) => ({
  subscription: one(subscriptionTable),
  haircuts: many(haircutTable),
  services: many(serviceTable),
}));

export const subscriptionTable = pgTable("subscriptions", {
  id: text().primaryKey(),
  status: text().notNull(),
  priceId: text().notNull(),
  userId: text("user_id").notNull().unique(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

export const subscriptionRelations = relations(
  subscriptionTable,
  ({ one }) => ({
    user: one(userTable, {
      fields: [subscriptionTable.userId],
      references: [userTable.id],
    }),
  }),
);

export const haircutTable = pgTable("haircuts", {
  id: text().primaryKey(),
  name: text().notNull(),
  priceInCents: integer("price_in_cents").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  userId: text("user_id").notNull().unique(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

export const haircutRelations = relations(haircutTable, ({ one, many }) => ({
  user: one(userTable, {
    fields: [haircutTable.userId],
    references: [userTable.id],
  }),
  services: many(serviceTable),
}));

export const serviceTable = pgTable("services", {
  id: text().primaryKey(),
  customerName: text("customer_name").notNull(),
  haircutId: text("haircut_id").notNull().unique(),
  userId: text("user_id").notNull().unique(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

export const serviceRelations = relations(serviceTable, ({ one }) => ({
  user: one(userTable, {
    fields: [serviceTable.userId],
    references: [userTable.id],
  }),
  haircut: one(haircutTable, {
    fields: [serviceTable.haircutId],
    references: [haircutTable.id],
  }),
}));
