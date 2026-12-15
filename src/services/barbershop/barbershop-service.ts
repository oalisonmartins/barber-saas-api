import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { barbershops } from "@/db/schema";
import { AuthenticatedBarbershopNotFoundError } from "@/errors/application/barbershop/authenticated-barbershop-not-found-error";
import { BarbershopAlreadyExistsError } from "@/errors/application/barbershop/barbershop-already-exists-error";
import { BarbershopCreationFailedError } from "@/errors/application/barbershop/barbershop-creation-failed-error";
import { BarbershopUpdateFailedError } from "@/errors/application/barbershop/barbershop-update-failed-error";
import { InvalidCredentialsError } from "@/errors/application/barbershop/invalid-credentials-error";
import { issueAccessToken } from "@/helpers/issue-access-token";
import type { AuthBarbershopInput, AuthBarbershopOutput } from "@/types/barbershop/auth-barbershop";
import type { CreateBarbershopInput, CreateBarbershopOutput } from "@/types/barbershop/create-barbershop";
import type { GetBarbershopDetailsInput, GetBarbershopDetailsOutput } from "@/types/barbershop/get-barbershop-details";
import type { UpdateBarbershopInput, UpdateBarbershopOutput } from "@/types/barbershop/update-barbershop";

export class BarbershopService {
  async create({ name, email, password }: CreateBarbershopInput): Promise<CreateBarbershopOutput> {
    const barbershop = await db.query.barbershops.findFirst({
      where: { email },
    });

    if (barbershop) {
      throw new BarbershopAlreadyExistsError();
    }

    const hashSalt = await bcrypt.genSalt();
    const passwordHash = await bcrypt.hash(password, hashSalt);

    const [createdBarbershop] = await db
      .insert(barbershops)
      .values({
        name,
        email,
        passwordHash,
      })
      .returning();

    if (!createdBarbershop) {
      throw new BarbershopCreationFailedError();
    }

    return {
      barbershop: {
        id: createdBarbershop.id,
        name: createdBarbershop.name,
        email: createdBarbershop.email,
        address: createdBarbershop.address,
        createdAt: createdBarbershop.createdAt,
        updatedAt: createdBarbershop.updatedAt,
      },
    };
  }

  async auth({ email, password }: AuthBarbershopInput): Promise<AuthBarbershopOutput> {
    const barbershop = await db.query.barbershops.findFirst({
      where: { email },
      with: {
        subscription: { columns: { barbershopId: false } },
      },
    });

    if (!barbershop) {
      throw new InvalidCredentialsError();
    }

    const isPasswordMatch = await bcrypt.compare(password, barbershop.passwordHash);

    if (!isPasswordMatch) {
      throw new InvalidCredentialsError();
    }

    const accessToken = issueAccessToken(barbershop.id);

    return {
      session: {
        accessToken,
        barbershop: {
          id: barbershop.id,
          name: barbershop.name,
          email: barbershop.email,
          address: barbershop.address,
          createdAt: barbershop.createdAt,
          updatedAt: barbershop.updatedAt,
          subscription: barbershop.subscription ?? null,
        },
      },
    };
  }

  async getDetails({ barbershopId }: GetBarbershopDetailsInput): Promise<GetBarbershopDetailsOutput> {
    const barbershop = await db.query.barbershops.findFirst({
      where: {
        id: barbershopId,
      },
      with: {
        subscription: {
          columns: { barbershopId: false },
        },
      },
      columns: { passwordHash: false },
    });

    if (!barbershop) {
      throw new AuthenticatedBarbershopNotFoundError();
    }

    return {
      barbershop: {
        id: barbershop.id,
        name: barbershop.name,
        email: barbershop.email,
        address: barbershop.address,
        createdAt: barbershop.createdAt,
        updatedAt: barbershop.updatedAt,
        subscription: barbershop.subscription ?? null,
      },
    };
  }

  async update({ barbershopId, name, address }: UpdateBarbershopInput): Promise<UpdateBarbershopOutput> {
    const barbershop = await db.query.barbershops.findFirst({
      where: { id: barbershopId },
    });

    if (!barbershop) {
      throw new AuthenticatedBarbershopNotFoundError();
    }

    const [updatedBarbershop] = await db
      .update(barbershops)
      .set({ name, address })
      .where(eq(barbershops.id, barbershop.id))
      .returning();

    if (!updatedBarbershop) {
      throw new BarbershopUpdateFailedError();
    }

    return {
      barbershop: {
        id: updatedBarbershop.id,
        name: updatedBarbershop.name,
        email: updatedBarbershop.email,
        address: updatedBarbershop.address,
        createdAt: updatedBarbershop.createdAt,
        updatedAt: updatedBarbershop.updatedAt,
      },
    };
  }
}
