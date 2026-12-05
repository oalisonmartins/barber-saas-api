import fastifyCors from "@fastify/cors";
import Fastify from "fastify";
import {
  hasZodFastifySchemaValidationErrors,
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import { ZodError } from "zod";
import { makeAuthenticationMiddleware } from "./modules/auth/adapters/http/authentication-middleware";
import { authRoutes } from "./modules/auth/adapters/http/routes";
import { DrizzleCredentialsRepository } from "./modules/auth/adapters/repositories/drizzle-credentials-repository";
import { BcryptPasswordHasher } from "./modules/auth/adapters/services/bcrypt-password-hasher";
import { JwtAccessTokenService } from "./modules/auth/adapters/services/jwt-access-token-service";
import { SignInUseCase } from "./modules/auth/application/usecases/sign-in-usecase";
import { SignUpUseCase } from "./modules/auth/application/usecases/sign-up-usecase";
import { professionalsRoutes } from "./modules/professionals/adapters/http/routes";
import { DrizzleProfessionalAccountsRepository } from "./modules/professionals/adapters/repositories/drizzle-professional-accounts-repository";
import { GetProfessionalAccountInfosUseCase } from "./modules/professionals/application/usecases/get-professional-account-infos-usecase";
import { UpdateProfessionalAccountInfosUseCase } from "./modules/professionals/application/usecases/update-professional-account-infos-usecase";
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

  app.setNotFoundHandler((req, reply) => {
    return reply.status(404).send({
      statusCode: 404,
      code: "ROUTE_NOT_FOUND",
      error: "Not Found",
      message: "Rota não encontrada.",
      path: req.url,
    });
  });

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

  const credentialsRepository = new DrizzleCredentialsRepository();
  const passwordHasher = new BcryptPasswordHasher();
  const accessTokenService = new JwtAccessTokenService(
    String(process.env.JWT_SECRET),
  );
  const professionalAccountsRepository =
    new DrizzleProfessionalAccountsRepository();

  app.register(authRoutes, {
    prefix: "v1",
    signUpUseCase: new SignUpUseCase(
      credentialsRepository,
      passwordHasher,
      accessTokenService,
    ),
    signInUseCase: new SignInUseCase(
      credentialsRepository,
      passwordHasher,
      accessTokenService,
    ),
  });

  app.register(professionalsRoutes, {
    prefix: "v1",
    authenticationMiddleware: makeAuthenticationMiddleware(accessTokenService),
    getProfessionalAccountInfosUseCase: new GetProfessionalAccountInfosUseCase(
      professionalAccountsRepository,
    ),
    updateProfessionalAccountInfosUseCase:
      new UpdateProfessionalAccountInfosUseCase(professionalAccountsRepository),
  });

  return app;
};
