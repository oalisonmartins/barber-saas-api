import { UnexpectedError } from "../../http";

export class BarbershopUpdateFailedError extends UnexpectedError {
  readonly code = "BARBERSHOP_UPDATE_FAILED";

  constructor() {
    super("Barbershop update failed.");
  }
}
