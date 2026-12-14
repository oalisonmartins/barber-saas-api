import z from "zod";

export const headersSchema = z.looseObject({
  authorization: z
    .string()
    .trim()
    .regex(/^Bearer [A-Za-z0-9\-._~+/]+=*$/i),
});

export type Headers = z.infer<typeof headersSchema>;
