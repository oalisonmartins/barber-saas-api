import { eq } from "drizzle-orm";
import type { CredentialsRepository } from "@/modules/auth/application/ports/repositories/credentials-repository";
import { db } from "@/shared/infra/db";
import { professionals } from "@/shared/infra/db/schema";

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
