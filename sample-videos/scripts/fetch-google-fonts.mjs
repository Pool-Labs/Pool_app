// Downloads the Google Fonts used by the videos (latin subset) into
// public/fonts/ using the font metadata shipped in @remotion/google-fonts,
// so renders don't depend on the browser reaching fonts.gstatic.com.
// Usage: node scripts/fetch-google-fonts.mjs
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const FONTS = [
  { module: "Montserrat", styles: { normal: ["600", "700", "800", "900"] } },
  { module: "PlayfairDisplay", styles: { normal: ["500", "700", "800"], italic: ["500", "700"] } },
  { module: "Manrope", styles: { normal: ["400", "600", "700", "800"] } },
  { module: "CormorantGaramond", styles: { normal: ["400", "500", "600", "700"], italic: ["400", "500", "600"] } },
  { module: "Jost", styles: { normal: ["300", "400", "500", "600"] } },
  { module: "Oswald", styles: { normal: ["500", "600", "700"] } },
  { module: "Inter", styles: { normal: ["400", "600", "700", "800", "900"] } },
  { module: "DMSerifDisplay", styles: { normal: ["400"] } },
  { module: "OldStandardTT", styles: { normal: ["400", "700"], italic: ["400"] } },
  { module: "Karla", styles: { normal: ["400", "600", "700", "800"] } },
];

const outDir = path.join(process.cwd(), "public", "fonts");
fs.mkdirSync(outDir, { recursive: true });
const manifest = [];

for (const f of FONTS) {
  const { getInfo } = await import(`@remotion/google-fonts/${f.module}`);
  const info = getInfo();
  for (const [style, weights] of Object.entries(f.styles)) {
    for (const weight of weights) {
      const url = info.fonts[style]?.[weight]?.latin;
      if (!url) throw new Error(`No latin ${style} ${weight} for ${f.module}`);
      const file = `${f.module}-${path.basename(new URL(url).pathname)}`;
      const dest = path.join(outDir, file);
      if (!fs.existsSync(dest)) {
        execFileSync("curl", ["-sSfL", "-o", dest, url], { stdio: "inherit" });
      }
      manifest.push({ family: info.fontFamily, style, weight, file: `fonts/${file}` });
    }
  }
}

fs.writeFileSync(path.join(process.cwd(), "src", "font-manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(`Saved ${manifest.length} font faces to public/fonts`);
