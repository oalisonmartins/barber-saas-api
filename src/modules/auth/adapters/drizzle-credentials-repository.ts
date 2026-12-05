import { eq } from "drizzle-orm";
import { db } from "@/shared/infra/db";
import { professionals } from "@/shared/infra/db/schema";
import type { CredentialsRepository } from "../application/ports";

export class DrizzleCredentialsRepository implements CredentialsRepository {
  async findByEmail(email: string) {
    const [professional] = await db
      .select()
      .from(professionals)
      .where(eq(professionals.email, email))
      .limit(1);

    return professional;
  }

  async create(data: { name: string; email: string; passwordHash: string }) {
    const [professional] = await db
      .insert(professionals)
      .values(data)
      .returning();

    return professional;
  }
}
