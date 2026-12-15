import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { haircuts } from "@/db/schema";
import { AuthenticatedBarbershopNotFoundError } from "@/errors/application/barbershop/authenticated-barbershop-not-found-error";
import { FreePlanHaircutLimitReachedError } from "@/errors/application/haircut/free-plan-haircut-limit-reached-error";
import { FreePlanHaircutUpdateError } from "@/errors/application/haircut/free-plan-haircut-update-error";
import { HaircutCreationFailedError } from "@/errors/application/haircut/haircut-creation-failed-error";
import { HaircutDoesNotBelongToBarbershopError } from "@/errors/application/haircut/haircut-does-not-belong-to-barbershop-error";
import { HaircutNotFoundError } from "@/errors/application/haircut/haircut-not-found-error";
import { HaircutUpdateFailedError } from "@/errors/application/haircut/haircut-update-failed-error";
import type { CreateHaircutInput, CreateHaircutOutput } from "@/types/haircut/create-haircut";
import type { GetHaircutDetailsInput, GetHaircutDetailsOutput } from "@/types/haircut/get-haircut-details";
import type { GetHaircutsCountInput, GetHaircutsCountOutput } from "@/types/haircut/get-haircuts-count";
import type { GetHaircutsListInput, GetHaircutsListOutput } from "@/types/haircut/get-haircuts-list";
import type { UpdateHaircutInput, UpdateHaircutOutput } from "@/types/haircut/update-haircut";

export class HaircutService {
  async create({
    userId,
    name,
    priceInCents,
    durationInMinutes = 30,
  }: CreateHaircutInput): Promise<CreateHaircutOutput> {
    const [userHaircutsCount, user] = await Promise.all([
      db.$count(haircuts, eq(haircuts.userId, userId)),
      db.query.users.findFirst({
        where: { id: userId },
        with: { subscription: true },
      }),
    ]);

    if (!user) {
      throw new AuthenticatedBarbershopNotFoundError();
    }

    if (userHaircutsCount >= 4 && user.subscription?.status !== "active") {
      throw new FreePlanHaircutLimitReachedError();
    }

    const [haircut] = await db.insert(haircuts).values({ userId, name, priceInCents, durationInMinutes }).returning();

    if (!haircut) {
      throw new HaircutCreationFailedError();
    }

    return { haircut };
  }

  async update({
    userId,
    haircutId,
    name,
    isActive,
    priceInCents,
    durationInMinutes,
  }: UpdateHaircutInput): Promise<UpdateHaircutOutput> {
    const [user, haircut] = await Promise.all([
      db.query.users.findFirst({
        where: { id: userId },
        with: { subscription: true },
      }),
      db.query.haircuts.findFirst({
        where: { id: haircutId },
      }),
    ]);

    if (!user) {
      throw new AuthenticatedBarbershopNotFoundError();
    } else if (user.subscription?.status !== "active") {
      throw new FreePlanHaircutUpdateError();
    }

    if (!haircut) {
      throw new HaircutNotFoundError();
    }

    const doesHaircutBelongToBarbershop = haircut.userId === userId;
    if (!doesHaircutBelongToBarbershop) {
      throw new HaircutDoesNotBelongToBarbershopError();
    }

    const [updatedHaircut] = await db
      .update(haircuts)
      .set({ name, priceInCents, isActive, durationInMinutes })
      .where(and(eq(haircuts.id, haircutId), eq(haircuts.userId, userId)))
      .returning();

    if (!updatedHaircut) {
      throw new HaircutUpdateFailedError();
    }

    return { haircut: updatedHaircut };
  }

  async getDetails({ userId, haircutId }: GetHaircutDetailsInput): Promise<GetHaircutDetailsOutput> {
    const [user, haircut] = await Promise.all([
      db.query.users.findFirst({
        where: { id: userId },
      }),
      db.query.haircuts.findFirst({
        where: { id: haircutId },
      }),
    ]);

    if (!user) {
      throw new AuthenticatedBarbershopNotFoundError();
    }

    if (!haircut) {
      throw new HaircutNotFoundError();
    }

    const doesHaircutBelongToBarbershop = haircut.userId === user.id;
    if (!doesHaircutBelongToBarbershop) {
      throw new HaircutDoesNotBelongToBarbershopError();
    }

    return {
      haircut: {
        id: haircut.id,
        name: haircut.name,
        priceInCents: haircut.priceInCents,
        durationInMinutes: haircut.durationInMinutes,
        isActive: haircut.isActive,
        createdAt: haircut.createdAt,
        updatedAt: haircut.updatedAt,
      },
    };
  }

  async getCount({ userId }: GetHaircutsCountInput): Promise<GetHaircutsCountOutput> {
    const haircutsCount = await db.$count(haircuts, eq(haircuts.userId, userId));

    return { haircutsCount };
  }

  async getList({ userId, isActive }: GetHaircutsListInput): Promise<GetHaircutsListOutput> {
    const haircuts = await db.query.haircuts.findMany({
      where: {
        userId,
        ...(isActive === undefined ? {} : { isActive }),
      },
      orderBy: { createdAt: "desc" },
    });

    return { haircuts };
  }
}
