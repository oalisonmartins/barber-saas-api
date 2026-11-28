export class MissingAccessTokenError extends Error {
  readonly code = "MISSING_ACCESS_TOKEN";

  constructor() {
    super("O token de acesso está faltando.");
    this.name = new.target.name;
  }
}
