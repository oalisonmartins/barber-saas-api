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
  .refine(
    ({ password, passwordConfirmation }) => password === passwordConfirmation,
    {
      error: "As senhas não coincidem.",
      path: ["password", "passwordConfirmation"],
    },
  );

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
