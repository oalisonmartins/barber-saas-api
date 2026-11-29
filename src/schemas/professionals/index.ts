import z from "zod";
import { AuthenticatedProfessionalIdSchema } from "../auth";

export const GetProfessionalAccountInfosSchema = z.object({
  professionalId: AuthenticatedProfessionalIdSchema,
});

export const UpdateProfessionalAccountInfosSchema = z.object({
  name: z.string("Digite um nome válido.").optional(),
  phone: z.string("Digite um telefone válido.").optional(),
  coverImageUrl: z.url("Imagem inválida: URL mal formatada.").optional(),
});
