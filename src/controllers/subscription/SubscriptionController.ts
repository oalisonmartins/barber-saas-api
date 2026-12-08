import type { Request, Response } from "express";
import type { GetSubscriptionService } from "@/services/subscription/GetSubscriptionService";

export class SubscriptionController {
  constructor(private readonly getSubscriptionService: GetSubscriptionService) {}

  get = async (req: Request, res: Response) => {
    const userId = req.userId;

    const subscription = await this.getSubscriptionService.execute({
      userId,
    });

    return res.status(200).json({ subscription });
  };
}
