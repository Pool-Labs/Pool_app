#!/usr/bin/env python3
"""Builds the canvas's running prototype (project/Prototype.dc.html on the Claude Design canvas) from the real site.

python3 site/tools/to_canvas.py [out.dc.html]

The real site in site/src is the one source: whatever is locked and built there shows on the canvas too.
What changes for the canvas format:
- photos point at the canvas's uploaded copies (/_blob/<id>, matched by checksum in canvas_blobs.json);
- fonts come from one Google Fonts link (the canvas allows no other font files here);
- the phone menu and the waitlist run through the canvas's own events and state instead of site.js;
- no <form>, no unquoted boolean attributes, and the hero is capped at a 16:10 (desktop) or 390 x 844 (phone) screen,
  so a tall canvas frame does not stretch it.
"""
import hashlib
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'src'
BLOBS = json.loads((ROOT / 'tools' / 'canvas_blobs.json').read_text())
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'dist-canvas' / 'Prototype.dc.html'

FONTS = ('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Titan+One&amp;'
         'family=Fraunces:opsz,wght,SOFT,WONK@9..144,900,0..100,0..1&amp;'
         'family=Figtree:wght@400;500;600;700;800&amp;display=swap">')

CANVAS_CSS = '''
body{margin:0;background:#A9E4FF}
/* a tall canvas frame must not stretch the hero: cap it at one screen */
.sc.sc{height:min(100vh,62.5vw)}
@media (max-width:759.98px){.sc.sc{height:min(100vh,216.4vw)}}
'''


def blob(name):
    sha = hashlib.sha256((ROOT / 'assets' / name).read_bytes()).hexdigest()[:16]
    if sha not in BLOBS:
        raise SystemExit(f'{name} is not uploaded to the canvas yet (sha {sha}): upload it and add it to canvas_blobs.json')
    return '/_blob/' + BLOBS[sha]


def css():
    text = (SRC / 'site.css').read_text() + '\n' + (SRC / 'site-extra.css').read_text()
    text = re.sub(r'@font-face\{[^}]*\}', '', text)
    if 'url(' in text:
        raise SystemExit('site CSS has a url(); map it to a /_blob/ id first')
    return text.strip() + '\n' + CANVAS_CSS.strip()


def markup():
    page = (SRC / 'page.html').read_text().strip()
    page = re.sub(r'src="assets/([^"]+)"', lambda m: f'src="{blob(m.group(1))}"', page)

    # the menu button and its panel, driven by state
    old_btn = '<button class="mb" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu">'
    assert old_btn in page
    page = page.replace(old_btn, '<button class="mb" type="button" aria-label="Menu" aria-expanded="{{menuExp}}" aria-controls="menu" onClick="{{toggleMenu}}">')
    old_menu = '<div class="menu" id="menu" hidden><a href="#how">How it works</a><a href="#join">Join the waitlist</a></div>'
    assert old_menu in page
    page = page.replace(old_menu, '<sc-if value="{{menuOpen}}" hint-placeholder-val="{{ false }}"><div class="menu" id="menu">'
                        '<a href="#how" onClick="{{closeMenu}}">How it works</a><a href="#join" onClick="{{closeMenu}}">Join the waitlist</a></div></sc-if>')
    page = page.replace('<header class="nav">', '<header class="nav" onKeyDown="{{navKey}}">', 1)

    # the waitlist: a div with a field and a button (no <form> in a canvas artboard)
    m = re.search(r'<form class="join" id="waitlist" novalidate>.*?</form><p class="jmsg" id="wl-msg" role="status" aria-live="polite"></p>', page)
    assert m, 'waitlist markup changed'
    page = page.replace(m.group(0),
        '<div class="join" id="waitlist"><label class="vh" for="wl-email">Your email</label>'
        '<input id="wl-email" class="jin" type="email" name="email" autocomplete="email" placeholder="you@email.com" '
        'value="{{email}}" onChange="{{onEmail}}" onKeyDown="{{onKey}}">'
        '<button class="go" type="button" onClick="{{join}}">Join the waitlist</button></div>'
        '<p class="jmsg" id="wl-msg" role="status" aria-live="polite">{{msg}}</p>')

    for bad in (' hidden>', ' novalidate', ' required', '<form'):
        assert bad not in page, bad
    return page


SCRIPT = r'''
class Component extends DCLogic {
  componentDidMount() {
    var self = this;
    try { this._fx = LFX.start(document); } catch (e) {}
    try {
      this._mq = window.matchMedia('(max-width: 759.98px)');
      this._restart = function () {
        if (self._fx) self._fx.stop();
        Array.prototype.forEach.call(document.querySelectorAll('canvas.lfx'), function (c) { c.__lfx = 0; });
        try { self._fx = LFX.start(document); } catch (e) {}
      };
      if (this._mq.addEventListener) this._mq.addEventListener('change', this._restart);
    } catch (e) {}
  }
  componentWillUnmount() {
    try { if (this._mq && this._mq.removeEventListener) this._mq.removeEventListener('change', this._restart); } catch (e) {}
    if (this._fx) { this._fx.stop(); this._fx = null; }
  }
  join() {
    var v = ((this.state && this.state.email) || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      this.setState({ msg: 'Enter an email address, like you@email.com.' });
      try { document.getElementById('wl-email').focus(); } catch (e) {}
      return;
    }
    this.setState({ email: '', msg: 'Thanks! This preview doesn’t save sign-ups yet; the real list opens before launch.' });
  }
  renderVals() {
    var self = this, st = this.state || {};
    return {
      menuOpen: !!st.menu, menuExp: st.menu ? 'true' : 'false',
      toggleMenu: function () { self.setState({ menu: !st.menu }); },
      closeMenu: function () { self.setState({ menu: false }); },
      navKey: function (e) { if (e && e.key === 'Escape' && st.menu) self.setState({ menu: false }); },
      email: st.email || '', msg: st.msg || '',
      onEmail: function (e) { self.setState({ email: e && e.target ? e.target.value : '' }); },
      onKey: function (e) { if (e && e.key === 'Enter') { e.preventDefault(); self.join(); } },
      join: function () { self.join(); }
    };
  }
}
'''


def build():
    html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Pool, running prototype</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONTS}
<style>
{css()}
</style>
</helmet>
{markup()}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1440,"height":HEIGHT}}}}'>
{(SRC / 'lfx.js').read_text().strip()}
{SCRIPT.strip()}
</script>
</body>
</html>
'''
    OUT.parent.mkdir(parents=True, exist_ok=True)
    height = sys.argv[2] if len(sys.argv) > 2 else '3400'
    OUT.write_text(html.replace('HEIGHT', height))
    print('wrote', OUT, OUT.stat().st_size, 'bytes, frame height', height)


if __name__ == '__main__':
    build()
