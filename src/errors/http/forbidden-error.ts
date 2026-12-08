import { AppError } from "../app-error";

export abstract class ForbiddenError extends AppError {
  readonly statusCode = 403;
}
