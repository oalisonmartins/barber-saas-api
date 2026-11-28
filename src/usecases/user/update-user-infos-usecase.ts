import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { UnexpectedError, UserNotFoundError } from "@/errors";
import type { UpdateUserInfosSchemaInput } from "@/schemas";

export class UpdateUserInfosUseCase {
  async execute(userId: string, input: UpdateUserInfosSchemaInput) {
    const { name, address } = input;

    const [existentUser] = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (!existentUser) {
      throw new UserNotFoundError();
    }

    const [updatedUser] = await db
      .update(users)
      .set({ name, address })
      .where(eq(users.id, userId))
      .returning({
        name: users.name,
        email: users.email,
        address: users.address,
      });

    if (!updatedUser) {
      throw new UnexpectedError("Erro ao atualizar usuário.");
    }

    return updatedUser;
  }
}
