import z from "zod";

export const updateUserBodySchema = z.object({
  name: z.string().trim().nonempty().optional(),
  address: z.string().trim().nonempty().optional(),
});

export const updateUserResponseSchema = z.object({
  user: z.object({
    id: z.uuid(),
    name: z.string().trim().nonempty(),
    address: z.string().trim().nonempty().nullable(),
    createdAt: z.date(),
    updatedAt: z.date(),
  }),
});

export type UpdateUserBody = z.infer<typeof updateUserBodySchema>;
export type UpdateUserResponse = z.infer<typeof updateUserResponseSchema>;
