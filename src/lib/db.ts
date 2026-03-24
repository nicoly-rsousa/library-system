// src/lib/db.ts
// Responsável por LER e SALVAR dados no arquivo bd.json
// Funciona como nosso "banco de dados" em arquivo

import fs from "fs";
import path from "path";

// Caminho absoluto até o bd.json (fica na raiz do projeto)
const DB_PATH = path.join(process.cwd(), "bd.json");

// Tipo que representa toda a estrutura do banco
export interface Database {
  usuarios: Usuario[];
  livros: Livro[];
  emprestimos: Emprestimo[];
}

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  telefone: string;
}

export interface Livro {
  id: string;
  titulo: string;
  genero: string;
  autor: string;
  quantidade: number;
  qtdEmprestados: number;
}

export interface Emprestimo {
  id: string;
  usuarioId: string;
  livrosIds: string[];
  dataEmprestimo: string;
  dataDevolucao?: string;
  status: "ativo" | "concluído";
}

// Lê e retorna todos os dados do bd.json
export function lerBanco(): Database {
  const conteudo = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(conteudo);
}

// Salva os dados atualizados no bd.json
export function salvarBanco(dados: Database): void {
  fs.writeFileSync(DB_PATH, JSON.stringify(dados, null, 2), "utf-8");
}
