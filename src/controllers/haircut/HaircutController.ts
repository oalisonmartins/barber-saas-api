import type { Request, Response } from "express";
import type { HaircutService } from "@/services/haircut/HaircutService";

export class HaircutController {
  constructor(private readonly haircutService: HaircutService) {}

  create = async (req: Request, res: Response) => {
    const userId = req.userId;
    const { name, priceInCents, durationInMinutes } = req.body;

    const createdHaircut = await this.haircutService.create({
      name,
      userId,
      priceInCents,
      durationInMinutes,
    });

    return res.status(201).json({ createdHaircut });
  };

  update = async (req: Request, res: Response) => {
    const userId = req.userId;
    const haircutId = req.params.haircutId as string;
    const { name, priceInCents, isActive, durationInMinutes } = req.body;

    const updatedHaircut = await this.haircutService.update({
      name,
      userId,
      isActive,
      haircutId,
      priceInCents,
      durationInMinutes,
    });

    return res.status(200).send({ updatedHaircut });
  };

  getDetails = async (req: Request, res: Response) => {
    const userId = req.userId;
    const haircutId = req.params.haircutId as string;

    const haircut = await this.haircutService.getDetails({
      userId,
      haircutId,
    });

    return res.status(200).json({ haircut });
  };

  getCount = async (req: Request, res: Response) => {
    const userId = req.userId;

    const haircutsCount = await this.haircutService.getCount({
      userId,
    });

    return res.status(200).json({ haircutsCount });
  };

  getList = async (req: Request, res: Response) => {
    const userId = req.userId;
    const isActive = req.query.isActive as string;

    const haircuts = await this.haircutService.getList({
      userId,
      isActive,
    });

    return res.status(200).json({ haircuts });
  };
}
