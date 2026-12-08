import { UnauthorizedError } from "../../http";

export class AuthenticatedBarbershopNotFoundError extends UnauthorizedError {
  readonly code = "AUTHENTICATED_BARBERSHOP_NOT_FOUND";

  constructor() {
    super("Authenticated barbershop not found.");
  }
}
