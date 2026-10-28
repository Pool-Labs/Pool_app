// Background options for the mockup board. Each is CSS laid over the real v11 page; E, G and H add the
// logo's coins and bills (fx), F adds the pool's rings. Nothing here ships on the site.
const clearAll = `
main>section,.hero .stage,.focus.static{background:transparent!important}
body{background:var(--mk-ground)!important}
.faq details{background:rgba(255,255,255,.62)!important}
.drip .agent{background:rgba(255,255,255,.78)!important}
.why .facts li+li{border-top-color:rgba(23,43,71,.12)!important}
`;
const sec = (m) => Object.entries(m).map(([k, v]) => `${k}{background:${v}!important}`).join('\n');
const fxCss = `
main>section{position:relative}
.bgfx{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}
.bgfx img{position:absolute;max-width:none}
main>section:not(.hero)>*:not(.bgfx){position:relative;z-index:1}
`;
// pastels one step stronger than v11's soft rainbow
const PASTEL = { '.hero .stage': '#FFB8DA', '.what': '#FFE38A', '.how': '#B8EB9C', '.feats': '#B5DCFA', '.drip': '#FFC6A6', '.crews': '#D2F28A', '.drops': '#FFE38A', '.why': '#B5DCFA', '.faq': '#FFD0E6', '.wl': '#B8EB9C' };
const coins = { blur: [4, 14], op: [.26, .5], n: 6 };
module.exports = {
  A: { name: 'Rainbow wash', css: clearAll + `
body{background:linear-gradient(180deg,#FFB8DA 0%,#FFC9B8 10%,#FFDF9A 22%,#F1EE94 32%,#CDF0A6 42%,#B4EBD2 52%,#B8DEFA 63%,#CCD3FA 73%,#F5C6E8 84%,#FFB8DA 100%)!important}
` },
  B: { name: 'Two-tone, alternating', css: clearAll + sec({
    '.hero .stage': '#FFB8DA', '.what': '#B5DCFA', '.how': '#FFB8DA', '.feats': '#B5DCFA', '.drip': '#FFB8DA', '.crews': '#B5DCFA', '.drops': '#FFB8DA', '.why': '#B5DCFA', '.faq': '#FFB8DA', '.wl': '#B5DCFA' }) + `
.drops .rackp{background:#B5DCFA!important}.wl .panel{background:#FFB8DA!important}
.drip{--soft:#FFF0F7}` },
  C: { name: 'Pastel blocks', css: clearAll + sec(PASTEL) + `
.drops .rackp{background:#FFB8DA!important}` },
  D: { name: 'Bold blocks in the logo’s colours', css: clearAll + sec({
    '.hero .stage': '#FF52B9', '.what': '#FFD83A', '.how': '#27BDF8', '.feats': '#C6F04D', '.drip': '#FFB8DA', '.crews': '#FFD83A', '.drops': '#27BDF8', '.why': '#C6F04D', '.faq': '#FFB8DA', '.wl': '#FFD83A' }) + `
:root{--field:#FFC9E3}
.drops .rackp{background:#FF52B9!important}.wl .panel{background:#FF52B9!important}
.how .ui .row.hi,.rc .badge{background:#FFD83A!important}
.crews .fine{color:var(--ink)!important}
` },
  E: { name: 'Coins and bills in the pool', fx: { ...coins, page: true }, css: clearAll + `
:root{--mk-ground:#B5DFF8}
.drops .rackp{background:#FFB8DA!important}
.bgfx.page{position:absolute;left:0;top:0;width:100%;overflow:hidden;pointer-events:none;z-index:0}
.bgfx img{position:absolute;max-width:none}
main,.foot{position:relative;z-index:1}
` },
  F: { name: '70s rings', rings: true, css: clearAll + fxCss + `
:root{--mk-ground:#FFE38A}
.bgfx svg{position:absolute}
.drops .rackp{background:#B5DCFA!important}
.wl .panel{background:#FFB8DA!important}
` },
  G: { name: 'Pastel blocks with coins', fx: coins, css: clearAll + sec(PASTEL) + fxCss + `
.drops .rackp{background:#FFB8DA!important}
` },
  H: { name: 'Pastels, bold accents and coins', fx: coins, css: clearAll + sec({
    '.hero .stage': '#FF52B9', '.what': '#FFE38A', '.how': '#B5DCFA', '.feats': '#B8EB9C', '.drip': '#C6F04D', '.crews': '#FFC6A6', '.drops': '#FFE38A', '.why': '#B5DCFA', '.faq': '#FFD0E6', '.wl': '#FF52B9' }) + fxCss + `
.drops .rackp{background:#27BDF8!important}.wl .panel{background:#FFE38A!important}
` },
};
