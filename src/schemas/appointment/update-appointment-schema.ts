import z from "zod";
import { APPOINTMENTS_STATUS } from "@/enums/appointment";

export const updateAppointmentParamsSchema = z.object({
  appointmentId: z.uuid(),
});

export const updateAppointmentBodySchema = z.object({
  haircutId: z.uuid(),
  status: z.enum(APPOINTMENTS_STATUS).optional(),
  customerName: z.string().trim().nonempty().optional(),
  appointmentDate: z.date(),
});

export const updateAppointmentResponseSchema = z.object({
  appointment: z.object({
    id: z.uuid(),
    haircutId: z.uuid(),
    customerName: z.string().trim().nonempty(),
    status: z.enum(APPOINTMENTS_STATUS).nullable(),
    date: z.iso.date(),
    time: z.iso.time(),
    createdAt: z.date(),
    updatedAt: z.date(),
  }),
});

export type UpdateAppointmentParams = z.infer<typeof updateAppointmentParamsSchema>;
export type UpdateAppointmentBody = z.infer<typeof updateAppointmentBodySchema>;
export type UpdateAppointmentResponse = z.infer<typeof updateAppointmentResponseSchema>;
