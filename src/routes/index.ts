import type { FastifyInstance } from "fastify";
import { userRoutes } from "./user";

export const routes = async (app: FastifyInstance) => {
  app.register(userRoutes);
};
