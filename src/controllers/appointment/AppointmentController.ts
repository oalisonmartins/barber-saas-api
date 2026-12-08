import type { Request, Response } from "express";
import type { AppointmentStatus } from "@/enums/appointment";
import type { CreateAppointmentService } from "@/services/appointment/CreateAppointmentService";
import type { GetAppointmentsListService } from "@/services/appointment/GetAppointmentsListService";
import type { UpdateAppointmentService } from "@/services/appointment/UpdateAppointmentService";

export class AppointmentController {
  constructor(
    private readonly createAppointmentService: CreateAppointmentService,
    private readonly getAppointmentsListService: GetAppointmentsListService,
    private readonly updateAppointmentService: UpdateAppointmentService,
  ) {}

  create = async (req: Request, res: Response) => {
    const userId = req.userId;
    const { haircutId, customerName, appointmentDate } = req.body;

    const appointment = await this.createAppointmentService.execute({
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

    const updatedAppointment = await this.updateAppointmentService.execute({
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

    const appointments = await this.getAppointmentsListService.execute({
      userId,
      status,
    });

    return res.status(200).json({ appointments });
  };
}
