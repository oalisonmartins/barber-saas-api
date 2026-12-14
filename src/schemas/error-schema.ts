import z from "zod";

export const errorResponseSchema = z.object({
  code: z.string().trim().nonempty().uppercase(),
  statusCode: z.int().min(400).max(599),
  details: z.object({
    method: z.enum(["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD", "OPTIONS", "CONNECT", "TRACE"]),
    url: z.string().trim().nonempty().startsWith("/"),
    messages: z.array(z.string().trim().nonempty()).nonempty(),
  }),
});

export type ErrorResponse = z.infer<typeof errorResponseSchema>;
