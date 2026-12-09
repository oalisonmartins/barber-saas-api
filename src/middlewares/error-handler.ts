import { NeonDbError } from "@neondatabase/serverless";
import { DrizzleQueryError } from "drizzle-orm";
import type { FastifyReply, FastifyRequest } from "fastify";
import { AppError } from "@/errors/app-error";

export function errorHandler(error: Error, req: FastifyRequest, reply: FastifyReply) {
  const send = (statusCode: number, message: string, code: string) => {
    reply.status(statusCode).send({
      code,
      message,
      statusCode,
      path: req.url,
    });
  };

  if (error instanceof AppError) {
    if (error.statusCode >= 500) {
      console.error(error);
      send(error.statusCode, "Internal Server Error.", "INTERNAL_SERVER");
    }

    send(error.statusCode, error.message, error.code);
  }

  if (error instanceof DrizzleQueryError && error.cause instanceof NeonDbError) {
    switch (error.cause.code) {
      case "23505":
        send(409, "Resource already exists.", "RESOURCE_ALREADY_EXISTS");
        break;
      case "23503":
        send(409, `${error.cause.constraint} constraint violated.`, "CONSTRAINT_VIOLATED");
        break;
      case "22P02":
        send(409, "Invalid input format.", "INVALID_INPUT_FORMAT");
        break;
    }
  }

  if ("status" in error && typeof error.status === "number" && error.status < 500) {
    const errorCode = error.message.split(" ").join("_").toUpperCase();
    send(error.status, error.message, errorCode);
  }

  console.error(error);
  send(500, "Internal Server Error.", "INTERNAL_SERVER");
}
