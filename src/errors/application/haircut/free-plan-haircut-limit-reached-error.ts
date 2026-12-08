import { ForbiddenError } from "../../http";

export class FreePlanHaircutLimitReachedError extends ForbiddenError {
  readonly code = "FREE_PLAN_HAIRCUT_LIMIT_REACHED";

  constructor() {
    super("Free barbershops cannot create more than 4 haircuts.");
  }
}
