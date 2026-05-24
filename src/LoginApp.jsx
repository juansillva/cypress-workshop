import { useState } from "react";
import "./LoginApp.scss";
import Dashboard from "./Dashboard";

const usuario_falso = { email: "usuario@workshop.com", senha: "cypress123" };

const atividades = [
  { icon: "🧪", title: "Teste E2E executado", sub: "cypress run --spec login.cy.js", time: "agora mesmo" },
  { icon: "✅", title: "Build aprovado", sub: "CI pipeline — 12 testes passaram", time: "2 min atrás" },
  { icon: "🔐", title: "Autenticação validada", sub: "Fluxo de login verificado com sucesso", time: "5 min atrás" },
  { icon: "📊", title: "Relatório gerado", sub: "coverage: 94% · duration: 3.2s", time: "10 min atrás" },
];

export default function App() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [autenticado, setAutenticado] = useState(false);

  function identificarLogin() {
    setErro("");
    setCarregando(true);
    setTimeout(() => {
      if (email === usuario_falso.email && senha === usuario_falso.senha) {
        setAutenticado(true);
      } else {
        setErro("Credenciais inválidas. Verifique e-mail e senha.");
      }
      setCarregando(false);
    }, 800);
  }

  function identificarTecla(e) {
    if (e.key === "Enter") identificarLogin();
  }

  if (autenticado) {
    return (
      <Dashboard 
        usuario_falso={usuario_falso}
        atividades={atividades}
        onLogout={() => {
          setAutenticado(false);
          setEmail("");
          setSenha("");
        }}
      />
    );
  }

  return (
    <>
      <div className="scene">
        <div className="grid-overlay" />
        <div className="card">
          <div className="card-badge">cypress · workshop</div>
          <h1>Acesso ao Sistema</h1>
          <p>Insira suas credenciais para continuar</p>

          {erro && (
            <div className="error-msg" data-cy="error-message">
              ⚠ {erro}
            </div>
          )}

          <div className="field">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              data-cy="email-input"
              type="email"
              placeholder="usuario@workshop.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={identificarLogin}
            />
          </div>

          <div className="field">
            <label htmlFor="password">Senha</label>
            <input
              id="password"
              data-cy="password-input"
              type="password"
              placeholder="••••••••"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              onKeyDown={identificarTecla}
            />
          </div>

          <button
            className="btn btn-primary"
            data-cy="login-btn"
            onClick={identificarLogin}
            disabled={carregando}
          >
            {carregando ? "Autenticando..." : "Entrar"}
          </button>

          <div className="hint">
            <span>credenciais para o workshop:</span><br />
            email: usuario@workshop.com<br />
            senha: cypress123
          </div>
        </div>
      </div>
    </>
  );
}
