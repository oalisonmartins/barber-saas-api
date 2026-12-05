import type { FastifyInstance, preHandlerAsyncHookHandler } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  AuthenticatedHeaderSchema,
  AuthenticatedProfessionalIdSchema,
} from "@/modules/auth/adapters/http/schemas";
import type { GetProfessionalAccountInfosUseCase } from "../../application/get-professional-account-infos-usecase";
import type { UpdateProfessionalAccountInfosUseCase } from "../../application/update-professional-account-infos-usecase";
import { UpdateProfessionalAccountInfosSchema } from "./schemas";

export interface ProfessionalsRoutesOptions {
  authenticate: preHandlerAsyncHookHandler;
  getAccountInfos: GetProfessionalAccountInfosUseCase;
  updateAccountInfos: UpdateProfessionalAccountInfosUseCase;
}

export async function professionalsRoutes(
  app: FastifyInstance,
  {
    authenticate,
    getAccountInfos,
    updateAccountInfos,
  }: ProfessionalsRoutesOptions,
) {
  const router = app.withTypeProvider<ZodTypeProvider>();

  router.get(
    "/professionals/me",
    {
      schema: {
        tags: ["Detalhes"],
        summary: "Detalhes do profissional",
        headers: AuthenticatedHeaderSchema,
      },
      preHandler: authenticate,
    },
    async (req, reply) => {
      const professionalId = AuthenticatedProfessionalIdSchema.parse(
        req.professionalId,
      );

      return reply
        .status(200)
        .send(await getAccountInfos.execute(professionalId));
    },
  );

  router.patch(
    "/professionals/me",
    {
      schema: {
        tags: ["Atualizar"],
        summary: "Atualizar informações do profissional",
        headers: AuthenticatedHeaderSchema,
        body: UpdateProfessionalAccountInfosSchema,
      },
      preHandler: authenticate,
    },
    async (req, reply) => {
      const professionalId = AuthenticatedProfessionalIdSchema.parse(
        req.professionalId,
      );

      return reply
        .status(201)
        .send(await updateAccountInfos.execute(professionalId, req.body));
    },
  );
}
