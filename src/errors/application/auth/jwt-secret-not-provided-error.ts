import { UnexpectedError } from "../../http";

export class JwtSecretNotProvidedError extends UnexpectedError {
  readonly code = "JWT_SECRET_NOT_PROVIDED";

  constructor() {
    super("JWT secret is not provided.");
  }
}
