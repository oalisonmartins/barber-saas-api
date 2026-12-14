import z from "zod";

export const getHaircutsCountResponseSchema = z.object({
  haircutsCount: z.int().nonnegative(),
});

export type GetHaircutsCountResponse = z.infer<typeof getHaircutsCountResponseSchema>;
