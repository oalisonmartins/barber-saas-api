import { UnauthorizedError } from "@/shared/errors";

export class InvalidAccessTokenError extends UnauthorizedError {
  readonly code = "INVALID_ACESS_TOKEN";

  constructor() {
    super("Token de acesso inválido.");
  }
}
