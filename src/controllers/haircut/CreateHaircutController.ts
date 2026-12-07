import type { Request, Response } from "express";
import { CreateHaircutService } from "@/services/haircut/CreateHaircutService";

export class CreateHaircutController {
  async handle(req: Request, res: Response) {
    const userId = req.userId;
    const { name, priceInCents } = req.body;

    const createHaircutService = new CreateHaircutService();
    const createdHaircut = await createHaircutService.execute({
      userId,
      name,
      priceInCents,
    });

    return res.status(201).json({ createdHaircut });
  }
}
