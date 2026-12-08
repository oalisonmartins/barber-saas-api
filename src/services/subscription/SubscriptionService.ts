import { db } from "@/db";
import type { GetSubscriptionInput } from "@/types/subscription";

export class SubscriptionService {
  async get({ userId }: GetSubscriptionInput) {
    const subscription = await db.query.subscriptions.findFirst({
      where: { userId },
      columns: { userId: false },
    });

    return subscription ?? null;
  }
}
