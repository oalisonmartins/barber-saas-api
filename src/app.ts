import fastifyCors from "@fastify/cors";
import Fastify from "fastify";
import {
  hasZodFastifySchemaValidationErrors,
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import { ZodError } from "zod";
import {
  BadRequestError,
  ConflictError,
  ForbiddenError,
  InternalServerError,
  NotFoundError,
  UnauthorizedError,
} from "./errors/http";
import { routes } from "./routes";

export const buildApp = () => {
  const app = Fastify({
    logger: false,
  });

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  app.setNotFoundHandler(() => ({
    statusCode: 404,
    code: "ROUTE_NOT_FOUND",
    error: "Not Found",
    message: "Rota não encontrada.",
  }));

  app.setErrorHandler((error, req, reply) => {
    if (hasZodFastifySchemaValidationErrors(error)) {
      return reply.status(400).send({
        statusCode: 400,
        code: "ZOD_VALIDATION_BAD_REQUEST",
        error: "Zod Validation Bad Request",
        message: error.validation.map((issue) => issue.message),
        path: req.url,
      });
    }
    if (error instanceof ZodError) {
      return reply.status(400).send({
        statusCode: 400,
        code: "ZOD_BAD_REQUEST",
        error: "Zod Bad Request",
        message: error.issues.map((issue) => issue.message),
        path: req.url,
      });
    }

    if (error instanceof BadRequestError) {
      return reply.status(400).send({
        statusCode: 400,
        code: error.code,
        error: "Bad Request",
        message: error.message,
        path: req.url,
      });
    }
    if (error instanceof ForbiddenError) {
      return reply.status(403).send({
        statusCode: 403,
        code: error.code,
        error: "Forbidden Error",
        message: error.message,
        path: req.url,
      });
    }
    if (error instanceof UnauthorizedError) {
      return reply.status(401).send({
        statusCode: 401,
        code: error.code,
        error: "Unauthorized",
        message: error.message,
        path: req.url,
      });
    }
    if (error instanceof InternalServerError) {
      return reply.status(500).send({
        statusCode: 500,
        code: error.code,
        error: "Internal Server Error",
        message: error.message,
        path: req.url,
      });
    }
    if (error instanceof ConflictError) {
      return reply.status(409).send({
        statusCode: 409,
        code: error.code,
        error: "Conflict",
        message: error.message,
        path: req.url,
      });
    }
    if (error instanceof NotFoundError) {
      return reply.status(404).send({
        statusCode: 404,
        code: error.code,
        error: "Not Found",
        message: error.message,
        path: req.url,
      });
    }

    return reply.send(error);
  });

  app.register(fastifyCors, {
    origin: ["http://localhost:3333"],
    credentials: true,
  });

  app.register(routes, {
    prefix: "v1",
  });

  return app;
};
