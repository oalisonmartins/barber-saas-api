import type { FastifyReply, FastifyRequest } from "fastify";
import { AuthenticatedProfessionalIdSchema } from "@/schemas";
import type { UpdateProfessionalAccountInfosInput } from "@/schemas/types";
import { UpdateProfessionalAccountInfosUseCase } from "@/usecases/professionals/update-professional-account-infos-usecase";

export class UpdateProfessionalAccountInfosController {
  async handle(
    req: FastifyRequest<{ Body: UpdateProfessionalAccountInfosInput }>,
    reply: FastifyReply,
  ) {
    const professionalId = AuthenticatedProfessionalIdSchema.parse(
      req.professionalId,
    );
    const { name, coverImageUrl, phone } = req.body;

    const UpdateProfessionalInfos = new UpdateProfessionalAccountInfosUseCase();
    const professional = await UpdateProfessionalInfos.execute(professionalId, {
      name,
      coverImageUrl,
      phone,
    });

    return reply.status(201).send({ professional });
  }
}
