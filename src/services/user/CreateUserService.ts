import bcrypt from "bcryptjs";
import { db } from "@/db";
import { users } from "@/db/schema";

interface CreateUserRequest {
  name: string;
  email: string;
  password: string;
}

export class CreateUserService {
  async execute({ name, email, password }: CreateUserRequest) {
    const normalizedEmail = email.trim().toLowerCase();

    const existentUser = await db.query.users.findFirst({
      where: { email: normalizedEmail },
    });

    if (existentUser) {
      throw new Error("User already exists.");
    }

    const hashSalt = await bcrypt.genSalt();
    const passwordHash = await bcrypt.hash(password, hashSalt);

    const nameWithoutWhitespaces = name.trim();

    const [user] = await db
      .insert(users)
      .values({
        name: nameWithoutWhitespaces,
        email: normalizedEmail,
        passwordHash,
      })
      .returning();

    if (!user) {
      throw new Error("User creation failed.");
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
