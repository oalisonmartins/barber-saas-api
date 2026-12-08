import { UnexpectedError } from "../../http";

export class HaircutCreationFailedError extends UnexpectedError {
  readonly code = "HAIRCUT_CREATION_FAILED";

  constructor() {
    super("Haircut creation failed.");
  }
}
