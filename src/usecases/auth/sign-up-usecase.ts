import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import jwt from "jsonwebtoken";
import { db } from "@/db";
import { users } from "@/db/schema";
import { UnexpectedError, UserAlreadyExistsError } from "@/errors";
import type { SignUpSchemaInput } from "@/schemas";

export class SignUpUseCase {
  async execute(input: SignUpSchemaInput) {
    const { name, email, password } = input;

    const [existentUser] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existentUser) {
      throw new UserAlreadyExistsError();
    }

    const passwordHash = await bcrypt.hash(password, 8);

    const [user] = await db
      .insert(users)
      .values({
        name,
        email,
        passwordHash,
      })
      .returning();

    if (!user) {
      throw new UnexpectedError("Erro ao criar usuário no banco de dados.");
    }

    const accessToken = jwt.sign(
      {
        name: user.name,
        email: user.email,
      },
      String(process.env.JWT_SECRET),
      {
        subject: user.id,
        expiresIn: "30d",
      },
    );

    return { accessToken };
  }
}
