import { ConflictError } from "./http/conflict-error";

export class ExistentProfessionalAccountError extends ConflictError {
  readonly code = "EXISTENT_PROFESSIONAL_ACCOUNT";

  constructor() {
    super("Profissional já possui uma conta.");
  }
}
