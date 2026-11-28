import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { treeifyError } from "zod";
import { db } from "@/db";
import { users } from "@/db/schema";
import { CreateUserSchema, type CreateUserSchemaInput } from "@/schemas";

export class CreateUserUseCase {
  async execute(input: CreateUserSchemaInput) {
    const { success, error } = CreateUserSchema.safeParse(input);

    if (!success) {
      if (treeifyError(error).properties?.name?.errors.length === 0) {
        throw new Error("E-mail e/ou senha inválidos.");
      }
    }

    const [existentUser] = await db
      .select()
      .from(users)
      .where(eq(users.email, input.email))
      .limit(1);

    if (existentUser) {
      throw new Error("Usuário já existente.");
    }

    const passwordHash = await bcrypt.hash(input.password, 8);

    const [user] = await db
      .insert(users)
      .values({
        name: input.name,
        email: input.email,
        passwordHash,
      })
      .returning({
        id: users.id,
        name: users.name,
        email: users.email,
        createdAt: users.createdAt,
        updatedAt: users.updatedAt,
      });

    return {
      user,
    };
  }
}
