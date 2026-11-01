# Site QA and phone testing for the Pool homepage (v12)

Run everything from the repo root, with the local server up:

```bash
python3 prototypes/v12/build.py                                    # rebuild index.html and standalone.html from src/
(cd prototypes && python3 -m http.server 8765 >/dev/null 2>&1 &)   # serve prototypes/ at localhost:8765
```

## Checks

| Command | What it checks |
|---|---|
| `node tools/site-qa/v12test.js` | Interactions at 1440px and 390px: every prototype option (background, colour, Drippy character), the display fonts, the liquid edges, the hero form, the "With Pool" meter, all six Drippy ideas, the whirlpool, the card rack, the menu, the waitlist, the FAQ, broken images, sideways scroll. It also covers reduced motion and no-script. It ends with `errors []`. |
| `node tools/site-qa/drip-check.js` | In all seven palettes, at desktop and phone, every section's first content sits below the drips and their falling drops. |
| `node /root/.claude/skills/design-taste-frontend/scripts/lint.mjs prototypes/v12/index.html` | Taste lint. Target: 0 FAIL, 0 WARN. |
| `CHROME_PATH=$PWD/tools/site-qa/chrome-ns node /root/.claude/skills/design-taste-frontend/scripts/inspect.mjs http://localhost:8765/v12/index.html --out .scratch/inspect --allow glass,pill-nav` | Rendered-page inspector. Target: 0 FAIL. The 7 known warnings are listed in HANDOFF.md. |
| `IMPECCABLE_BROWSER=$PWD/tools/site-qa/chrome-ns /root/.claude/skills/impeccable/scripts/impeccable detect prototypes/v12/index.html` | Heuristic detector. The baseline is 25 findings, all known false positives or approved choices. |

`chrome-ns` is the preinstalled Chromium started with `--no-sandbox`.

## Publishing

- **The claude.ai artifact.** `python3 tools/site-qa/publish-list.py` prints the file list for `mcp__claude-artifacts__publish_files`. Republish with the artifact's slug and live `base_version`, which are in HANDOFF.md. A republish keeps the files it doesn't name, so after small changes send only `index.html` plus any new assets.
- **A real phone-browser link.** `bash tools/site-qa/deploy-phone.sh` stages only the page and its images, deploys a temporary Vercel preview and writes a QR code PNG to `.scratch/qr/`.
  - It needs the Vercel CLI (`npm install -g vercel`) and the `qrcode` Python package (`pip install qrcode`).
  - The preview sends `X-Robots-Tag: noindex`. It needs no login, lasts 60 minutes, and prints a claim link that keeps it permanently under a free Vercel account.
  - Send the QR to the founder with SendUserFile.
