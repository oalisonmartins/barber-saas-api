import z from "zod";
import { emailSchema } from "../email-schema";
import { subscriptionSchema } from "../subscription/subscription-schema";

export const getUserDetailsResponseSchema = z.object({
  user: z.object({
    id: z.uuid(),
    name: z.string().trim().nonempty(),
    email: emailSchema,
    address: z.string().trim().nonempty().nullable(),
    subscription: subscriptionSchema.nullable(),
  }),
});

export type GetUserDetailsResponse = z.infer<typeof getUserDetailsResponseSchema>;
