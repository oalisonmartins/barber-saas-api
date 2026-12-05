import { NotFoundError } from "@/shared/errors";

export class AccountNotFoundError extends NotFoundError {
  readonly code = "ACCOUNT_NOT_FOUND";

  constructor() {
    super("Conta não encontrada.");
  }
}
