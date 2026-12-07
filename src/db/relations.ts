import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  haircuts: {
    user: r.one.users({
      from: r.haircuts.userId,
      to: r.users.id,
    }),
    services: r.many.services(),
  },
  users: {
    haircuts: r.many.haircuts(),
    services: r.many.services(),
    subscription: r.one.subscriptions(),
  },
  services: {
    haircut: r.one.haircuts({
      from: r.services.haircutId,
      to: r.haircuts.id,
    }),
    user: r.one.users({
      from: r.services.userId,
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
