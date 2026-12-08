import type { Request, Response } from "express";
import { GetSubscriptionService } from "@/services/subscription/GetSubscriptionService";

export class GetSubscriptionController {
  async handle(req: Request, res: Response) {
    const userId = req.userId;

    const getSubscriptionService = new GetSubscriptionService();
    const subscription = await getSubscriptionService.execute({ userId });

    return res.status(200).json({ subscription });
  }
}
