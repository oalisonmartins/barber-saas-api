import { db } from "@/db";

interface GetSubscriptionRequest {
  userId: string;
}

export class GetSubscriptionService {
  async execute({ userId }: GetSubscriptionRequest) {
    const subscription = await db.query.subscriptions.findFirst({
      where: { userId },
      columns: { userId: false },
    });

    return subscription ?? null;
  }
}
