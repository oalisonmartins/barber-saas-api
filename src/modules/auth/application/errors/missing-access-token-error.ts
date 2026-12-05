import { UnauthorizedError } from "@/shared/errors";

export class MissingAccessTokenError extends UnauthorizedError {
  readonly code = "MISSING_ACCESS_TOKEN";

  constructor() {
    super("O token de acesso está faltando.");
  }
}
