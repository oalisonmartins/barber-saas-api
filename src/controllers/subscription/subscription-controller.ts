import type { FastifyReply, FastifyRequest } from "fastify";
import type { GetSubscriptionResponse } from "@/schemas/subscription/get-subscription-schema";
import type { SubscriptionService } from "@/services/subscription/subscription-service";

export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  get = async (
    request: FastifyRequest,
    reply: FastifyReply<{
      Reply: GetSubscriptionResponse;
    }>,
  ) => {
    const userId = request.userId;

    const { subscription } = await this.subscriptionService.get({ userId });

    return reply.status(200).send({ subscription });
  };
}
