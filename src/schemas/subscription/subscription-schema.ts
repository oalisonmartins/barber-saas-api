import z from "zod";

export const subscriptionSchema = z.object({
  id: z.uuid(),
  priceId: z.uuid(),
  status: z.string().trim().nonempty(),
  createdAt: z.date(),
  updatedAt: z.date(),
});
