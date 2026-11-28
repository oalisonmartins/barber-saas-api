import type { FastifyInstance } from "fastify";
import { authRoutes } from "./auth";
import { userRoutes } from "./user";

export const routes = async (app: FastifyInstance) => {
  app.register(authRoutes);
  app.register(userRoutes);
};
