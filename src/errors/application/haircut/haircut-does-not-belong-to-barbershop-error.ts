import { ForbiddenError } from "../../http";

export class HaircutDoesNotBelongToBarbershopError extends ForbiddenError {
  readonly code = "HAIRCUT_DOES_NOT_BELONG_TO_BARBERSHOP";

  constructor() {
    super("Haircut does not belong to barbershop.");
  }
}
