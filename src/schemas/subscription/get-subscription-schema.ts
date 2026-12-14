import z from "zod";
import { subscriptionSchema } from "./subscription-schema";

export const getSubscriptionResponseSchema = z.object({
  subscription: subscriptionSchema.nullable(),
});

export type GetSubscriptionResponse = z.infer<typeof getSubscriptionResponseSchema>;
