import z from "zod";
import { haircutSchema } from "./haircut-schema";

export const updateHaircutBodySchema = z.object({
  name: z.string().trim().nonempty().optional(),
  isActive: z.boolean().optional(),
  priceInCents: z.int().positive().optional(),
  durationInMinutes: z.int().positive().optional(),
});

export const updateHaircutParamsSchema = z.object({
  haircutId: z.uuid(),
});

export const updateHaircutResponseSchema = z.object({
  haircut: haircutSchema,
});

export type UpdateHaircutBody = z.infer<typeof updateHaircutBodySchema>;
export type UpdateHaircutParams = z.infer<typeof updateHaircutParamsSchema>;
export type UpdateHaircutResponse = z.infer<typeof updateHaircutResponseSchema>;
