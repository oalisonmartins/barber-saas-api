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
import { InvalidHaircutDurationError } from "@/errors/application/haircut/invalid-haircut-duration-error";
import type {
  CreateHaircutInput,
  GetHaircutDetailsInput,
  GetHaircutsCountInput,
  GetHaircutsListInput,
  UpdateHaircutInput,
} from "@/types/haircut";

export class HaircutService {
  async create({ userId, name, priceInCents, durationInMinutes = 30 }: CreateHaircutInput) {
    if (durationInMinutes <= 0) throw new InvalidHaircutDurationError();

    const [userHaircutsCount, user] = await Promise.all([
      db.$count(haircuts, eq(haircuts.userId, userId)),
      db.query.users.findFirst({
        where: { id: userId },
        with: { subscription: true },
      }),
    ]);

    if (!user) throw new AuthenticatedBarbershopNotFoundError();
    if (userHaircutsCount >= 4 && !user.subscription) throw new FreePlanHaircutLimitReachedError();

    const [haircut] = await db
      .insert(haircuts)
      .values({ userId, name, priceInCents, durationInMinutes })
      .returning();

    if (!haircut) throw new HaircutCreationFailedError();

    return haircut;
  }

  async update({
    userId,
    haircutId,
    name,
    isActive,
    priceInCents,
    durationInMinutes,
  }: UpdateHaircutInput) {
    if (durationInMinutes && durationInMinutes <= 0) throw new InvalidHaircutDurationError();

    const [user, haircut] = await Promise.all([
      db.query.users.findFirst({
        where: { id: userId },
        with: { subscription: true },
      }),
      db.query.haircuts.findFirst({
        where: { id: haircutId },
      }),
    ]);

    if (!user) throw new AuthenticatedBarbershopNotFoundError();
    if (user.subscription?.status !== "active") throw new FreePlanHaircutUpdateError();
    if (!haircut) throw new HaircutNotFoundError();

    const doesHaircutBelongToBarbershop = haircut.userId === userId;
    if (!doesHaircutBelongToBarbershop) throw new HaircutDoesNotBelongToBarbershopError();

    const [updatedHaircut] = await db
      .update(haircuts)
      .set({ name, priceInCents, isActive, durationInMinutes })
      .where(and(eq(haircuts.id, haircutId), eq(haircuts.userId, userId)))
      .returning();

    if (!updatedHaircut) throw new HaircutUpdateFailedError();

    return updatedHaircut;
  }

  async getDetails({ userId, haircutId }: GetHaircutDetailsInput) {
    const [user, haircut] = await Promise.all([
      db.query.users.findFirst({
        where: { id: userId },
      }),
      db.query.haircuts.findFirst({
        where: { id: haircutId },
      }),
    ]);

    if (!user) throw new AuthenticatedBarbershopNotFoundError();
    if (!haircut) throw new HaircutNotFoundError();

    const doesHaircutBelongToBarbershop = haircut.userId === user.id;
    if (!doesHaircutBelongToBarbershop) throw new HaircutDoesNotBelongToBarbershopError();

    return {
      id: haircut.id,
      name: haircut.name,
      priceInCents: haircut.priceInCents,
      durationInMinutes: haircut.durationInMinutes,
      isActive: haircut.isActive,
      createdAt: haircut.createdAt,
      updatedAt: haircut.updatedAt,
    };
  }

  async getCount({ userId }: GetHaircutsCountInput) {
    const haircutsCount = await db.$count(haircuts, eq(haircuts.userId, userId));

    return haircutsCount;
  }

  async getList({ userId, isActive }: GetHaircutsListInput) {
    const haircuts = await db.query.haircuts.findMany({
      where: {
        userId,
        isActive: isActive === "true" || isActive === true,
      },
      orderBy: { createdAt: "desc" },
    });

    return haircuts;
  }
}
