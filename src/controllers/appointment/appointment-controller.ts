import type { FastifyReply, FastifyRequest } from "fastify";
import type { CreateAppointmentBody, CreateAppointmentResponse } from "@/schemas/appointment/create-appointment-schema";
import type {
  GetAppointmentsListQueryParams,
  GetAppointmentsListResponse,
} from "@/schemas/appointment/get-appointments-list-schema";
import type {
  UpdateAppointmentBody,
  UpdateAppointmentParams,
  UpdateAppointmentResponse,
} from "@/schemas/appointment/update-appointment-schema";
import type { AppointmentService } from "@/services/appointment/appointment-service";

export class AppointmentController {
  constructor(private readonly appointmentService: AppointmentService) {}

  async create(
    req: FastifyRequest<{
      Body: CreateAppointmentBody;
    }>,
    reply: FastifyReply<{
      Reply: CreateAppointmentResponse;
    }>,
  ) {
    const userId = req.userId;

    const { haircutId, customerName, appointmentDate } = req.body;

    const { appointment } = await this.appointmentService.create({
      userId,
      haircutId,
      customerName,
      appointmentDate,
    });

    return reply.status(201).send({ appointment });
  }

  async update(
    request: FastifyRequest<{
      Params: UpdateAppointmentParams;
      Body: UpdateAppointmentBody;
    }>,
    reply: FastifyReply<{
      Reply: UpdateAppointmentResponse;
    }>,
  ) {
    const userId = request.userId;

    const { appointmentId } = request.params;
    const { status, customerName, haircutId, appointmentDate } = request.body;

    const { appointment } = await this.appointmentService.update({
      userId,
      appointmentId,
      appointmentDate,
      status,
      customerName,
      haircutId,
    });

    return reply.status(200).send({ appointment });
  }

  async getList(
    request: FastifyRequest<{
      Querystring: GetAppointmentsListQueryParams;
    }>,
    reply: FastifyReply<{
      Reply: GetAppointmentsListResponse;
    }>,
  ) {
    const userId = request.userId;

    const { status } = request.query;

    const { appointments } = await this.appointmentService.getList({ userId, status });

    return reply.status(200).send({ appointments });
  }
}
