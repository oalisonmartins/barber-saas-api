import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  haircuts: {
    user: r.one.users({
      from: r.haircuts.userId,
      to: r.users.id,
      alias: "haircuts_userId_users_id",
    }),
    users: r.many.users({
      from: r.haircuts.id.through(r.services.haircutId),
      to: r.users.id.through(r.services.userId),
      alias: "haircuts_id_users_id_via_services",
    }),
    services: r.one.services(),
  },
  users: {
    haircutsUserId: r.one.haircuts({
      alias: "haircuts_userId_users_id",
    }),
    haircutsViaServices: r.many.haircuts({
      alias: "haircuts_id_users_id_via_services",
    }),
    services: r.one.services(),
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
