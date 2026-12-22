// Registra las operaciones de esta página para el runtime de agentes.
// agent-manifest.json carga este módulo con "actions.module"; solo los nombres de
// "actions.agentTools" se vuelven herramientas website_<nombre>.
import { App } from "./page.js";

/**
 * Describe las operaciones de la página como acciones para los agentes.
 */
class SiteActions {
  /**
   * Registra cada acción de la página en el runtime.
   *
   * :param actions: La fachada del registro del runtime, con register(definition).
   */
  static registerActions(actions) {
    actions.register(SiteActions.overviewAction());
  }

  /**
   * Describe la lectura del resumen público de Relay.
   *
   * :return: La definición de la acción.
   */
  static overviewAction() {
    return {
      name: "get_relay_overview",
      description: "Read what FourBis Relay is, its main capabilities, what this demo can and cannot do, and its public links. Call it before answering any question about Relay itself.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: SiteActions.overview,
    };
  }

  /**
   * Devuelve el resumen desde el objeto de la página.
   *
   * :return: El resumen público.
   */
  static overview() {
    return App.page.getOverview();
  }
}

export const registerActions = SiteActions.registerActions;
