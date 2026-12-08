import { ConflictError } from "../../http";

export class BarbershopAlreadyExistsError extends ConflictError {
  readonly code = "BARBERSHOP_ALREADY_EXISTS";

  constructor() {
    super("Barbershop already exists.");
  }
}
