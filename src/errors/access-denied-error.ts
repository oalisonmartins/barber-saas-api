export class AccessDeniedError extends Error {
  readonly code = "ACCESS_DENIED";

  constructor() {
    super("Acesso negado: usuário não autenticado.");
    this.name = new.target.name;
  }
}
