import type { FastifyReply, FastifyRequest } from "fastify";
import type { SignUpInput } from "@/schemas/types";
import { SignUpUseCase } from "@/usecases/auth/sign-up-usecase";

export class SignUpController {
  async handle(
    req: FastifyRequest<{ Body: SignUpInput }>,
    reply: FastifyReply,
  ) {
    const input = req.body;

    const SignUp = new SignUpUseCase();
    const { accessToken } = await SignUp.execute(input);

    return reply.status(201).send({ accessToken });
  }
}
