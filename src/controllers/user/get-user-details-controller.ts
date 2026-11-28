import type { FastifyReply, FastifyRequest } from "fastify";
import { AuthenticatedUserIdSchema } from "@/schemas";
import { GetUserDetailsUseCase } from "@/usecases/user/get-user-details-usecase";

export class GetUserDetailsController {
  async handle(req: FastifyRequest, reply: FastifyReply) {
    const userId = AuthenticatedUserIdSchema.parse(req.userId);

    const GetUserDetails = new GetUserDetailsUseCase();
    const { user } = await GetUserDetails.execute({ userId });

    return reply.status(200).send({ user });
  }
}
