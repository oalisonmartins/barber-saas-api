import { InvalidCredentialsError } from "@/modules/auth/application/errors";
import type { CredentialsRepository } from "@/modules/auth/application/ports/repositories/credentials-repository";
import type { AccessTokenService } from "@/modules/auth/application/ports/services/access-token-service";
import type { PasswordHasher } from "@/modules/auth/application/ports/services/password-hasher";

export interface SignInInput {
  email: string;
  password: string;
}

export class SignInUseCase {
  constructor(
    private readonly credentialsRepository: CredentialsRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly accessTokenService: AccessTokenService,
  ) {}

  async execute({ email, password }: SignInInput) {
    const professional = await this.credentialsRepository.findByEmail(email);

    if (
      !professional ||
      !(await this.passwordHasher.compare(password, professional.passwordHash))
    ) {
      throw new InvalidCredentialsError();
    }

    return { accessToken: this.accessTokenService.issue(professional) };
  }
}
