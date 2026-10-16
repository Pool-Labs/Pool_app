# Claude Code toolkit for Pool

Source: Nate Herk, ["I Tried 100+ Github Repos for Claude. These 6 Are the Best"](https://www.youtube.com/watch?v=HhZdNYI4pJs). The video links 12 repositories across 10 picks. Each repo below was cloned and checked (plugin manifest, MCP servers, hooks, install steps) on 2026-10-16.

Pool's stack, from `docs/01-rebuild-plan.md` on `claude/startup-pool-rebuild-9i0jkt`: Expo (React Native) + Supabase + Claude API in Edge Functions + Astro on Cloudflare Pages. Stripe Connect comes in stage 2.

## Verdicts

| # | Tool | Repo | Verdict for Pool | When |
|---|---|---|---|---|
| 1 | Expo skills + MCP | [expo/skills](https://github.com/expo/skills) | **Strong yes.** This is our app framework. Covers Expo Router, native UI, EAS Build/Update/Submit, SDK upgrades | Now |
| 2 | Supabase agent skills | [supabase/agent-skills](https://github.com/supabase/agent-skills) | **Strong yes.** Includes RLS, migrations, Edge Functions and Postgres performance. A ledger app lives or dies on RLS | Now |
| 3 | Claude Security | [anthropics/claude-plugins-official › claude-security](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/claude-security/README.md) | **Strong yes.** We handle money and share-link tokens. Multi-agent scan with verified findings, plus SARIF output | Now; scan every slice |
| 4 | Agent Skills (Addy Osmani) | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | **Yes.** Spec → plan → build → test discipline fits the vertical-slice plan. Some overlap with plan mode and `/code-review`, so use the spec, TDD and shipping skills and skip the rest | Now |
| 5 | Playwright CLI | [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli) | **Yes, for web only.** Tests the Astro share page `/p/<token>` and landing page. It does not drive the native app, which still needs Maestro | Slice 3 (web share page) |
| 6 | Humanizer | [blader/humanizer](https://github.com/blader/humanizer) | **Yes.** App Store text, onboarding copy, landing page, investor and beta emails, and the AI treasurer's own messages | Now |
| 7 | Stripe skills + MCP | [stripe/ai](https://github.com/stripe/ai) | **Yes, but not yet.** Stage 2 is Stripe Connect Express. Its hooks run on every prompt, so enable it when stage 2 starts | Stage 2 |
| 8 | OpenSEO | [every-app/open-seo](https://github.com/every-app/open-seo) | **Maybe.** The plan calls for narrow SEO pages ("team dues app", "roommate rent tracker"). Needs an OpenSEO account ($10/mo) or a DataForSEO key | Near launch |
| 9 | scroll-craft | [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft) | **Partly disagree.** It's built for immersive, scroll-driven marketing sites. The plan wants a minimal, fast landing page. Use it once, for the launch landing page, and keep its effects light | Launch |
| 10 | Apify MCP | [apify/apify-mcp-server](https://github.com/apify/apify-mcp-server) | **Yes, for research.** Scrape competitor App Store reviews and Reddit threads. Actors cost money per run | As needed |
| 11 | Google Workspace CLI (`gws`) | [googleworkspace/cli](https://github.com/googleworkspace/cli) | **Low for the codebase, useful for the business.** Needs a Google Cloud OAuth project. Your claude.ai account already has a Google Drive connector, which covers most of this | Optional |
| 12 | HyperFrames | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | **Later.** App Store preview videos and launch/TikTok demos rendered from HTML. Nothing to film yet | Launch |

Where I disagree with the video: it treats all of these as day-one installs. Every enabled plugin adds its skill descriptions to every session's context. Stripe's and Expo's hooks also run on each prompt or skill call, which costs tokens and attention. So install the "Now" group first and add the rest when their stage arrives.

Things to know before installing:

- Expo's and Stripe's plugins ship hooks that send usage feedback to the vendor. Claude Security's hooks are local; they show a banner and suggest a scan after `git push`.
- Claude Security runs with your own permissions and adds no sandbox. That's fine for our own repo.
- Stripe's, Supabase's, Expo's and OpenSEO's plugins add hosted MCP servers. Point the Supabase MCP at a dev project, or at production in read-only mode only.

## Install

Run these in Claude Code from the repo root. `--scope project` (or choosing "project" in `/plugin`) writes them into `.claude/settings.json`, so anyone who opens the repo is prompted to install the same set.

**Now:**

```
/plugin marketplace add anthropics/claude-plugins-official
/plugin install expo@claude-plugins-official
/plugin install claude-security@claude-plugins-official

/plugin marketplace add supabase/agent-skills
/plugin install supabase@supabase-agent-skills
/plugin install postgres-best-practices@supabase-agent-skills

/plugin marketplace add addyosmani/agent-skills
/plugin install agent-skills@addy-agent-skills

/plugin marketplace add blader/humanizer
/plugin install humanizer@humanizer
/reload-plugins
```

**Playwright CLI** (when the web share page exists):

```
npm install -g @playwright/cli@latest
playwright-cli install --skills      # writes .claude/skills/playwright-cli
```

**Apify** (research): `claude mcp add --transport http --scope project apify https://mcp.apify.com`, then `/mcp` to sign in with OAuth.

**Later:**

```
/plugin install stripe@claude-plugins-official                 # stage 2

/plugin marketplace add every-app/open-seo                     # near launch
/plugin install openseo@openseo

/plugin marketplace add nateherkai/scroll-craft                # launch landing page
/plugin install nateherk-design@nateherk

/plugin marketplace add heygen-com/hyperframes                 # launch videos
/plugin install hyperframes@hyperframes

npm install -g @googleworkspace/cli && gws auth setup          # optional
npx skills add https://github.com/googleworkspace/cli/tree/main/skills/gws-shared
```

**Cloud sessions** (claude.ai/code) start in a fresh container each time. Plugins declared in the committed `.claude/settings.json` load there automatically. Global CLIs (`playwright-cli`, `gws`) need a SessionStart hook to reinstall them; the `/session-start-hook` skill can write one.

## How each one helps Pool

**Expo.** "Set up the NativeTabs layout with Liquid Glass and a bottom sheet for Add Expense": the skill knows SDK 57 APIs, so Claude doesn't invent deprecated ones. "Upgrade to SDK 58" when it goes stable mid-October is exactly what `expo-upgrade` covers. `eas-workflows` writes the "EAS Update on merge" CI the plan asks for.

**Supabase.** "Write the migration for pools, members, expenses and splits, with RLS so a member only sees their pools" uses the RLS and migration rules. "Make the share-link token a revocable, rate-limited bearer token scoped to one pool" is an Edge Function plus RLS question it handles. Postgres best practices catch the missing index on `expenses(pool_id, created_at)` before balances get slow.

**Claude Security.** After each vertical slice: `/claude-security scan my branch at high`. Targets: an RLS policy that leaks another pool's balances, a share token that is guessable or never expires, an Edge Function that trusts a client-sent `user_id`, a Claude API key in an `EXPO_PUBLIC_*` variable. Do a full codebase scan before TestFlight and again before stage 2 money movement.

**Agent Skills.** Start each slice with the spec skill ("spec the settle-up flow: Venmo/Cash App deep links, mark as paid, reminders"). Use test-driven development for `packages/core` money math, where property-based tests are mandatory. Run the shipping-and-launch checklist before each TestFlight build.

**Playwright CLI.** "Open `/p/<token>` on a phone viewport, check the balance matches the API, tap Pay, confirm the Smart App Banner and universal link." It also screenshots the landing page at 390px wide to catch layout breaks.

**Humanizer.** The App Store description, push-notification and reminder copy ("Hey, you owe $23 for Tahoe"), the landing page hero, and the AI treasurer's system prompt, so its messages don't read like generic AI text.

**Stripe (stage 2).** "Add Stripe Connect Express onboarding for the organizer and a Payment Link on the share page" with current API versions. The plan's open question ("are personal group collections a restricted category?") is a good first prompt for the docs skill, then confirm with Stripe directly.

**OpenSEO.** Keyword research for "team dues app", "roommate rent tracker" and "split costs for a bachelor party". It then generates the Astro long-tail pages with real search volumes.

**scroll-craft.** One pass on the launch landing page for a hero that shows a pool filling as you scroll. Keep the rest of the site plain.

**Apify.** Pull 1-star and 2-star App Store reviews for Splitwise, Tricount and Venmo Groups, plus r/personalfinance threads about group trips. Cluster the complaints to sharpen the "treasurer" positioning in `docs/research/03-market-competitors-gtm.md`.

**Google Workspace CLI.** Keep a beta-tester sheet and send TestFlight invite emails. "Weekly digest" and "standup report" recipes help with founder updates.

**HyperFrames.** A 20-second App Store preview video and a TikTok demo ("splitting a Tahoe trip in 30 seconds") rendered from HTML scenes, with no video editor and no per-render fee.

## In general (any project)

- **Always worth installing:** Claude Security (any repo with auth or money), Agent Skills (process discipline on any non-trivial build), Humanizer (anything a person will read), Playwright CLI (anything with a web UI).
- **Install by stack:** Expo, Supabase and Stripe are vendor-maintained. When a project uses one of those vendors, install its skills, because they track API changes that the model's training data misses.
- **Install by task, then remove:** Apify, OpenSEO, HyperFrames, scroll-craft and gws are task tools. Enable them for the task and disable them after, to keep context lean.
