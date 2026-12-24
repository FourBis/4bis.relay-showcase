// Prueba el recorrido de "Where your question goes" y lo que la página promete al visitante.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { RequestPath } from "../request-path.js";

const GUIDE = "relay_guide", CONSULTANT = "relay_code_consultant";
const start = (kind, agent) => ({kind, agent, phase: "start", status: "running"});
const end = (kind, agent, status = "ok") => ({kind, agent, phase: "end", status});
const file = (name) => readFile(new URL(`../${name}`, import.meta.url), "utf8");

/** Aplica los eventos y devuelve el recorrido como "you guide consultant server". */
function play(...events) {
  const last = events.reduce(RequestPath.next, RequestPath.START);
  return [last.you, last.guide, last.consultant, last.server].join(" ");
}

const ASKED = [start("run"), start("agent", GUIDE), start("agent", CONSULTANT)];

test("a question about Relay stays with the guide", () => {
  assert.equal(play(start("run"), start("agent", GUIDE)), "done active idle idle");
  assert.equal(play(start("run"), start("agent", GUIDE), end("agent", GUIDE), end("run")), "done done idle idle");
});

test("a code question reaches the server and comes back", () => {
  assert.equal(play(...ASKED), "done waiting active idle");
  assert.equal(play(...ASKED, start("mcp_call")), "done waiting waiting active");
  assert.equal(play(...ASKED, start("mcp_call"), end("mcp_call")), "done waiting active done");
  assert.equal(play(...ASKED, start("mcp_call"), end("mcp_call"), end("agent", CONSULTANT)), "done active done done");
});

test("the server is not shown working while the visitor decides", () => {
  const card = {kind: "consent_card", phase: "start"};
  assert.equal(play(...ASKED, card), "done waiting waiting asking");
  assert.equal(play(...ASKED, card, {kind: "consent_card", phase: "end"},
    {kind: "consent", phase: "discover", decision: "declined"}), "done waiting active declined");
});

test("a server that does not answer is shown as stopped, not as done", () => {
  assert.equal(play(...ASKED, start("mcp_call"), end("mcp_call", undefined, "error"),
    end("agent", CONSULTANT, "error"), end("agent", GUIDE), end("run")), "done done stopped stopped");
});

test("a failed message leaves nothing working, and the next one starts clean", () => {
  const failed = [...ASKED, start("mcp_call"), end("run", undefined, "error")];
  assert.equal(play(...failed), "done stopped stopped stopped");
  assert.equal(play(...failed, start("run")), "done idle idle idle");
});

test("other events change nothing", () => {
  for (const event of [start("tool"), start("agent", "someone_else"), {kind: "tool_progress", phase: "note"}]) {
    assert.equal(RequestPath.next(RequestPath.START, event), RequestPath.START);
  }
});

test("the page has every stop, and every agent of the network has one", async () => {
  const page = await file("index.html");
  for (const stop of Object.keys(RequestPath.START)) {
    assert.ok(page.includes(`id="path-${stop}"`) && page.includes(`id="path-${stop}-state"`), stop);
  }
  const agents = JSON.parse(await file("relay.network.json")).tools.filter((tool) => tool.instructions).map((agent) => agent.name);
  assert.deepEqual(Object.keys(RequestPath.STOPS).sort(), agents.sort());
});

test("the questions to try are the manifest's sample queries", async () => {
  const list = /<div id="assistant-questions"[\s\S]*?<\/div>/.exec(await file("index.html"))[0];
  const shown = [...list.matchAll(/<button type="button">([^<]+)<\/button>/g)].map((match) => match[1]);
  assert.deepEqual(shown, JSON.parse(await file("agent-manifest.json")).networks[0].sample_queries);
});

test("the consent card names the only partner in allowed_peers", async () => {
  const peers = JSON.parse(await file("agent-manifest.json")).allowed_peers.map((peer) => new URL(peer).host);
  const names = /static PARTNERS = (\{[^}]*\});/.exec(await file("site.js"))[1];
  assert.deepEqual(Object.keys(JSON.parse(names)), peers);
});
