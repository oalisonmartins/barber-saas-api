import z from "zod";
import { emailSchema } from "../email-schema";

export const createUserBodySchema = z.object({
  name: z.string().trim().nonempty(),
  email: emailSchema,
  password: z.string().trim().min(8).max(22),
});

export const createUserResponseSchema = z.object({
  user: z.object({
    id: z.uuid(),
    name: z.string().trim().nonempty(),
    email: emailSchema,
    createdAt: z.coerce.date<Date>().pipe(z.date()),
    updatedAt: z.coerce.date<Date>().pipe(z.date()),
  }),
});

export type CreateUserBody = z.infer<typeof createUserBodySchema>;
export type CreateUserResponse = z.infer<typeof createUserResponseSchema>;
