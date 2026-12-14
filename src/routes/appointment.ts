import type { FastifyPluginAsyncZod } from "@fastify/type-provider-zod";
import { AppointmentController } from "@/controllers/appointment/appointment-controller";
import { isAuthenticated } from "@/middlewares/is-authenticated";
import { errorResponseSchema } from "@/schemas";
import {
  createAppointmentBodySchema,
  createAppointmentResponseSchema,
} from "@/schemas/appointment/create-appointment-schema";
import {
  getAppointmentsListQueryParamsSchema,
  getAppointmentsListResponseSchema,
} from "@/schemas/appointment/get-appointments-list-schema";
import {
  updateAppointmentBodySchema,
  updateAppointmentParamsSchema,
  updateAppointmentResponseSchema,
} from "@/schemas/appointment/update-appointment-schema";
import { headersSchema } from "@/schemas/headers-schema";
import { AppointmentService } from "@/services/appointment/appointment-service";

export const appointmentRoutes: FastifyPluginAsyncZod = async (app) => {
  const appointmentController = new AppointmentController(new AppointmentService());

  app.route({
    method: "POST",
    url: "/appointments",
    schema: {
      headers: headersSchema,
      body: createAppointmentBodySchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        201: createAppointmentResponseSchema,
      },
    },
    preHandler: [isAuthenticated],
    handler: appointmentController.create.bind(appointmentController),
  });

  app.route({
    method: "PATCH",
    url: "/appointments/:appointmentId",
    schema: {
      headers: headersSchema,
      params: updateAppointmentParamsSchema,
      body: updateAppointmentBodySchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        200: updateAppointmentResponseSchema,
      },
    },
    preHandler: [isAuthenticated],
    handler: appointmentController.update.bind(appointmentController),
  });

  app.route({
    method: "GET",
    url: "/appointments",
    schema: {
      headers: headersSchema,
      querystring: getAppointmentsListQueryParamsSchema,
      response: {
        "4xx": errorResponseSchema,
        "5xx": errorResponseSchema,
        200: getAppointmentsListResponseSchema,
      },
    },
    preHandler: [isAuthenticated],
    handler: appointmentController.getList.bind(appointmentController),
  });
};
