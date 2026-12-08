import { AppError } from "../app-error";

export abstract class ConflictError extends AppError {
  readonly statusCode = 409;
}
