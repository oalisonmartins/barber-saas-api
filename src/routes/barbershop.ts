import type { FastifyPluginAsyncZod } from "@fastify/type-provider-zod";
import { BarbershopController } from "@/controllers/barbershop/barbershop-controller";
import { isAuthenticated } from "@/middlewares/is-authenticated";
import {
  authBarbershopBodySchema,
  authBarbershopResponseSchema,
  createBarbershopBodySchema,
  createBarbershopResponseSchema,
  errorResponseSchema,
  getBarbershopDetailsResponseSchema,
} from "@/schemas";
import {
  updateBarbershopBodySchema,
  updateBarbershopResponseSchema,
} from "@/schemas/barbershop/update-barbershop-schema";
import { headersSchema } from "@/schemas/headers-schema";
import { BarbershopService } from "@/services/barbershop/barbershop-service";

export const barbershopRoutes: FastifyPluginAsyncZod = async (app) => {
  const barbershopController = new BarbershopController(new BarbershopService());

  app.route({
    method: "POST",
    url: "/barbershops",
    schema: {
      body: createBarbershopBodySchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        201: createBarbershopResponseSchema,
      },
    },
    handler: barbershopController.create.bind(barbershopController),
  });

  app.route({
    method: "POST",
    url: "/session",
    schema: {
      body: authBarbershopBodySchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        200: authBarbershopResponseSchema,
      },
    },
    handler: barbershopController.auth.bind(barbershopController),
  });

  app.route({
    method: "GET",
    url: "/barbershops/me",
    schema: {
      headers: headersSchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        200: getBarbershopDetailsResponseSchema,
      },
    },
    preHandler: [isAuthenticated],
    handler: barbershopController.getDetails.bind(barbershopController),
  });

  app.route({
    method: "PATCH",
    url: "/barbershops/me",
    schema: {
      body: updateBarbershopBodySchema,
      headers: headersSchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        200: updateBarbershopResponseSchema,
      },
    },
    preHandler: [isAuthenticated],
    handler: barbershopController.update.bind(barbershopController),
  });
};
