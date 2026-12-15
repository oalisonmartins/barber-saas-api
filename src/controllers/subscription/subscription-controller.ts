import type { FastifyReply, FastifyRequest } from "fastify";
import type { GetSubscriptionResponse } from "@/schemas/subscription/get-subscription-schema";
import type { SubscriptionService } from "@/services/subscription/subscription-service";

export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  async get(
    request: FastifyRequest,
    reply: FastifyReply<{
      Reply: GetSubscriptionResponse;
    }>,
  ) {
    const barbershopId = request.barbershopId;

    const { subscription } = await this.subscriptionService.get({ barbershopId });

    return reply.status(200).send({ subscription });
  }
}
