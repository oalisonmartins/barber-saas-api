import { ConflictError, UnauthorizedError } from "@/shared/errors";

export class ExistentProfessionalAccountError extends ConflictError {
  readonly code = "EXISTENT_PROFESSIONAL_ACCOUNT";

  constructor() {
    super("Profissional já possui uma conta.");
  }
}

export class InvalidCredentialsError extends UnauthorizedError {
  readonly code = "INVALID_CREDENTIALS";

  constructor() {
    super("Credenciais inválidas.");
  }
}

export class UnauthenticatedProfessionalError extends UnauthorizedError {
  readonly code = "UNAUTHENTICATED_PROFESSIONAL";

  constructor() {
    super("Profissional não autenticado.");
  }
}

export class MissingAccessTokenError extends UnauthorizedError {
  readonly code = "MISSING_ACCESS_TOKEN";

  constructor() {
    super("O token de acesso está faltando.");
  }
}

export class InvalidAccessTokenError extends UnauthorizedError {
  readonly code = "INVALID_ACESS_TOKEN";

  constructor() {
    super("Token de acesso inválido.");
  }
}
