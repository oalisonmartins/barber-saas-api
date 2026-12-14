import type { FastifyPluginAsyncZod } from "@fastify/type-provider-zod";
import { UserController } from "@/controllers/user/user-controller";
import { isAuthenticated } from "@/middlewares/is-authenticated";
import {
  authUserBodySchema,
  authUserResponseSchema,
  createUserBodySchema,
  createUserResponseSchema,
  errorResponseSchema,
  getUserDetailsResponseSchema,
} from "@/schemas";
import { headersSchema } from "@/schemas/headers-schema";
import { updateUserBodySchema, updateUserResponseSchema } from "@/schemas/user/update-user-schema";
import { UserService } from "@/services/user/user-service";

export const userRoutes: FastifyPluginAsyncZod = async (app) => {
  const userController = new UserController(new UserService());

  app.route({
    method: "POST",
    url: "/users",
    schema: {
      body: createUserBodySchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        201: createUserResponseSchema,
      },
    },
    handler: userController.create.bind(userController),
  });

  app.route({
    method: "POST",
    url: "/session",
    schema: {
      body: authUserBodySchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        200: authUserResponseSchema,
      },
    },
    handler: userController.auth.bind(userController),
  });

  app.route({
    method: "GET",
    url: "/users/me",
    schema: {
      headers: headersSchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        200: getUserDetailsResponseSchema,
      },
    },
    preHandler: [isAuthenticated],
    handler: userController.getDetails.bind(userController),
  });

  app.route({
    method: "PATCH",
    url: "/users/me",
    schema: {
      body: updateUserBodySchema,
      headers: headersSchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        200: updateUserResponseSchema,
      },
    },
    preHandler: [isAuthenticated],
    handler: userController.update.bind(userController),
  });
};
