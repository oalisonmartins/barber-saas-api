import z from "zod";
import { APPOINTMENTS_STATUS } from "@/enums/appointment";

export const createAppointmentBodySchema = z.object({
  haircutId: z.uuid(),
  customerName: z.string().trim().nonempty(),
  appointmentDate: z.date(),
});

export const createAppointmentResponseSchema = z.object({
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

export type CreateAppointmentBody = z.infer<typeof createAppointmentBodySchema>;
export type CreateAppointmentResponse = z.infer<typeof createAppointmentResponseSchema>;
