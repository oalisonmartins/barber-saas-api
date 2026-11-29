import type z from "zod";
import type { SignInSchema, SignUpSchema } from ".";

export type SignUpInput = z.infer<typeof SignUpSchema>;
export type SignInInput = z.infer<typeof SignInSchema>;
