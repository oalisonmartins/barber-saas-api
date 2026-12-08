import { UnexpectedError } from "../../http";

export class BarbershopCreationFailedError extends UnexpectedError {
  readonly code = "BARBERSHOP_CREATION_FAILED";

  constructor() {
    super("Barbershop creation failed.");
  }
}
