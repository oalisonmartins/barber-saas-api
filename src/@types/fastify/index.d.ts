import "fastify";

declare module "fastify" {
  interface FastifyRequest {
    barbershopId: string;
  }
}
