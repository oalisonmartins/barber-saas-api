import z from "zod";
import { APPOINTMENTS_STATUS } from "@/enums/appointment";
import { haircutSchema } from "../haircut/haircut-schema";

export const getAppointmentsListQueryParamsSchema = z.object({
  status: z.enum(APPOINTMENTS_STATUS).optional(),
});

export const getAppointmentsListResponseSchema = z.object({
  appointments: z.array(
    z.object({
      id: z.uuid(),
      haircutId: z.uuid(),
      customerName: z.string().trim().nonempty(),
      status: z.enum(APPOINTMENTS_STATUS).nullable(),
      date: z.iso.date(),
      time: z.iso.time(),
      createdAt: z.date(),
      updatedAt: z.date(),
      haircut: haircutSchema.nullable(),
    }),
  ),
});

export type GetAppointmentsListQueryParams = z.infer<typeof getAppointmentsListQueryParamsSchema>;
export type GetAppointmentsListResponse = z.infer<typeof getAppointmentsListResponseSchema>;
