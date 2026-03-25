# 📚 Library System

Sistema de gerenciamento de biblioteca desenvolvido com **Next.js** e **TypeScript**, que oferece uma API completa para controle de usuários, livros e empréstimos. O projeto utiliza um arquivo `bd.json` como banco de dados local, com foco em praticar consumo de API, persistência de dados e validações para garantir a integridade das informações.

---

## 🚀 Tecnologias

- [Next.js](https://nextjs.org/) — Framework React com suporte a API Routes
- [TypeScript](https://www.typescriptlang.org/) — Tipagem estática
- [JSON](https://www.json.org/) — Persistência de dados via `bd.json`
- CSS — Estilização da interface

---

## 📋 Funcionalidades

- **Usuários** — Cadastro, listagem, edição e remoção de usuários
- **Livros** — Cadastro, listagem, edição e remoção de livros, com controle de estoque e quantidade emprestada
- **Empréstimos** — Registro de empréstimos com data de retirada, devolução e status (ativo/concluído)
- **Validações** — Regras de integridade para evitar inconsistências no banco de dados

---

## 🗂️ Estrutura de Dados

O banco de dados (`bd.json`) é composto por três entidades:

### Usuários
```json
{
  "id": "uuid",
  "nome": "Nome do Usuário",
  "email": "email@exemplo.com",
  "telefone": "00000000000"
}
```

### Livros
```json
{
  "id": "uuid",
  "titulo": "Título do Livro",
  "genero": "Gênero",
  "autor": "Autor",
  "quantidade": 5,
  "qtdEmprestados": 1
}
```

### Empréstimos
```json
{
  "id": "uuid",
  "usuarioId": "uuid-do-usuario",
  "livrosIds": ["uuid-do-livro"],
  "dataEmprestimo": "YYYY-MM-DD",
  "dataDevolucao": "YYYY-MM-DD",
  "status": "ativo | concluído"
}
```

---

## ⚙️ Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone https://github.com/nicoly-rsousa/library-system.git

# Acesse a pasta do projeto
cd library-system

# Instale as dependências
npm install
```

### Executando o projeto

```bash
# Modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar em produção
npm run start
```

O servidor será iniciado em `http://localhost:3000`.

---

## 🔗 Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/api/usuarios` | Lista todos os usuários |
| `POST` | `/api/usuarios` | Cria um novo usuário |
| `PUT` | `/api/usuarios/:id` | Atualiza um usuário |
| `DELETE` | `/api/usuarios/:id` | Remove um usuário |
| `GET` | `/api/livros` | Lista todos os livros |
| `POST` | `/api/livros` | Cadastra um novo livro |
| `PUT` | `/api/livros/:id` | Atualiza um livro |
| `DELETE` | `/api/livros/:id` | Remove um livro |
| `GET` | `/api/emprestimos` | Lista todos os empréstimos |
| `POST` | `/api/emprestimos` | Registra um empréstimo |
| `PUT` | `/api/emprestimos/:id` | Atualiza um empréstimo |
| `DELETE` | `/api/emprestimos/:id` | Remove um empréstimo |

---

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido com o objetivo de praticar:

- Criação e consumo de APIs REST com Next.js API Routes
- Persistência de dados em arquivo JSON
- Validações e regras de negócio (ex: controle de estoque de livros)
- Tipagem com TypeScript
- Integridade do banco de dados em cenário real

---

## 👩‍💻 Autora

Feito por **Nicoly Rodrigues de Sousa** — [GitHub](https://github.com/nicoly-rsousa)
