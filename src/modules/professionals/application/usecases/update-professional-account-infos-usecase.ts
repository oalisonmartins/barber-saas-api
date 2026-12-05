import { AccountNotFoundError } from "@/modules/professionals/application/errors";
import type {
  ProfessionalAccountChanges,
  ProfessionalAccountsRepository,
} from "@/modules/professionals/application/ports/repositories/professional-accounts-repository";
import { UnexpectedError } from "@/shared/errors";

export class UpdateProfessionalAccountInfosUseCase {
  constructor(
    private readonly professionalAccountsRepository: ProfessionalAccountsRepository,
  ) {}

  async execute(professionalId: string, changes: ProfessionalAccountChanges) {
    if (!(await this.professionalAccountsRepository.findById(professionalId))) {
      throw new AccountNotFoundError();
    }

    const professional = await this.professionalAccountsRepository.update(
      professionalId,
      changes,
    );

    if (!professional) {
      throw new UnexpectedError("Erro ao atualizar usuário.");
    }

    return { professional };
  }
}
