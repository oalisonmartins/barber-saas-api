import { UnauthorizedError } from "./http/unauthorized-error";

export class InvalidAccessTokenError extends UnauthorizedError {
  readonly code = "INVALID_ACESS_TOKEN";

  constructor() {
    super("Token de acesso inválido.");
  }
}
