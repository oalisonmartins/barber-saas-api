import type { FastifyReply, FastifyRequest } from "fastify";
import type { SignInSchemaInput } from "@/schemas";
import { SignInUseCase } from "@/usecases/auth/sign-in-usecase";

export class SignInController {
  async handle(
    req: FastifyRequest<{ Body: SignInSchemaInput }>,
    reply: FastifyReply,
  ) {
    const input = req.body;

    const SignIn = new SignInUseCase();
    const { accessToken } = await SignIn.execute(input);

    return reply.status(200).send({ accessToken });
  }
}
