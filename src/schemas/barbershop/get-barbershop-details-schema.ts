import z from "zod";
import { subscriptionSchema } from "../subscription/subscription-schema";
import { barbershopSchema } from "./barbershop-schema";

export const getBarbershopDetailsResponseSchema = z.object({
  barbershop: barbershopSchema.extend({
    subscription: subscriptionSchema.nullable(),
  }),
});

export type GetBarbershopDetailsResponse = z.infer<typeof getBarbershopDetailsResponseSchema>;
