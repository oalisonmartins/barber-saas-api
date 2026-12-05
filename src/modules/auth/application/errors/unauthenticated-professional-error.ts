import { UnauthorizedError } from "@/shared/errors";

export class UnauthenticatedProfessionalError extends UnauthorizedError {
  readonly code = "UNAUTHENTICATED_PROFESSIONAL";

  constructor() {
    super("Profissional não autenticado.");
  }
}
