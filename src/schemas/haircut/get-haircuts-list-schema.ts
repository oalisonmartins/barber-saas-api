import z from "zod";
import { haircutSchema } from "./haircut-schema";

export const getHaircutsListQueryParamsSchema = z.object({
  isActive: z.stringbool().optional(),
});

export const getHaircutsListResponseSchema = z.object({
  haircuts: z.array(haircutSchema),
});

export type GetHaircutsListQueryParams = z.infer<typeof getHaircutsListQueryParamsSchema>;
export type GetHaircutsListResponse = z.infer<typeof getHaircutsListResponseSchema>;
