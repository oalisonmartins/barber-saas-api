import { InvalidCredentialsError } from "./errors";
import type {
  AccessTokenService,
  CredentialsRepository,
  PasswordHasher,
} from "./ports";

export interface SignInInput {
  email: string;
  password: string;
}

export class SignInUseCase {
  constructor(
    private readonly credentials: CredentialsRepository,
    private readonly hasher: PasswordHasher,
    private readonly tokens: AccessTokenService,
  ) {}

  async execute({ email, password }: SignInInput) {
    const professional = await this.credentials.findByEmail(email);

    if (
      !professional ||
      !(await this.hasher.compare(password, professional.passwordHash))
    ) {
      throw new InvalidCredentialsError();
    }

    return { accessToken: this.tokens.issue(professional) };
  }
}
