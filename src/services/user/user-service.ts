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
import type { AuthUserInput, AuthUserOutput } from "@/types/user/auth-user";
import type { CreateUserInput, CreateUserOutput } from "@/types/user/create-user";
import type { GetUserDetailsInput, GetUserDetailsOutput } from "@/types/user/get-user-details";
import type { UpdateUserInput, UpdateUserOutput } from "@/types/user/update-user";

export class UserService {
  async create({ name, email, password }: CreateUserInput): Promise<CreateUserOutput> {
    const existentUser = await db.query.users.findFirst({
      where: { email },
    });

    if (existentUser) {
      throw new BarbershopAlreadyExistsError();
    }

    const hashSalt = await bcrypt.genSalt();
    const passwordHash = await bcrypt.hash(password, hashSalt);

    const [user] = await db
      .insert(users)
      .values({
        name,
        email,
        passwordHash,
      })
      .returning();

    if (!user) {
      throw new BarbershopCreationFailedError();
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  async auth({ email, password }: AuthUserInput): Promise<AuthUserOutput> {
    const user = await db.query.users.findFirst({
      where: { email },
      with: {
        subscription: { columns: { userId: false } },
      },
    });

    if (!user) {
      throw new InvalidCredentialsError();
    }

    const isPasswordMatch = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordMatch) {
      throw new InvalidCredentialsError();
    }

    const accessToken = issueAccessToken(user.id);

    return {
      accessToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        subscription: user.subscription ?? null,
      },
    };
  }

  async getDetails({ userId }: GetUserDetailsInput): Promise<GetUserDetailsOutput> {
    const user = await db.query.users.findFirst({
      where: { id: userId },
      with: {
        subscription: { columns: { userId: false } },
      },
      columns: { passwordHash: false },
    });

    if (!user) {
      throw new AuthenticatedBarbershopNotFoundError();
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      address: user.address,
      subscription: user.subscription ?? null,
    };
  }

  async update({ userId, name, address }: UpdateUserInput): Promise<UpdateUserOutput> {
    const user = await db.query.users.findFirst({
      where: { id: userId },
    });

    if (!user) {
      throw new AuthenticatedBarbershopNotFoundError();
    }

    const [updatedUser] = await db.update(users).set({ name, address }).where(eq(users.id, user.id)).returning();

    if (!updatedUser) {
      throw new BarbershopUpdateFailedError();
    }

    return {
      id: updatedUser.id,
      name: updatedUser.name,
      address: updatedUser.address,
      createdAt: updatedUser.createdAt,
      updatedAt: updatedUser.updatedAt,
    };
  }
}
