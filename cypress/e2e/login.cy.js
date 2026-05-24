// cypress/e2e/login.cy.js
// ─────────────────────────────────────────────
// Teste E2E – Fluxo de Autenticação
// Workshop Cypress · Caso de Uso 4
// ─────────────────────────────────────────────

const URL   = "http://localhost:5173";   // ajuste se a porta for diferente
const EMAIL = "usuario@workshop.com";
const SENHA = "cypress123";

// ── Helpers ──────────────────────────────────
const login = (email = EMAIL, senha = SENHA) => {
  cy.get('[data-cy="email-input"]').clear().type(email);
  cy.get('[data-cy="password-input"]').clear().type(senha);
  cy.get('[data-cy="login-btn"]').click();
};

// ═══════════════════════════════════════════════
// SUITE 1 – Renderização da página de login
// ═══════════════════════════════════════════════
describe("Página de Login — Renderização", () => {
  beforeEach(() => cy.visit(URL));

  it("exibe o formulário de login", () => {
    cy.get('[data-cy="email-input"]').should("be.visible");
    cy.get('[data-cy="password-input"]').should("be.visible");
    cy.get('[data-cy="login-btn"]').should("be.visible").and("contain", "Entrar");
  });

  it("não exibe mensagem de erro no carregamento inicial", () => {
    cy.get('[data-cy="error-message"]').should("not.exist");
  });
});

// ═══════════════════════════════════════════════
// SUITE 2 – Login com sucesso
// ═══════════════════════════════════════════════
describe("Login — Fluxo de Sucesso", () => {
  beforeEach(() => cy.visit(URL));

  it("redireciona para o dashboard após login válido", () => {
    login();
    cy.get('[data-cy="dashboard"]').should("be.visible");
  });

  it("exibe o e-mail do usuário logado no topbar", () => {
    login();
    cy.get('[data-cy="user-email"]').should("contain", EMAIL);
  });

  it("exibe a mensagem de boas-vindas no dashboard", () => {
    login();
    cy.get('[data-cy="welcome-heading"]')
      .should("be.visible")
      .and("contain", "Bem-vindo ao Dashboard");
  });

  it("botão de logout está visível após login", () => {
    login();
    cy.get('[data-cy="logout-btn"]').should("be.visible");
  });
});

// ═══════════════════════════════════════════════
// SUITE 3 – Login com credenciais inválidas
// ═══════════════════════════════════════════════
describe("Login — Fluxo de Erro", () => {
  beforeEach(() => cy.visit(URL));

  it("exibe erro com senha incorreta", () => {
    login(EMAIL, "senhaerrada");
    cy.get('[data-cy="error-message"]')
      .should("be.visible")
      .and("contain", "Credenciais inválidas");
  });

  it("exibe erro com e-mail incorreto", () => {
    login("errado@email.com", SENHA);
    cy.get('[data-cy="error-message"]').should("be.visible");
  });

  it("não navega para o dashboard com credenciais erradas", () => {
    login("x@x.com", "123");
    cy.get('[data-cy="dashboard"]').should("not.exist");
  });

  it("mantém o formulário visível após erro", () => {
    login("x@x.com", "123");
    cy.get('[data-cy="login-btn"]').should("be.visible");
  });
});

// ═══════════════════════════════════════════════
// SUITE 4 – Logout
// ═══════════════════════════════════════════════
describe("Logout", () => {
  beforeEach(() => {
    cy.visit(URL);
    login();
    cy.get('[data-cy="dashboard"]').should("be.visible"); // garante que logou
  });

  it("retorna à tela de login após logout", () => {
    cy.get('[data-cy="logout-btn"]').click();
    cy.get('[data-cy="login-btn"]').should("be.visible");
  });

  it("não exibe o dashboard após logout", () => {
    cy.get('[data-cy="logout-btn"]').click();
    cy.get('[data-cy="dashboard"]').should("not.exist");
  });
});
