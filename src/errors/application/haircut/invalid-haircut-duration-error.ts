import { BadRequestError } from "../../http";

export class InvalidHaircutDurationError extends BadRequestError {
  readonly code = "INVALID_HAIRCUT_DURATION";

  constructor() {
    super("Invalid haircut duration.");
  }
}
