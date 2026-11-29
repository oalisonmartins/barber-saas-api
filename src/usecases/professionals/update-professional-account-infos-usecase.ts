import { eq } from "drizzle-orm";
import { db } from "@/db";
import { professionals } from "@/db/schema";
import { AccountNotFoundError, UnexpectedError } from "@/errors";
import type { UpdateProfessionalAccountInfosInput } from "@/schemas/types";

export class UpdateProfessionalAccountInfosUseCase {
  async execute(
    professionalId: string,
    input: UpdateProfessionalAccountInfosInput,
  ) {
    const { name, coverImageUrl, phone } = input;

    const [existentProfessionalAccount] = await db
      .select()
      .from(professionals)
      .where(eq(professionals.id, professionalId))
      .limit(1);

    if (!existentProfessionalAccount) {
      throw new AccountNotFoundError();
    }

    const [updatedProfessional] = await db
      .update(professionals)
      .set({ name, coverImageUrl, phone })
      .where(eq(professionals.id, professionalId))
      .returning({
        id: professionals.id,
        name: professionals.name,
        email: professionals.email,
        coverImageUrl: professionals.coverImageUrl,
        phone: professionals.phone,
        updatedAt: professionals.id,
      });

    if (!updatedProfessional) {
      throw new UnexpectedError("Erro ao atualizar usuário.");
    }

    return updatedProfessional;
  }
}
