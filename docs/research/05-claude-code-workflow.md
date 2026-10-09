# Research: Claude Code surfaces, models, project setup, plugins/MCP, failure modes (as of 2026-10-09)

Produced by a Claude Code guide agent against code.claude.com/docs, platform.claude.com and claude.com pricing pages, plus vendor and repo pages. Items that could not be confirmed are in (g). The settings snippets below are suggestions for the *new* project's configuration, to be reviewed before use.

## Short answers

- **Terminal vs desktop:** same engine and shared local config. Per the platforms doc, "Configuration, project memory, and MCP servers are shared across the local surfaces." The desktop app adds a sidebar of parallel sessions, visual diff review, a Browser preview pane, PR CI monitoring and an iOS Simulator pane. It lacks `claude -p` scripting, agent teams and inline completions. Gotcha: Desktop reads MCP servers from `claude_desktop_config.json`, which the standalone CLI does not; on macOS/WSL run `claude mcp add-from-claude-desktop`.
- **Recommended default:** Desktop Code tab as the daily cockpit, one git worktree per workstream. Use the CLI for scripting and terminal-native work, cloud sessions for long background tasks, and routines or the GitHub Action for unattended work.

## (a) Surfaces

| Surface | Best for here | Does what others don't | Limits and gates |
|---|---|---|---|
| CLI | Scripts, `claude -p` in CI, worktrees, background agents | `--worktree`; `claude --bg` and `claude agents` (research preview); `--cloud` / `--teleport`; agent teams (experimental) | No visual diff or preview pane |
| Desktop (Mac/Windows, Linux beta) | Parallel sessions, diff review, app preview, simulator | Per-session worktree option; Browser pane; PR CI bar with auto-fix and auto-merge (needs `gh`); iOS Simulator pane; computer use and Dispatch | No `-p` scripting, no agent teams. Computer use and Dispatch need Pro or Max |
| Web / cloud (claude.ai/code) | Long, well-specified tasks that should survive closing the laptop; `/autofix-pr` | Anthropic-managed VM per session; `--cloud`; `--teleport` back to terminal; Projects coordinate several cloud sessions | Pro, Max, Team. Needs GitHub. No local devices or simulators. Shares rate limits |
| VS Code / JetBrains | Hand edits with Claude in the loop | Inline diffs, plan review, @-mentions | VS Code 1.94.0+ |
| Claude in Chrome | Testing the site against logged-in pages | Live console and DOM reads; GIF recording; form fills | Extension 1.0.36+; pauses at logins and CAPTCHAs |
| GitHub Action | `@claude` on PRs and issues; scheduled CI jobs | `anthropics/claude-code-action@v1`; `/install-github-app` | Needs `ANTHROPIC_API_KEY` or subscription `CLAUDE_CODE_OAUTH_TOKEN` |
| Remote Control and Dispatch | Steering a running session from your phone | Continue local sessions from claude.ai/code or the app | claude.ai sign-in required. Dispatch needs Pro or Max |
| Routines | Unattended runs on schedule, API call or GitHub event | Cloud runs with no permission prompts | Research preview; Pro, Max, Team, Enterprise |
| Code Review | Automatic PR review | Inline findings plus check run | Team and Enterprise only; about $15–25 per review via usage credits |

**Recommended workflow**

1. Pick the stack, run `/init`, then trim CLAUDE.md to under 200 lines.
2. Plan multi-file work in plan mode: Shift+Tab until "plan mode on", or `claude --permission-mode plan`. Ctrl+G opens the plan for editing.
3. One worktree per workstream (app, backend, site): `claude --worktree app-onboarding` or the Desktop worktree option. Add `.claude/worktrees/` to `.gitignore` and `.env.local` to `.worktreeinclude`. Two to four live sessions; they all draw on one quota.
4. Verify with evidence: tests, then the Simulator pane for app work, Claude in Chrome for the site. The simulator pane works for any project that builds for the iOS Simulator.
5. Send device-free, verifiable tasks to cloud: `claude --cloud "…"` for migrations with tests, site copy or SEO passes, dependency upgrades. Cloud sessions don't load plugins or `~/.claude` config, so keep shared skills, agents and MCP in the repo.
6. Fan out with `/batch <instruction>` (5–30 subagents, each in a worktree). Use dynamic workflows (`/workflows`, `ultracode` keyword) for audits; available on all paid plans.
7. Review: `/code-review` before each PR on any plan. `/code-review ultra` before large merges: three free runs on Pro/Max, then roughly $5–25 per run in usage credits.
8. Away from the desk: Remote Control, or Dispatch on Pro/Max.
9. Unattended: routines for nightly audits or review-on-PR.

## (b) Models, effort and plans

| Model (API ID) | Use in Claude Code | API price in/out per MTok |
|---|---|---|
| Fable 5.1 (`claude-fable-5-1`) | Select explicitly with `/model fable` (v2.1.257+). Hard, ambiguous work: root-cause, outages, architecture. Not the default on any plan | $10 / $50 |
| Opus 5.5 (`claude-opus-5-5`) | Default on Pro, Max, Team, Enterprise (v2.1.280+). Long agentic coding. Default effort `medium` | $4 / $20 |
| Sonnet 5.5 (`claude-sonnet-5-5`) | `sonnet` alias: "best combination of speed and intelligence." Good for subagents | $2 / $10 |
| Haiku 5.5 (`claude-haiku-5-5`) | `haiku` alias: high-volume, simple subagent work | from $0.10 / $0.50 |

- **Aliases:** `opusplan` uses Opus in plan mode and Sonnet to execute; `best` resolves to Fable where available, otherwise Opus.
- **Effort:** levels low, medium, high, xhigh, max. Set with `/effort`, `--effort`, `CLAUDE_CODE_EFFORT_LEVEL` or the `effortLevel` setting. Opus 5.5 at medium is described as matching Opus 5 at high.
- **Suggested split:** plan with Opus 5.5 at high (Fable for ambiguous architecture); implement at medium or via `opusplan`; review with `/code-review` at high or a fresh-context subagent.
- **Fast mode (`/fast`):** research preview, Opus 5.5/5/4.8 only, up to 2.5x faster, $8/$40 per MTok. Subscribers pay via usage credits only. Use only for live debugging.
- **Fable on Pro:** bills to usage credits, with a consent prompt in interactive sessions.

| Plan (claude.com/pricing) | Price | Claude Code | Opus / Fable |
|---|---|---|---|
| Free | $0 | Not included | No Opus or Fable |
| Pro | $17/mo annual or $20 monthly | Included | Opus; Fable via usage credits |
| Max 5x | $100/mo | Included, 5x Pro usage | Opus; Fable at 50% of weekly limits |
| Max 20x | $200/mo | Included, 20x Pro usage | Same as 5x |
| Team Standard / Premium | $20–25 / $100–125 per seat | Included | Premium: Fable at 50% of weekly limits |
| Enterprise | $20/seat/mo annual plus usage | Included | Opus, Sonnet, Haiku, Fable |

Limits are a rolling five-hour window plus weekly limits. Parallel work burns quota faster: ten agents in parallel use quota roughly ten times as fast as one. Recommendation: Pro for one session at a time; Max 5x once you run two or more parallel sessions or cloud tasks daily. Set a monthly spend limit for usage credits and check `/usage`.

## (c) Project setup

**Checklist**

- CLAUDE.md: include only what Claude can't infer (commands, stack, gotchas). Test each line with "would removing this cause mistakes?" `@imports` do not reduce context.
- `CLAUDE.local.md` for personal notes, gitignored.
- Path-scoped rules in `.claude/rules/*.md` with `paths:` frontmatter.
- Permissions: rules evaluate deny, then ask, then allow. `Read(./.env)` and `Read(./secrets/**)` block file tools. `.claudeignore` has no effect.
- `defaultMode: "auto"` only takes effect from `~/.claude/settings.json`, not project files. Auto mode is the starting mode on all plans from v2.1.283.
- Settings precedence: managed, CLI flags, `.claude/settings.local.json`, `.claude/settings.json`, `~/.claude/settings.json`.
- Hooks for steps that must always happen, such as lint after edits, or a Stop hook that blocks until checks pass.
- Subagents in `.claude/agents/`. Fields include `tools`, `model`, `isolation: worktree`.
- Skills in `.claude/skills/<name>/SKILL.md`. Run `/run-skill-generator` once for a launch recipe, then `/verify`. Use `disable-model-invocation: true` for deploy or release skills.
- MCP: project scope in `.mcp.json`, and `/mcp` to authenticate.
- Plugins: declare `enabledPlugins` in the committed settings. Enabled plugins add context cost even when unused.
- Cloud: put `npm install` or equivalent in a repo SessionStart hook. User-level hooks don't run in cloud.
- Sessions: `claude --continue` resumes the latest; `claude --resume` picks from a list; `/rename` names them.
- Checkpoints (`/rewind`) only track edits made through Claude's file tools. Not a substitute for git.

**Starter layout**

```
Pool_app/
├── CLAUDE.md                 # committed, under 200 lines
├── CLAUDE.local.md           # personal, gitignored
├── .mcp.json                 # committed, project-scoped MCP servers
├── .worktreeinclude          # e.g. .env.local
└── .claude/
    ├── settings.json         # committed: permissions, enabledPlugins
    ├── settings.local.json   # personal
    ├── rules/                # app-*.md, backend-*.md, site-*.md with paths:
    ├── agents/verifier.md    # fresh-context reviewer, read-only tools
    └── skills/
        ├── run-app/SKILL.md  # from /run-skill-generator
        └── release/SKILL.md  # disable-model-invocation: true
```

Suggested starter settings (review before adopting):

```json
{
  "permissions": {
    "allow": ["Bash(npm run test)", "Bash(npm run lint)", "Bash(git status)", "Bash(git diff *)"],
    "deny": ["Read(./.env)", "Read(./.env.*)", "Read(./secrets/**)"]
  },
  "enabledPlugins": {
    "code-review@claude-plugins-official": true,
    "security-guidance@claude-plugins-official": true
  }
}
```

```markdown
# .claude/agents/verifier.md
---
name: verifier
description: Fresh-context reviewer. Use after a non-trivial change to check it against the plan and tests.
tools: Read, Grep, Glob, Bash
model: sonnet
---
Review the diff only. Report gaps against the stated requirements and any missing or failing tests. Do not edit files. Flag correctness issues, not style.
```

```bash
claude mcp add --scope project --transport http supabase "https://mcp.supabase.com/mcp?project_ref=<dev-ref>&read_only=true"
claude mcp add --scope project --transport http sentry https://mcp.sentry.dev/mcp/<org>/<project>
```

For AI features inside the app itself, use the Claude API and Agent SDK, which are separate products from Claude Code.

## (d) Skills, plugins and MCP

The official marketplace is `claude-plugins-official`, added automatically in interactive terminal sessions (~315 entries; most from partners, not Anthropic).

| Name | Type and publisher | Official? | For | Notes and caveats |
|---|---|---|---|---|
| frontend-design | Plugin, official marketplace | Anthropic | Production-grade frontend | — |
| code-review, pr-review-toolkit, feature-dev, commit-commands, code-simplifier | Plugins | Anthropic | PR review, feature flow, git, cleanup | — |
| security-guidance | Plugin | Anthropic | Reviews Claude's edits for vulnerabilities | "One layer of defense in depth, not a complete security solution" |
| claude-security | Plugin | Anthropic | Deep multi-agent vulnerability scan | — |
| typescript-lsp, swift-lsp | Plugins | Anthropic | Symbol navigation, type errors after edits | Reduces file reads |
| skill-creator, plugin-dev, claude-md-management, hookify | Plugins | Anthropic | Build skills and plugins; audit CLAUDE.md | — |
| context7 | Plugin, community-managed | Mixed | Current library docs (Expo, Supabase) | — |
| expo + Expo MCP | Plugin + remote MCP `https://mcp.expo.dev/mcp` | Expo | EAS builds, docs, store reviews and crashes, simulator tools | Some tools change public data (review replies, submissions, builds). Review before allowing |
| mobile-mcp | Community, Apache-2.0 | Community | iOS Simulator, Android emulator, real devices | `/plugin marketplace add mobile-next/mobile-mcp`; telemetry on by default |
| XcodeBuildMCP (MobileBuildMCP) | Community, MIT | Community | Xcode build, run, test; simulator control for SwiftUI | macOS 14.5+, Xcode 16+ |
| Figma plugin + Figma MCP | Plugin + remote MCP | Figma | Read designs, code from frames | Needs Dev/Full seat |
| supabase + Supabase MCP | Plugin + remote MCP | Supabase | Database, auth, storage | Scope with `project_ref`, use `read_only=true`, keep manual approval on; prompt-injection risk |
| convex + Convex MCP | Plugin | Convex | Tables, functions, logs | Targets dev deployment |
| sentry + Sentry MCP | Plugin + remote MCP | Sentry | Errors, issues | OAuth |
| playwright + Playwright MCP | Plugin; `claude mcp add playwright npx @playwright/mcp@latest` | Microsoft | E2E tests, browser automation | "Not a security boundary" |
| neon, firebase | Plugins | Vendor / Anthropic | Postgres; Firestore | — |
| posthog, amplitude, fullstory, logrocket | Plugins | Vendors | Product analytics, session replay | Pick one; each adds context cost |
| stripe, revenuecat | Plugins | Vendors | Payments; in-app subscriptions | — |
| semgrep, sonarqube, aikido | Plugins | Vendors | Static analysis, secrets | Pair with CI |
| knowledge-work-plugins: product-management, marketing, sales, data, productivity, customer-support, legal, finance | Repo, Apache-2.0 | Anthropic-published | GTM, PRDs, roadmaps, research synthesis, outreach | `claude plugin marketplace add anthropics/knowledge-work-plugins`, then `claude plugin install marketing@knowledge-work-plugins` |
| anthropics/skills: docx, pdf, pptx, xlsx | Skills repo | Anthropic | Document creation | — |
| /deep-research | Bundled workflow | Anthropic | Multi-source research | — |
| superpowers, mattpocock-skills, superdesign | Third-party plugins in the official marketplace | Third-party | Brainstorm, TDD and specs; UI design canvas | Anthropic does not review third-party marketplaces |
| awesome-claude-code | Curated list | Community | Discovering skills and plugins | Read code before installing |

Diagnostics: `/skill-doctor` reports skill usage and context cost. `claude plugin eval` runs eval cases against a plugin.

## (e) Failure modes and fixes

1. **Context bloat.** Long sessions, CLAUDE.md over 200 lines, unused plugins and MCP servers. Fix: `/clear` between tasks, `/compact <focus>`, move specialized guidance into skills, disable unused servers.
2. **Correcting in circles.** After two failed corrections, `/clear` and restart with a sharper prompt.
3. **Skipping plans on multi-file or unfamiliar work.** Skip plan mode only for one-sentence diffs.
4. **No verification gate.** Give a pass/fail check (tests, build, screenshot). Enforce it with a Stop hook or `/goal`.
5. **Green by suppression.** "Address the root cause, don't suppress the error." Add a CLAUDE.md rule against deleting or skipping failing tests.
6. **Secrets in the repo or context.** Use `Read` deny rules. `.claudeignore` does nothing. Bash deny rules are not a security boundary.
7. **Trusting auto mode.** "Auto mode reduces permission prompts but does not guarantee safety." Keep approval on for database and deploy actions.
8. **Unattended writes.** Routine runs can use every included connector without asking. Scope connectors and use branch protection.
9. **Cost surprises.** `/effort ultracode` turns every substantive task into a workflow. Agent teams use about 7x tokens in plan mode. Fast mode and Fable bill to usage credits.
10. **Parallel sessions in one checkout.** Use worktrees.
11. **Unvetted MCP servers and plugins.** Servers that fetch external content carry prompt-injection risk. Plugins run with your user privileges.

## (f) Sources

- Docs map: https://code.claude.com/docs/en/claude_code_docs_map.md
- Platforms: https://code.claude.com/docs/en/platforms.md
- Desktop: https://code.claude.com/docs/en/desktop.md
- Desktop iOS Simulator: https://code.claude.com/docs/en/desktop-ios-simulator.md
- Cloud sessions: https://code.claude.com/docs/en/claude-code-on-the-web.md
- Cloud environments: https://code.claude.com/docs/en/cloud-environments.md
- Worktrees: https://code.claude.com/docs/en/worktrees.md
- Agent view: https://code.claude.com/docs/en/agent-view.md
- Workflows: https://code.claude.com/docs/en/workflows.md
- VS Code: https://code.claude.com/docs/en/vs-code.md
- Chrome: https://code.claude.com/docs/en/chrome.md
- Remote Control: https://code.claude.com/docs/en/remote-control.md
- Routines: https://code.claude.com/docs/en/routines.md
- GitHub Actions: https://code.claude.com/docs/en/github-actions.md
- Code Review: https://code.claude.com/docs/en/code-review.md
- Ultrareview: https://code.claude.com/docs/en/ultrareview.md
- Security guidance: https://code.claude.com/docs/en/security-guidance.md
- Model configuration: https://code.claude.com/docs/en/model-config.md
- Fast mode: https://code.claude.com/docs/en/fast-mode.md
- Costs: https://code.claude.com/docs/en/costs.md
- Best practices: https://code.claude.com/docs/en/best-practices.md
- Permission modes: https://code.claude.com/docs/en/permission-modes.md
- Permissions: https://code.claude.com/docs/en/permissions.md
- Settings: https://code.claude.com/docs/en/settings.md
- Memory: https://code.claude.com/docs/en/memory.md
- Subagents: https://code.claude.com/docs/en/sub-agents.md
- Skills: https://code.claude.com/docs/en/skills.md
- MCP: https://code.claude.com/docs/en/mcp.md
- Plugins overview: https://code.claude.com/docs/en/plugins/overview.md
- Anthropic marketplaces: https://code.claude.com/docs/en/plugins/anthropic-marketplaces.md
- Agent SDK overview: https://code.claude.com/docs/en/agent-sdk/overview.md
- Models overview: https://platform.claude.com/docs/en/models/overview.md
- API pricing: https://platform.claude.com/docs/en/about-claude/pricing.md
- Plan pricing: https://claude.com/pricing
- Official marketplace catalog: https://raw.githubusercontent.com/anthropics/claude-plugins-official/main/.claude-plugin/marketplace.json
- Anthropic skills repo: https://github.com/anthropics/skills
- Knowledge-work plugins: https://github.com/anthropics/knowledge-work-plugins
- Expo MCP: https://docs.expo.dev/eas/ai/mcp/
- mobile-mcp: https://github.com/mobile-next/mobile-mcp
- XcodeBuildMCP: https://github.com/cameroncooke/XcodeBuildMCP
- Supabase MCP: https://supabase.com/docs/guides/getting-started/mcp
- Convex MCP: https://docs.convex.dev/ai/convex-mcp-server
- Sentry MCP: https://mcp.sentry.dev/
- Playwright MCP: https://github.com/microsoft/playwright-mcp
- Figma MCP: https://developers.figma.com/docs/figma-mcp-server/
- Maestro: https://docs.maestro.dev/
- awesome-claude-code: https://github.com/hesreallyhim/awesome-claude-code

## (g) Unverified or flagged

- Max 20x price: the fetched pricing page showed "From $100" for the Max tier; the $200 figure comes from the models research report (support.claude.com) and Anthropic's pricing page as read by another agent.
- Exact Pro/Max allowances: only multipliers and the five-hour and weekly windows are published.
- Figma: whether Claude Code is in Figma's MCP Catalog, and its install command.
- Maestro: no MCP or AI integration listed; React Native/Expo support not stated on the page read.
- XcodeBuildMCP / MobileBuildMCP: the Claude Code install command is unconfirmed.
- Convex MCP: no documented `claude mcp add` command; the plugin route is what the docs recommend.
- Not reviewed individually: neon, stripe, revenuecat, posthog, amplitude, fullstory, logrocket, superpowers, mattpocock-skills, superdesign, semgrep, sonarqube, aikido.
- Research previews (routines, Code Review, agent view, fast mode, Ultrareview, Desktop iOS Simulator public beta) may change.
- Expo: the claim that `EXPO_PUBLIC_` variables are bundled into the app is general knowledge; verify on docs.expo.dev before putting anything sensitive there.
- Judgment calls, not doc statements: the plan recommendation, the two-to-four-session guidance, the CLAUDE.md "never delete tests" rule, and the model split.
