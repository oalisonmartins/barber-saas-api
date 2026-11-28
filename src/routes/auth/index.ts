import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { SignInController } from "@/controllers/auth/sign-in-controller";
import { SignUpController } from "@/controllers/auth/sign-up-controller";
import { SignInSchema, SignUpSchema } from "@/schemas";

export const authRoutes = async (app: FastifyInstance) => {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: "POST",
    url: "/auth/sign-up",
    schema: {
      tags: ["Criar conta"],
      summary: "Criar conta do usuário",
      body: SignUpSchema,
    },
    handler: new SignUpController().handle,
  });

  app.withTypeProvider<ZodTypeProvider>().route({
    method: "POST",
    url: "/auth/sign-in",
    schema: {
      tags: ["Entrar"],
      summary: "Entrar na conta do usuário",
      body: SignInSchema,
    },
    handler: new SignInController().handle,
  });
};
