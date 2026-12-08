import type { Request, Response } from "express";
import type { SubscriptionService } from "@/services/subscription/SubscriptionService";

export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  get = async (req: Request, res: Response) => {
    const userId = req.userId;

    const subscription = await this.subscriptionService.get({ userId });

    return res.status(200).json({ subscription });
  };
}
