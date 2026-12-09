import type { FastifyReply, FastifyRequest } from "fastify";
import type { SubscriptionService } from "@/services/subscription/SubscriptionService";

export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  get = async (req: FastifyRequest, reply: FastifyReply) => {
    const userId = req.userId;

    const subscription = await this.subscriptionService.get({ userId });

    return reply.status(200).send({ subscription });
  };
}
