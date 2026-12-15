import z from "zod";
import { emailSchema } from "../email-schema";
import { barbershopSchema } from "./barbershop-schema";

export const createBarbershopBodySchema = z.object({
  name: z.string().trim().nonempty(),
  email: emailSchema,
  password: z.string().trim().min(8).max(22),
});

export const createBarbershopResponseSchema = z.object({
  barbershop: barbershopSchema,
});

export type CreateBarbershopBody = z.infer<typeof createBarbershopBodySchema>;
export type CreateBarbershopResponse = z.infer<typeof createBarbershopResponseSchema>;
