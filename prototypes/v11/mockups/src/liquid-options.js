// Round 2 background options: subtle drips and liquid, all on pastel pink. Each is CSS plus a small layer
// (edges, blobs, caustics, ripples or drops) laid over the real v11 page. Nothing here ships on the site.
const base = `
main>section,.hero .stage,.focus.static{background:transparent!important}
body{background:var(--mk-ground,#FFD9EB)!important}
.faq details{background:rgba(255,255,255,.62)!important}
.drip .agent{background:rgba(255,255,255,.82)!important}
.why .facts li+li{border-top-color:rgba(23,43,71,.12)!important}
main>section{position:relative}
main>section:not(.hero)>*:not(.lq){position:relative;z-index:1}
.lq{position:absolute;pointer-events:none;z-index:0}
`;
const sec = (m) => Object.entries(m).map(([k, v]) => `${k}{background:${v}!important}`).join('\n');
// a soft run of pinks, one per section, so an edge between two sections has something to show
const PINKS = { '.hero .stage': '#FFC9E3', '.what': '#FFE6F1', '.how': '#FFE6F1', '.feats': '#FFD6EA', '.drip': '#FFC9E3', '.groups': '#FFE6F1', '.drops': '#FFD6EA', '.why': '#FFE6F1', '.faq': '#FFD6EA', '.wl': '#FFE6F1' };
module.exports = {
  A: { name: 'Drip edges', edge: 'drip', css: base + sec(PINKS) + `.drops .rackp{background:#FFB8DA!important}.wl .panel{background:#FFC9E3!important}` },
  B: { name: 'Water line', edge: 'wave', css: base + sec(PINKS) + `.drops .rackp{background:#FFB8DA!important}.wl .panel{background:#FFC9E3!important}` },
  C: { name: 'Pool light', layer: 'caustics', css: base + `
:root{--mk-ground:#FFD3E8}
.lq.caustic{inset:0;background:url(mockups/fx/caustics.png) 0 0/420px 420px;opacity:.42;mix-blend-mode:soft-light}
.drops .rackp{background:#FFB8DA!important}.wl .panel{background:#FFC9E3!important}` },
  D: { name: 'Slow liquid', layer: 'blobs', css: base + `
:root{--mk-ground:#FFDDEE}
.lq.blob{border-radius:50%;filter:blur(70px);opacity:.75}
.drops .rackp{background:#FFB8DA!important}.wl .panel{background:#FFC9E3!important}` },
  E: { name: 'Ripples', layer: 'ripples', css: base + `
:root{--mk-ground:#FFD9EB}
.drops .rackp{background:#FFB8DA!important}.wl .panel{background:#FFC9E3!important}` },
  F: { name: 'Falling drops', layer: 'drops', css: base + `
:root{--mk-ground:#FFDCEC}
.lq img{position:absolute;max-width:none}
.drops .rackp{background:#FFB8DA!important}.wl .panel{background:#FFC9E3!important}` },
  G: { name: 'Drip edges with pool light', edge: 'drip', layer: 'caustics', css: base + sec(PINKS) + `
.lq.caustic{inset:0;background:url(mockups/fx/caustics.png) 0 0/420px 420px;opacity:.32;mix-blend-mode:soft-light}
.drops .rackp{background:#FFB8DA!important}.wl .panel{background:#FFC9E3!important}` },
};
module.exports.PINKS = PINKS;
