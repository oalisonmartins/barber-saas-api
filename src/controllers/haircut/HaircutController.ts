import type { Request, Response } from "express";
import type { CreateHaircutService } from "@/services/haircut/CreateHaircutService";
import type { GetHaircutDetailsService } from "@/services/haircut/GetHaircutDetailsService";
import type { GetHaircutsCountService } from "@/services/haircut/GetHaircutsCountService";
import type { GetHaircutsListService } from "@/services/haircut/GetHaircutsListService";
import type { UpdateHaircutService } from "@/services/haircut/UpdateHaircutService";

export class HaircutController {
  constructor(
    private readonly createHaircutService: CreateHaircutService,
    private readonly updateHaircutService: UpdateHaircutService,
    private readonly getHaircutDetailsService: GetHaircutDetailsService,
    private readonly getHaircutsCountService: GetHaircutsCountService,
    private readonly getHaircutsListService: GetHaircutsListService,
  ) {}

  create = async (req: Request, res: Response) => {
    const userId = req.userId;
    const { name, priceInCents, durationInMinutes } = req.body;

    const createdHaircut = await this.createHaircutService.execute({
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

    const updatedHaircut = await this.updateHaircutService.execute({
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

    const haircut = await this.getHaircutDetailsService.execute({
      userId,
      haircutId,
    });

    return res.status(200).json({ haircut });
  };

  getCount = async (req: Request, res: Response) => {
    const userId = req.userId;

    const haircutsCount = await this.getHaircutsCountService.execute({
      userId,
    });

    return res.status(200).json({ haircutsCount });
  };

  getList = async (req: Request, res: Response) => {
    const userId = req.userId;
    const isActive = req.query.isActive as string;

    const haircuts = await this.getHaircutsListService.execute({
      userId,
      isActive,
    });

    return res.status(200).json({ haircuts });
  };
}
