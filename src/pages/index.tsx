import { useState, useEffect } from "react";
import styles from "@/styles/Home.module.css";


interface Usuario { id: string; nome: string; email: string; telefone: string; }
interface Livro { id: string; titulo: string; genero: string; autor: string; quantidade: number; qtdEmprestados: number; }
interface Emprestimo { id: string; usuarioId: string; livrosIds: string[]; dataEmprestimo: string; dataDevolucao?: string; status: string; }

export default function Home() {
  const [aba, setAba] = useState<"usuarios" | "livros" | "emprestimos" | "devolucao">("usuarios");


  const [nomeU, setNomeU] = useState("");
  const [emailU, setEmailU] = useState("");
  const [telefoneU, setTelefoneU] = useState("");

  // formulário de livro
  const [tituloL, setTituloL] = useState("");
  const [generoL, setGeneroL] = useState("");
  const [autorL, setAutorL] = useState("");
  const [quantidadeL, setQuantidadeL] = useState("");

  //  empréstimo
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [livros, setLivros] = useState<Livro[]>([]);
  const [emprestimos, setEmprestimos] = useState<Emprestimo[]>([]);
  const [usuarioIdSel, setUsuarioIdSel] = useState("");
  const [livrosSel, setLivrosSel] = useState<string[]>([]);
  const [dataEmp, setDataEmp] = useState("");

  
  const [emprestimoIdSel, setEmprestimoIdSel] = useState("");
  const [livrosDev, setLivrosDev] = useState<string[]>([]);

  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  
  useEffect(() => {
    async function carregarDados() {
      try {
        const res = await fetch("/api/dados");
        if (res.ok) {
          const dados = await res.json();
          setUsuarios(dados.usuarios || []);
          setLivros(dados.livros || []);
          setEmprestimos(dados.emprestimos || []);
        }
      } catch {}
    }
    carregarDados();
  }, [mensagem]);

  function limparMensagens() { setMensagem(""); setErro(""); }

  async function cadastrarUsuario() {
    limparMensagens();
    const res = await fetch("/api/create/usuarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome: nomeU, email: emailU, telefone: telefoneU }),
    });
    const dados = await res.json();
    if (res.ok) { setMensagem(dados.mensagem); setNomeU(""); setEmailU(""); setTelefoneU(""); }
    else setErro(dados.erro);
  }

  async function cadastrarLivro() {
    limparMensagens();
    const res = await fetch("/api/create/livros", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo: tituloL, genero: generoL, autor: autorL, quantidade: quantidadeL }),
    });
    const dados = await res.json();
    if (res.ok) { setMensagem(dados.mensagem); setTituloL(""); setGeneroL(""); setAutorL(""); setQuantidadeL(""); }
    else setErro(dados.erro);
  }

  async function realizarEmprestimo() {
    limparMensagens();
    const res = await fetch("/api/emprestar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usuarioId: usuarioIdSel, livrosIds: livrosSel, dataEmprestimo: dataEmp }),
    });
    const dados = await res.json();
    if (res.ok) { setMensagem(dados.mensagem); setUsuarioIdSel(""); setLivrosSel([]); setDataEmp(""); }
    else setErro(dados.erro);
  }

  async function realizarDevolucao() {
    limparMensagens();
    const res = await fetch("/api/devolver", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ emprestimoId: emprestimoIdSel, livrosIds: livrosDev }),
    });
    const dados = await res.json();
    if (res.ok) { setMensagem(dados.mensagem); setEmprestimoIdSel(""); setLivrosDev([]); }
    else setErro(dados.erro);
  }

  function toggleLivro(id: string, lista: string[], setLista: (v: string[]) => void) {
    if (lista.includes(id)) setLista(lista.filter((x) => x !== id));
    else setLista([...lista, id]);
  }

  const emprestimosAtivos = emprestimos.filter((e) => e.status === "ativo");
  const livrosDoEmprestimoSelecionado = emprestimosAtivos.find((e) => e.id === emprestimoIdSel)?.livrosIds || [];

  return (
    <div className={styles.container}>
      <h1 className={styles.titulo}>Sistema de Biblioteca</h1>

      {/* Abas de navegação */}
      <div className={styles.abas}>
        {(["usuarios", "livros", "emprestimos", "devolucao"] as const).map((a) => (
          <button key={a} className={`${styles.aba} ${aba === a ? styles.abaAtiva : ""}`} onClick={() => { setAba(a); limparMensagens(); }}>
            {a === "usuarios" && "Usuários"}
            {a === "livros" && "Livros"}
            {a === "emprestimos" && "Empréstimo"}
            {a === "devolucao" && "Devolução"}
          </button>
        ))}
      </div>

      {/* Mensagens de feedback */}
      {mensagem && <div className={styles.sucesso}>{mensagem}</div>}
      {erro && <div className={styles.erroMsg}>{erro}</div>}

      {/* Formulário de Usuário */}
      {aba === "usuarios" && (
        <div className={styles.formulario}>
          <h2>Cadastrar Usuário</h2>
          <input placeholder="Nome completo" value={nomeU} onChange={(e) => setNomeU(e.target.value)} />
          <input placeholder="Email" type="email" value={emailU} onChange={(e) => setEmailU(e.target.value)} />
          <input placeholder="Telefone" value={telefoneU} onChange={(e) => setTelefoneU(e.target.value)} />
          <button onClick={cadastrarUsuario}>Cadastrar</button>
          <h3>Usuários cadastrados ({usuarios.length})</h3>
          {usuarios.map((u) => (
            <div key={u.id} className={styles.card}>
              <strong>{u.nome}</strong> — {u.email} — {u.telefone}
            </div>
          ))}
        </div>
      )}

      {/* Formulário de Livro */}
      {aba === "livros" && (
        <div className={styles.formulario}>
          <h2>Cadastrar Livro</h2>
          <input placeholder="Título" value={tituloL} onChange={(e) => setTituloL(e.target.value)} />
          <input placeholder="Gênero" value={generoL} onChange={(e) => setGeneroL(e.target.value)} />
          <input placeholder="Autor" value={autorL} onChange={(e) => setAutorL(e.target.value)} />
          <input placeholder="Quantidade" type="number" value={quantidadeL} onChange={(e) => setQuantidadeL(e.target.value)} />
          <button onClick={cadastrarLivro}>Cadastrar</button>
          <h3>Livros cadastrados ({livros.length})</h3>
          {livros.map((l) => (
            <div key={l.id} className={styles.card}>
              <strong>{l.titulo}</strong> — {l.autor} — Disponíveis: {l.quantidade - l.qtdEmprestados}/{l.quantidade}
            </div>
          ))}
        </div>
      )}

      {/* Formulário de Empréstimo */}
      {aba === "emprestimos" && (
        <div className={styles.formulario}>
          <h2>Realizar Empréstimo</h2>
          <label>Usuário:</label>
          <select value={usuarioIdSel} onChange={(e) => setUsuarioIdSel(e.target.value)}>
            <option value="">Selecione um usuário</option>
            {usuarios.map((u) => <option key={u.id} value={u.id}>{u.nome}</option>)}
          </select>
          <label>Livros (selecione um ou mais):</label>
          {livros.map((l) => {
            const disponivel = l.quantidade > l.qtdEmprestados;
            return (
              <label key={l.id} className={styles.checkLabel} style={{ opacity: disponivel ? 1 : 0.4 }}>
                <input type="checkbox" disabled={!disponivel} checked={livrosSel.includes(l.id)} onChange={() => toggleLivro(l.id, livrosSel, setLivrosSel)} />
                {l.titulo} ({l.autor}) — {disponivel ? `${l.quantidade - l.qtdEmprestados} disponíveis` : "Indisponível"}
              </label>
            );
          })}
          <label>Data do Empréstimo:</label>
          <input type="date" value={dataEmp} onChange={(e) => setDataEmp(e.target.value)} />
          <button onClick={realizarEmprestimo}>Realizar Empréstimo</button>
        </div>
      )}

      {/* Formulário de Devolução */}
      {aba === "devolucao" && (
        <div className={styles.formulario}>
          <h2>Registrar Devolução</h2>
          <label>Empréstimo ativo:</label>
          <select value={emprestimoIdSel} onChange={(e) => { setEmprestimoIdSel(e.target.value); setLivrosDev([]); }}>
            <option value="">Selecione um empréstimo</option>
            {emprestimosAtivos.map((e) => {
              const usuario = usuarios.find((u) => u.id === e.usuarioId);
              return <option key={e.id} value={e.id}>{usuario?.nome || "Usuário"} — {e.dataEmprestimo}</option>;
            })}
          </select>
          {emprestimoIdSel && (
            <>
              <label>Livros a devolver:</label>
              {livrosDoEmprestimoSelecionado.map((livroId) => {
                const livro = livros.find((l) => l.id === livroId);
                return (
                  <label key={livroId} className={styles.checkLabel}>
                    <input type="checkbox" checked={livrosDev.includes(livroId)} onChange={() => toggleLivro(livroId, livrosDev, setLivrosDev)} />
                    {livro?.titulo || livroId}
                  </label>
                );
              })}
            </>
          )}
          <button onClick={realizarDevolucao}>Confirmar Devolução</button>
        </div>
      )}
    </div>
  );
}
