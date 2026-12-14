import { hasZodFastifySchemaValidationErrors, isResponseSerializationError } from "@fastify/type-provider-zod";
import { NeonDbError } from "@neondatabase/serverless";
import { DrizzleQueryError } from "drizzle-orm";
import type { FastifyReply, FastifyRequest } from "fastify";
import { AppError } from "@/errors/app-error";
import { isClientError } from "@/helpers/is-client-error";

export function errorHandler(error: unknown, request: FastifyRequest, reply: FastifyReply) {
  const send = (statusCode: number, messages: string[], code: string) => {
    return reply.status(statusCode).send({
      code,
      statusCode,
      details: {
        method: request.method,
        url: request.url.split("?")[0],
        messages,
      },
    });
  };

  if (hasZodFastifySchemaValidationErrors(error)) {
    const messages = error.validation.map((issue) => issue.message ?? "Request doesn't match the schema.");
    return send(400, messages, "VALIDATION_ERROR");
  } else if (isResponseSerializationError(error)) {
    return send(500, ["Unexpected server error."], "INTERNAL_SERVER_ERROR");
  }

  if (error instanceof AppError) {
    if (error.statusCode >= 500) {
      request.log.error({ err: error });
      return send(error.statusCode, ["Unexpected server error."], "INTERNAL_SERVER_ERROR");
    }
    return send(error.statusCode, [error.message], error.code);
  }

  if (error instanceof DrizzleQueryError && error.cause instanceof NeonDbError) {
    switch (error.cause.code) {
      case "23505":
        return send(409, ["Resource already exists."], "RESOURCE_ALREADY_EXISTS");
      case "23503":
        return send(409, ["Resource constraint violated."], "CONSTRAINT_VIOLATED");
      case "22P02":
        return send(400, ["Invalid input format."], "INVALID_INPUT_FORMAT");
    }
  }

  if (isClientError(error)) {
    const code = error.code ?? "CLIENT_ERROR";
    return send(error.statusCode, [error.message], code);
  }

  request.log.error({ err: error });
  return send(500, ["Unexpected server error."], "INTERNAL_SERVER_ERROR");
}
