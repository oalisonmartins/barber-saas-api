import { AppError } from "../app-error";

export abstract class UnauthorizedError extends AppError {
  readonly statusCode = 401;
}
