import { eq, getColumns } from "drizzle-orm";
import { db } from "@/db";
import { subscriptions, users } from "@/db/schema";

export class UserService {
  async getDetails(userId: string) {
    const { passwordHash, ...userColumns } = getColumns(users);
    const { userId: _subscriptionUserId, ...subscriptionColumns } =
      getColumns(subscriptions);

    const [user] = await db
      .select({ ...userColumns, subscriptions: { ...subscriptionColumns } })
      .from(users)
      .where(eq(users.id, userId))
      .leftJoin(subscriptions, eq(subscriptions.userId, userId));

    return user ?? null;
  }
}
