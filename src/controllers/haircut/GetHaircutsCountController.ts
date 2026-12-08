import type { Request, Response } from "express";
import { GetHaircutsCountService } from "@/services/haircut/GetHaircutsCountService";

export class GetHaircutsCountController {
  async handle(req: Request, res: Response) {
    const userId = req.userId;

    const getHaircutsCountService = new GetHaircutsCountService();
    const haircutsCount = await getHaircutsCountService.execute({ userId });

    return res.status(200).json({ haircutsCount });
  }
}
