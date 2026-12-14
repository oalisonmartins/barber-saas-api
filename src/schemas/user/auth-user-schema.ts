import z from "zod";
import { emailSchema } from "../email-schema";
import { subscriptionSchema } from "../subscription/subscription-schema";

export const authUserBodySchema = z.object({
  email: emailSchema,
  password: z.string().trim().nonempty(),
});

export const authUserResponseSchema = z.object({
  session: z.object({
    accessToken: z.jwt({ alg: "HS256" }),
    user: z.object({
      id: z.uuid(),
      name: z.string().trim().nonempty(),
      email: emailSchema,
      subscription: subscriptionSchema.nullable(),
    }),
  }),
});

export type AuthUserBody = z.infer<typeof authUserBodySchema>;
export type AuthUserResponse = z.infer<typeof authUserResponseSchema>;
