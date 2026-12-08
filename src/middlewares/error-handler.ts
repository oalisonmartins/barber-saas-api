import { NeonDbError } from "@neondatabase/serverless";
import { DrizzleQueryError } from "drizzle-orm";
import type { NextFunction, Request, Response } from "express";
import { AppError } from "@/errors/app-error";

export function errorHandler(error: Error, req: Request, res: Response, _next: NextFunction) {
  const send = (statusCode: number, message: string, code: string) => {
    return res.status(statusCode).send({
      code,
      message,
      statusCode,
      path: req.url,
    });
  };

  if (error instanceof AppError) {
    if (error.statusCode >= 500) {
      console.error(error);
      return send(error.statusCode, "Internal Server Error.", "INTERNAL_SERVER");
    }

    return send(error.statusCode, error.message, error.code);
  }

  if (error instanceof DrizzleQueryError && error.cause instanceof NeonDbError) {
    switch (error.cause.code) {
      case "23505":
        return send(409, "Resource already exists.", "RESOURCE_ALREADY_EXISTS");
      case "23503":
        return send(409, `${error.cause.constraint} constraint violated.`, "CONSTRAINT_VIOLATED");
      case "22P02":
        return send(409, "Invalid input format.", "INVALID_INPUT_FORMAT");
    }
  }

  if ("status" in error && typeof error.status === "number" && error.status < 500) {
    const errorCode = error.message.split(" ").join("_").toUpperCase();
    return send(error.status, error.message, errorCode);
  }

  console.error(error);
  return send(500, "Internal Server Error.", "INTERNAL_SERVER");
}
