import { db } from "@/db";

interface GetHaircutDetailsRequest {
  userId: string;
  haircutId: string;
}

export class GetHaircutDetailsService {
  async execute({ userId, haircutId }: GetHaircutDetailsRequest) {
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
}
