export class InvalidAccessTokenError extends Error {
  readonly code = "INVALID_ACESS_TOKEN";

  constructor() {
    super("Token de acesso inválido.");
    this.name = new.target.name;
  }
}
