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

    if (!name) {
      throw new Error("Name is required.");
    }

    const email = input.email?.trim().toLowerCase();
    const password = input.password?.trim().toLowerCase();

    if (!email || !password) {
      throw new Error("Email or password is missing.");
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

    return user;
  }
}
