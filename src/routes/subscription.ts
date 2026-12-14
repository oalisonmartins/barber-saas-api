import type { FastifyPluginAsyncZod } from "@fastify/type-provider-zod";
import { SubscriptionController } from "@/controllers/subscription/subscription-controller";
import { isAuthenticated } from "@/middlewares/is-authenticated";
import { errorResponseSchema } from "@/schemas";
import { headersSchema } from "@/schemas/headers-schema";
import { getSubscriptionResponseSchema } from "@/schemas/subscription/get-subscription-schema";
import { SubscriptionService } from "@/services/subscription/subscription-service";

export const subscriptionRoutes: FastifyPluginAsyncZod = async (app) => {
  const subscriptionController = new SubscriptionController(new SubscriptionService());

  app.route({
    method: "GET",
    url: "/subscription",
    schema: {
      headers: headersSchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        200: getSubscriptionResponseSchema,
      },
    },
    preHandler: [isAuthenticated],
    handler: subscriptionController.get.bind(subscriptionController),
  });
};
