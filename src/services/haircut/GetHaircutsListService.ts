import { db } from "@/db";

interface GetHaircutsListRequest {
  userId: string;
  isActive: string | boolean;
}

export class GetHaircutsListService {
  async execute({ userId, isActive }: GetHaircutsListRequest) {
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
