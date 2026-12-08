import { UnexpectedError } from "../../http";

export class HaircutUpdateFailedError extends UnexpectedError {
  readonly code = "HAIRCUT_UPDATE_FAILED";

  constructor() {
    super("Haircut update failed.");
  }
}
