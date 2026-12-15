import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  haircuts: {
    user: r.one.users({
      from: r.haircuts.userId,
      to: r.users.id,
    }),
    appointments: r.many.appointments(),
  },
  users: {
    haircuts: r.many.haircuts(),
    appointments: r.many.appointments(),
    subscription: r.one.subscriptions(),
  },
  appointments: {
    haircut: r.one.haircuts({
      from: r.appointments.haircutId,
      to: r.haircuts.id,
    }),
    user: r.one.users({
      from: r.appointments.userId,
      to: r.users.id,
    }),
  },
  subscriptions: {
    user: r.one.users({
      from: r.subscriptions.userId,
      to: r.users.id,
    }),
  },
}));
