// Background options for the mockup board. Each is CSS (and for some, a bit of JS) laid over the real v11 page.
const clearAll = `
main>section,.hero .stage,.focus.static{background:transparent!important}
body{background:var(--mk-ground)!important}
.faq details{background:rgba(255,255,255,.62)!important}
.why .facts li+li{border-top-color:rgba(23,43,71,.12)!important}
.rbar{display:none!important}
`;
const sec = (m) => Object.entries(m).map(([k, v]) => `${k}{background:${v}!important}`).join('\n');
module.exports = {
  A: { name: 'Rainbow wash', css: clearAll + `
body{background:linear-gradient(180deg,#FFC9E3 0%,#FFD3C6 10%,#FFE6AE 22%,#F4F2A8 32%,#D9F3B9 42%,#C3EEDC 52%,#C6E6FB 63%,#D9DDFB 73%,#F7D3EE 84%,#FFC9E3 100%)!important}
.drip .agent{background:#fff}
` },
  B: { name: 'Two-tone, alternating', css: clearAll + sec({
    '.hero .stage': '#FFC9E3', '.what': '#CFE8FB', '.how': '#FFC9E3', '.feats': '#CFE8FB', '.drip': '#FFC9E3', '.crews': '#CFE8FB', '.drops': '#FFC9E3', '.why': '#CFE8FB', '.faq': '#FFC9E3', '.wl': '#CFE8FB' }) + `
.drops .rackp{background:#CFE8FB!important}.wl .panel{background:#FFC9E3!important}
.drip{--soft:#FFF0F7}` },
  C: { name: 'Pastel blocks, one hue per section', css: clearAll + sec({
    '.hero .stage': '#FFC9E3', '.what': '#FFE9A8', '.how': '#C8EEB0', '.feats': '#C9E6FB', '.drip': '#FFD5BD', '.crews': '#DDF5A6', '.drops': '#FFE9A8', '.why': '#C9E6FB', '.faq': '#FFE0EF', '.wl': '#C8EEB0' }) + `
.drops .rackp{background:#FFC9E3!important}` },
  D: { name: 'Bold blocks in the logo’s colours', css: clearAll + sec({
    '.hero .stage': '#FF52B9', '.what': '#FFD83A', '.how': '#27BDF8', '.feats': '#FFF1F8', '.drip': '#C6F04D', '.crews': '#FF52B9', '.drops': '#FFD83A', '.why': '#27BDF8', '.faq': '#C6F04D', '.wl': '#FFD83A' }) + `
:root{--field:#FFC9E3}
.drops .rackp{background:#27BDF8!important}.wl .panel{background:#FF52B9!important}
.feats{background:#FFF1F8!important}
.how .ui .row.hi,.rc .badge{background:#FFD83A!important}
` },
  E: { name: 'Coins and bills in the pool', fx: { blur: [4, 18], op: [.32, .6], n: 7 }, css: clearAll + `
:root{--mk-ground:#BFE6FB}
.drops .rackp{background:#FFC9E3!important}
.bgfx.page{position:absolute;left:0;top:0;width:100%;overflow:hidden;pointer-events:none;z-index:0}
.bgfx img{position:absolute;max-width:none}
main,.foot{position:relative;z-index:1}
` },
  G: { name: 'Pastel blocks with coins drifting through', fx: { blur: [4, 18], op: [.32, .6], n: 6, per: true }, css: clearAll + sec({
    '.hero .stage': '#FFC9E3', '.what': '#FFE9A8', '.how': '#C8EEB0', '.feats': '#C9E6FB', '.drip': '#FFD5BD', '.crews': '#DDF5A6', '.drops': '#FFE9A8', '.why': '#C9E6FB', '.faq': '#FFE0EF', '.wl': '#C8EEB0' }) + `
main>section{position:relative}
.drops .rackp{background:#FFC9E3!important}
.bgfx{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}
.bgfx img{position:absolute;max-width:none}
main>section:not(.hero)>*:not(.bgfx){position:relative;z-index:1}
` },
  F: { name: '70s rings from the logo', rings: true, css: clearAll + `
:root{--mk-ground:#FFE6F2}
.bgfx{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}
.bgfx svg{position:absolute}
main>section{position:relative}
main>section:not(.hero)>*:not(.bgfx){position:relative;z-index:1}
.drops .rackp{background:#D7EEFF!important}
.wl .panel{background:#FFC9E3!important}
` },
};
