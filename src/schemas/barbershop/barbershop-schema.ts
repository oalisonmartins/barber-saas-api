import z from "zod";
import { emailSchema } from "../email-schema";

export const barbershopSchema = z.object({
  id: z.uuid(),
  name: z.string().trim().nonempty(),
  email: emailSchema,
  address: z.string().trim().nonempty().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});
