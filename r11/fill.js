/* Pool app · Round 10 · "The pool fills" (Round 10 polish: a fuller pour, a bigger splash and rise, the face lands with a plop).
   Round 9 notes: : the landing's liquid (canvas 2D, no dependencies).
   Two flat layers: the pool's deep liquid up to level0, and the light layer (money on its way) up to a moving surface.
   loud:   a stream pours from the top centre with gravity, the surface (a spring chain) ripples and settles, the face drops in and floats.
   subtle: the light layer rises in 380 ms, the face fades in on the surface. calm: the final state at once.
   API: PoolFill.play(host, o) -> { stop(), surfaceY(xFrac) }. Draws only while moving, then sleeps. */
(function () {
  'use strict';
  var N = 56, K = 40, D = 6.5, S = 3200, STEP = 1 / 240;           /* nodes, pull to rest, damping, spread (wave speed) */
  var G = 6000, V0 = 900;                                          /* stream gravity and start speed, px/s */
  var POUR = 0.6, FACE_AT = 0.9, KF = 160, DF = 14, FLOAT = 8;     /* pour length (s), face start (s), face bob spring */
  var cur = null;

  function gauss(i, c, r) { var d = (i - c) / r; return Math.exp(-d * d); }
  function easeOutCubic(t) { t = Math.min(1, Math.max(0, t)); return 1 - Math.pow(1 - t, 3); }
  function smooth(t) { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); }

  function play(host, o) {
    o = o || {};
    if (cur) { cur.stop(); }
    var old = host.querySelector('canvas.pf'); if (old) { old.parentNode.removeChild(old); }
    var r = host.getBoundingClientRect(), W = r.width || host.clientWidth, H = r.height || host.clientHeight;
    var dpr = Math.min(3, window.devicePixelRatio || 1);
    var cv = document.createElement('canvas'); cv.className = 'pf';
    cv.style.cssText = 'position:absolute;inset:0;left:0;top:0;width:100%;height:100%;pointer-events:none';
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    host.insertBefore(cv, host.firstChild);
    var ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var mode = o.mode || 'loud', lv0 = o.level0 == null ? 0.45 : o.level0, band = o.band == null ? 0.12 : o.band;
    var deep = o.deep || '#A3101F', light = o.light || '#E98D97', delay = (o.delay == null ? 150 : o.delay) / 1000;
    var face = o.face || null, fx = o.faceX == null ? 0.3 : o.faceX, fs = face ? (face.offsetWidth || 56) : 56;
    var yDeep = H - lv0 * H, dx = W / (N - 1), cx = W / 2, ci = (N - 1) / 2;
    var h = new Float64Array(N), v = new Float64Array(N);
    var filled = mode === 'calm' ? 1 : 0, raf = 0, last = 0, t = 0, acc = 0, quiet = 0, done = false;
    var splashed = false, tSplash = 0, tailTop = null, tailHit = false;
    var fy = -fs - 20, fv = 0, fOff = FLOAT, fOv = 0, floating = false;

    function rest() { return H - (lv0 + filled * band) * H; }
    function surf(x) {                                             /* surface y at x px */
      var f = Math.min(N - 1, Math.max(0, x / dx)), i = Math.floor(f), j = Math.min(N - 1, i + 1), a = f - i;
      return rest() + h[i] * (1 - a) + h[j] * a;
    }
    function kick(xFrac, amt, rad) { var c = xFrac * (N - 1); for (var i = 0; i < N; i++) { v[i] += amt * gauss(i, c, rad); } }
    function streamW(y) { var sp = Math.sqrt(V0 * V0 + 2 * G * Math.max(0, y)); return 34 * Math.sqrt(V0 / sp); }
    function fall(s) { return V0 * s + 0.5 * G * s * s; }        /* distance fallen after s seconds */

    function placeFace(y, rot, op) {
      if (!face) { return; }
      face.style.transform = 'translate3d(' + (fx * W - fs / 2).toFixed(1) + 'px,' + (y - fs / 2).toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg)';
      if (op != null) { face.style.opacity = String(op); }
    }
    function slopeDeg() { var x = fx * W, a = surf(x - 10), b = surf(x + 10); return Math.max(-6, Math.min(6, Math.atan2(b - a, 20) * 180 / Math.PI)); }

    function step(dt) {
      var tp = t - delay;                                          /* time since the pour started */
      if (mode === 'loud' && tp >= 0) {
        var sc = surf(cx);
        if (!splashed && fall(tp) >= sc) { splashed = true; tSplash = tp; kick(0.5, 680, 2.4); if (o.onSplash) { o.onSplash(); } }
        if (tp >= POUR && tailTop === null) { tailTop = 0; }
        if (tailTop !== null && !tailHit) { tailTop = fall(tp - POUR); if (tailTop >= sc) { tailHit = true; } }
        if (splashed && !tailHit) {                                /* the stream lands: volume rises, the impact pushes the middle down */
          var rise = smooth((tp - tSplash) / POUR); filled = Math.max(filled, rise);
          var p = 760 * (1 + 0.6 * Math.sin(tp * 2 * Math.PI * 11));
          for (var i = 0; i < N; i++) { v[i] += p * gauss(i, ci, 1.8) * dt; }
        }
        if (tailHit) { filled += (1 - filled) * Math.min(1, dt * 10); }
      }
      for (var k = 0; k < N; k++) {
        var l = k > 0 ? h[k - 1] : h[k], rr = k < N - 1 ? h[k + 1] : h[k];
        v[k] += (-K * h[k] - D * v[k] + S * (l + rr - 2 * h[k])) * dt;
      }
      for (var m = 0; m < N; m++) { h[m] = Math.max(-18, Math.min(18, h[m] + v[m] * dt)); }
      if (face && mode === 'loud' && t >= FACE_AT) {
        var sy = surf(fx * W);
        if (!floating) {
          fv += G * 0.8 * dt; fy += fv * dt;
          if (fy >= sy + FLOAT) { floating = true; fOff = FLOAT; fOv = Math.min(fv * 0.06, 90); kick(fx, 420, 1.6); if (o.onFace) { o.onFace(); } }
        } else {
          fOv += (-KF * (fOff - FLOAT) - DF * fOv) * dt; fOff += fOv * dt; fy = sy + fOff;
        }
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      var ys = [], i;
      for (i = 0; i < N; i++) { ys[i] = rest() + h[i]; }
      ctx.fillStyle = light; ctx.beginPath(); ctx.moveTo(0, H);
      for (i = 0; i < N; i++) { ctx.lineTo(i * dx, ys[i]); }
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      ctx.fillStyle = deep; ctx.beginPath(); ctx.moveTo(0, H);       /* the deep layer never pokes above the surface */
      for (i = 0; i < N; i++) { ctx.lineTo(i * dx, Math.max(yDeep, ys[i])); }
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1; ctx.beginPath();
      for (i = 0; i < N; i++) { if (i) { ctx.lineTo(i * dx, ys[i] + 0.5); } else { ctx.moveTo(0, ys[0] + 0.5); } }
      ctx.stroke();
      var tp = t - delay;
      if (mode === 'loud' && tp >= 0 && !tailHit) {                  /* the stream: falls, thins, detaches at the top when the pour stops */
        var top = tailTop === null ? -4 : tailTop, bot = Math.min(fall(tp), surf(cx) + 2);
        if (bot > top + 1) {
          var L = [], R = [], y, n = Math.max(2, Math.ceil((bot - top) / 10));
          for (var j = 0; j <= n; j++) { y = top + (bot - top) * j / n; var w = streamW(y) / 2; L.push([cx - w, y]); R.push([cx + w, y]); }
          ctx.fillStyle = light; ctx.beginPath(); ctx.moveTo(L[0][0], L[0][1]);
          for (j = 1; j < L.length; j++) { ctx.lineTo(L[j][0], L[j][1]); }
          var wb = streamW(bot) / 2; ctx.arc(cx, bot, wb, Math.PI, 0, true);
          for (j = R.length - 1; j >= 0; j--) { ctx.lineTo(R[j][0], R[j][1]); }
          if (tailTop !== null) { ctx.arc(cx, top, streamW(top) / 2, 0, Math.PI, true); }
          ctx.closePath(); ctx.fill();
        }
      }
      if (face && mode === 'loud' && t >= FACE_AT) { placeFace(fy, floating ? slopeDeg() : 0, 1); }
    }

    function settle() {
      done = true; cancelAnimationFrame(raf); raf = 0;
      for (var i = 0; i < N; i++) { h[i] = 0; v[i] = 0; }
      filled = 1; draw();
      if (face) { placeFace(rest() + FLOAT, 0, 1); }
      if (o.onSettle) { o.onSettle(); }
    }

    function frame(now) {
      if (done) { return; }
      var dt = last ? Math.min(1 / 30, (now - last) / 1000) : 0; last = now;
      if (mode === 'subtle') {
        t += dt; var e = easeOutCubic((t - delay) / 0.38); filled = e;
        if (face) { placeFace(rest() + FLOAT, 0, easeOutCubic((t - delay) / 0.3)); }
        draw();
        if (t - delay >= 0.4) { settle(); return; }
        raf = requestAnimationFrame(frame); return;
      }
      acc += dt;
      while (acc >= STEP) { step(STEP); t += STEP; acc -= STEP; }
      draw();
      var calmNow = tailHit && (!face || (floating && Math.abs(fOff - FLOAT) < 0.3 && Math.abs(fOv) < 2));
      if (calmNow) {
        var mh = 0, mv = 0; for (var i = 0; i < N; i++) { mh = Math.max(mh, Math.abs(h[i])); mv = Math.max(mv, Math.abs(v[i])); }
        quiet = mh < 0.3 && mv < 6 ? quiet + dt : 0;
        if (quiet >= 0.5) { settle(); return; }
      }
      raf = requestAnimationFrame(frame);
    }

    if (face) { face.style.willChange = 'transform'; placeFace(mode === 'loud' ? fy : rest() + FLOAT, 0, mode === 'subtle' ? 0 : 1); }
    if (mode === 'calm') { settle(); } else { draw(); raf = requestAnimationFrame(frame); }

    cur = {
      stop: function () { done = true; cancelAnimationFrame(raf); raf = 0; if (cur === this) { cur = null; } },
      surfaceY: function (xFrac) { return surf((xFrac == null ? 0.5 : xFrac) * W); }
    };
    return cur;
  }

  window.PoolFill = { play: play };
})();
