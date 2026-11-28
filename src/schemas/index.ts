import z from "zod";

export const SignUpSchema = z
  .object({
    name: z.string().nonempty("O nome é obrigatório."),
    email: z
      .email("Digite um e-mail válido.")
      .nonempty("O e-mail é obrigatório."),
    password: z
      .string()
      .nonempty("A senha é obrigatória.")
      .min(8, "Sua senha deve ter no mínimo 8 caracteres."),
    passwordConfirmation: z
      .string()
      .nonempty("A confirmação de senha é obrigatória.")
      .min(8, "Sua confirmação de senha deve ter no mínimo 8 caracteres."),
  })
  .refine((fields) => fields.password === fields.passwordConfirmation, {
    error: "As senhas não coincidem.",
    path: ["password", "passwordConfirmation"],
  });

export type SignUpSchemaInput = z.infer<typeof SignUpSchema>;

export const SignInSchema = z.object({
  email: z
    .email("Digite um e-mail válido.")
    .nonempty("O e-mail é obrigatório."),
  password: z
    .string()
    .nonempty("A senha é obrigatória.")
    .min(8, "Senha inválida."),
});

export type SignInSchemaInput = z.infer<typeof SignInSchema>;

export const AuthenticatedHeaderSchema = z.object({
  authorization: z
    .string()
    .regex(/^Bearer .+$/, "Header de autorização inválido."),
});

export const AuthenticatedUserIdSchema = z
  .uuid("Digite um ID válido.")
  .nonempty("O ID do usuário é obrigatório.");

export const GetUserDetailsSchema = z.object({
  userId: AuthenticatedUserIdSchema,
});

export type GetUserDetailsSchemaInput = z.infer<typeof GetUserDetailsSchema>;

export const UpdateUserInfosSchema = z.object({
  name: z.string("Digite um nome válido.").optional(),
  address: z.string("Digite um endereço válido.").optional(),
});

export type UpdateUserInfosSchemaInput = z.infer<typeof UpdateUserInfosSchema>;
