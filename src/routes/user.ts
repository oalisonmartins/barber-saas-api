import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { GetUserDetailsController } from "@/controllers/user/get-user-details-controller";
import { UpdateUserInfosController } from "@/controllers/user/update-user-infos-controller";
import { authenticationMiddleware } from "@/middlewares/authentication-middleware";
import { AuthenticatedHeaderSchema, UpdateUserInfosSchema } from "@/schemas";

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

  app.withTypeProvider<ZodTypeProvider>().route({
    method: "PATCH",
    url: "/users/me",
    schema: {
      tags: ["Atualizar"],
      summary: "Atualizar informações do usuário",
      headers: AuthenticatedHeaderSchema,
      body: UpdateUserInfosSchema,
    },
    preHandler: [authenticationMiddleware],
    handler: new UpdateUserInfosController().handle,
  });
};
