import { AppError } from "../app-error";

export abstract class UnexpectedError extends AppError {
  readonly statusCode = 500;
}
