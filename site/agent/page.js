// Datos públicos de la página del asistente de FourBis Relay.
// Todo lo que el asistente afirma sobre Relay sale de aquí o de las herramientas MCP
// de la instancia de demostración. Mantén estos datos alineados con README.en.md.

/**
 * Hechos públicos sobre FourBis Relay que muestra esta página.
 */
class RelayPage {
  /**
   * Devuelve el resumen público de Relay y lo que esta demostración permite.
   *
   * :return: Datos JSON simples, una copia nueva en cada llamada.
   */
  getOverview() {
    return structuredClone(RelayPage.OVERVIEW);
  }

  static OVERVIEW = {
    product: "FourBis Relay",
    summary: "A self-hosted workspace where a small team and AI agents take work from a request to a reviewed pull request.",
    capabilities: [
      "Models configured per role: planner, executor, verifier, documenter and compactor.",
      "Repository indexing with codebase-memory-mcp: symbols, callers, callees, snippets and search.",
      "Task graphs with dependencies that can split further while they run.",
      "Persistent tasks with their own branch, worktree, diff and checks before a pull request.",
      "Pull request reviews through a GitHub App: a review when the pull request opens, on-demand reviews, and fixes only when someone asks.",
      "Team roles, project assignments and personal GitHub and Google accounts.",
      "OpenAI-compatible endpoints, Anthropic, MiniMax, NVIDIA and Ollama.",
    ],
    this_demo: {
      can: [
        "Answer what Relay is and what it does, from this page.",
        "List the projects open in the public demo instance of Relay.",
        "Ask the demo instance a read-only question about the code of one of those projects, and bring back its answer.",
      ],
      cannot: [
        "Change code, open pull requests, run commands or send messages.",
        "Read private repositories or any FourBis client data.",
        "Sign anyone up, sell anything or quote prices.",
      ],
    },
    links: {
      repository: "https://github.com/FourBis/4bis.relay-showcase",
      interactive_tour: "https://fourbis.github.io/4bis.relay-showcase/",
      setup_guide: "https://github.com/FourBis/4bis.relay-showcase/blob/develop/docs/SETUP.md",
    },
  };
}

/**
 * Punto de acceso que comparten la página, site.js y site-actions.js.
 */
export class App {
  static page = new RelayPage();
}
