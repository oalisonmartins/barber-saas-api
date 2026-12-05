import { AppError } from "./app-error";

export abstract class BadRequestError extends AppError {}
export abstract class UnauthorizedError extends AppError {}
export abstract class ForbiddenError extends AppError {}
export abstract class NotFoundError extends AppError {}
export abstract class ConflictError extends AppError {}
export abstract class InternalServerError extends AppError {}
