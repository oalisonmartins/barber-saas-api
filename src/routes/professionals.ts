import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { GetProfessionalAccountInfosController } from "@/controllers/professionals/get-professional-account-infos-controller";
import { UpdateProfessionalAccountInfosController } from "@/controllers/professionals/update-professional-account-infos-controller";
import { authenticationMiddleware } from "@/middlewares/authentication-middleware";
import {
  AuthenticatedHeaderSchema,
  UpdateProfessionalAccountInfosSchema,
} from "@/schemas";

export const professionalsRoutes = async (app: FastifyInstance) => {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: "GET",
    url: "/professionals/me",
    schema: {
      tags: ["Detalhes"],
      summary: "Detalhes do profissional",
      headers: AuthenticatedHeaderSchema,
    },
    preHandler: [authenticationMiddleware],
    handler: new GetProfessionalAccountInfosController().handle,
  });

  app.withTypeProvider<ZodTypeProvider>().route({
    method: "PATCH",
    url: "/professionals/me",
    schema: {
      tags: ["Atualizar"],
      summary: "Atualizar informações do profissional",
      headers: AuthenticatedHeaderSchema,
      body: UpdateProfessionalAccountInfosSchema,
    },
    preHandler: [authenticationMiddleware],
    handler: new UpdateProfessionalAccountInfosController().handle,
  });
};
