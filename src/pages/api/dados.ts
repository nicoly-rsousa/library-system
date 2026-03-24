// src/pages/api/dados.ts
// Endpoint: GET /api/dados
// Retorna todos os dados do banco para o frontend consumir

import type { NextApiRequest, NextApiResponse } from "next";
import { lerBanco } from "@/lib/db";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ erro: "Método não permitido. Use GET." });
  }

  const banco = lerBanco();
  return res.status(200).json(banco);
}
