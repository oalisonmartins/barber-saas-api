import z from "zod";

export const CreateUserSchema = z.object({
  name: z.string().nonempty(),
  email: z.email().nonempty(),
  password: z.string().nonempty().min(8).max(16),
});

export type CreateUserSchemaInput = z.infer<typeof CreateUserSchema>;
