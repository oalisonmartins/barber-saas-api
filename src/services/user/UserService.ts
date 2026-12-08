import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { AuthenticatedBarbershopNotFoundError } from "@/errors/application/barbershop/authenticated-barbershop-not-found-error";
import { BarbershopAlreadyExistsError } from "@/errors/application/barbershop/barbershop-already-exists-error";
import { BarbershopCreationFailedError } from "@/errors/application/barbershop/barbershop-creation-failed-error";
import { BarbershopUpdateFailedError } from "@/errors/application/barbershop/barbershop-update-failed-error";
import { InvalidCredentialsError } from "@/errors/application/barbershop/invalid-credentials-error";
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

    if (existentUser) throw new BarbershopAlreadyExistsError();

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

    if (!user) throw new BarbershopCreationFailedError();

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

    if (!user) throw new InvalidCredentialsError();

    const isPasswordMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordMatch) throw new InvalidCredentialsError();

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

    if (!user) throw new AuthenticatedBarbershopNotFoundError();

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

    if (!user) throw new AuthenticatedBarbershopNotFoundError();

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

    if (!updatedUser) throw new BarbershopUpdateFailedError();

    return {
      id: updatedUser.id,
      name: updatedUser.name,
      address: updatedUser.address,
    };
  }
}
