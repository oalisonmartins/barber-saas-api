import type { FastifyReply, FastifyRequest } from "fastify";
import {
  AuthenticatedUserIdSchema,
  type UpdateUserInfosSchemaInput,
} from "@/schemas";
import { UpdateUserInfosUseCase } from "@/usecases/user/update-user-infos-usecase";

export class UpdateUserInfosController {
  async handle(
    req: FastifyRequest<{ Body: UpdateUserInfosSchemaInput }>,
    reply: FastifyReply,
  ) {
    const userId = AuthenticatedUserIdSchema.parse(req.userId);
    const { name, address } = req.body;

    const UpdateUserInfos = new UpdateUserInfosUseCase();
    const user = await UpdateUserInfos.execute(userId, { name, address });

    return reply.status(201).send({ user });
  }
}
