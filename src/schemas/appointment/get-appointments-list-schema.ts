import z from "zod";
import { APPOINTMENTS_STATUS } from "@/enums/appointment";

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
      haircut: z
        .object({
          id: z.uuid(),
          name: z.string().trim().nonempty(),
          durationInMinutes: z.int().positive(),
          priceInCents: z.int().nonnegative(),
          isActive: z.boolean(),
          createdAt: z.date(),
          updatedAt: z.date(),
        })
        .nullable(),
    }),
  ),
});

export type GetAppointmentsListQueryParams = z.infer<typeof getAppointmentsListQueryParamsSchema>;
export type GetAppointmentsListResponse = z.infer<typeof getAppointmentsListResponseSchema>;
