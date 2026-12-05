import { AccountNotFoundError } from "./errors";
import type { ProfessionalAccountsRepository } from "./ports";

export class GetProfessionalAccountInfosUseCase {
  constructor(private readonly accounts: ProfessionalAccountsRepository) {}

  async execute(professionalId: string) {
    const professional = await this.accounts.findById(professionalId);

    if (!professional) {
      throw new AccountNotFoundError();
    }

    return { professional };
  }
}
