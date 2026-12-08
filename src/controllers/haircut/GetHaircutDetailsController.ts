import type { Request, Response } from "express";
import { GetHaircutDetailsService } from "@/services/haircut/GetHaircutDetailsService";

export class GetHaircutDetailsController {
  async handle(req: Request, res: Response) {
    const userId = req.userId;
    const haircutId = req.params.haircutId as string;

    const getHaircutDetailsService = new GetHaircutDetailsService();
    const haircut = await getHaircutDetailsService.execute({
      userId,
      haircutId,
    });

    return res.status(200).json({ haircut });
  }
}
