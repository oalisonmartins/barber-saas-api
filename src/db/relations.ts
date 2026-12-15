import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  haircuts: {
    barbershop: r.one.barbershops({
      from: r.haircuts.barbershopId,
      to: r.barbershops.id,
    }),
    appointments: r.many.appointments(),
  },
  barbershops: {
    haircuts: r.many.haircuts(),
    appointments: r.many.appointments(),
    subscription: r.one.subscriptions(),
  },
  appointments: {
    haircut: r.one.haircuts({
      from: r.appointments.haircutId,
      to: r.haircuts.id,
    }),
    barbershop: r.one.barbershops({
      from: r.appointments.barbershopId,
      to: r.barbershops.id,
    }),
  },
  subscriptions: {
    barbershop: r.one.barbershops({
      from: r.subscriptions.barbershopId,
      to: r.barbershops.id,
    }),
  },
}));
