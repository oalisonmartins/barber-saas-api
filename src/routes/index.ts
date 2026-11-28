import type { FastifyInstance } from "fastify";
import { authRoutes } from "./auth";

export const routes = async (app: FastifyInstance) => {
  app.register(authRoutes);
};
