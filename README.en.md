# FourBis Relay

[Español](README.md) · **English** · [Assistant](https://fourbis.github.io/4bis.relay-showcase/agent/) · [Interactive demo](https://fourbis.github.io/4bis.relay-showcase/) · [Setup](docs/SETUP.md)

**From the client to the code review, in one place.**

**[Ask Relay](https://fourbis.github.io/4bis.relay-showcase/agent/)** from your browser: two agents run in
your tab with your own model key and, with your permission, consult a public Relay server
that reads this repository and cannot change it. The site follows the
[open agentic web](https://github.com/cognizant-ai-labs/agentic-web) specification; its
code is in [`site/agent/`](site/agent/).

## What you promised each client, and where it stands

FourBis Relay brings the whole chain of a software company's work into one place:

```mermaid
flowchart LR
    Client["Client"] --> Opportunity["Opportunity"]
    Opportunity -->|Explicit link| Project["Project"]
    Project --> Repo["Repository and board"]
    Repo --> PR["Pull request"]
    PR --> Review["Commit review"]
    Team["Team and permissions"] --> Project
    AI["AI agents"] --> Repo
```

It is designed for small software companies that serve several clients across several repositories at once. AI does part of the work inside that chain: it plans, writes code, reviews, and documents, always on a project you can link to its client.

![Client, opportunity, and project linked in the CRM panel](docs/images/crm-projects.png)

*Actual panel with fictional company, contact, and opportunity data. CRM reading and links are simulated for this screenshot only. The interface is in Spanish.*

| Link | What you can answer | Where you see it |
|---|---|---|
| **Client** | Who they are, what is under way, and whether it has been too long since you last talked. | **CRM** |
| **Opportunity** | What is being sold, its stage, and what has no project yet. | **CRM → client** |
| **Project** | Which client and which opportunity this work belongs to. | **CRM → client** |
| **Repository** | What is on the board and how many issues and PRs remain open. | **CRM → client** and **Management** |
| **Pull request** | Who is responsible for the change, which commit it is, and what its checks say. | **Projects → PR** |
| **Review** | What was found in that commit, in which file, and on which line. | **Projects → PR** |

Today the client panel reaches the board and the counts of open issues and PRs. The detail of a PR and its review opens from **Projects → PR**. Relay reads the CRM without writing to it, and a person decides the links between client, opportunity, and project.

Relay is experimental and installs locally. The [public demo](https://fourbis.github.io/4bis.relay-showcase/) recreates part of the workflow in a browser with synthetic data: it does not call models or run tools. Before using it, check [what is verified](#what-is-verified) and the [validation status](docs/VALIDATION.md).

## Finished is not the same as fulfilled

An AI tool can say “done” when the request is not resolved. Relay shows three things separately that are often confused:

| State | What it means | What it does not mean |
|---|---|---|
| **Finished** | The run reached its end. | That it did what you asked. |
| **Fulfilled** | The verifier compared the result with the request and considered it complete. | That the code builds or the tests pass. |
| **Verified** | The project's checks ran on that exact commit. | That it is merged or deployed. |

If the commit changes, the earlier evidence becomes historical. Publishing, merging, and deploying remain a person's decisions.

## Explore Relay

[Client and team](#from-client-to-team-and-repository) · [Tasks and PRs](#a-task-with-its-own-branch-diff-and-pull-request) · [Review](#a-review-that-says-what-it-looked-at) · [Execution and graphs](#from-a-request-to-a-graph-that-can-change-as-work-progresses) · [Indexing and context](#a-repository-the-agent-can-explore-with-context) · [Models](#models-configurable-for-each-part-of-the-work) · [Workspace](#a-workspace-for-working-with-results) · [Tools](#tools-skills-and-integrations) · [Usage](#see-activity-and-understand-usage) · [Architecture](#how-the-pieces-connect) · [First project](#get-your-first-project-working)

| What you need | What Relay offers |
|---|---|
| Know what you owe each client | CRM read access, client/opportunity/project links, a notice for clients without recent contact, and access to their GitHub work. |
| Coordinate people | Roles, explicit project assignments, and personal GitHub and Google/Gmail accounts. |
| Continue a task | Persistent conversation, its own branch and worktree, message queue, and pause/resume controls. |
| Review changes | Task diff, project checks, optional PR review, and evidence tied to the commit. |
| Execute substantial work | Planning, tools, verification, documentation, dependencies, parallel work, and bounded task subdivision. |
| Understand a repository | CBM indexing, symbols, callers/callees, snippets, search, and graph-derived diagrams. |
| Keep context | History, run notes, compaction, searchable summaries, and approved facts. |
| Choose how to use AI | Model catalog; configuration by role, project, and message; declared vision, context windows, and rates. |
| Extend tools | Files, shell, SQL, Git, project skills, and configurable MCP servers. |
| Observe the system | Running executions, reports, metrics, tokens, cache, estimated costs, logs, and manually started night runs. |

The [capability map](docs/CAPABILITY_MAP.md) links these features to their implementation and documents their conditions and limits.

## From client to team and repository

The **CRM** module reads a snapshot from the configured CRM: companies, contacts, and opportunities. From there, you associate each project with its client and with the opportunity that started it, and reach its repository and board. Relay flags a client with a project after 14 days or more without a recorded email or meeting, and opportunities without a project are listed separately so they do not get lost.

**Management** shows GitHub Projects boards, their associated work, and projects awaiting a link. The board view is read-only; manual card moves happen in GitHub. Separately, a task can synchronize its issue state and Projects field only with a reviewed, enabled policy. Commercial context can help prioritize a technical conversation without reconstructing which client or project it belongs to.

Links are stored in Relay, and the CRM remains the source of commercial data. Turning an opportunity into a task remains an explicit decision. Client health is built from available tracking and work signals; it does not prove billing, acceptance, or satisfaction.

### Visible and enforced permissions

![Team with roles and explicit project assignments](docs/images/team-access.png)

| Role | Scope |
|---|---|
| **Admin** | Manages team members, assigns projects, and controls PR publication and tracking. |
| **Subadmin** | Works on assigned projects, manages Dev members, and views commercial context and usage. |
| **Dev** | Can edit, build, and test assigned projects. |
| **Finance** | Views CRM, reports, and usage estimates with limited scope; cannot access code or chats. |

The backend enforces permissions. Project assignment, GitHub connection, and task mode are separate requirements. A task created in read-only mode keeps that mode until its user explicitly enables write access.

In **My Account**, each person connects their own GitHub and Google/Gmail accounts. Authenticated operations retain the actor; they do not silently substitute the administrator's account. Reading email is requested, and sending uses a draft that the person reviews and confirms.

See [Team Access](docs/TEAM_ACCESS.md) and [My Account](docs/USER_ACCOUNTS.md) to configure identity and understand each role's limits.

## A task with its own branch, diff, and pull request

**Chat → Registrar PR externo** links a task to a PR created with another tool. The public code separates the responsible person, verified author, declared evidence, checks and independent review by commit. A new head makes previous evidence historical; Relay state does not block GitHub merges. See [the workflow and its scope](docs/EXTERNAL_PRS.en.md).

A Relay task and an external PR can also share a verified issue. Linking it neither declares complete resolution nor enables remote changes: [issue and Projects synchronization](docs/ISSUE_SYNC.en.md) requires an explicit per-project policy, disabled initially. The public demo recreates both workflows with fictional data and no remote requests.

A **Change with PR** conversation can keep its branch and worktree between messages. The request, code, verification, and PR share a task identity.

```mermaid
flowchart LR
    Issue["Request / issue"] --> Task["Persistent conversation"]
    Task --> Branch["Branch + worktree"]
    Branch --> Changes["Changes and diff"]
    Changes --> Check["Commit checks"]
    Check --> Permission["Authorized publication"]
    Permission --> PR["Pull request"]
    PR -->|Tracking enabled| Feedback["Review / CI / comments"]
    Feedback --> Task
```

Before preparing work, Relay checks Git state and the `develop` base. Later messages reuse the task folder and enter its queue. The diff belongs to that workspace, which may differ from the checkout open in your editor.

**Pause**, **Cancel**, and **Continue** have different effects. Pause stops new continuations and publications; cancel requests that work be interrupted; continue reconciles state and allows work to resume. Files are preserved. An uncertain effect after an interruption needs review before it is retried.

Publishing requires the relevant permissions and checks tied to the commit being sent. A modified tree or different SHA makes previous evidence stale. The PR remains for review; merging and deployment are later decisions.

**Optional tracking** can collect comments, change requests, and CI failures, then correct and update the same PR. It starts disabled and uses iteration, time, and token limits. With no new activity, it does not start another model turn. Details about recovery, permissions, and limits are in [persistent tasks](docs/PERSISTENT_TASKS.md).

## A review that says what it looked at

A PR made by hand or with another tool can be registered in its project and go through an automatic review. The report is tied to the reviewed commit, and it is meant to be trusted both for what it says and for what it admits it does not know:

- **Every finding points to a file and a line** that exist in the change.
- **It separates what it read from what someone declared.** Checks are read from GitHub; tests a person says they ran appear as a declaration. The reviewer does not run tests.
- **It does not present a partial reading as complete.** If the change exceeds the limits, contains possible credentials, or lacks evidence, the review is blocked and states the reason.
- **A new commit makes the previous review historical.**

Review starts disabled: an Admin chooses the model and enables it per project or through a default configuration. It is informative. It does not approve, merge, or block merges in GitHub. See [how review works](docs/EXTERNAL_REVIEW.md) (in Spanish) and [how to register a PR](docs/EXTERNAL_PRS.en.md).

## From a request to a graph that can change as work progresses

Relay has two related workflows. A conversation can execute a request **in stages**; substantial work can be organized as a **task graph** with dependencies.

```mermaid
flowchart LR
    Request["Request and project context"] --> Planner["Planner"]
    Planner --> Execution["Executor + tools"]
    Execution --> Verification["Verifier"]
    Verification -->|Complete| Record["Documenter and result"]
    Verification -->|Work remains| Execution
    Verification -->|Needs a decision| Person["Human input"]
    Person -->|Reply and subsequent turn| Execution
```

The plan guides the executor. The verifier can say the work is complete, more work remains, or a human decision is needed. The result retains information about stages and their errors. Stages are configurable, and some are skipped for trivial requests or interrupted runs.

Model review and repository tests provide different evidence. A favorable verdict does not replace a build or test, and a finished turn does not automatically mean the request was fulfilled.

### Dependencies, parallel work, and task subdivision

![Relay chat and task graph: dependencies, subdivided tasks, and progress](docs/images/workflow-graph.png)

*Relay interface with a fictional scenario. The graph shows dependencies and states; a completed run, a completed task, and a verified result are shown separately.*

A graph retains tasks, criteria, and states. Ready nodes with no conflicts can progress in parallel; others wait for their dependencies. You can inspect each node and its result from chat.

When a task reports that its budget is exhausted with work remaining, autosplit can use partial progress to propose subtasks, save them, and update dependencies. The parent remains in the history. This lets the plan adapt to what the agent finds while working.

Subdivision has limits: in this public version, a parent is split once and its subtasks cannot be split again. If the system cannot continue, it shows the state for human attention. Request, tool, token, time, and continuation budgets still apply. See [long-running work](docs/LONG_RUNNING_WORK.md) for the specific contract.

**Example:** migrating an interface might begin as API, client, and tests. If the client turns out to be too broad, Relay can split it into structure, pages, and integration; tests then wait for the updated dependencies. The person can still see what is done, in progress, or needs attention.

## A repository the agent can explore with context

Registering a project associates a local path, description, configuration, and tools. You can index it during setup, import it from an existing CBM index, or reindex it later. **Indexing** lets you browse folders, select repositories, start individual or bulk jobs, and inspect indexed files, nodes, relationships, and status.

![Projects: tools, index inclusion, and connections](docs/images/projects.png)

![Repository browsing and code indexing](docs/images/repository-index.png)

*Illustrative index status. The screenshot uses fictional responses; a real index requires the CBM component to be configured.*

Relay combines several sources of knowledge:

| Source | What it contains | How it reaches the agent |
|---|---|---|
| **CBM code graph** | Repository structure extracted by the indexer, including symbols and relationships available for the language and indexer. | `cbm_query` queries the project for functions, classes, references, callers/callees, snippets, and architecture. |
| **Repository files** | Code, instructions, and documentation that the tools can read. | On-demand browsing, reading, and search, subject to size and result limits. |
| **History and run notes** | Conversation messages, tool activity, and the run record. | Reused when continuing that conversation. |
| **FTS5 summaries** | Summaries of compacted conversations. | A memory request searches project summaries and adds up to three to the context. |
| **Approved facts** | Knowledge distilled from conversations and reviewed by a person. | Included when the project enables `facts_always_on`; pending facts are not treated as approved. |
| **Skills** | Procedures and instructions available to the project. | The relevant catalog is exposed, and the agent can read a skill's full content. |
| **SQL and other tools** | Information retrieved from configured connections or services. | Queried when the task needs it; the whole database is not preloaded. |

### What happens when code changes

The watcher can request incremental reindexing after changes in enabled repositories included in the index. It groups events after a short quiet period and filters common build artifacts. You can also reindex manually or in bulk.

Watching depends on CBM and process configuration; the set of watched projects is captured when the watcher starts. Registering a new project does not mean it is already watched automatically. The [capability map](docs/CAPABILITY_MAP.md) explains this cycle and its limits.

### From the graph to an explanation that stays with the project

The CBM bridge also exposes change-impact queries, paths between symbols, and Cypher queries over the graph. You can investigate dependencies, call flows, and structural metrics without starting by reading every file. Availability depends on the index and the installed CBM version.

**Diagrams** can query architecture, classes, states, and sequences. Interpreted diagram generation uses the available graph data and a model; you can review the result and save it as Mermaid or SVG under `docs/diagrams/`.

For example, you can ask: “find who calls this service, explain the flow, and leave a sequence diagram in the documentation.” The agent combines specific queries with real files. CBM coverage, memory summaries, and document reading are distinct: Relay does not promise universal indexing or that the whole repository is sent to a model.

## Models configurable for each part of the work

Model selection is a configuration choice. In **Models**, you manage the catalog shown in selectors: the `provider:model` specification, display name, endpoint, credential or reference, enabled state, vision capability, context window, and input, output, and cache rates.

You can add an OpenAI-compatible endpoint from the catalog. The code also supports OpenAI, Anthropic, MiniMax, NVIDIA, and Ollama; each adapter requires its corresponding service, credentials, and dependencies. Verify compatibility against the endpoint you intend to use. **Test** makes a brief real request to the provider.

The base installation includes the SDK's OpenAI/MCP support. The native Anthropic adapter also requires its optional dependency, which is not included in that base installation.

![Model catalog and capabilities in the actual interface](docs/images/models.png)

*Fictional catalog rendered by the real module. Example values are not provider prices or measurements.*

### One model for each responsibility

| Role | Work it performs |
|---|---|
| **Planner** | Analyzes the request and proposes steps or a breakdown. |
| **Executor** | Uses project context and tools to do the work. |
| **Verifier** | Checks the result against the request and returns a verdict and observations. |
| **Documenter** | Prepares a final record of the work when the run allows it. |
| **Compactor** | Summarizes conversations to reduce context and support continuity. |

**Config** defines global values; project defaults can override them. In chat, you can choose the four execution roles for the next message. Leaving a selector blank keeps default resolution in effect: the UI lets you inspect which model is ultimately selected.

The graph planner also has a project setting, `graph_planner_model`, and a fallback model chain (`planner_fallback`). They are used to prepare the graph and propose subdivisions; this configuration is separate from the planner for a staged turn.

![Model configuration by role](docs/images/model-roles.png)

For example, you can reserve a more capable model for a difficult implementation and use another to plan or write its record. You can measure this choice with project metrics; separating roles does not by itself promise lower costs or better results.

Vision has three states: **supported**, **unsupported**, and **unmeasured**. Relay distinguishes an endpoint that has been checked from one without evidence yet. Context windows and rates are also configured values; they are not inferred from a model's name.

## A workspace for working with results

The workspace lets you keep conversations, data, and tools visible at the same time. Each conversation has its own window and draft; you can move, resize, minimize, expand, and tile windows.

![Conversation, response, and table separated within the workspace](docs/images/workspace.png)

**Open in workspace** separates a response from its thread so you can consult it while continuing to work. From there, you can extract tables and SVG charts, filter rows, copy TSV, or return to the source conversation. These are existing results with provenance, not executable forms invented by the model.

- **Chat:** history, messages, attachments, tools used, plan, task, and access to the diff.
- **Multiple conversations:** independent windows, local names, and targeted message sending.
- **Files and diff:** inspect work associated with the project or task worktree.
- **Diagrams and tables:** keep results in view while you chat.
- **Keyboard:** `Ctrl+Shift+K` opens tools; `Ctrl+K` searches projects, chats, and conversations; `/open projects` opens that tool without calling the model.
- **Mobile:** one active window and a tray for switching tools.

The layout is saved in the browser; history is recovered from the server. Unsent drafts do not survive a page reload. Closing a window does not cancel the server task. Global search finds project and conversation records; searches inside code use repository tools.

More controls and behavior are described in the [workspace guide](docs/UI_WORKSPACE.md).

## Tools, skills, and integrations

The project defines which resources are available to the agent. These are specific surfaces of the system:

| Surface | What it enables | What you need |
|---|---|---|
| **Files and shell** | Browse, search, read, and modify files; run build and test commands. | Local repository, project tools, and task permissions. |
| **Git / GitHub** | Inspect repositories, issues, PRs, and boards; perform authorized operations. | Git, `gh` where applicable, and a personal account with repository access. |
| **SQL** | Query registered connections and results from technical work. | Connectivity, driver, and credentials; ad hoc connections are read-only by default. |
| **MCPs** | Catalog servers, transports, project scope, activation, and connection checks. | MCP server and configured permissions; registration alone does not prove it works. |
| **Skills** | Discover procedures, surface relevant instructions, and read their full content. | Repository skills or the configured global directory. |
| **Commands** | Register named actions with handlers, arguments, and execution records; dispatch them through the API or integrations. | Available handlers and permission to perform the operation. |
| **Voice** | Save audio, transcribe it, inspect transcripts, and process them with an expert. | Configured transcription endpoint, model, and credentials. |
| **Google/Gmail** | Personal connection, requested lookup, and a draft with send confirmation. | Installation's own OAuth setup and the person's consent. |
| **Google Calendar** | Read and create events through the calendar tools. | Process credentials and an explicitly enabled real mode (`GOOGLE_REAL`); separate from personal Gmail OAuth. |
| **Discord and VS Code** | Entry points, notifications, and continuity through companion integrations. | A configured bot/extension or external receiver; opening the UI does not activate them. |

Repository skills take precedence over global skills with the same name. The MCP catalog distinguishes persistent and on-demand tools, permissions, and projects. Installation, activation, and health checks are explicit steps; a tool's name is not evidence that it is connected.

The GitHub MCP onboarding flow prepares a clone, analysis, and command proposal before confirmation and handshake. Installing dependencies may require a manual step. The repository includes a Playwright wrapper for navigation, reading, and screenshots; it needs the browser and its configuration. Capabilities can be added per project without loading every tool into every conversation.

**Night Runs** explicitly starts a project-configured work run with a plan, sequential tasks, build/test checks, human intervention points, and a report. It can prepare a consolidated draft PR with accepted changes. It does not include an hourly automatic scheduler. **Zombies** lists old chats still recorded as running despite having no live process and allows you to clean them up explicitly. These operational controls are separate from PR tracking.

## See activity and understand usage

![Execution, tools, and token metrics in a fictional scenario](docs/images/workflow-metrics.png)

**Status** shows process and component health. **Running** lets you inspect executions. **Report** and **Metrics** bring together activity, states, tools used, and tokens; they can break usage down by project, model/provider, and role according to the available data. **Logs** help you follow a specific execution.

Input, output, and cache are distinguished to show where context is used. Costs are estimated from catalog rates and provider-reported usage; data may be missing, and estimates are not a bill. The screenshot uses fictional data.

Cache usage is shown when reported for the main execution; planning, verification, and documentation rows do not currently record that breakdown.

OpenTelemetry instrumentation is optional. The exported content depends on its configuration; you do not need to enable it to use the workspace.

## How the pieces connect

```mermaid
flowchart TB
    UI["Web workspace · conversations and tools"] --> API["Local Python / aiohttp API"]
    Entrypoints["CLI · optional integrations"] --> API
    API --> State[("SQLite · projects, tasks, models, memory")]
    API --> Runner["Expert runner / stages / graph orchestrator"]
    Runner --> Context["Project context"]
    Context --> CBM["CBM · code graph"]
    Context --> Memory["History · summaries · facts · skills"]
    Runner --> Models["Configured models"]
    Runner --> Tools["Files · shell · SQL · Git · MCP"]
    Tools --> Workspace["Repository or task worktree"]
    API --> Commercial["CRM · accounts · GitHub Projects"]
    Runner --> Evidence["Results · checks · usage · logs"]
    Evidence --> State
    Evidence --> UI
```

The Python server serves the API and interface. SQLite stores durable configuration and state; conversation files, attachments, and worktrees live on disk. The frontend uses native JavaScript modules and compiled CSS. For each project, the runner composes context, models, and tools.

Relay runs as a single process. A worktree separates a task's files; it shares the machine's operating system, processes, and resources. See [ARCHITECTURE.md](docs/ARCHITECTURE.md) and [SECURITY.md](SECURITY.md) for architecture and limits.

## Get your first project working

### 1. Start the local workspace

Basic requirements: **Windows, PowerShell, and Python 3.11 or later**. Code tasks also need Git and the toolchain for your repository. CBM, providers, CRM, OAuth, and MCP are configured according to the capabilities you intend to use.

From the repository root:

```powershell
python -m venv .\mcp-server\.venv
& ".\mcp-server\.venv\Scripts\Activate.ps1"
python -m pip install -e .\mcp-server
.\mcp-server\start.ps1
```

In another terminal:

```powershell
Invoke-RestMethod http://127.0.0.1:8413/health
Start-Process http://127.0.0.1:8413/admin/
```

`start.ps1` prepares the process, sets port 8413, and does not automatically load `.env`. The server can start without a model provider; to run an expert, configure one. See [SETUP.md](docs/SETUP.md) for details and variables.

### 2. Define the project and its context

1. In **Models**, register and enable the endpoint you will use. Check its response if you want to run the real test.
2. In **Config**, review the executor and the models for the other stages.
3. In **Projects**, register a local repository and enable the appropriate tools.
4. If you will use the code graph, configure CBM and run indexing. Check its status in **Indexing**.
5. Review the project's instructions, skills, and build/test commands.

**Where to configure CBM:** the external component is named `codebase-memory-mcp`. Relay looks for its executable in `PATH` and, on Windows, at `%LOCALAPPDATA%\Programs\codebase-memory-mcp\codebase-memory-mcp.exe`. Installing the Relay Python package does not install that binary. Set the repository parent folder in **Config → Paths → Repository root**. The default cache lives at `~/.4bis/cbm-cache`.

**How to check it:** **Status → cbm binary** indicates whether the executable was found. **Projects → New project → Index in cbm now** requests an index job. For existing repositories, use **Indexing → Browse → Index selected**, or choose the project and **Reindex**. Inspect the job result: detecting the binary and completing an index are separate checks.

**Where to adjust each project:** open **Edit project → Project flags → Model per stage**. Tool groups and the **MCPs** catalog configure available capabilities. Flag selectors and checkboxes save changes immediately; the chat model selector applies only to the next message.

### 3. Start with a question, then create a task

A first read-only request:

> Explain how a request enters this application. Find its entry points and dependencies, cite the files, and identify anything you cannot verify.

Then, for a focused change:

> Add pagination to the product list. Keep the current filters, check the behavior with the project's tests, and document the parameters.

Choose the appropriate mode when creating the conversation. For **Change with PR**, prepare GitHub access, permissions, the `develop` base, and verification commands. While work is underway, inspect the graph, results, and diff. Publish only after you have reviewed the change and authorized that action.

### 4. Add the team and commercial context

Assign projects in **Team**, connect accounts in **My Account**, and link boards and commercial records where relevant. Add these integrations as your process needs them.

## Why Relay exists and how it evolves

Relay grew out of the everyday work of FourBis, a software company with several clients and several repositories at once. The hardest question to answer was not technical: what was promised to each client, where it stands, and who is doing it. The answer was spread across the CRM, the board, GitHub, and each person's memory.

Its pieces are connected around the project, and each project can be linked to its client. The catalog lets you change models; stages distribute responsibilities; indexing and memory provide context; tasks retain changes; accounts and permissions identify who can act; GitHub remains the place for review.

That idea guides its evolution: **follow the whole job, from client to review, with AI working inside a company's real process**. Each integration has its own requirements and should be checked where it will be used.

## What is verified

| State | Evidence and scope |
|---|---|
| Implemented in public code | The [capability map](docs/CAPABILITY_MAP.md) links modules, conditions, and limits. Not every integration is configured by default. |
| Checked in CI | The [`develop` checks](https://github.com/FourBis/4bis.relay-showcase/actions/workflows/checks.yml) have passed since [PR #43](https://github.com/FourBis/4bis.relay-showcase/pull/43), of November 24, 2026, which fixed the failures from the [PR #42](https://github.com/FourBis/4bis.relay-showcase/pull/42) integration. They are focused tests on Windows, with simulated data and providers. |
| Demonstrated in the browser | The [October 26 review](docs/qa/showcase-verified-status-2026-10-26.md) checked five scenarios of the demo. The sixth, Models and inbox, had static review only. All scenarios use synthetic data, without models, GitHub, or a backend. |
| Available in an instance | This depends on the installed version, permissions, and configuration. This repository does not establish a connected deployment. |

## Documentation and evidence

| To learn more | Document |
|---|---|
| Register and review a PR | [Register a PR](docs/EXTERNAL_PRS.en.md), [Review](docs/EXTERNAL_REVIEW.md), [Issues and Projects](docs/ISSUE_SYNC.en.md) |
| Find where each capability is implemented | [Capability map](docs/CAPABILITY_MAP.md) |
| Install and configure | [Setup](docs/SETUP.md), [HTTP API](docs/API.md) |
| Use windows, chats, results, and keyboard controls | [Workspace](docs/UI_WORKSPACE.md), [Admin UI](docs/ADMIN_UI.md) |
| Understand continuity, publication, and subdivision | [Persistent tasks](docs/PERSISTENT_TASKS.md), [Long-running work](docs/LONG_RUNNING_WORK.md) |
| Manage people and connections | [Team access](docs/TEAM_ACCESS.md), [Personal accounts](docs/USER_ACCOUNTS.md) |
| Share conversations and recover requests | [Access](docs/CONVERSATION_ACCESS.md), [Drafts and receipts](docs/REQUEST_RECOVERY.md), [Plan recovery](docs/DURABLE_RECOVERY.md) |
| Query Relay from another MCP client | [Personal MCP](docs/GENERIC_MCP.md): off globally and per project |
| Know which version is installed | [Local receipts](docs/DEPLOYMENT_RECEIPTS.md): optional, without automatic deployment |
| Explore without installing | [Demo](docs/DEMO.md): in-memory simulation, without real accounts or services |
| Understand implementation and limits | [Architecture](docs/ARCHITECTURE.md), [Security](SECURITY.md) |
| Review tests and screenshot provenance | [Validation](docs/VALIDATION.md), [Reproducible visual tour](docs/qa/readme-tour.md), [CI follow-up](docs/qa/ci-followup-2026-11-02.md), [November maintenance](docs/qa/maintenance-2026-11-01.md) |

Screenshots use fictional identities and projects. New configuration and indexing screenshots render the real modules with controlled responses; they demonstrate presentation, not provider calls or actual indexing. The static demo recreates interactions and does not connect to an installation.

The documented installation targets Windows. Validation with simulated providers does not establish deployment, multi-user isolation, or external service availability. You can review the code, reproduce checks, and evaluate integrations in your own environment.

## Contribute and share

If you try a workflow, an [issue](https://github.com/FourBis/4bis.relay-showcase/issues) with the request, expected result, observed result, and version helps improve Relay. See [CONTRIBUTING.md](CONTRIBUTING.md) for changes.

FourBis · Jeremías Badilla. Code under the [MIT License](LICENSE); see [third-party notices](THIRD_PARTY_NOTICES.md).
