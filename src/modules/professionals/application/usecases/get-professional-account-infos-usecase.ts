import { AccountNotFoundError } from "@/modules/professionals/application/errors";
import type { ProfessionalAccountsRepository } from "@/modules/professionals/application/ports/repositories/professional-accounts-repository";

export class GetProfessionalAccountInfosUseCase {
  constructor(
    private readonly professionalAccountsRepository: ProfessionalAccountsRepository,
  ) {}

  async execute(professionalId: string) {
    const professional =
      await this.professionalAccountsRepository.findById(professionalId);

    if (!professional) {
      throw new AccountNotFoundError();
    }

    return { professional };
  }
}
