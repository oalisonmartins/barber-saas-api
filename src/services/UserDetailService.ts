import { db } from "@/db";

interface UserDetailRequest {
  userId: string;
}

export class UserDetailService {
  async execute(input: UserDetailRequest) {
    const userId = input.userId;

    if (!userId) {
      throw new Error("userId is required.");
    }

    const user = await db.query.users.findFirst({
      where: { id: userId },
      with: { subscriptions: { orderBy: { createdAt: "desc" } } },
      columns: { passwordHash: false },
    });

    return user
      ? {
          id: user.id,
          name: user.name,
          email: user.email,
          address: user.address,
          subscriptions: user.subscriptions
            ? {
                id: user.subscriptions.id,
                status: user.subscriptions.status,
                priceId: user.subscriptions.priceId,
              }
            : null,
        }
      : null;
  }
}
