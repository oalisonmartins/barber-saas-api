import { BadRequestError } from "../../http";

export class InactiveHaircutSelectedError extends BadRequestError {
  readonly code = "INACTIVE_HAIRCUT_SELECTED";

  constructor() {
    super("Inactive haircut selected.");
  }
}
