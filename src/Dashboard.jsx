export default function Dashboard({ usuario_falso, atividades, onLogout }) {
  return (
    <div className="dashboard" data-cy="dashboard">
      <header className="topbar">
        <div className="topbar-logo">
          <span className="logo-dot" />
          CypressLab
        </div>
        <div className="user-chip">
          <div className="avatar">U</div>
          <span data-cy="user-email">{usuario_falso.email}</span>
          <button className="logout-btn" data-cy="logout-btn" onClick={onLogout}>
            sair
          </button>
        </div>
      </header>

      <main className="dash-body">
        <div className="welcome-block">
          <h2 data-cy="welcome-heading">Bem-vindo ao Dashboard 👋</h2>
          <p>Sessão autenticada com sucesso · Cypress Workshop</p>
        </div>

        <div className="stats-grid">
          {[
            { label: "Testes Passando", value: "24", sub: "+3 hoje" },
            { label: "Cobertura", value: "94%", sub: "↑ 2% esta semana" },
            { label: "Tempo médio", value: "3.2s", sub: "por suite" },
          ].map((s) => (
            <div className="stat-card" key={s.label}>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-sub">{s.sub}</div>
            </div>
          ))}
        </div>

        <section className="activity-section">
          <h3>Atividade Recente</h3>
          <div className="activity-list">
            {atividades.map((a) => (
              <div className="activity-item" key={a.title}>
                <div className="activity-icon">{a.icon}</div>
                <div className="activity-text">
                  <strong>{a.title}</strong>
                  <span>{a.sub}</span>
                </div>
                <div className="activity-time">{a.time}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
