import { db } from "@/db";
import type { GetSubscriptionInput, GetSubscriptionOutput } from "@/types/subscription/get-subscription";

export class SubscriptionService {
  async get({ barbershopId }: GetSubscriptionInput): Promise<GetSubscriptionOutput> {
    const subscription = await db.query.subscriptions.findFirst({
      where: { barbershopId },
      columns: { barbershopId: false },
    });

    return { subscription: subscription ?? null };
  }
}
