/* LDOrbit — "مدارها": a focus-and-context orbit view for the mind map data.
   The selected concept sits in the core, its sub-concepts orbit around it.
   Tap an orbiting bubble to dive in (animated), tap the core to go up. Pure HTML/CSS + a little JS.
   Usage: LDOrbit.mount(el, {DATA, top, start, onClose, norm}) -> {destroy, goto(node)} */
(function (G) {
  'use strict';
  var PAL = ['#e8590c', '#2f9e44', '#1971c2', '#9c36b5', '#e03131', '#0c8599', '#d9480f', '#5f3dc4', '#c2255c', '#2b8a3e', '#1864ab', '#a61e4d'];
  var KIND = { ex: ['🧪', 'مثال'], tip: ['💡', 'نکته'], book: ['📖', 'ارجاع'], cue: ['🔑', 'کلید'] };
  var fa = function (n) { return String(n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function css() {
    if (document.getElementById('ldorb-css')) return;
    var s = document.createElement('style'); s.id = 'ldorb-css';
    s.textContent = [
      '.orb{display:none;flex-direction:column;--oc:var(--mm-acc,#0a6f8a)}',
      '.ldmm.orbit .orb{display:flex}',
      '.ldmm.orbit .mm-bar input[type=search]{display:none}',
      '.ldmm.orbit .mm-stage,.ldmm.orbit .mm-rels,.ldmm.orbit .mm-r2,.ldmm.orbit .mm-ses{display:none!important}',
      '.orb-top{display:flex;gap:6px;align-items:center;padding:8px 10px;border-bottom:1px solid var(--mm-line)}',
      '.orb-crumbs{flex:1;display:flex;gap:4px;align-items:center;overflow-x:auto;scrollbar-width:none;min-width:0}',
      '.orb-crumbs::-webkit-scrollbar{display:none}',
      '.orb-crumbs button{flex:none;font-size:12px;padding:3px 11px;max-width:170px;overflow:hidden;text-overflow:ellipsis}',
      '.orb-crumbs i{font-style:normal;opacity:.45;flex:none}',
      '.orb-crumbs button.cur{background:var(--oc);color:#fff;border-color:var(--oc)}',
      '.orb-top .sr{position:relative;flex:0 1 190px;min-width:110px}',
      '.orb-top .sr input{width:100%;font:inherit;font-size:12.5px;padding:5px 13px;border-radius:99px;border:1px solid var(--mm-line);background:var(--card-s,#f3f0ff);color:inherit;outline:none}',
      '.orb-sug{position:absolute;top:110%;inset-inline:0;z-index:6;background:var(--mm-bg);border:1px solid var(--mm-line);border-radius:14px;box-shadow:0 16px 36px -14px #000a;overflow:hidden;display:none}',
      '.orb-sug.on{display:block}',
      '.orb-sug button{display:block;width:100%;text-align:start;border:0;border-radius:0;white-space:normal;font-size:12.5px;padding:7px 12px;line-height:1.6}',
      '.orb-sug button:hover{background:color-mix(in srgb,var(--oc) 12%,transparent);transform:none}',
      '.orb-st{position:relative;height:min(68vh,600px);min-height:430px;overflow:hidden;background:radial-gradient(circle at 50% 50%,color-mix(in srgb,var(--oc) 13%,transparent),transparent 62%),radial-gradient(color-mix(in srgb,var(--mm-ink) 12%,transparent) 1px,transparent 1.3px);background-size:auto,24px 24px}',
      '.orb-sc{position:absolute;inset:0;transition:transform .32s cubic-bezier(.3,.7,.2,1),opacity .28s}',
      '.orb-sc.out{transform:scale(1.28);opacity:0}',
      '.orb-sc.inn{transform:scale(.8);opacity:0}',
      '.orb-sc.up.out{transform:scale(.78)}.orb-sc.up.inn{transform:scale(1.25)}',
      '.orb-ring{position:absolute;left:50%;top:50%;width:0;height:0;animation:orbspin 120s linear infinite}',
      '.orb-ring.r2{animation-duration:160s;animation-direction:reverse}',
      '.orb-st:hover .orb-ring,.orb.paused .orb-ring,.orb.paused .orb-in{animation-play-state:paused}',
      '.orb-st:hover .orb-in{animation-play-state:paused}',
      '@keyframes orbspin{to{transform:rotate(360deg)}}',
      '@keyframes orbpop{from{transform:scale(0);opacity:0}to{transform:scale(1);opacity:1}}',
      '@keyframes orbpulse{50%{box-shadow:0 0 0 9px color-mix(in srgb,var(--bc) 0%,transparent),0 10px 24px -8px var(--bc)}}',
      '.orb-sp{position:absolute;left:0;top:0;height:2px;transform-origin:0 50%;background:linear-gradient(90deg,transparent,var(--bc));opacity:.5;transform:scaleX(0);animation:orbgrow .6s .1s forwards}',
      '@keyframes orbgrow{to{transform:var(--rot) scaleX(1)}}',
      '.ldmm button.orb-ob{position:absolute;display:block;padding:0;border:0;background:none;white-space:normal;color:inherit;border-radius:50%;cursor:pointer;animation:orbpop .5s cubic-bezier(.3,1.5,.5,1) both}',
      '.ldmm button.orb-ob:hover{z-index:4;transform:none}',
      '.orb-in{width:100%;height:100%;border-radius:50%;display:grid;place-items:center;text-align:center;padding:6px;color:#fff;font-weight:700;line-height:1.45;background:radial-gradient(circle at 30% 25%,color-mix(in srgb,var(--bc) 70%,#fff),var(--bc) 62%);box-shadow:0 10px 22px -10px var(--bc);animation:orbspin 120s linear infinite reverse;transition:transform .25s,box-shadow .25s;position:relative;overflow:visible}',
      '.orb-ring.r2 .orb-in{animation-direction:normal;animation-duration:160s}',
      '.orb-ob:hover .orb-in,.orb-ob:focus-visible .orb-in,.orb-ob.sel .orb-in{box-shadow:0 0 0 4px var(--mm-bg),0 0 0 7px var(--bc),0 16px 30px -10px var(--bc)}',
      '.orb-ob:hover .orb-in{transform:scale(1.12)}',
      '.orb-ob.leaf .orb-in{background:color-mix(in srgb,var(--bc) 14%,var(--mm-bg));color:var(--mm-ink);border:2px dashed var(--bc);box-shadow:none;font-weight:600}',
      '.orb-t{display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word}',
      '.orb-n{position:absolute;top:-4px;inset-inline-end:-4px;min-width:21px;height:21px;border-radius:99px;background:var(--mm-bg);color:var(--mm-ink);border:2px solid var(--bc);font-size:11px;font-weight:900;display:grid;place-items:center;padding:0 4px;line-height:1}',
      '.orb-ic{position:absolute;top:-6px;inset-inline-end:-4px;font-size:15px}',
      '.ldmm button.orb-core{white-space:normal;position:absolute;left:50%;top:50%;border-radius:50%;display:grid;place-items:center;text-align:center;color:#fff;padding:14px;cursor:pointer;border:0;font-weight:800;background:radial-gradient(circle at 30% 25%,color-mix(in srgb,var(--bc) 60%,#fff),var(--bc) 65%);box-shadow:0 0 0 8px color-mix(in srgb,var(--bc) 18%,transparent),0 0 0 18px color-mix(in srgb,var(--bc) 8%,transparent),0 24px 50px -16px var(--bc);animation:orbpop .5s cubic-bezier(.3,1.4,.5,1) both;z-index:3}',
      '.orb-core small{display:block;font-weight:600;font-size:11px;opacity:.85;margin-top:3px}',
      '.ldmm button.orb-core.leafc{background:var(--mm-bg);color:var(--mm-ink);border:3px solid var(--bc);cursor:default}',
      '.ldmm button.orb-core:hover{transform:none}.ldmm button.orb-core:not(.leafc):hover{filter:brightness(1.08);color:#fff}',
      '.orb-bar{position:absolute;bottom:8px;inset-inline:0;display:flex;justify-content:center;gap:6px;z-index:4;pointer-events:none}',
      '.orb-bar button{pointer-events:auto;font-size:12px;padding:3px 12px;background:var(--mm-bg)}',
      '.orb-pn{border-top:1px solid var(--mm-line);padding:12px 14px;font-size:14px;line-height:1.95;max-height:230px;overflow:auto;background:color-mix(in srgb,var(--mm-bg) 96%,var(--oc))}',
      '.orb-pn h4{margin:0 0 4px;font-size:15px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}',
      '.orb-pn .rl{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}',
      '.orb-pn .rl button{white-space:normal;text-align:start;font-size:12.5px;border-radius:14px;padding:4px 12px;border-color:var(--c);line-height:1.6}',
      '.orb-pn .rl button b{color:var(--c)}',
      '.orb-pn .go{background:var(--oc);color:#fff;border-color:var(--oc)}',
      '@keyframes orbfloat{50%{translate:0 -6px}}',
      '@keyframes orbfade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
      '@keyframes orbdrift{to{background-position:0 0,48px 24px}}',
      '@keyframes orbring{from{transform:scale(1);opacity:.55}to{transform:scale(1.75);opacity:0}}',
      '.orb-st{animation:orbdrift 14s linear infinite}',
      '.ldmm button.orb-ob{animation:orbpop .5s cubic-bezier(.3,1.5,.5,1) both,orbfloat 5.5s ease-in-out infinite;animation-delay:var(--d,0ms),calc(var(--d,0ms) + 500ms)}',
      '.ldmm button.orb-core:before{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid var(--bc);animation:orbring 2.8s ease-out infinite;pointer-events:none}',
      '.orb-pn>*{animation:orbfade .35s both}',
      '.orb-fly{position:absolute;z-index:8;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:800;text-align:center;padding:8px;font-size:13px;background:radial-gradient(circle at 30% 25%,color-mix(in srgb,var(--bc) 60%,#fff),var(--bc) 65%);box-shadow:0 0 0 8px color-mix(in srgb,var(--bc) 20%,transparent),0 24px 50px -16px var(--bc);pointer-events:none;transform-origin:50% 50%}',
      '.orb-sc.dive.out{transform:none;opacity:0}',
      '@media(max-width:700px){.orb-st{min-height:480px;height:62vh}.orb-top .sr{flex-basis:120px}}',
      '@media(prefers-reduced-motion:reduce){.orb-ring,.orb-in{animation:none!important}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function mount(host, o) {
    css();
    var DATA = o.DATA, TOP = o.top || DATA.root, norm = o.norm || function (s) { return String(s).toLowerCase(); };
    var root = document.createElement('div'); root.className = 'orb';
    root.innerHTML = '<div class="orb-top"><button type="button" data-a="x" title="بازگشت به نقشهٔ درختی">✕ نقشه</button><div class="orb-crumbs"></div>' +
      '<div class="sr"><input type="search" placeholder="جستجو…" aria-label="جستجو در مدارها"><div class="orb-sug"></div></div></div>' +
      '<div class="orb-st"><div class="orb-sc"></div><div class="orb-bar"><button type="button" data-a="spin">⏸ توقف چرخش</button><button type="button" data-a="rnd">🎲 مفهوم تصادفی</button></div></div>' +
      '<div class="orb-pn"></div>';
    host.appendChild(root);
    var $ = function (q) { return root.querySelector(q); };
    var sc = $('.orb-sc'), st = $('.orb-st'), pn = $('.orb-pn'), cr = $('.orb-crumbs'), inp = $('.sr input'), sug = $('.orb-sug');
    var C = null, sel = null, busy = false;

    function chain(n) { var a = []; while (n) { a.unshift(n); if (n === TOP) break; n = n._p; } return a; }
    function colorFor(n, i) {
      if (n.col) return n.col;
      var ch = chain(n);
      if (ch.length <= 1) return PAL[i % PAL.length];
      var b = ch[1]; if (b.col) return b.col;
      var idx = TOP.c.indexOf(b); return PAL[(idx < 0 ? 0 : idx) % PAL.length];
    }
    function branchColor(n) { var ch = chain(n); if (ch.length <= 1) return TOP.col || '#6a4c93'; var b = ch[1]; return b.col || PAL[Math.max(0, TOP.c.indexOf(b)) % PAL.length]; }
    function short(t, m) { t = String(t).replace(/^[۰-۹0-9]+\.\s*/, ''); return t.length > m ? t.slice(0, m - 1) + '…' : t; }

    function crumbs() {
      var ch = chain(C), h = '';
      ch.forEach(function (n, i) {
        if (i) h += '<i>‹</i>';
        h += '<button type="button" data-k="' + n._k + '" class="' + (n === C ? 'cur' : '') + '" title="' + esc(n.t) + '">' + esc(short(n.t, 26)) + '</button>';
      });
      cr.innerHTML = h; var cur = cr.querySelector('.cur'); if (cur) cr.scrollLeft = -9999 * 0 + (cur.offsetLeft - cr.clientWidth / 2);
    }

    function relsOf(n) {
      if (!n || !n.id) return [];
      var out = [];
      DATA.links.forEach(function (l) {
        var other = l.a === n.id ? DATA.byId[l.b] : l.b === n.id ? DATA.byId[l.a] : null;
        if (other) out.push({ l: l, n: other });
      });
      return out;
    }
    function panel(n) {
      var kids = (n.c || []).length, h = '<h4>' + (n.k ? KIND[n.k][0] + ' ' : '') + esc(n.t) + '</h4>';
      if (n.k) h += '<small style="opacity:.7">' + KIND[n.k][1] + '</small>';
      if (kids) h += '<div style="opacity:.75;font-size:12.5px">' + fa(kids) + ' زیرمفهوم' + (n === C ? ' — روی حباب‌ها بزنید' : '') + '</div>';
      var rs = relsOf(n);
      if (rs.length) {
        h += '<div class="rl">';
        rs.forEach(function (r) { var c = DATA.rel[r.l.type] || '#666'; h += '<button type="button" style="--c:' + c + '" data-go="' + r.n._k + '" title="' + esc(r.l.desc || '') + '"><b>' + esc(r.l.type) + ':</b> ' + esc(short(r.n.t, 60)) + '</button>'; });
        h += '</div>';
      }
      if (n !== C && kids) h += '<div class="rl"><button type="button" class="go" data-go="' + n._k + '">ورود به این مفهوم ⤵</button></div>';
      pn.innerHTML = h;
    }

    function render(dir) {
      var kids = C.c || [], W = st.clientWidth, H = st.clientHeight, n = kids.length;
      var base = Math.min(W, H) / 2, R = base - Math.max(60, Math.min(W, H) * .15);
      var two = n > 9, nin = two ? Math.floor(n / 2) : n, nout = two ? n - nin : 0;
      var Rin = two ? R * .6 : R, Rc = Math.min(R * (two ? .36 : .5), 92);
      var arc = 2 * Math.PI * Rin / Math.max(1, nin), r = Math.min(60, arc * .43, (Rin - Rc - 8) * .98);
      if (two) { var arc2 = 2 * Math.PI * R / Math.max(1, nout); r = Math.min(r, arc2 * .45, (R - Rin) * .95); }
      r = Math.max(24, r);
      var col = branchColor(C), h = '';
      var ringOf = function (list, rad, off, cls) {
        var s = '<div class="orb-ring ' + cls + '" style="--bc:' + col + '">';
        list.forEach(function (c, j) {
          var a = off + (2 * Math.PI * j / list.length), x = Math.cos(a) * rad, y = Math.sin(a) * rad, cc = colorFor(c, kids.indexOf(c)), leaf = !(c.c && c.c.length), fs = r >= 50 ? 13 : r >= 38 ? 12 : 11;
          var lines = Math.max(2, Math.floor(r * 1.55 / (fs * 1.45)));
          s += '<div class="orb-sp" style="--bc:' + cc + ';--rot:rotate(' + a + 'rad);width:' + rad + 'px;transform:rotate(' + a + 'rad) scaleX(0)"></div>';
          s += '<button type="button" class="orb-ob ' + (leaf ? 'leaf' : '') + '" data-k="' + c._k + '" style="--bc:' + cc + ';left:' + (x - r).toFixed(1) + 'px;top:' + (y - r).toFixed(1) + 'px;width:' + 2 * r + 'px;height:' + 2 * r + 'px;--d:' + (kids.indexOf(c) * 38) + 'ms" title="' + esc(c.t) + '">' +
            '<span class="orb-in"><span class="orb-t" style="font-size:' + fs + 'px;-webkit-line-clamp:' + lines + '">' + esc(short(c.t, 70)) + '</span></span>' +
            (c.k ? '<span class="orb-ic">' + KIND[c.k][0] + '</span>' : (c.c && c.c.length ? '<span class="orb-n">' + fa(c.c.length) + '</span>' : '')) + '</button>';
        });
        return s + '</div>';
      };
      var kin = kids.filter(function (_, i) { return !two || i % 2 === 0; }), kout = kids.filter(function (_, i) { return two && i % 2 === 1; });
      if (two) { nin = kin.length; nout = kout.length; }
      var a0 = -Math.PI / 2;
      if (kids.length) { h += ringOf(kin, Rin, a0, 'r1'); if (two) h += ringOf(kout, R, a0 + Math.PI / Math.max(1, kout.length), 'r2'); }
      var isLeafCore = !kids.length, fsC = Rc > 70 ? 15 : 13, linesC = Math.floor(Rc * 1.5 / (fsC * 1.5));
      var cr2 = isLeafCore ? Math.min(base - 24, 130) : Rc;
      h += '<button type="button" class="orb-core ' + (isLeafCore ? 'leafc' : '') + '" data-a="up" style="--bc:' + col + ';width:' + 2 * cr2 + 'px;height:' + 2 * cr2 + 'px;margin:' + (-cr2) + 'px 0 0 ' + (-cr2) + 'px" title="' + (C === TOP ? '' : 'بازگشت یک سطح') + '"><span><span class="orb-t" style="font-size:' + (isLeafCore ? 14 : fsC) + 'px;-webkit-line-clamp:' + (isLeafCore ? 6 : linesC) + '">' + esc(short(C.t, 90)) + '</span>' +
        (C !== TOP ? '<small>⤴ بالا</small>' : '<small>' + fa(kids.length) + ' شاخه</small>') + '</span></button>';
      sc.innerHTML = h;
      sc.className = 'orb-sc';
      crumbs(); sel = C; panel(C);
    }

    function fly(b, n) {
      if (reduce || !b.animate) return;
      var sr = st.getBoundingClientRect(), br = b.getBoundingClientRect(), core = sc.querySelector('.orb-core'), cr0 = core.getBoundingClientRect();
      var el = document.createElement('div'); el.className = 'orb-fly';
      el.style.cssText = '--bc:' + b.style.getPropertyValue('--bc') + ';left:' + (br.left - sr.left) + 'px;top:' + (br.top - sr.top) + 'px;width:' + br.width + 'px;height:' + br.height + 'px';
      el.textContent = short(n.t, 40); st.appendChild(el);
      var dx = (sr.width / 2) - (br.left - sr.left) - br.width / 2, dy = (sr.height / 2) - (br.top - sr.top) - br.height / 2, k = cr0.width / br.width;
      var an = el.animate([{ transform: 'none' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + k * 1.02 + ')' }], { duration: 420, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' });
      an.onfinish = function () { setTimeout(function () { el.remove(); }, 120); };
    }    function go(n, up, dive) {
      if (!n || busy) return;
      if (!(n.c && n.c.length)) { C ? 0 : 0; }
      var target = n;
      if (!(n.c && n.c.length) && n._p) { target = n._p; }
      if (target === C && target !== n) { select(n); return; }
      busy = true;
      var d = up ? ' up' : '';
      if (!C || reduce) { C = target; render(); busy = false; if (target !== n) select(n); return; }
      sc.className = 'orb-sc out' + d + (dive ? ' dive' : '');
      setTimeout(function () {
        C = target; sc.className = 'orb-sc inn' + d; render();
        sc.className = 'orb-sc inn' + d; void sc.offsetWidth; sc.className = 'orb-sc' + d;
        busy = false; if (target !== n) select(n);
      }, dive ? 380 : 240);
    }
    function select(n) {
      sel = n; panel(n);
      sc.querySelectorAll('.orb-ob').forEach(function (b) { b.classList.toggle('sel', b.dataset.k === n._k); });
    }

    root.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
      if (b.dataset.a === 'x') { o.onClose && o.onClose(); return; }
      if (b.dataset.a === 'spin') { var p = root.classList.toggle('paused'); b.textContent = p ? '▶ چرخش' : '⏸ توقف چرخش'; return; }
      if (b.dataset.a === 'rnd') { var all = []; (function w(x) { (x.c || []).forEach(function (c) { all.push(c); w(c); }); })(TOP); go(all[Math.floor(Math.random() * all.length)]); return; }
      if (b.dataset.a === 'up') { if (C !== TOP && C._p) go(C._p, true); return; }
      if (b.dataset.go) { go(DATA.byKey[b.dataset.go]); return; }
      if (b.closest('.orb-sug')) { sug.classList.remove('on'); inp.value = ''; go(DATA.byKey[b.dataset.k]); return; }
      if (b.closest('.orb-crumbs')) { var t = DATA.byKey[b.dataset.k]; if (t !== C) go(t, true); return; }
      if (b.classList.contains('orb-ob')) {
        var n = DATA.byKey[b.dataset.k];
        if (n.c && n.c.length) { fly(b, n); go(n, false, true); } else select(n);
      }
    });
    root.addEventListener('mouseover', function (e) { var b = e.target.closest('.orb-ob'); if (b && !busy) { var n = DATA.byKey[b.dataset.k]; if (n !== sel) { sel = n; panel(n); } } });
    var qt = 0;
    inp.addEventListener('input', function () {
      clearTimeout(qt); qt = setTimeout(function () {
        var q = norm(inp.value); if (!q) { sug.classList.remove('on'); return; }
        var res = []; (function w(x) { if (res.length >= 8) return; (x.c || []).forEach(function (c) { if (res.length < 8 && c._n && c._n.indexOf(q) >= 0) res.push(c); w(c); }); })(TOP);
        sug.innerHTML = res.length ? res.map(function (c) { return '<button type="button" data-k="' + c._k + '">' + esc(short(c.t, 70)) + '</button>'; }).join('') : '<button type="button" disabled>موردی پیدا نشد</button>';
        sug.classList.add('on');
      }, 120);
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.sr')) sug.classList.remove('on'); });
    var ro = window.ResizeObserver ? new ResizeObserver(function () { if (C && root.offsetParent && !busy) render(); }) : null;
    if (ro) ro.observe(st);
    C = null; var start = o.start || TOP;
    function open(n) { var t = n || start; var target = (t.c && t.c.length) ? t : (t._p || t); C = null; go(target); if (target !== t) setTimeout(function () { select(t); }, 300); }
    return { el: root, open: open, destroy: function () { if (ro) ro.disconnect(); root.remove(); } };
  }
  G.LDOrbit = { mount: mount };
})(window);
