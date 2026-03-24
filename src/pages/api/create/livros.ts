
import type { NextApiRequest, NextApiResponse } from "next";
import { v4 as uuidv4 } from "uuid";
import { lerBanco, salvarBanco } from "@/lib/db";
import { livroSchema } from "@/lib/schemas";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST")
    return res.status(405).json({ erro: "Use POST." });

  const body = { ...req.body, quantidade: Number(req.body.quantidade) };

  const resultado = livroSchema.safeParse(body);
  if (!resultado.success)
    return res.status(400).json({ erro: resultado.error.issues[0].message });

  const { titulo, genero, autor, quantidade } = resultado.data;
  const banco = lerBanco();

  
  if (
    banco.livros.some(
      (l) =>
        l.titulo.toLowerCase() === titulo.toLowerCase() &&
        l.autor.toLowerCase() === autor.toLowerCase()
    )
  )
    return res.status(409).json({ erro: "Livro com mesmo título e autor já existe." });

  const novoLivro = { id: uuidv4(), titulo, genero, autor, quantidade, qtdEmprestados: 0 };
  banco.livros.push(novoLivro);
  salvarBanco(banco);

  return res.status(201).json({ mensagem: "Livro cadastrado!", livro: novoLivro });
}
