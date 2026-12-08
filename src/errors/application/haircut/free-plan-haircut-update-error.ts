import { ForbiddenError } from "../../http";

export class FreePlanHaircutUpdateError extends ForbiddenError {
  readonly code = "FREE_PLAN_HAIRCUT_UPDATE";

  constructor() {
    super("Free barbershops cannot update haircuts.");
  }
}
