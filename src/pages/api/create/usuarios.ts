

import type { NextApiRequest, NextApiResponse } from "next";
import { v4 as uuidv4 } from "uuid";
import { lerBanco, salvarBanco } from "@/lib/db";
import { usuarioSchema } from "@/lib/schemas";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST")
    return res.status(405).json({ erro: "Use POST." });


  const resultado = usuarioSchema.safeParse(req.body);
  if (!resultado.success)
    return res.status(400).json({ erro: resultado.error.issues[0].message });

  const { nome, email, telefone } = resultado.data;
  const banco = lerBanco();

  if (banco.usuarios.some((u) => u.email === email))
    return res.status(409).json({ erro: "Email já cadastrado." });

  const novoUsuario = { id: uuidv4(), nome, email, telefone };
  banco.usuarios.push(novoUsuario);
  salvarBanco(banco);

  return res.status(201).json({ mensagem: "Usuário cadastrado!", usuario: novoUsuario });
}
