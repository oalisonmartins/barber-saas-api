import type { Request, Response } from "express";
import { ListHaircutsService } from "@/services/haircut/ListHaircutsService";

export class ListHaircutsController {
  async handle(req: Request, res: Response) {
    const userId = req.userId;
    const isActive = req.query.isActive as string;

    const listHaircutsService = new ListHaircutsService();
    const haircuts = await listHaircutsService.execute({ userId, isActive });

    return res.status(200).json({ haircuts });
  }
}
