import type { FastifyInstance } from "fastify";
import { authRoutes } from "./auth";
import { professionalsRoutes } from "./professionals";

export const routes = async (app: FastifyInstance) => {
  app.register(authRoutes);
  app.register(professionalsRoutes);
};
