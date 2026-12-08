import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { haircuts } from "@/db/schema";

interface UpdateHaircutRequest {
  userId: string;
  haircutId: string;
  name?: string;
  priceInCents?: number;
  isActive?: boolean;
  durationInMinutes?: number;
}

export class UpdateHaircutService {
  async execute({
    userId,
    haircutId,
    name,
    priceInCents,
    isActive,
    durationInMinutes,
  }: UpdateHaircutRequest) {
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
}
