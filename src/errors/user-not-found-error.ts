export class UserNotFoundError extends Error {
  readonly code = "USER_NOT_FOUND";

  constructor() {
    super("Usuário não encontrado.");
    this.name = new.target.name;
  }
}
