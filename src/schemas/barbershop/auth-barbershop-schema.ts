import z from "zod";
import { emailSchema } from "../email-schema";
import { barbershopSchema } from "./barbershop-schema";

export const authBarbershopBodySchema = z.object({
  email: emailSchema,
  password: z.string().trim().nonempty(),
});

export const authBarbershopResponseSchema = z.object({
  session: z.object({
    accessToken: z.jwt({ alg: "HS256" }),
    barbershop: barbershopSchema,
  }),
});

export type AuthBarbershopBody = z.infer<typeof authBarbershopBodySchema>;
export type AuthBarbershopResponse = z.infer<typeof authBarbershopResponseSchema>;
