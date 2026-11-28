import type { FastifyReply, FastifyRequest } from "fastify";
import type { SignUpSchemaInput } from "@/schemas";
import { SignUpUseCase } from "@/usecases/auth/sign-up-usecase";

export class SignUpController {
  async handle(
    req: FastifyRequest<{ Body: SignUpSchemaInput }>,
    reply: FastifyReply,
  ) {
    const input = req.body;

    const SignUp = new SignUpUseCase();
    const { accessToken } = await SignUp.execute(input);

    return reply.status(201).send({ accessToken });
  }
}
