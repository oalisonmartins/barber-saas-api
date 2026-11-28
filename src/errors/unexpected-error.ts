export class UnexpectedError extends Error {
  readonly code = "UNEXPECTED";

  constructor(message = "Ops, ocorreu um erro inesperado.") {
    super(message);

    this.message = message;
    this.name = new.target.name;
  }
}
