import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";

interface UpdateUserRequest {
  userId: string;
  name?: string;
  address?: string;
}

export class UpdateUserService {
  async execute({ userId, name, address }: UpdateUserRequest) {
    const user = await db.query.users.findFirst({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("Authenticated user not found.");
    }

    const nameWithoutWhitespaces = name?.trim();
    const addressWithoutWhitespaces = address?.trim();

    const [updatedUser] = await db
      .update(users)
      .set({
        name: nameWithoutWhitespaces,
        address: addressWithoutWhitespaces,
      })
      .where(eq(users.id, userId))
      .returning();

    if (!updatedUser) {
      throw new Error("User updation failed.");
    }

    return {
      id: updatedUser.id,
      name: updatedUser.name,
      address: updatedUser.address,
    };
  }
}
