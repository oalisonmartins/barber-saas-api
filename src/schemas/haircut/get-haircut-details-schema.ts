import z from "zod";
import { haircutSchema } from "./haircut-schema";

export const getHaircutDetailsParamsSchema = z.object({
  haircutId: z.uuid(),
});

export const getHaircutDetailsResponseSchema = z.object({
  haircut: haircutSchema,
});

export type GetHaircutDetailsParams = z.infer<typeof getHaircutDetailsParamsSchema>;
export type GetHaircutDetailsResponse = z.infer<typeof getHaircutDetailsResponseSchema>;
