import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import jwt from "jsonwebtoken";
import { db } from "@/db";
import { users } from "@/db/schema";
import { InvalidCredentialsError } from "@/errors";
import type { SignInSchemaInput } from "@/schemas";

export class SignInUseCase {
  async execute(input: SignInSchemaInput) {
    const { email, password } = input;

    const [existentUser] = await db
      .select()
      .from(users)
      .where(eq(users.email, email));

    if (!existentUser) {
      throw new InvalidCredentialsError();
    }

    const isPasswordMatch = await bcrypt.compare(
      password,
      existentUser.passwordHash,
    );

    if (!isPasswordMatch) {
      throw new InvalidCredentialsError();
    }

    const accessToken = jwt.sign(
      {
        name: existentUser.name,
        email: existentUser.email,
      },
      String(process.env.JWT_SECRET),
      {
        subject: existentUser.id,
        expiresIn: "30d",
      },
    );

    return { accessToken };
  }
}
