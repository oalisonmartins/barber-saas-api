import type z from "zod";
import type {
  GetProfessionalAccountInfosSchema,
  UpdateProfessionalAccountInfosSchema,
} from ".";

export type GetProfessionalAccountInfosInput = z.infer<
  typeof GetProfessionalAccountInfosSchema
>;

export type UpdateProfessionalAccountInfosInput = z.infer<
  typeof UpdateProfessionalAccountInfosSchema
>;
