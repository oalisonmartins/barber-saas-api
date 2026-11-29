import { UnauthorizedError } from "./http/unauthorized-error";

export class UnauthenticatedProfessionalError extends UnauthorizedError {
  readonly code = "UNAUTHENTICATED_PROFESSIONAL";

  constructor() {
    super("Profissional não autenticado.");
  }
}
