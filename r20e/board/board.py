"""The design board for a round: python3 r20e/board/board.py OUT.dc.html HEIGHT
One question per panel: what it is, the screens (moving ones play, the grey dot is the finger), one QR that opens the same thing, the rating right under it."""
import sys, json, pathlib, html as H, qrcode
HERE = pathlib.Path(__file__).parent; B = json.loads((HERE / 'blobs.json').read_text()); OUT, HEIGHT = pathlib.Path(sys.argv[1]), int(sys.argv[2]); W = 1600
e = lambda t: H.escape(t, quote=True); TRY = 'https://pool-app-prototypes.vercel.app/try/?x='
CSS = """
body{margin:0;background:#CDEBFA}
a{color:#172B47}a:hover{color:#A3101F}
.bd{box-sizing:border-box;width:100%;min-height:100%;background:#CDEBFA;color:#172B47;font-family:Figtree,system-ui,sans-serif;font-size:20px;line-height:28px;padding:72px 64px 80px}
.bd *{box-sizing:border-box}
.bd p,.bd h1,.bd h2,.bd h3,.bd figure,.bd ol{margin:0;padding:0}
.bd-in{max-width:1472px;margin:0 auto;display:flex;flex-direction:column;gap:40px}
.bd h1,.bd h2{font-family:Fraunces,Georgia,serif;font-weight:900;font-variation-settings:"SOFT" 100,"WONK" 1;letter-spacing:-.02em}
.bd h1{font-size:72px;line-height:72px}
.bd h2{font-size:44px;line-height:48px;max-width:880px;text-wrap:balance}
.bd h3{font-size:28px;line-height:34px;font-weight:800}
.bd-top{display:flex;justify-content:space-between;align-items:flex-end;gap:48px;padding:0 8px}
.bd-top div{display:flex;flex-direction:column;gap:16px;max-width:900px}
.bd-lead{font-size:24px;line-height:34px}
.bd-count{flex:none;font-weight:700;font-size:24px;line-height:34px}
.bd-q{background:#F4FBFF;border-radius:40px;padding:48px;display:flex;flex-direction:column;gap:40px}
.bd-hd{display:flex;justify-content:space-between;gap:48px;align-items:flex-start}
.bd-ht{display:flex;flex-direction:column;gap:16px}
.bd-kind{font-weight:700;font-size:20px;line-height:28px}
.bd-kind b{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#172B47;color:#fff;font-size:22px;margin-right:12px;vertical-align:middle}
.bd-when{max-width:800px;font-size:20px;line-height:30px;color:#3D5069}
.bd-scan{flex:none;display:flex;gap:20px;align-items:center;background:#fff;border-radius:28px;padding:16px 24px 16px 16px}
.bd-scan svg{display:block;width:184px;height:184px;flex:none}
.bd-scan div{width:200px;display:flex;flex-direction:column;gap:8px}
.bd-scan p{font-size:16px;line-height:22px}
.bd-scan .bd-sh{font-weight:800;font-size:20px;line-height:26px}
.bd-scan a{font-size:16px;line-height:22px;font-weight:700}
.bd-three{display:grid;grid-template-columns:repeat(3,1fr);gap:32px}
.bd-opt{display:flex;flex-direction:column;gap:20px;align-items:center;text-align:center}
.bd-opt .bd-do{min-height:60px;font-size:20px;line-height:30px;max-width:360px}
.bd-ph{display:block;border-radius:44px;border:10px solid #172B47;background:#A9E4FF;overflow:hidden}
.bd-ph img{display:block;width:100%;height:auto}
.bd-cuts{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:100%}
.bd-cuts figure{display:flex;flex-direction:column;gap:8px}
.bd-cuts img{display:block;width:100%;height:150px;object-fit:cover;object-position:50% 52%;border-radius:16px}
.bd-cap{font-size:16px;line-height:22px;font-weight:600}
.bd-flow{display:grid;grid-template-columns:292px 1fr;gap:56px;align-items:start}
.bd-play{display:flex;flex-direction:column;gap:16px}
.bd-steps{display:grid;grid-template-columns:repeat(5,1fr);gap:20px;list-style:none}
.bd-steps li{display:flex;flex-direction:column;gap:14px}
.bd-steps img{display:block;width:100%;height:auto;border-radius:22px;box-shadow:0 0 0 1px rgba(23,43,71,.14)}
.bd-steps p{font-size:18px;line-height:25px}
.bd-steps b{display:block;font-weight:800}
.bd-two{display:grid;grid-template-columns:1fr 1fr;gap:48px}
.bd-side{display:grid;grid-template-columns:292px 1fr;gap:32px;align-items:center}
.bd-side div{display:flex;flex-direction:column;gap:14px}
.bd-say{font-family:Fraunces,Georgia,serif;font-weight:900;font-variation-settings:"SOFT" 100,"WONK" 1;font-size:32px;line-height:36px;letter-spacing:-.02em}
.bd-rate{background:#DDF4FF;border-radius:28px;padding:28px 32px;display:flex;flex-wrap:wrap;gap:20px 48px;align-items:flex-end}
.bd-nt{flex:1 1 340px}
.bd-f{display:flex;flex-direction:column;gap:12px}
.bd-f>p,.bd-f>label{font-weight:800;font-size:20px;line-height:28px}
.bd-b{display:flex;gap:8px;flex-wrap:nowrap}
.bd button{appearance:none;border:0;font-family:inherit;font-weight:700;font-size:20px;line-height:28px;color:#172B47;background:#fff;height:60px;min-width:60px;padding:0 24px;border-radius:30px;cursor:pointer;white-space:nowrap;box-shadow:inset 0 0 0 1.5px rgba(23,43,71,.2)}
.bd .bd-n button{min-width:52px;width:52px;padding:0}
.bd button:hover{background:#FFF3B8}
.bd button.on{background:#172B47;color:#fff;box-shadow:none}
.bd button:focus-visible,.bd input:focus-visible{outline:3px solid #D93042;outline-offset:3px}
.bd input{appearance:none;border:0;width:100%;height:60px;border-radius:20px;padding:0 20px;background:#fff;color:#172B47;font:500 20px/28px Figtree,system-ui,sans-serif;box-shadow:inset 0 0 0 1.5px rgba(23,43,71,.2)}
.bd input::placeholder{color:#5A6B82;opacity:1}
.bd-nt.bd-wide{flex-basis:100%}
.bd-end{background:#172B47;color:#fff;border-radius:40px;padding:40px 48px;display:flex;gap:48px;align-items:center;justify-content:space-between}
.bd-end div{display:flex;flex-direction:column;gap:12px;min-width:0}
.bd-end h2{font-size:36px;line-height:42px}
.bd-line{white-space:pre-wrap;font-size:20px;line-height:30px;user-select:all;overflow-wrap:anywhere}
.bd .bd-copy{flex:none;background:#FFD83A;height:72px;border-radius:36px;padding:0 40px;font-size:24px;box-shadow:none}
.bd .bd-copy:hover{background:#FFE36B}
@media (max-width:1420px){.bd{padding:48px 32px 56px}.bd-q{padding:36px 32px;gap:32px}.bd-flow{gap:36px}.bd-steps{gap:14px}.bd-steps p{font-size:16px;line-height:22px}.bd-two{gap:24px}.bd-side{gap:24px}}
@media (max-width:1060px){.bd{padding:28px 12px}.bd h1{font-size:44px;line-height:46px}.bd h2{font-size:30px;line-height:34px}.bd-top,.bd-hd,.bd-end{flex-direction:column;align-items:stretch;gap:20px}.bd-top{align-items:flex-start}.bd-q,.bd-end{padding:24px 16px;border-radius:28px}.bd-three,.bd-two,.bd-flow{grid-template-columns:1fr}.bd-steps{grid-template-columns:repeat(2,1fr);gap:20px 14px}.bd-side{grid-template-columns:1fr;justify-items:center;text-align:center}.bd-rate{padding:20px 16px}.bd-b{flex-wrap:wrap}.bd-ph{margin:0 auto}.bd-play{text-align:center}.bd-scan div{width:auto}.bd .bd-copy{width:100%}}
@media (max-width:600px){.bd-scan{padding:20px}.bd-scan svg,.bd-scan div p:nth-child(2){display:none}.bd-scan a{display:inline-flex;align-items:center;min-height:44px;font-size:18px}}
"""
def qr(x):
    q = qrcode.QRCode(border=2, error_correction=qrcode.constants.ERROR_CORRECT_M); q.add_data(TRY + x); q.make(fit=True); m = q.get_matrix(); n = len(m)
    return '<svg viewBox="0 0 %d %d" role="img" aria-label="QR code" shape-rendering="crispEdges"><rect x="0" y="0" width="%d" height="%d" fill="#FFFFFF"></rect><path d="%s" fill="#172B47"></path></svg>' % (n, n, n, n, ''.join('M%d,%dh1v1h-1z' % (c, r) for r, row in enumerate(m) for c, v in enumerate(row) if v))
def img(k, alt, w=585, h=1266): return '<img src="/_blob/%s" alt="%s" width="%d" height="%d">' % (B[k], e(alt), w, h)
def phone(k, alt, w=292): return '<div class="bd-ph" style="width: %dpx">%s</div>' % (w, img(k, alt))
def head(n, kind, q, when, x, scan): return ('<div class="bd-hd"><div class="bd-ht"><p class="bd-kind"><b>%d</b>%s</p><h2>%s</h2><p class="bd-when">%s</p></div><div class="bd-scan">%s<div><p class="bd-sh">Try it on your phone</p><p>%s</p><a href="%s" target="_blank" rel="noopener">Open it here instead</a></div></div></div>' % (n, kind, e(q), e(when), qr(x), e(scan), e(TRY + x)))
btn = lambda h, lab, aria='': '<button type="button" class="{{ %s.cls }}" aria-pressed="{{ %s.on }}" onClick="{{ %s.tap }}"%s>%s</button>' % (h, h, h, ' aria-label="%s"' % e(aria) if aria else '', e(lab))
def score(i, t): return '<div class="bd-f"><p>How good is it?</p><div class="bd-b bd-n" role="group" aria-label="Score">%s</div></div>' % ''.join(btn('%sn%d' % (i, k), str(k), '%d out of 10 for %s' % (k, t)) for k in range(1, 11))
def note(i, cls=''): return '<div class="bd-f bd-nt %s"><label for="nt-%s">Anything you’d change?</label><input id="nt-%s" type="text" placeholder="Type or dictate" value="{{ %snote }}" onChange="{{ %sonNote }}"></div>' % (cls, i, i, i, i)
def choice(i, t, opts): return '<div class="bd-f"><p>%s</p><div class="bd-b" role="group" aria-label="%s">%s</div></div>' % (e(t), e(t), ''.join(btn(i + 'c' + v, lab) for v, lab in opts))
OPT = [('pour', '1 Pour', 'Hold your finger down. Liquid pours out and fills the pool.', ('Hold down', 'Keep pouring', 'You get the logo')),
       ('drop', '2 Drop', 'Grab the bills and coins and throw them into the pool.', ('Money pops out', 'Throw it back in', 'You get the logo')),
       ('pump', '3 Pump', 'Tap again and again. Each tap blows the pool up a bit more.', ('It’s flat', 'Keep tapping', 'You get the logo'))]
q1 = '<section class="bd-q">' + head(1, 'Pick one', 'What should people play with while Pool loads?', 'When they see it: the first time Pool opens on a phone, if loading takes more than a second. The moment their Pools are ready, it stops and the Pools come up.', 'wait', 'Point your camera at the code. Pour, Drop and Pump are at the top of the screen. Tap Again to replay.') + \
  '<div class="bd-three">' + ''.join('<article class="bd-opt"><h3>%s</h3><p class="bd-do">%s</p>%s<div class="bd-cuts">%s</div></article>' % (e(t), e(d), phone(k, t + ', playing: ' + d), ''.join('<figure>%s<figcaption class="bd-cap">%s</figcaption></figure>' % (img('%s-%d' % (k, j + 1), c), e(c)) for j, c in enumerate(cs))) for k, t, d, cs in OPT) + '</div>' + \
  '<div class="bd-rate">' + choice('w', 'Which one?', [('1', '1 Pour'), ('2', '2 Drop'), ('3', '3 Pump'), ('0', 'None')]) + score('w', 'your pick') + note('w', 'bd-wide') + '</div></section>'
ST = [('They see the question', 'A new person opens Messages.'), ('They pick 3', 'From their phone’s contacts. Three is the most.'), ('The 3 drop onto the water', 'Then one button invites them all.'), ('Their phone’s own message', 'Nothing sends until they tap the arrow.'), ('Invited', 'Next, they can start a Pool together.')]
q2 = '<section class="bd-q">' + head(2, 'Yes or no', 'Should Pool ask a new person, “Who are your 3?”', 'When they see it: the first time they open Messages. This is your idea, in place of the ready-written messages you cut.', 'three', 'Point your camera at the code, then tap Choose from contacts. Names are examples, and nothing really sends.') + \
  '<div class="bd-flow"><div class="bd-play">' + phone('three', 'The whole thing, playing') + '<p class="bd-cap">The whole thing, playing</p></div><ol class="bd-steps">' + ''.join('<li>%s<p><b>%d. %s</b>%s</p></li>' % (img('three-%d' % (i + 1), a), i + 1, e(a), e(b)) for i, (a, b) in enumerate(ST)) + '</ol></div>' + \
  '<div class="bd-rate">' + choice('t', 'Ship it?', [('yes', 'Yes'), ('no', 'No')]) + score('t', 'Who are your 3?') + note('t') + '</div></section>'
q3 = '<section class="bd-q">' + head(3, 'Keep or cut', 'Do the new words make it clear Pool isn’t a photo app?', 'When they see it: the first time they open Moments. You picked these photos last round, as long as nobody takes Pool for a photo app. Only the words under “Moments” changed. Nothing moves here.', 'words', 'Point your camera at the code. New words and Old words are at the top of the screen.') + \
  '<div class="bd-two"><div class="bd-side">' + phone('words-old', 'The old words') + '<div><h3>Old words</h3><p class="bd-say">Which days do you want to keep?</p><p>Your Pools’ best days live here. Start with a few.</p></div></div><div class="bd-side">' + phone('words-new', 'The new words') + '<div><h3>New words</h3><p class="bd-say">Which days would you do again?</p><p>Choose photos. Start a Pool to pay for the next.</p></div></div></div>' + \
  '<div class="bd-rate">' + choice('k', 'The new words', [('keep', 'Keep'), ('cut', 'Cut')]) + note('k') + '</div></section>'
top = '<header class="bd-top"><div><h1>3 things to rate</h1><p class="bd-lead">Watch each one play here, then scan its code to try the same thing on your phone. Rate it right under the screens. A grey dot in a video is a finger.</p></div><p class="bd-count">{{ count }}</p></header>'
end = '<section class="bd-end"><div><h2>Done? Copy this and paste it in our chat</h2><p class="bd-line">{{ line }}</p></div><button type="button" class="bd-copy" onClick="{{ copy }}">{{ copyLabel }}</button></section>'
JS = """class Component extends DCLogic {
  componentDidMount() {
    try { var s = window.localStorage.getItem('pool-app-r20e'); if (s) { this.setState({ r: JSON.parse(s) }); } } catch (err) {}
  }
  renderVals() {
    var self = this, st = this.state || {}, r = st.r || {}, out = {};
    var put = function (k, v) {
      var n = Object.assign({}, r); n[k] = v; self.setState({ r: n, copied: false, copyFail: false });
      try { window.localStorage.setItem('pool-app-r20e', JSON.stringify(n)); } catch (err) {}
    };
    var one = function (hole, key, val) { var on = r[key] === val; out[hole] = { cls: on ? 'on' : 'off', on: on ? 'true' : 'false', tap: function () { put(key, on ? null : val); } }; };
    ['1', '2', '3', '0'].forEach(function (v) { one('wc' + v, 'wc', v); });
    ['yes', 'no'].forEach(function (v) { one('tc' + v, 'tc', v); });
    ['keep', 'cut'].forEach(function (v) { one('kc' + v, 'kc', v); });
    ['w', 't'].forEach(function (i) { for (var n = 1; n <= 10; n++) { one(i + 'n' + n, i + 'n', n); } });
    ['w', 't', 'k'].forEach(function (i) { out[i + 'note'] = r[i + 't'] || ''; out[i + 'onNote'] = function (ev) { put(i + 't', ev && ev.target ? ev.target.value : ''); }; });
    var say = function (i) { return (r[i + 'n'] ? ' ' + r[i + 'n'] : '') + (r[i + 't'] ? ' "' + String(r[i + 't']).replace(/"/g, "'") + '"' : ''); }, lines = [];
    var w = (r.wc === '0' ? ' none' : r.wc ? ' ' + r.wc + ' yes' : '') + say('w'), t = (r.tc ? ' ' + r.tc : '') + say('t'), k = (r.kc ? '=' + r.kc : '') + say('k');
    if (w) { lines.push('WAIT' + w); } if (t) { lines.push('THREE' + t); } if (k) { lines.push('KEEPCUT nextone' + k); }
    var n = (r.wc ? 1 : 0) + (r.tc ? 1 : 0) + (r.kc ? 1 : 0), text = lines.join('\\n');
    out.count = n + ' of 3 rated';
    out.line = text || 'Your ratings show up here as you tap.';
    out.copyLabel = st.copied ? 'Copied' : st.copyFail ? 'Select the text to copy' : 'Copy my ratings';
    out.copy = function () {
      if (!text) { return; } var fail = function () { self.setState({ copyFail: true, copied: false }); };
      try { navigator.clipboard.writeText(text).then(function () { self.setState({ copied: true, copyFail: false }); }, fail); } catch (err) { fail(); }
    };
    return out;
  }
}"""
page = ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>Round 20e: 3 things to rate</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n'
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&amp;family=Fraunces:opsz,wght,SOFT,WONK@9..144,400..900,0..100,0..1&amp;display=swap">\n<style>' + CSS + '</style>\n</helmet>\n'
  '<div class="bd"><div class="bd-in">' + top + q1 + q2 + q3 + end + '</div></div>\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props=\'{"$preview": {"width": %d, "height": %d}}\'>\n' % (W, HEIGHT) + JS + '\n</script>\n</body>\n</html>\n')
low = page.lower()
for w in ('crew', 'instant', ' split', ' owes', 'fronting', 'chasing', ' earn', 'interest', 'yield', 'fluz'): assert w not in low, w
OUT.write_text(page); print(OUT, len(page))
