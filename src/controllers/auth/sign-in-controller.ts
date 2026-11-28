import type { FastifyReply, FastifyRequest } from "fastify";
import { SignInSchema, type SignInSchemaInput } from "@/schemas";
import { SignInUseCase } from "@/usecases/auth/sign-in-usecase";

export class SignInController {
  async handle(
    req: FastifyRequest<{ Body: SignInSchemaInput }>,
    reply: FastifyReply,
  ) {
    const { email, password } = req.body;

    await SignInSchema.parseAsync({ email, password });

    const signInUseCase = new SignInUseCase();

    const tokens = await signInUseCase.execute({
      email,
      password,
    });

    return reply.status(200).send({
      tokens,
    });
  }
}
