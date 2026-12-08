import { eq } from "drizzle-orm";
import { db } from "@/db";
import { haircuts } from "@/db/schema";

interface GetHaircutsCountRequest {
  userId: string;
}

export class GetHaircutsCountService {
  async execute({ userId }: GetHaircutsCountRequest) {
    const haircutsCount = await db.$count(
      haircuts,
      eq(haircuts.userId, userId),
    );

    return haircutsCount;
  }
}
