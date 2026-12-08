import type { Request, Response } from "express";
import { UpdateAppointmentService } from "@/services/appointment/UpdateAppointmentService";

export class UpdateAppointmentController {
  async handle(req: Request, res: Response) {
    const userId = req.userId;

    const appointmentId = req.params.appointmentId as string;
    const { status, customerName, haircutId, datetime } = req.body;

    const updateAppointmentService = new UpdateAppointmentService();
    const updatedAppointment = await updateAppointmentService.execute({
      userId,
      appointmentId,
      datetime,
      status,
      customerName,
      haircutId,
    });

    return res.status(200).json({ updatedAppointment });
  }
}
