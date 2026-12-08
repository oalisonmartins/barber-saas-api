import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { issueAccessToken } from "@/helpers/issue-access-token";
import type {
  AuthUserInput,
  CreateUserInput,
  GetUserDetailsInput,
  UpdateUserInput,
} from "@/types/user";

export class UserService {
  async create({ name, email, password }: CreateUserInput) {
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

  async auth({ email, password }: AuthUserInput) {
    const user = await db.query.users.findFirst({
      where: { email: email.trim().toLowerCase() },
      with: { subscription: { columns: { userId: false } } },
    });

    if (!user) {
      throw new Error("Invalid e-mail or password.");
    }

    const isPasswordMatch = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordMatch) {
      throw new Error("Invalid e-mail or password.");
    }

    const accessToken = issueAccessToken(user.id);

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        subscription: user.subscription ?? null,
        accessToken,
      },
    };
  }

  async getDetails({ userId }: GetUserDetailsInput) {
    const user = await db.query.users.findFirst({
      where: { id: userId },
      with: { subscription: { columns: { userId: false } } },
      columns: { passwordHash: false },
    });

    if (!user) {
      throw new Error("Authenticated user not found.");
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      address: user.address,
      subscription: user.subscription ? user.subscription : null,
    };
  }

  async update({ userId, name, address }: UpdateUserInput) {
    const user = await db.query.users.findFirst({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("Authenticated user not found.");
    }

    const nameWithoutWhitespaces = name?.trim();
    const addressWithoutWhitespaces = address?.trim();

    const [updatedUser] = await db
      .update(users)
      .set({
        name: nameWithoutWhitespaces,
        address: addressWithoutWhitespaces,
      })
      .where(eq(users.id, userId))
      .returning();

    if (!updatedUser) {
      throw new Error("User updation failed.");
    }

    return {
      id: updatedUser.id,
      name: updatedUser.name,
      address: updatedUser.address,
    };
  }
}
