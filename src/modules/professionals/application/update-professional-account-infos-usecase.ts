import { UnexpectedError } from "@/shared/errors";
import { AccountNotFoundError } from "./errors";
import type {
  ProfessionalAccountChanges,
  ProfessionalAccountsRepository,
} from "./ports";

export class UpdateProfessionalAccountInfosUseCase {
  constructor(private readonly accounts: ProfessionalAccountsRepository) {}

  async execute(professionalId: string, changes: ProfessionalAccountChanges) {
    if (!(await this.accounts.findById(professionalId))) {
      throw new AccountNotFoundError();
    }

    const professional = await this.accounts.update(professionalId, changes);

    if (!professional) {
      throw new UnexpectedError("Erro ao atualizar usuário.");
    }

    return { professional };
  }
}
