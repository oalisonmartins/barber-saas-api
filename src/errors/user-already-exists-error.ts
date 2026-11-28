export class UserAlreadyExistsError extends Error {
  readonly code = "USER_ALREADY_EXISTS";

  constructor() {
    super("Usuário já existente.");
    this.name = new.target.name;
  }
}
