import type { FastifyReply, FastifyRequest } from "fastify";
import type { AppointmentStatus } from "@/enums/appointment";
import type { AppointmentService } from "@/services/appointment/AppointmentService";

export class AppointmentController {
  constructor(private readonly appointmentService: AppointmentService) {}

  create = async (
    req: FastifyRequest<{
      Body: {
        haircutId: string;
        customerName: string;
        appointmentDate: string;
      };
    }>,
    reply: FastifyReply,
  ) => {
    const userId = req.userId;
    const { haircutId, customerName, appointmentDate } = req.body;

    const appointment = await this.appointmentService.create({
      userId,
      haircutId,
      customerName,
      appointmentDate,
    });

    return reply.status(201).send({ appointment });
  };

  update = async (
    req: FastifyRequest<{
      Body: {
        status: AppointmentStatus;
        customerName: string;
        haircutId: string;
        appointmentDate: string;
      };
      Params: { appointmentId: string };
    }>,
    reply: FastifyReply,
  ) => {
    const userId = req.userId;
    const { appointmentId } = req.params;
    const { status, customerName, haircutId, appointmentDate } = req.body;

    const updatedAppointment = await this.appointmentService.update({
      userId,
      appointmentId,
      appointmentDate,
      status,
      customerName,
      haircutId,
    });

    return reply.status(200).send({ updatedAppointment });
  };

  getList = async (
    req: FastifyRequest<{
      Querystring: {
        status: AppointmentStatus;
      };
    }>,
    reply: FastifyReply,
  ) => {
    const userId = req.userId;
    const { status } = req.query;

    const appointments = await this.appointmentService.getList({
      userId,
      status,
    });

    return reply.status(200).send({ appointments });
  };
}
