import type { FastifyPluginAsyncZod } from "@fastify/type-provider-zod";
import { HaircutController } from "@/controllers/haircut/haircut-controller";
import { isAuthenticated } from "@/middlewares/is-authenticated";
import { errorResponseSchema } from "@/schemas";
import { createHaircutBodySchema, createHaircutResponseSchema } from "@/schemas/haircut/create-haircut-schema";
import {
  getHaircutDetailsParamsSchema,
  getHaircutDetailsResponseSchema,
} from "@/schemas/haircut/get-haircut-details-schema";
import { getHaircutsCountResponseSchema } from "@/schemas/haircut/get-haircuts-count-schema";
import {
  getHaircutsListQueryParamsSchema,
  getHaircutsListResponseSchema,
} from "@/schemas/haircut/get-haircuts-list-schema";
import {
  updateHaircutBodySchema,
  updateHaircutParamsSchema,
  updateHaircutResponseSchema,
} from "@/schemas/haircut/update-haircut-schema";
import { headersSchema } from "@/schemas/headers-schema";
import { HaircutService } from "@/services/haircut/haircut-service";

export const haircutRoutes: FastifyPluginAsyncZod = async (app) => {
  const haircutController = new HaircutController(new HaircutService());

  app.route({
    method: "POST",
    url: "/haircuts",
    schema: {
      headers: headersSchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        201: createHaircutResponseSchema,
      },
      body: createHaircutBodySchema,
    },
    preHandler: [isAuthenticated],
    handler: haircutController.create.bind(haircutController),
  });

  app.route({
    method: "PATCH",
    url: "/haircuts/me/:haircutId",
    schema: {
      headers: headersSchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        200: updateHaircutResponseSchema,
      },
      params: updateHaircutParamsSchema,
      body: updateHaircutBodySchema,
    },
    preHandler: [isAuthenticated],
    handler: haircutController.update.bind(haircutController),
  });

  app.route({
    method: "GET",
    url: "/haircuts/me/count",
    schema: {
      headers: headersSchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        200: getHaircutsCountResponseSchema,
      },
    },
    preHandler: [isAuthenticated],
    handler: haircutController.getCount.bind(haircutController),
  });

  app.route({
    method: "GET",
    url: "/haircuts/me/:haircutId",
    schema: {
      headers: headersSchema,
      params: getHaircutDetailsParamsSchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        200: getHaircutDetailsResponseSchema,
      },
    },
    preHandler: [isAuthenticated],
    handler: haircutController.getDetails.bind(haircutController),
  });

  app.route({
    method: "GET",
    url: "/haircuts/me",
    schema: {
      headers: headersSchema,
      querystring: getHaircutsListQueryParamsSchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        200: getHaircutsListResponseSchema,
      },
    },
    preHandler: [isAuthenticated],
    handler: haircutController.getList.bind(haircutController),
  });
};
