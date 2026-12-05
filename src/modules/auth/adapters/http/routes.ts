import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import type { SignInUseCase } from "../../application/sign-in-usecase";
import type { SignUpUseCase } from "../../application/sign-up-usecase";
import { SignInSchema, SignUpSchema } from "./schemas";

export interface AuthRoutesOptions {
  signUp: SignUpUseCase;
  signIn: SignInUseCase;
}

export async function authRoutes(
  app: FastifyInstance,
  { signUp, signIn }: AuthRoutesOptions,
) {
  const router = app.withTypeProvider<ZodTypeProvider>();

  router.post(
    "/auth/sign-up",
    {
      schema: {
        tags: ["Criar conta"],
        summary: "Criar conta do usuário",
        body: SignUpSchema,
      },
    },
    async (req, reply) =>
      reply.status(201).send(await signUp.execute(req.body)),
  );

  router.post(
    "/auth/sign-in",
    {
      schema: {
        tags: ["Entrar"],
        summary: "Entrar na conta do usuário",
        body: SignInSchema,
      },
    },
    async (req, reply) =>
      reply.status(200).send(await signIn.execute(req.body)),
  );
}
