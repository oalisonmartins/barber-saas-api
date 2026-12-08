import type { Request, Response } from "express";
import { CreateAppointmentService } from "@/services/appointment/CreateAppointmentService";

export class CreateAppointmentController {
  async handle(req: Request, res: Response) {
    const userId = req.userId;

    const { haircutId, customerName, datetime } = req.body;

    const createAppointmentService = new CreateAppointmentService();
    const appointment = await createAppointmentService.execute({
      userId,
      haircutId,
      customerName,
      datetime,
    });

    return res.status(201).json({ appointment });
  }
}
