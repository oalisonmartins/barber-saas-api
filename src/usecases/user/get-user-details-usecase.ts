import { eq, getColumns } from "drizzle-orm";
import { db } from "@/db";
import { subscriptions, users } from "@/db/schema";
import { UserNotFoundError } from "@/errors";
import type { GetUserDetailsSchemaInput } from "@/schemas";

export class GetUserDetailsUseCase {
  async execute(input: GetUserDetailsSchemaInput) {
    const { passwordHash, ...userColumns } = getColumns(users);
    const { userId, ...subscriptionColumns } = getColumns(subscriptions);

    const [user] = await db
      .select({
        ...userColumns,
        subscriptions: {
          ...subscriptionColumns,
        },
      })
      .from(users)
      .where(eq(users.id, input.userId))
      .leftJoin(subscriptions, eq(subscriptions.userId, input.userId));

    if (!user) {
      throw new UserNotFoundError();
    }

    return { user };
  }
}
