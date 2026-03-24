// src/pages/api/emprestar.ts
// Endpoint: POST /api/emprestar
// Responsável por registrar empréstimos de livros

import type { NextApiRequest, NextApiResponse } from "next";
import { v4 as uuidv4 } from "uuid";
import { lerBanco, salvarBanco } from "@/lib/db";
import { emprestimoSchema } from "@/lib/schemas";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ erro: "Método não permitido. Use POST." });
  }

  const resultado = emprestimoSchema.safeParse(req.body);
  if (!resultado.success)
    return res.status(400).json({ erro: resultado.error.issues[0].message });

  const { usuarioId, livrosIds, dataEmprestimo } = resultado.data;

  const banco = lerBanco();

  // ✅ REGRA 2: Verificar se o usuário existe
  const usuarioExiste = banco.usuarios.some((u) => u.id === usuarioId);
  if (!usuarioExiste) {
    return res.status(404).json({
      erro: "Usuário não encontrado.",
    });
  }

  // ✅ REGRA 3: Verificar se todos os livros existem
  for (const livroId of livrosIds) {
    const livroExiste = banco.livros.some((l) => l.id === livroId);
    if (!livroExiste) {
      return res.status(404).json({
        erro: `Livro com id "${livroId}" não encontrado.`,
      });
    }
  }

  // ✅ REGRA 4: Verificar disponibilidade de cada livro
  for (const livroId of livrosIds) {
    const livro = banco.livros.find((l) => l.id === livroId)!;
    if (livro.quantidade <= livro.qtdEmprestados) {
      return res.status(400).json({
        erro: `O livro "${livro.titulo}" não possui unidades disponíveis para empréstimo.`,
      });
    }
  }

  // ✅ REGRA 5: Incrementar qtdEmprestados de cada livro
  banco.livros = banco.livros.map((livro) => {
    if (livrosIds.includes(livro.id)) {
      return { ...livro, qtdEmprestados: livro.qtdEmprestados + 1 };
    }
    return livro;
  });

  // ✅ REGRA 6: Criar o registro de empréstimo
  const novoEmprestimo = {
    id: uuidv4(),
    usuarioId,
    livrosIds,
    dataEmprestimo,
    status: "ativo" as const,
  };

  banco.emprestimos.push(novoEmprestimo);
  salvarBanco(banco);

  return res.status(201).json({
    mensagem: "Empréstimo realizado com sucesso!",
    emprestimo: novoEmprestimo,
  });
}
