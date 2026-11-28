import { NotFoundError } from "./http/not-found-error";

export class UserNotFoundError extends NotFoundError {
  readonly code = "USER_NOT_FOUND";

  constructor() {
    super("Usuário não encontrado.");
  }
}
