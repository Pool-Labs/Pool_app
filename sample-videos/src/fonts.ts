import { loadFont } from "@remotion/fonts";
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";
import manifest from "./font-manifest.json";

// Google Fonts, self-hosted from public/fonts/. The files and the manifest are
// produced by `npm run fonts` (scripts/fetch-google-fonts.mjs), which reads the
// font metadata from @remotion/google-fonts. Loading from staticFile() keeps
// renders deterministic and offline.
const handle = delayRender("Loading fonts");
Promise.all(
  manifest.map((f) =>
    loadFont({
      family: f.family,
      url: staticFile(f.file),
      weight: f.weight,
      style: f.style,
    }),
  ),
)
  .then(() => continueRender(handle))
  .catch((err) => cancelRender(err));

export const montserrat = "Montserrat";
export const playfair = "Playfair Display";
export const manrope = "Manrope";
export const cormorant = "Cormorant Garamond";
export const jost = "Jost";
export const oswald = "Oswald";
export const inter = "Inter";
export const dmSerif = "DM Serif Display";
export const oldStandard = "Old Standard TT";
export const karla = "Karla";
