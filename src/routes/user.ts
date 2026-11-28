import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { GetUserDetailsController } from "@/controllers/user/get-user-details-controller";
import { authenticationMiddleware } from "@/middlewares/authentication-middleware";
import { AuthenticatedHeaderSchema } from "@/schemas";

export const userRoutes = async (app: FastifyInstance) => {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: "GET",
    url: "/users/me",
    schema: {
      tags: ["Detalhes"],
      summary: "Detalhes do usuário",
      headers: AuthenticatedHeaderSchema,
    },
    preHandler: [authenticationMiddleware],
    handler: new GetUserDetailsController().handle,
  });
};
