import type { FastifyReply, FastifyRequest } from "fastify";
import { AuthenticatedProfessionalIdSchema } from "@/schemas";
import { GetProfessionalAccountInfosUseCase } from "@/usecases/professionals/get-professional-account-infos-usecase";

export class GetProfessionalAccountInfosController {
  async handle(req: FastifyRequest, reply: FastifyReply) {
    const professionalId = AuthenticatedProfessionalIdSchema.parse(
      req.professionalId,
    );

    const GetProfessionalDetails = new GetProfessionalAccountInfosUseCase();
    const { professional } = await GetProfessionalDetails.execute({
      professionalId,
    });

    return reply.status(200).send({ professional });
  }
}
