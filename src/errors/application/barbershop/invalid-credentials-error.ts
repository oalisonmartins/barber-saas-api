import { UnauthorizedError } from "../../http";

export class InvalidCredentialsError extends UnauthorizedError {
  readonly code = "INVALID_CREDENTIALS";

  constructor() {
    super("Invalid e-mail or password.");
  }
}
