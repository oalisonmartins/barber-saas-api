import type { Request, Response } from "express";
import { UpdateHaircutService } from "@/services/haircut/UpdateHaircutService";

export class UpdateHaircutController {
  async handle(req: Request, res: Response) {
    const userId = req.userId;
    const haircutId = req.params.haircutId as string;

    const { name, priceInCents, isActive } = req.body;

    const updateHaircutService = new UpdateHaircutService();
    const updatedHaircut = await updateHaircutService.execute({
      userId,
      haircutId,
      name,
      priceInCents,
      isActive,
    });

    return res.status(200).send({ updatedHaircut });
  }
}
