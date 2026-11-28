import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { CreateUserController } from "@/controllers/user/create-user";
import { CreateUserSchema } from "@/schemas";

export const userRoutes = async (app: FastifyInstance) => {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: "POST",
    url: "/users",
    schema: {
      tags: ["Users"],
      summary: "Create an user",
      body: CreateUserSchema,
    },
    handler: new CreateUserController().handle,
  });
};
