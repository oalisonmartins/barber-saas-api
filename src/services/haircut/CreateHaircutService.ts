import { eq } from "drizzle-orm";
import { db } from "@/db";
import { haircuts } from "@/db/schema";

interface CreateHaircutRequest {
  userId: string;
  name: string;
  priceInCents: number;
  durationInMinutes?: number;
}

export class CreateHaircutService {
  async execute({ userId, name, priceInCents, durationInMinutes = 30 }: CreateHaircutRequest) {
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
}
