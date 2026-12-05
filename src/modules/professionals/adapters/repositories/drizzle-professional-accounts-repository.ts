import { eq } from "drizzle-orm";
import type {
  ProfessionalAccountChanges,
  ProfessionalAccountsRepository,
} from "@/modules/professionals/application/ports/repositories/professional-accounts-repository";
import { db } from "@/shared/infra/db";
import { professionals } from "@/shared/infra/db/schema";

const accountColumns = {
  id: professionals.id,
  name: professionals.name,
  email: professionals.email,
  phone: professionals.phone,
  coverImageUrl: professionals.coverImageUrl,
  updatedAt: professionals.updatedAt,
};

export class DrizzleProfessionalAccountsRepository
  implements ProfessionalAccountsRepository
{
  async findById(id: string) {
    const [professional] = await db
      .select(accountColumns)
      .from(professionals)
      .where(eq(professionals.id, id))
      .limit(1);

    return professional;
  }

  async update(id: string, changes: ProfessionalAccountChanges) {
    const [professional] = await db
      .update(professionals)
      .set(changes)
      .where(eq(professionals.id, id))
      .returning(accountColumns);

    return professional;
  }
}
