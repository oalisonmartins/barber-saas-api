import type { Request, Response } from "express";
import { CountHaircutsService } from "@/services/haircut/CountHaircutsService";

export class CountHaircutsController {
  async handle(req: Request, res: Response) {
    const userId = req.userId;

    const countHaircutsService = new CountHaircutsService();
    const haircutsCount = await countHaircutsService.execute({ userId });

    return res.status(200).json({ haircutsCount });
  }
}
