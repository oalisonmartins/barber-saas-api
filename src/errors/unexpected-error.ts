import { InternalServerError } from "./http/internal-server-error";

export class UnexpectedError extends InternalServerError {
  readonly code = "UNEXPECTED";

  constructor(message = "Ops, ocorreu um erro inesperado.") {
    super(message);
    this.message = message;
  }
}
