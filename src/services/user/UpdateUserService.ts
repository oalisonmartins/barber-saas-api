import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";

interface UpdateUserRequest {
  userId: string;
  data: {
    name?: string;
    address?: string;
  };
}

export class UpdateUserService {
  async execute(input: UpdateUserRequest) {
    const userId = input.userId;
    const { name, address } = input.data;

    if (!name && !address) {
      throw new Error("No fields provided to update.");
    }

    const user = await db.query.users.findFirst({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("No user found to update.");
    }

    const [updatedUser] = await db
      .update(users)
      .set({ name, address })
      .where(eq(users.id, userId))
      .returning();

    if (!updatedUser) {
      throw new Error("User updation failed.");
    }

    return {
      id: updatedUser.id,
      ...(name ? { name: updatedUser.name } : {}),
      ...(address ? { address: updatedUser.address } : {}),
    };
  }
}
