import { UnauthorizedError } from "./http/unauthorized-error";

export class InvalidCredentialsError extends UnauthorizedError {
  readonly code = "INVALID_CREDENTIALS";

  constructor() {
    super("Credenciais inválidas.");
  }
}
