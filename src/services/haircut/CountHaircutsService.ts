import { eq } from "drizzle-orm";
import { db } from "@/db";
import { haircuts } from "@/db/schema";

interface CountHaircutsRequest {
  userId: string;
}

export class CountHaircutsService {
  async execute({ userId }: CountHaircutsRequest) {
    const haircutsCount = await db.$count(
      haircuts,
      eq(haircuts.userId, userId),
    );

    return haircutsCount;
  }
}
