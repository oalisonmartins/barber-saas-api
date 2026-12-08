import { AppError } from "../app-error";

export abstract class NotFoundError extends AppError {
  readonly statusCode = 404;
}
