import type { Request, Response } from "express";
import type { AppointmentStatus } from "@/enums/appointment";
import { GetAppointmentsListService } from "@/services/appointment/GetAppointmentsListService";

export class GetAppointmentsListController {
  async handle(req: Request, res: Response) {
    const userId = req.userId;
    const status = req.query.status as AppointmentStatus;

    const getAppointmentsListService = new GetAppointmentsListService();
    const appointments = await getAppointmentsListService.execute({
      userId,
      status,
    });

    return res.status(200).json({ appointments });
  }
}
