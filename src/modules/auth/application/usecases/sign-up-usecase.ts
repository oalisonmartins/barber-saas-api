import { ExistentProfessionalAccountError } from "@/modules/auth/application/errors";
import type { CredentialsRepository } from "@/modules/auth/application/ports/repositories/credentials-repository";
import type { AccessTokenService } from "@/modules/auth/application/ports/services/access-token-service";
import type { PasswordHasher } from "@/modules/auth/application/ports/services/password-hasher";
import { UnexpectedError } from "@/shared/errors";

export interface SignUpInput {
  name: string;
  email: string;
  password: string;
}

export class SignUpUseCase {
  constructor(
    private readonly credentialsRepository: CredentialsRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly accessTokenService: AccessTokenService,
  ) {}

  async execute({ name, email, password }: SignUpInput) {
    if (await this.credentialsRepository.findByEmail(email)) {
      throw new ExistentProfessionalAccountError();
    }

    const passwordHash = await this.passwordHasher.hash(password);
    const professional = await this.credentialsRepository.create({
      name,
      email,
      passwordHash,
    });

    if (!professional) {
      throw new UnexpectedError(
        "Erro ao criar profissional no banco de dados.",
      );
    }

    return { accessToken: this.accessTokenService.issue(professional) };
  }
}
