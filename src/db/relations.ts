import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (relationBuilder) => ({
  users: {
    subscriptions: relationBuilder.one.subscriptions(),
    haircuts: relationBuilder.many.haircuts(),
    services: relationBuilder.many.services(),
  },
  subscriptions: {
    user: relationBuilder.one.users({
      from: relationBuilder.subscriptions.userId,
      to: relationBuilder.users.id,
    }),
  },
  haircuts: {
    user: relationBuilder.one.users({
      from: relationBuilder.haircuts.userId,
      to: relationBuilder.users.id,
    }),
    services: relationBuilder.many.services(),
  },
  services: {
    user: relationBuilder.one.users({
      from: relationBuilder.services.userId,
      to: relationBuilder.users.id,
    }),
    haircut: relationBuilder.one.haircuts({
      from: relationBuilder.services.haircutId,
      to: relationBuilder.haircuts.id,
    }),
  },
}));
