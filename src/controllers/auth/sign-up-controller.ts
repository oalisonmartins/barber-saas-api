import type { FastifyReply, FastifyRequest } from "fastify";
import type { SignUpSchemaInput } from "@/schemas";
import { SignUpUseCase } from "@/usecases/auth/sign-up-usecase";

export class SignUpController {
  async handle(
    request: FastifyRequest<{ Body: SignUpSchemaInput }>,
    reply: FastifyReply,
  ) {
    const { name, email, password, passwordConfirmation } = request.body;

    const signUpUseCase = new SignUpUseCase();

    const tokens = await signUpUseCase.execute({
      name,
      email,
      password,
      passwordConfirmation,
    });

    return reply.status(201).send(tokens);
  }
}
