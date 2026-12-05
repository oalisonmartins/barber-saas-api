import fastifyCors from "@fastify/cors";
import Fastify from "fastify";
import {
  hasZodFastifySchemaValidationErrors,
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import { ZodError } from "zod";
import { BcryptPasswordHasher } from "./modules/auth/adapters/bcrypt-password-hasher";
import { DrizzleCredentialsRepository } from "./modules/auth/adapters/drizzle-credentials-repository";
import { makeAuthenticationMiddleware } from "./modules/auth/adapters/http/authentication-middleware";
import { authRoutes } from "./modules/auth/adapters/http/routes";
import { JwtAccessTokenService } from "./modules/auth/adapters/jwt-access-token-service";
import { SignInUseCase } from "./modules/auth/application/sign-in-usecase";
import { SignUpUseCase } from "./modules/auth/application/sign-up-usecase";
import { DrizzleProfessionalAccountsRepository } from "./modules/professionals/adapters/drizzle-professional-accounts-repository";
import { professionalsRoutes } from "./modules/professionals/adapters/http/routes";
import { GetProfessionalAccountInfosUseCase } from "./modules/professionals/application/get-professional-account-infos-usecase";
import { UpdateProfessionalAccountInfosUseCase } from "./modules/professionals/application/update-professional-account-infos-usecase";
import {
  BadRequestError,
  ConflictError,
  ForbiddenError,
  InternalServerError,
  NotFoundError,
  UnauthorizedError,
} from "./shared/errors";

const errorCategories = [
  [BadRequestError, 400, "Bad Request"],
  [UnauthorizedError, 401, "Unauthorized"],
  [ForbiddenError, 403, "Forbidden Error"],
  [NotFoundError, 404, "Not Found"],
  [ConflictError, 409, "Conflict"],
  [InternalServerError, 500, "Internal Server Error"],
] as const;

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

    for (const [Category, statusCode, label] of errorCategories) {
      if (error instanceof Category) {
        return reply.status(statusCode).send({
          statusCode,
          code: error.code,
          error: label,
          message: error.message,
          path: req.url,
        });
      }
    }

    return reply.send(error);
  });

  app.register(fastifyCors, {
    origin: ["http://localhost:3333"],
    credentials: true,
  });

  const credentials = new DrizzleCredentialsRepository();
  const hasher = new BcryptPasswordHasher();
  const tokens = new JwtAccessTokenService(String(process.env.JWT_SECRET));
  const professionalAccounts = new DrizzleProfessionalAccountsRepository();

  app.register(authRoutes, {
    prefix: "v1",
    signUp: new SignUpUseCase(credentials, hasher, tokens),
    signIn: new SignInUseCase(credentials, hasher, tokens),
  });

  app.register(professionalsRoutes, {
    prefix: "v1",
    authenticate: makeAuthenticationMiddleware(tokens),
    getAccountInfos: new GetProfessionalAccountInfosUseCase(
      professionalAccounts,
    ),
    updateAccountInfos: new UpdateProfessionalAccountInfosUseCase(
      professionalAccounts,
    ),
  });

  return app;
};
