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
      with: { subscription: true },
      columns: { passwordHash: false },
    });

    return user
      ? {
          id: user.id,
          name: user.name,
          email: user.email,
          address: user.address,
          subscription: user.subscription
            ? {
                id: user.subscription.id,
                status: user.subscription.status,
                priceId: user.subscription.priceId,
              }
            : null,
        }
      : null;
  }
}
