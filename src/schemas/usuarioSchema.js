import { z } from "zod";

export const criarUsuarioSchema = z.object({
  nome: z
    .string({ required_error: "O nome é obrigatório." })
    .min(2, "O nome deve ter pelo menos 2 caracteres."),
  email: z
    .string({ required_error: "O e-mail é obrigatório." })
    .email("O formato do e-mail está incorreto."),
  idade: z
    .number({ required_error: "A idade é obrigatória." })
    .int("A idade deve ser um número inteiro.")
    .positive("A idade deve ser maior que 0.")
});