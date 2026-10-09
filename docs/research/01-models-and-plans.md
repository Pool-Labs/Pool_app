# Research: coding-agent models and plans (as of 2026-10-09)

Produced by a research agent with web search; every claim below was verified by search or page fetch except items in section (f). Prices are per 1M tokens, input/output.

## (a) Bottom line

**"Astra 6" is almost certainly OpenAI's GPT-6 Astra** (model ID `gpt-6-astra`), launched Sept 3, 2026; the name is commonly inverted in searches. It is OpenAI's flagship at $10/$50 per MTok, 1.05M context, and OpenAI-reported SOTA on computer use, DeepSWE and cyber. It is available in Codex, the OpenAI API and GitHub Copilot, but **not** in Claude Code and not listed on Cursor's models page. On the Anthropic side, the September releases (Fable 5.1 Sept 1, Opus 5.5 Sept 22, Sonnet 5.5 Sept 28, Haiku 5.5 Oct 7) lead the vendor-reported and independent (Vals AI) Terminal-Bench 4.0 and CursorBench 4.0 tables, with Opus 5.5 at $4/$20 performing "at the level of Fable 5.1 on most work" per Anthropic. API prices confirmed by claude.com/pricing: Fable 5.1 $10/$50, Opus 5.5 $4/$20, Sonnet 5.5 $2/$10, Haiku 5.5 $0.10/$0.50 (prompts up to 100K).

For a solo founder on Claude Max, the practical default is **Opus 5.5 (the Claude Code default) for architecture, UI and review; Sonnet 5.5 for bulk feature work and tests; Fable 5.1 reserved for the hardest long-running tasks (capped at 50% of weekly limits on Max)**. The honest case for adding a $20 ChatGPT Plus/Codex seat is cheaper cost-per-task on GPT-6.1 Sol, cloud/parallel delegation, and a second-vendor code review, not better quality on React Native/Expo work, where the only first-hand reports say both tools work "amazingly well" with Expo and both struggle more with Swift.

## (b) Model comparison

| Model (vendor) | Released | API price | Context / max out | Key coding/agentic benchmarks (vendor-reported unless noted) | Available in |
|---|---|---|---|---|---|
| **Claude Fable 5.1** (Anthropic) | 2026-09-01 | $10 / $50; cache read $0.25, write $12.50 | 1M / 128K | Terminal-Bench 4.0 55.8%; TB-Science 52.6%; FrontierCode 1.1 50.3%; CursorBench 4.0 51.8%; HLE w/tools 65.0%. Independent: AA Coding Agent Index 62 (Claude Code), ~$11.8/task | Claude Code (`fable`, needs v2.1.257+; Pro via usage credits, Max/Team Premium up to 50% of weekly limits, Enterprise included); API; AWS/GCP/Azure; Copilot; Cursor (listed); not Codex |
| **Claude Opus 5.5** | 2026-09-22 | $4 / $20; cache read $0.20; fast mode $8/$40 | 1M / 128K | TB 4.0 66.4% (xhigh); FrontierCode 54.4% (max); CursorBench 4.0 57.8% (#1); TB-Science 58.7%; OSWorld 2.1 81.8%; HLE w/tools 67.7%. Independent Vals AI: TB 4.0 61.6–65.2% (#1), $19.07/task; TB 2.1 87.6% (#1) | Claude Code **default** on all plans (v2.1.280+); API; AWS/GCP/Azure; Copilot; Cursor; not Codex |
| **Claude Sonnet 5.5** | 2026-09-28 | $2 / $10; cache read $0.10 (pricing page) | 1M / 128K | TB 4.0 70.6% (highest vendor-reported); CursorBench 4.0 55.5%; FrontierCode 52.1% (xhigh); OSWorld 2.1 80.1%; Anthropic: >30% faster, up to 30% cheaper per task than Sonnet 5. Vals AI: TB 4.0 53.0% | Claude Code (`sonnet`, v2.1.284+); API; clouds; Copilot; Cursor |
| **Claude Haiku 5.5** | 2026-10-07 | $0.10 / $0.50 (≤100K prompts); $0.50/$2.50 above | 1M | TB 4.0 39.2%; FrontierCode 46.4% | Claude Code (`haiku`); API; clouds |
| **GPT-6 Astra** (OpenAI) = "Astra 6" | 2026-09-03 | $10 / $50; cached $1; >272K input = 2x in/1.5x out; Batch/Flex −50% | 1.05M (922K max input) / 128K; cutoff 2026-04-30 | TB 4.0 57.9%; DeepSWE v1.1 74.1%; FrontierCode 53.3%; TB-Science 64.6%; OSWorld 2.0 72.6%; GPQA 96.0%; HLE w/tools 57.2%. Independent: AA Intelligence Index 53 (tie w/ Fable 5.1), $3.26/task; AA Coding Agent Index 62 (tie), $7.09/task; Vals TB 4.0 57.1%, $8.21/task | Codex (app/web/CLI/IDE/API); ChatGPT Plus (5–45 msgs/5h), Pro, Business, Enterprise; API; Copilot; **not** Claude Code; **not listed** on Cursor |
| **GPT-6.1 Sol** | 2026-09-29 (DevDay) | $2 / $10; cached $0.10 | 1.05M / 128K | OpenAI: "near-Astra"; matches Astra on DeepSWE; no comparable TB 4.0 published. (GPT-6.1 Astra was scrapped over safety findings, WSJ via TechCrunch) | Codex on Plus/Pro/Business/Enterprise; API; Copilot |
| GPT-6 Sol / GPT-6 Luna | 2026-09-22 | Sol $2/$10; Luna $0.10/$0.50 | ~1M | Sol FrontierCode 49.3%; Vals TB 4.0 Sol 34.3%; DeepSWE Sol 68.8% | Codex; API; Copilot |
| **Gemini 4 Argon** (Google) | announced 2026-09-30, **not GA** | intro $2/$10, later $4/$20 | 1M output | DeepSWE v1.1 77.9% (Google-reported SOTA); AutomationBench 51.3% | Cyber program first, then paid API; no public model ID yet; not in any coding agent |
| Gemini 3.8 Flash | 2026-09-02 | $0.75/$3.75 intro | — | DeepSWE 71%; CursorBench 4.0 39.6% | API; Cursor; Antigravity CLI replaced Gemini CLI on 2026-06-18 |

Note on benchmarks: Anthropic itself says margins are now "a less reliable guide to real-world differences"; the official product-level Terminal-Bench 4.0 leaderboard reportedly shows Codex+Astra 58.2% vs Claude Code+Fable 5.1 57.9%, a statistical tie.

## (c) Plans

**Anthropic (claude.com/pricing and support.claude.com, fetched 2026-10-09)**

| Plan | Price | Claude Code | Models / caps | Limits and extra usage |
|---|---|---|---|---|
| Free | $0 | No | Sonnet, Haiku only | — |
| Pro | $20/mo, or $17/mo annual | Yes | Opus 5.5 default; Sonnet/Haiku; **Fable 5.1 only via usage credits** | 5-hour rolling session + weekly limit; usage credits at API rates after limits |
| Max 5x | $100/mo | Yes | Same + **Fable up to 50% of weekly limits** | 5x Pro per session; weekly cap; usage credits; monthly API credit not usable in Claude Code |
| Max 20x | $200/mo | Yes | Same as 5x | 20x Pro per session; weekly cap; usage credits |
| Team Standard / Premium | $20–25 / $100–125 per seat | Yes | Premium: 5x Standard, Fable ≤50% weekly | Extra usage yes |
| Enterprise | $20/seat/mo annual + usage | Yes | Fable included; admin spend limits | — |

Claude Code specifics (code.claude.com/docs/en/model-config): `default` is **Opus 5.5** on all paid plans; aliases `opus`, `sonnet`, `haiku`, `fable`, `best` (Fable where available, else Opus), `opusplan` (Opus in plan mode, Sonnet to execute). `/model` switches; `/effort low|medium|high|xhigh|max`, default **high** for Fable 5.1, **medium** for Opus 5.5/Sonnet 5.5/Haiku 5.5. 1M context is default for all 5-series models at standard pricing. Weekly limits were adjusted in Sept 2026 (+25% vs original); exact weekly token numbers are not published.

**OpenAI (learn.chatgpt.com/docs/pricing, fetched 2026-10-09)**

| Plan | Price | Codex models / limits |
|---|---|---|
| Free / Go | $0 / $8 | GPT-6 Luna only |
| Plus | $20 | GPT-6 Astra 5–45 msgs/5h; GPT-6.1 Sol 15–160; weekly limits may apply; extra credits purchasable |
| Pro | $100 / $200 / $500 | $100 = 5x Plus; $200 cut from 20x to 10x Plus for new subs from 09-29; $500 adds Ultrafast |
| Business | $20–25/user | credits |

## (d) Task → recommended model (solo founder on Claude Max, Claude Code primary)

| Task | Recommended | Why / alternative |
|---|---|---|
| Planning / architecture | **Opus 5.5 at xhigh** (or `opusplan`); Fable 5.1 at high for the gnarliest designs | Opus 5.5 ≈ Fable 5.1 on most work at 2.5x lower price and no 50% cap; Fable "gets further into a long task before needing input" |
| UI / design implementation (Expo screens) | **Opus 5.5** (medium to high) | #1 CursorBench 4.0; Anthropic highlights visual inputs/design outputs; Claude Code can drive the iOS simulator with screenshots |
| Bulk feature coding | **Sonnet 5.5** | TB 4.0 70.6% at $2/$10, faster, fewer tool calls; Anthropic customer data: app builds matched Opus 5 quality in 3.6 iterations vs 7.7 |
| Code review | **Opus 5.5** + optionally a second-vendor pass (Codex `/review`) | Judgment-heavy; cross-vendor review catches different bugs |
| Tests | **Sonnet 5.5** (Haiku 5.5 for mechanical cases) | Cheap, fast |
| Copywriting / marketing | **Opus 5.5** (Sonnet 5.5 for volume) | Fable 5.1 if nuance matters |
| Research | **Opus 5.5 / Sonnet 5.5** with web search; Fable 5.1 for deep research | Fable burns weekly cap fastest |

## Codex vs Claude Code, honest read for an Expo or Swift app (Sept–Oct 2026 sources)

- **Codex strengths:** cheaper per task; Apache-2.0 CLI; Codex Cloud reusable environments; `/agents`, `/fork` worktrees, in-app PR review; more headroom at $20.
- **Codex weaknesses:** most complex limit system; $200 Pro allowance cut; output truncation on large tool outputs; smaller skills ecosystem; "too literal" on vague prompts.
- **Claude Code strengths:** highest independent TB 4.0 (Opus 5.5); long-session context handling; hooks/skills/plugins/MCP; headless CI; local-to-cloud handoff; JetBrains survey: 39% use vs Codex 16%; "default recommendation for most professional developers" (AIToolsReview).
- **Claude Code weaknesses:** Claude models only; higher cost per task; weekly caps and Fable 50% cap confusion.
- **Mobile-specific evidence is thin:** Devonport (2026-07-31) built two iOS apps with Expo + Convex using both tools: "both Claude and OpenAI seem to work amazingly well" with Expo; Swift results were worse. Expo's blog (2026-05-14) stresses the `expo/skills` plugin for Claude Code (Reanimated/Metro/code-signing gotchas). No controlled RN/Expo head-to-head exists.

## (e) Sources

Anthropic: https://claude.com/pricing ; https://www.anthropic.com/claude-fable-and-mythos-5-1 ; https://www.anthropic.com/claude/fable ; https://www.anthropic.com/news/claude-opus-5-5 ; https://www.anthropic.com/claude/sonnet ; https://code.claude.com/docs/en/model-config ; https://support.claude.com/en/articles/11049741-what-is-the-max-plan ; https://support.claude.com/en/articles/11145838
OpenAI: https://developers.openai.com/api/docs/models/gpt-6-astra ; https://developers.openai.com/api/docs/models/gpt-6.1-sol ; https://learn.chatgpt.com/docs/models ; https://learn.chatgpt.com/docs/pricing ; https://github.com/openai/codex
Google: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/ ; https://geminicli.com/docs/changelogs/
GitHub Copilot changelogs (Sept 2026): github.blog/changelog entries for Fable 5.1, GPT-6 Astra, Opus 5.5, GPT-6 Sol/Luna, Sonnet 5.5, GPT-6.1 Sol.
Cursor: https://cursor.com/docs/models ; https://cursor.com/changelog
Press/independent: CNBC 2026-09-03; Axios 2026-09-03; MacRumors 2026-09-01; TechCrunch 2026-09-28 and 2026-09-29; Vellum (Opus 5.5, Astra); Artificial Analysis 2026-09-09; Vals AI; NeuralTrust 2026-09-29; AIToolsReview 2026-09-29; Composio 2026-08-18; The Decoder 2026-09-28; DataCamp; BleepingComputer 2026-08-29; Unite.ai 2026-10-07; Devonport https://jamesdevonport.com/p/build-ios-apps-with-claude-codex-convex-expo (2026-07-31); Expo blog https://expo.dev/blog/from-react-web-to-native-in-one-week (2026-05-14).

## (f) Unverified or conflicting

1. No product literally named "Astra 6" exists; the match is GPT-6 Astra. Google's older "Project Astra" is unrelated.
2. Opus 5.5 SWE-bench Pro 89.9% appears only on third-party trackers; SWE-bench Verified is unreported for all 5.5 models.
3. Sonnet 5.5 cache-read price: $0.10 on claude.com/pricing vs $0.20 elsewhere.
4. Whether Cursor exposes any GPT-6 model.
5. Gemini 4 Argon input context and GA date.
6. ChatGPT Pro multipliers come from DevDay press, not a stable help page.
7. Exact Claude weekly token caps are not published.
