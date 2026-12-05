import { sql } from "drizzle-orm";
import {
  boolean,
  date,
  integer,
  pgEnum,
  pgTable,
  text,
  time,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";

export const barbershopMembershipRole = pgEnum("barbershop_membership_role", [
  "owner",
  "employee",
]);
export const professionalRole = pgEnum("professional_role", [
  "owner",
  "employee",
]);
export const barbershopOperatingDayOfWeek = pgEnum(
  "barbershop_operating_day_of_week",
  [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "sunday",
    "saturday",
  ],
);
export const customerReferralSource = pgEnum("customer_referral_source", [
  "instagram",
  "google",
  "referral",
  "walk_in",
  "other",
]);
export const serviceCategory = pgEnum("service_category", [
  "hair",
  "beard",
  "combo",
  "esthetics",
]);

export const appointments = pgTable("appointments", {
  id: uuid().defaultRandom().primaryKey(),
  customerId: uuid("customer_id")
    .notNull()
    .references(() => customers.id),
  serviceId: uuid("service_id")
    .notNull()
    .references(() => services.id),
  professionalId: uuid("professional_id")
    .notNull()
    .references(() => professionals.id),
  date: date().notNull(),
  time: time().notNull(),
  observations: text(),
  totalPriceInCents: integer("total_price_in_cents").notNull(),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
});

export const barbershopMembers = pgTable(
  "barbershop_members",
  {
    id: uuid().defaultRandom().primaryKey(),
    professionalId: uuid("professional_id")
      .notNull()
      .references(() => professionals.id),
    barbershopId: uuid("barbershop_id")
      .notNull()
      .references(() => barbershops.id),
    role: barbershopMembershipRole().notNull(),
  },
  (table) => [
    unique("barbershop_members_professional_barbershop_key").on(
      table.professionalId,
      table.barbershopId,
    ),
  ],
);

export const barbershopOperatingDays = pgTable("barbershop_operating_days", {
  id: uuid().defaultRandom().primaryKey(),
  dayOfWeek: barbershopOperatingDayOfWeek("day_of_week").notNull(),
  isOpen: boolean("is_open").default(true).notNull(),
  opensAt: time("opens_at"),
  closesAt: time("closes_at"),
  barbershopId: uuid("barbershop_id")
    .notNull()
    .references(() => barbershops.id),
});

export const barbershops = pgTable("barbershops", {
  id: uuid().defaultRandom().primaryKey(),
  name: text().notNull(),
  schedulingLink: text("scheduling_link").notNull(),
  fullAddress: text("full_address").notNull(),
  zipCode: text("zip_code").notNull(),
  passwordHash: text("password_hash").notNull(),
  passwordChangedAt: timestamp("password_changed_at"),
  isTwoStepsVerificationEnabled: boolean("is_two_steps_verification_enabled")
    .default(false)
    .notNull(),
  stripeCustomerId: text("stripe_customer_id"),
  ownerId: uuid("owner_id")
    .notNull()
    .references(() => professionals.id),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
});

export const customers = pgTable(
  "customers",
  {
    id: uuid().defaultRandom().primaryKey(),
    name: text().notNull(),
    email: text().notNull(),
    phone: text().notNull(),
    birthDate: date("birth_date"),
    observations: text(),
    referralSource: customerReferralSource("referral_source")
      .default("referral")
      .notNull(),
    preferredProfessionalId: uuid("preferred_professional_id")
      .notNull()
      .references(() => professionals.id),
    createdAt: timestamp("created_at").default(sql`now()`).notNull(),
    updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
  },
  (table) => [
    unique("customers_email_key").on(table.email),
    unique("customers_phone_key").on(table.phone),
  ],
);

export const professionals = pgTable(
  "professionals",
  {
    id: uuid().defaultRandom().primaryKey(),
    name: text().notNull(),
    email: text().notNull(),
    passwordHash: text("password_hash").notNull(),
    createdAt: timestamp("created_at").default(sql`now()`).notNull(),
    updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
    coverImageUrl: text("cover_image_url"),
    phone: text(),
  },
  (table) => [
    unique("professionals_email_key").on(table.email),
    unique("professionals_phone_key").on(table.phone),
  ],
);

export const services = pgTable(
  "services",
  {
    id: uuid().defaultRandom().primaryKey(),
    name: text().notNull(),
    priceInCents: integer("price_in_cents").notNull(),
    estimatedDurationInSeconds: integer().notNull(),
    category: serviceCategory().default("hair").notNull(),
    description: text(),
    isActive: boolean("is_active").default(true).notNull(),
    barbershopId: uuid("barbershop_id")
      .notNull()
      .references(() => barbershops.id),
    createdAt: timestamp("created_at").default(sql`now()`).notNull(),
    updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
  },
  (table) => [
    unique("services_barbershop_id_name_key").on(
      table.barbershopId,
      table.name,
    ),
  ],
);

export const subscriptions = pgTable(
  "subscriptions",
  {
    id: uuid().defaultRandom().primaryKey(),
    barbershopId: uuid("barbershop_id")
      .notNull()
      .references(() => barbershops.id),
    status: text().notNull(),
    priceId: text("price_id").notNull(),
    createdAt: timestamp("created_at").default(sql`now()`).notNull(),
    updatedAt: timestamp("updated_at").default(sql`now()`).notNull(),
  },
  (table) => [unique("subscriptions_barbershop_id_key").on(table.barbershopId)],
);
