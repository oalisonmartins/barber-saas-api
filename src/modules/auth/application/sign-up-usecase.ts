import { UnexpectedError } from "@/shared/errors";
import { ExistentProfessionalAccountError } from "./errors";
import type {
  AccessTokenService,
  CredentialsRepository,
  PasswordHasher,
} from "./ports";

export interface SignUpInput {
  name: string;
  email: string;
  password: string;
}

export class SignUpUseCase {
  constructor(
    private readonly credentials: CredentialsRepository,
    private readonly hasher: PasswordHasher,
    private readonly tokens: AccessTokenService,
  ) {}

  async execute({ name, email, password }: SignUpInput) {
    if (await this.credentials.findByEmail(email)) {
      throw new ExistentProfessionalAccountError();
    }

    const passwordHash = await this.hasher.hash(password);
    const professional = await this.credentials.create({
      name,
      email,
      passwordHash,
    });

    if (!professional) {
      throw new UnexpectedError(
        "Erro ao criar profissional no banco de dados.",
      );
    }

    return { accessToken: this.tokens.issue(professional) };
  }
}
