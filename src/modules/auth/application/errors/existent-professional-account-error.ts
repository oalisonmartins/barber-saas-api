import { ConflictError } from "@/shared/errors";

export class ExistentProfessionalAccountError extends ConflictError {
  readonly code = "EXISTENT_PROFESSIONAL_ACCOUNT";

  constructor() {
    super("Profissional já possui uma conta.");
  }
}
