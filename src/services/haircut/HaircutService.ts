import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { haircuts } from "@/db/schema";
import type {
  CreateHaircutInput,
  GetHaircutDetailsInput,
  GetHaircutsCountInput,
  GetHaircutsListInput,
  UpdateHaircutInput,
} from "@/types/haircut";

export class HaircutService {
  async create({ userId, name, priceInCents, durationInMinutes = 30 }: CreateHaircutInput) {
    if (durationInMinutes <= 0) {
      throw new Error("Invalid duration value received.");
    }

    const [userHaircutsCount, user] = await Promise.all([
      db.$count(haircuts, eq(haircuts.userId, userId)),
      db.query.users.findFirst({
        where: { id: userId },
        with: { subscription: true },
      }),
    ]);

    if (!user) {
      throw new Error("Authenticated user not found.");
    }
    if (userHaircutsCount >= 4 && !user.subscription) {
      throw new Error("Free users cannot create more than 4 haircuts.");
    }

    const [haircut] = await db
      .insert(haircuts)
      .values({ userId, name, priceInCents, durationInMinutes })
      .returning();

    if (!haircut) {
      throw new Error("Haircut creation failed.");
    }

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
    if (durationInMinutes && durationInMinutes <= 0) {
      throw new Error("Invalid duration value received.");
    }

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
      throw new Error("Authenticated user not found.");
    }
    if (user.subscription?.status !== "active") {
      throw new Error("Free users cannot update haircuts.");
    }
    if (!haircut) {
      throw new Error("Selected haircut not found.");
    }

    const isHaircutBelongsToUser = haircut.userId === userId;
    if (!isHaircutBelongsToUser) {
      throw new Error("Haircut do not belongs to user.");
    }

    const [updatedHaircut] = await db
      .update(haircuts)
      .set({ name, priceInCents, isActive, durationInMinutes })
      .where(and(eq(haircuts.id, haircutId), eq(haircuts.userId, userId)))
      .returning();

    if (!updatedHaircut) {
      throw new Error("Haircut updation failed.");
    }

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

    if (!user) {
      throw new Error("Authenticated user not found.");
    }

    if (!haircut) {
      throw new Error("Haircut not found.");
    }

    const isHaircutBelongsToUser = haircut.userId === user.id;

    if (!isHaircutBelongsToUser) {
      throw new Error("Haircut do not belongs to authenticated user.");
    }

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
