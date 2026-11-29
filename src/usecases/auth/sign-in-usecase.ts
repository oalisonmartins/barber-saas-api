import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import jwt from "jsonwebtoken";
import { db } from "@/db";
import { professionals } from "@/db/schema";
import { InvalidCredentialsError } from "@/errors";
import type { SignInInput } from "@/schemas/types";

export class SignInUseCase {
  async execute(input: SignInInput) {
    const { email, password } = input;

    const [existentProfessionalAccount] = await db
      .select()
      .from(professionals)
      .where(eq(professionals.email, email))
      .limit(1);

    if (!existentProfessionalAccount) {
      throw new InvalidCredentialsError();
    }

    const isPasswordMatch = await bcrypt.compare(
      password,
      existentProfessionalAccount.passwordHash,
    );

    if (!isPasswordMatch) {
      throw new InvalidCredentialsError();
    }

    const accessToken = jwt.sign(
      {
        name: existentProfessionalAccount.name,
        email: existentProfessionalAccount.email,
      },
      String(process.env.JWT_SECRET),
      {
        subject: existentProfessionalAccount.id,
        expiresIn: "30d",
      },
    );

    return { accessToken };
  }
}
