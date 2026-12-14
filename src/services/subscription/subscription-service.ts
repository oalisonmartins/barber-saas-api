import { db } from "@/db";
import type { GetSubscriptionInput, GetSubscriptionOutput } from "@/types/subscription/get-subscription";

export class SubscriptionService {
  async get({ userId }: GetSubscriptionInput): Promise<GetSubscriptionOutput> {
    const subscription = await db.query.subscriptions.findFirst({
      where: { userId },
      columns: { userId: false },
    });

    return { subscription: subscription ?? null };
  }
}
