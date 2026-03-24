import { z } from 'zod';

export const usuarioSchema = z.object({
  nome: z.string().min(1, "Nome é obrigatório"),
  email: z.string().email("Email inválido"),
  telefone: z.string().min(1, "Telefone é obrigatório")
});

export const livroSchema = z.object({
  titulo: z.string().min(1, "Título é obrigatório"),
  genero: z.string().min(1, "Gênero é obrigatório"),
  autor: z.string().min(1, "Autor é obrigatório"),
  quantidade: z.number().int().positive("Quantidade deve ser um número inteiro positivo")
});

export const emprestimoSchema = z.object({
  usuarioId: z.string().min(1, "usuarioId é obrigatório"),
  livrosIds: z.array(z.string()).min(1, "Pelo menos um livro deve ser emprestado"),
  dataEmprestimo: z.string().min(1, "Data de empréstimo é obrigatória")
});

export const devolucaoSchema = z.object({
  emprestimoId: z.string().min(1, "emprestimoId é obrigatório"),
  livrosIds: z.array(z.string()).min(1, "Pelo menos um livro deve ser devolvido")
});