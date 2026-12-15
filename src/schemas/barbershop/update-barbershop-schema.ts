import z from "zod";
import { barbershopSchema } from "./barbershop-schema";

export const updateBarbershopBodySchema = z.object({
  name: z.string().trim().nonempty().optional(),
  address: z.string().trim().nonempty().optional(),
});

export const updateBarbershopResponseSchema = z.object({
  barbershop: barbershopSchema,
});

export type UpdateBarbershopBody = z.infer<typeof updateBarbershopBodySchema>;
export type UpdateBarbershopResponse = z.infer<typeof updateBarbershopResponseSchema>;
