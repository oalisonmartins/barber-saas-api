import { ConflictError } from "./http/conflict-error";

export class UserAlreadyExistsError extends ConflictError {
  readonly code = "USER_ALREADY_EXISTS";

  constructor() {
    super("Usuário já existente.");
  }
}
