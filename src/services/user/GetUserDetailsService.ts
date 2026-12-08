import { db } from "@/db";

interface GetUserDetailsRequest {
  userId: string;
}

export class GetUserDetailsService {
  async execute({ userId }: GetUserDetailsRequest) {
    const user = await db.query.users.findFirst({
      where: { id: userId },
      with: { subscription: { columns: { userId: false } } },
      columns: { passwordHash: false },
    });

    if (!user) {
      throw new Error("Authenticated user not found.");
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      address: user.address,
      subscription: user.subscription ? user.subscription : null,
    };
  }
}
