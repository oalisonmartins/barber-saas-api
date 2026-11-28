import { ForbiddenError } from "./http/forbidden-error";

export class AccessDeniedError extends ForbiddenError {
  readonly code = "ACCESS_DENIED";

  constructor() {
    super("Acesso negado.");
  }
}
