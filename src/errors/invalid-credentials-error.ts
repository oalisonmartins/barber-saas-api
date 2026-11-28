export class InvalidCredentialsError extends Error {
  readonly code = "INVALID_CREDENTIALS";

  constructor() {
    super("Credenciais inválidas.");
    this.name = new.target.name;
  }
}
