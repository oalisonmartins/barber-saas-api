import type { FastifyInstance, preHandlerAsyncHookHandler } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  AuthenticatedHeaderSchema,
  AuthenticatedProfessionalIdSchema,
} from "@/modules/auth/adapters/http/schemas";
import type { GetProfessionalAccountInfosUseCase } from "@/modules/professionals/application/usecases/get-professional-account-infos-usecase";
import type { UpdateProfessionalAccountInfosUseCase } from "@/modules/professionals/application/usecases/update-professional-account-infos-usecase";
import { UpdateProfessionalAccountInfosSchema } from "./schemas";

export interface ProfessionalsRoutesOptions {
  authenticationMiddleware: preHandlerAsyncHookHandler;
  getProfessionalAccountInfosUseCase: GetProfessionalAccountInfosUseCase;
  updateProfessionalAccountInfosUseCase: UpdateProfessionalAccountInfosUseCase;
}

export async function professionalsRoutes(
  app: FastifyInstance,
  {
    authenticationMiddleware,
    getProfessionalAccountInfosUseCase,
    updateProfessionalAccountInfosUseCase,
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
      preHandler: authenticationMiddleware,
    },
    async (req, reply) => {
      const professionalId = AuthenticatedProfessionalIdSchema.parse(
        req.professionalId,
      );

      return reply
        .status(200)
        .send(await getProfessionalAccountInfosUseCase.execute(professionalId));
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
      preHandler: authenticationMiddleware,
    },
    async (req, reply) => {
      const professionalId = AuthenticatedProfessionalIdSchema.parse(
        req.professionalId,
      );

      return reply
        .status(201)
        .send(
          await updateProfessionalAccountInfosUseCase.execute(
            professionalId,
            req.body,
          ),
        );
    },
  );
}
