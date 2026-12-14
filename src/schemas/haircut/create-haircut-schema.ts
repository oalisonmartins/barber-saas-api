import z from "zod";
import { haircutSchema } from "./haircut-schema";

export const createHaircutBodySchema = z.object({
  name: z.string().trim().nonempty(),
  priceInCents: z.int().positive(),
  durationInMinutes: z.int().positive(),
});

export const createHaircutResponseSchema = z.object({
  haircut: haircutSchema,
});

export type CreateHaircutBody = z.infer<typeof createHaircutBodySchema>;
export type CreateHaircutResponse = z.infer<typeof createHaircutResponseSchema>;
