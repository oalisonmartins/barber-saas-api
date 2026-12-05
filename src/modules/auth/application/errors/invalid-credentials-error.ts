import { UnauthorizedError } from "@/shared/errors";

export class InvalidCredentialsError extends UnauthorizedError {
  readonly code = "INVALID_CREDENTIALS";

  constructor() {
    super("Credenciais inválidas.");
  }
}
