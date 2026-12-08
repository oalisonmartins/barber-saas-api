import type { Request, Response } from "express";
import type { AppointmentStatus } from "@/enums/appointment";
import type { AppointmentService } from "@/services/appointment/AppointmentService";

export class AppointmentController {
  constructor(private readonly appointmentService: AppointmentService) {}

  create = async (req: Request, res: Response) => {
    const userId = req.userId;
    const { haircutId, customerName, appointmentDate } = req.body;

    const appointment = await this.appointmentService.create({
      userId,
      haircutId,
      customerName,
      appointmentDate,
    });

    return res.status(201).json({ appointment });
  };

  update = async (req: Request, res: Response) => {
    const userId = req.userId;
    const appointmentId = req.params.appointmentId as string;
    const { status, customerName, haircutId, appointmentDate } = req.body;

    const updatedAppointment = await this.appointmentService.update({
      userId,
      appointmentId,
      appointmentDate,
      status,
      customerName,
      haircutId,
    });

    return res.status(200).json({ updatedAppointment });
  };

  getList = async (req: Request, res: Response) => {
    const userId = req.userId;
    const status = req.query.status as AppointmentStatus;

    const appointments = await this.appointmentService.getList({
      userId,
      status,
    });

    return res.status(200).json({ appointments });
  };
}
