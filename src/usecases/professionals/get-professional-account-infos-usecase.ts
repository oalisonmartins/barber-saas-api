import { eq, getColumns } from "drizzle-orm";
import { db } from "@/db";
import { professionals } from "@/db/schema";
import { AccountNotFoundError } from "@/errors";
import type { GetProfessionalAccountInfosInput } from "@/schemas/types";

export class GetProfessionalAccountInfosUseCase {
  async execute(input: GetProfessionalAccountInfosInput) {
    const { professionalId } = input;
    const { passwordHash, createdAt, ...columns } = getColumns(professionals);

    const [professional] = await db
      .select({ ...columns })
      .from(professionals)
      .where(eq(professionals.id, professionalId));

    if (!professional) {
      throw new AccountNotFoundError();
    }

    return { professional };
  }
}
