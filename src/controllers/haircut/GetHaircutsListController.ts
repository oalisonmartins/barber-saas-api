import type { Request, Response } from "express";
import { GetHaircutsListService } from "@/services/haircut/GetHaircutsListService";

export class GetHaircutsListController {
  async handle(req: Request, res: Response) {
    const userId = req.userId;
    const isActive = req.query.isActive as string;

    const getHaircutsListService = new GetHaircutsListService();
    const haircuts = await getHaircutsListService.execute({ userId, isActive });

    return res.status(200).json({ haircuts });
  }
}
