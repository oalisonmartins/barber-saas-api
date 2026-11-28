import type { FastifyReply, FastifyRequest } from "fastify";
import type { CreateUserSchemaInput } from "@/schemas";
import { CreateUserUseCase } from "@/use-cases/user/create-user";

export class CreateUserController {
  async handle(
    request: FastifyRequest<{ Body: CreateUserSchemaInput }>,
    reply: FastifyReply,
  ) {
    const { name, email, password } = request.body;

    const createUserUseCase = new CreateUserUseCase();

    const createdUser = await createUserUseCase.execute({
      name,
      email,
      password,
    });

    return reply.status(201).send(createdUser);
  }
}
