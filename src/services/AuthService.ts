import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import jwt from "jsonwebtoken";
import { db } from "@/db";
import { users } from "@/db/schema";

interface SignUpInput {
  name: string;
  email: string;
  password: string;
}

interface SignInInput {
  email: string;
  password: string;
}

export class AuthService {
  async signUp({ name, email, password }: SignUpInput) {
    const [existentUser] = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existentUser) {
      return null;
    }

    const passwordHash = await bcrypt.hash(password, 8);
    const [user] = await db
      .insert(users)
      .values({ name, email, passwordHash })
      .returning();

    if (!user) {
      throw new Error("Falha ao criar usuário.");
    }

    const accessToken = jwt.sign(
      { name: user.name, email: user.email },
      String(process.env.JWT_SECRET),
      { subject: user.id, expiresIn: "30d" },
    );

    return { accessToken };
  }

  async signIn({ email, password }: SignInInput) {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return null;
    }

    const accessToken = jwt.sign(
      { name: user.name, email: user.email },
      String(process.env.JWT_SECRET),
      { subject: user.id, expiresIn: "30d" },
    );

    return { accessToken };
  }
}
