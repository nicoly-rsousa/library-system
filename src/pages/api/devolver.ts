import type { NextApiRequest, NextApiResponse } from "next";
import { lerBanco, salvarBanco } from "@/lib/db";
import { devolucaoSchema } from "@/lib/schemas";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ erro: "Método não permitido. Use POST." });
  }

  const resultado = devolucaoSchema.safeParse(req.body);
  if (!resultado.success)
    return res.status(400).json({ erro: resultado.error.issues[0].message });

  const { emprestimoId, livrosIds } = resultado.data;

  const banco = lerBanco();

  
  const emprestimo = banco.emprestimos.find((e) => e.id === emprestimoId);

  if (!emprestimo) {
    return res.status(404).json({
      erro: "Empréstimo não encontrado.",
    });
  }

  if (emprestimo.status !== "ativo") {
    return res.status(400).json({
      erro: "Este empréstimo já foi concluído.",
    });
  }

  for (const livroId of livrosIds) {
    if (!emprestimo.livrosIds.includes(livroId)) {
      return res.status(400).json({
        erro: `O livro com id "${livroId}" não pertence a este empréstimo.`,
      });
    }
  }

  banco.livros = banco.livros.map((livro) => {
    if (livrosIds.includes(livro.id)) {
      return {
        ...livro,
        qtdEmprestados: Math.max(0, livro.qtdEmprestados - 1), 
      };
    }
    return livro;
  });


  banco.emprestimos = banco.emprestimos.map((e) => {
    if (e.id === emprestimoId) {
      return {
        ...e,
        status: "concluído" as const,
        dataDevolucao: new Date().toISOString().split("T")[0], 
      };
    }
    return e;
  });

  salvarBanco(banco);

  return res.status(200).json({
    mensagem: "Devolução realizada com sucesso!",
    emprestimo: banco.emprestimos.find((e) => e.id === emprestimoId),
  });
}
