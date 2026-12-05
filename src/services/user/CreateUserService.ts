import bcrypt from "bcryptjs";
import { db } from "@/db";
import { users } from "@/db/schema";

interface CreateUserRequest {
  name: string;
  email: string;
  password: string;
}

export class CreateUserService {
  async execute(input: CreateUserRequest) {
    const name = input.name?.trim();
    const email = input.email?.trim().toLowerCase();
    const password = input.password;

    if (!name || !email || !password) {
      throw new Error("Some fields is missing to create user.");
    }

    const existentUser = await db.query.users.findFirst({
      where: { email },
    });

    if (existentUser) {
      throw new Error("User already exists.");
    }

    const hashSalt = await bcrypt.genSalt();
    const passwordHash = await bcrypt.hash(password, hashSalt);

    const [user] = await db
      .insert(users)
      .values({ name, email, passwordHash })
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
