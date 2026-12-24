// El recorrido de una pregunta, en vivo: tú, el guía, el consultor y el servidor de Relay.
// Solo lee la traza que publica el runtime; no cambia lo que hacen los agentes.

/**
 * Enciende cada parada de "Where your question goes" mientras se responde un mensaje.
 */
export class RequestPath {
  /** La parada de cada agente de relay.hocon. */
  static STOPS = {relay_guide: "guide", relay_code_consultant: "consultant"};

  /** Quién espera mientras trabaja cada parada. */
  static CALLER = {consultant: "guide", server: "consultant"};

  /** Lo que se lee en cada estado. El color nunca es la única señal. */
  static WORDS = {
    idle: "",
    active: "Working",
    waiting: "Waiting",
    asking: "Waiting for your OK",
    done: "Done",
    stopped: "Stopped",
    declined: "You declined",
  };

  static START = {you: "idle", guide: "idle", consultant: "idle", server: "idle"};

  /**
   * Calcula los estados después de un evento. No toca la página, así que se puede probar.
   *
   * :param states: El estado actual de cada parada.
   * :param event: Un evento de la traza del runtime, o {kind: "consent_card", phase} de
   *   site.js mientras la tarjeta de permiso está abierta.
   * :return: Los estados nuevos; el mismo objeto si el evento no cambia nada.
   */
  static next(states, event) {
    const failed = event.status === "error";
    if (event.kind === "run") {
      if (event.phase === "start") {
        return {...RequestPath.START, you: "done"};
      }
      return event.phase === "end" ? RequestPath.settle(states, failed ? "stopped" : "done") : states;
    }
    if (event.kind === "consent_card") {
      return event.phase === "start"
        ? {...states, consultant: "waiting", server: "asking"}
        : {...states, consultant: "active", server: "idle"};
    }
    if (event.kind === "consent" && event.decision === "declined") {
      return {...states, server: "declined"};
    }
    const stop = event.kind === "mcp_call" ? "server"
      : event.kind === "agent" ? RequestPath.STOPS[event.agent] : undefined;
    if (!stop || (event.phase !== "start" && event.phase !== "end")) {
      return states;
    }
    const after = {...states};
    const caller = RequestPath.CALLER[stop];
    if (event.phase === "start") {
      after[stop] = "active";
      if (caller) {
        after[caller] = "waiting";
      }
      return after;
    }
    after[stop] = failed ? "stopped" : "done";
    if (caller && after[caller] === "waiting") {
      after[caller] = "active";
    }
    return after;
  }

  /**
   * Cierra las paradas que quedaron a medias cuando termina el mensaje.
   *
   * :param states: El estado de cada parada.
   * :param last: "done" o "stopped".
   * :return: Los estados finales.
   */
  static settle(states, last) {
    const after = {...states};
    for (const [stop, state] of Object.entries(after)) {
      if (state === "active" || state === "waiting" || state === "asking") {
        after[stop] = last;
      }
    }
    return after;
  }

  /**
   * :param trace: La traza que devuelve boot().
   */
  constructor(trace) {
    this.states = RequestPath.START;
    trace.addEventListener("event", (message) => this.handle(message.detail));
  }

  /**
   * Aplica un evento y pinta lo que cambió.
   *
   * :param event: El evento, como en next().
   */
  handle(event) {
    const before = this.states;
    this.states = RequestPath.next(before, event);
    for (const [stop, state] of Object.entries(this.states)) {
      if (state !== before[stop]) {
        document.querySelector(`#path-${stop}`).dataset.state = state;
        document.querySelector(`#path-${stop}-state`).textContent = RequestPath.WORDS[state];
      }
    }
  }
}
