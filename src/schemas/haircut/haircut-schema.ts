import z from "zod";

export const haircutSchema = z.object({
  id: z.uuid(),
  userId: z.uuid(),
  name: z.string().trim().nonempty(),
  isActive: z.boolean(),
  priceInCents: z.int().positive(),
  durationInMinutes: z.int().positive(),
  createdAt: z.date(),
  updatedAt: z.date(),
});
