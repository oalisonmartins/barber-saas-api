import type { Request, Response } from "express";
import { GetAppointmentsListService } from "@/services/appointment/GetAppointmentsListService";

export class GetAppointmentsListController {
  async handle(req: Request, res: Response) {
    const userId = req.userId;

    const getAppointmentsListService = new GetAppointmentsListService();
    const appointments = await getAppointmentsListService.execute({ userId });

    return res.status(200).json({ appointments });
  }
}
