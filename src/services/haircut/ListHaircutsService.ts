import { db } from "@/db";

interface ListHaircutRequest {
  userId: string;
  isActive: string | boolean;
}

export class ListHaircutsService {
  async execute({ userId, isActive }: ListHaircutRequest) {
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
