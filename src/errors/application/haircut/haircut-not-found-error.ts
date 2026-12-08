import { NotFoundError } from "../../http";

export class HaircutNotFoundError extends NotFoundError {
  readonly code = "HAIRCUT_NOT_FOUND";

  constructor() {
    super("Haircut not found.");
  }
}
