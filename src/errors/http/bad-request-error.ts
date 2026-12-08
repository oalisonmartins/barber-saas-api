import { AppError } from "../app-error";

export abstract class BadRequestError extends AppError {
  readonly statusCode = 400;
}
