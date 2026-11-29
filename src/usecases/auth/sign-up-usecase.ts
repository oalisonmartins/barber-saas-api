import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import jwt from "jsonwebtoken";
import { db } from "@/db";
import { professionals } from "@/db/schema";
import { ExistentProfessionalAccountError, UnexpectedError } from "@/errors";
import type { SignUpInput } from "@/schemas/types";

export class SignUpUseCase {
  async execute(input: SignUpInput) {
    const { name, email, password } = input;

    const [existentProfessionalAccount] = await db
      .select()
      .from(professionals)
      .where(eq(professionals.email, email))
      .limit(1);

    if (existentProfessionalAccount) {
      throw new ExistentProfessionalAccountError();
    }

    const passwordHash = await bcrypt.hash(password, 8);

    const [professional] = await db
      .insert(professionals)
      .values({
        name,
        email,
        passwordHash,
      })
      .returning();

    if (!professional) {
      throw new UnexpectedError(
        "Erro ao criar profissional no banco de dados.",
      );
    }

    const accessToken = jwt.sign(
      {
        name: professional.name,
        email: professional.email,
      },
      String(process.env.JWT_SECRET),
      {
        subject: professional.id,
        expiresIn: "30d",
      },
    );

    return { accessToken };
  }
}
