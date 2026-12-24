/* LDCards — native text flashcards (HTML/CSS 3D flip), no images.
   LDCards.mount(host, {data:'ld-data/cards.json', session:0|1..12, chips:true}) */
(function (G) {
  'use strict';
  var ACC = ['#8b5cf6', '#0ea5c6', '#ec4899', '#14b8a6', '#d99a00', '#3b82f6', '#d946a0', '#16a34a', '#f97316'];
  var fa = function (n) { return String(n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  var md = function (s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); };
  var DATA = null, LOADING = null;
  function load(url) { return LOADING || (LOADING = fetch(url).then(function (r) { return r.json(); }).then(function (d) { DATA = d; return d; })); }
  function known() { try { return JSON.parse(localStorage.getItem('ldIK') || '[]'); } catch (e) { return []; } }
  function saveKnown(a) { try { localStorage.setItem('ldIK', JSON.stringify(a)); } catch (e) { } }

  function css() {
    if (document.getElementById('ldc-css')) return;
    var s = document.createElement('style'); s.id = 'ldc-css';
    s.textContent = [
      '.ldc{--c-bg:var(--card,#fff);--c-ink:var(--ink,#1b1840);--c-line:var(--line,#0002);--c-mu:var(--muted,#667);color:var(--c-ink)}',
      '.ldc .c-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:12px}',
      '.ldc .c-bar .sp{flex:1}',
      '.ldc button{font:inherit;font-size:13px;border:1px solid var(--c-line);background:var(--card-s,#f3f0ff);color:inherit;border-radius:99px;padding:5px 14px;cursor:pointer;transition:.2s}',
      '.ldc button:hover{border-color:var(--a2,#0a6f8a);color:var(--a2,#0a6f8a)}',
      '.ldc button.on{background:var(--a1,#6d3fe0);color:#fff;border-color:var(--a1,#6d3fe0)}',
      '.ldc .c-cnt{font-size:12.5px;color:var(--c-mu);padding:0 6px}',
      '.ldc .c-grid{display:grid;align-items:start;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:16px}',
      '@media(max-width:700px){.ldc .c-grid{grid-template-columns:1fr;align-items:start;gap:12px}}',
      '.ldc .k-cd{perspective:1400px;cursor:pointer;min-width:0}',
      '.ldc .k-cd>.k-in{display:grid;transform-style:preserve-3d;transition:transform .65s cubic-bezier(.2,.8,.2,1)}',
      '.ldc .k-cd.k-flip>.k-in{transform:rotateY(180deg)}',
      '.ldc .k-fc,.ldc .k-bk{grid-area:1/1;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:20px;border:1px solid var(--c-line);background:var(--c-bg);box-shadow:0 14px 34px -22px #000a;overflow:hidden;position:relative;min-height:270px;display:flex;flex-direction:column}',
      '.ldc .k-fc:before,.ldc .k-bk:before{content:"";position:absolute;inset:0 0 auto 0;height:5px;background:var(--ac)}',
      '.ldc .k-fc:after{content:"";position:absolute;width:190px;height:190px;border-radius:50%;left:-60px;bottom:-80px;background:var(--ac);opacity:.12}',
      '.ldc .k-bk{transform:rotateY(180deg);background:color-mix(in srgb,var(--ac) 5%,var(--c-bg))}',
      '.ldc .k-hd{display:flex;gap:8px;align-items:center;padding:16px 16px 0}',
      '.ldc .k-no{font-weight:900;font-size:12.5px;color:#fff;background:var(--ac);border-radius:99px;padding:1px 11px}',
      '.ldc .k-tg{font-size:12px;border:1px solid var(--ac);color:var(--ac);border-radius:99px;padding:0 10px}',
      '.ldc .k-q{flex:1;display:grid;place-items:center;text-align:center;padding:14px 22px;font-size:19px;font-weight:800;line-height:1.9}',
      '.ldc .k-fh{padding:0 16px 14px;text-align:center;color:var(--c-mu);font-size:12.5px}',
      '.ldc .k-tt{padding:10px 16px 2px;font-size:18px;font-weight:900;color:var(--ac);line-height:1.7}',
      '.ldc .k-bd{padding:6px 14px 10px;display:grid;gap:9px;font-size:14px;line-height:1.85;flex:1}',
      '.ldc .k-bd p{margin:0}',
      '.ldc .k-d{background:color-mix(in srgb,var(--ac) 14%,var(--c-bg));border-inline-start:4px solid var(--ac);border-radius:12px;padding:8px 12px;font-weight:800}',
      '.ldc .k-tip{background:color-mix(in srgb,#2f9e44 11%,var(--c-bg));border-inline-start:4px solid #2f9e44;border-radius:12px;padding:8px 12px}',
      '.ldc .k-note,.ldc .k-warn{border:1.5px dashed #d4a100;background:color-mix(in srgb,#ffcf3d 15%,var(--c-bg));border-radius:12px;padding:8px 12px}',
      '.ldc .k-note:before{content:"📌 "}',
      '.ldc .k-warn{border-color:#e03131;background:color-mix(in srgb,#e03131 9%,var(--c-bg))}.ldc .k-warn:before{content:"⚠️ "}',
      '.ldc .k-gr{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:7px}',
      '.ldc .k-bx{border:1.5px solid color-mix(in srgb,var(--ac) 55%,transparent);border-radius:12px;padding:7px 10px;background:var(--c-bg);display:flex;flex-direction:column;gap:2px}',
      '.ldc .k-bx b{font-weight:900}.ldc .k-bx span{color:var(--c-mu);font-size:13px;line-height:1.75}',
      '.ldc .k-st{display:flex;flex-wrap:wrap;align-items:stretch;gap:6px}',
      '.ldc .k-st .k-bx{flex:1 1 90px}.ldc .k-st i{align-self:center;font-style:normal;color:var(--ac);font-weight:900;font-size:18px}',
      '.ldc .k-vs{display:grid;grid-template-columns:1fr 1fr;gap:7px}@media(max-width:420px){.ldc .k-vs{grid-template-columns:1fr}}',
      '.ldc .k-tb{overflow-x:auto;border-radius:12px;border:1px solid var(--c-line)}',
      '.ldc table{border-collapse:collapse;width:100%;font-size:13px}',
      '.ldc th,.ldc td{padding:6px 9px;border-bottom:1px solid var(--c-line);text-align:right;vertical-align:top}',
      '.ldc thead th{background:var(--ac);color:#fff;font-weight:800}',
      '.ldc tbody th{background:color-mix(in srgb,var(--ac) 12%,var(--c-bg));color:var(--ac)}',
      '.ldc .k-ks{display:flex;flex-wrap:wrap;gap:5px;padding:0 14px 8px}',
      '.ldc .k-ks span{font-size:12px;background:color-mix(in srgb,var(--ac) 12%,var(--c-bg));border:1px solid color-mix(in srgb,var(--ac) 40%,transparent);border-radius:99px;padding:0 10px}',
      '.ldc .k-ks span:before{content:"🔑 ";font-size:10px}',
      '.ldc .k-ac{display:flex;gap:6px;padding:0 14px 14px}',
      '.ldc .k-ac button{padding:3px 12px;font-size:12.5px}',
      '.ldc .k-cd.k-got .k-fc:before,.ldc .k-cd.k-got .k-bk:before{background:#16a34a}',
      '.ldc .k-cd.k-got .k-ac .k-kb{background:#16a34a;border-color:#16a34a;color:#fff}',
      '.ldc .k-study{max-width:600px;margin:auto}',
      '.ldc .k-study .k-cd{margin:10px 0}',
      '.ldc .k-study .k-q{font-size:22px}',
      '.ldc .k-pg{height:10px;border-radius:99px;background:var(--card-s,#eee);overflow:hidden}',
      '.ldc .k-pg i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--a1,#6d3fe0),var(--a3,#c4217c));transition:width .4s}',
      '.ldc .k-sb{display:flex;gap:10px;justify-content:center;margin-top:8px;flex-wrap:wrap}',
      '.ldc .k-sb button{padding:9px 26px;font-size:15px;font-weight:800}',
      '.ldc .k-sb .k-ok{background:#16a34a;color:#fff;border-color:#16a34a}.ldc .k-sb .k-no2{background:#e03131;color:#fff;border-color:#e03131}',
      '.ldc .k-hint{text-align:center;font-size:12px;color:var(--c-mu);margin-top:6px}',
      '.ldc .k-done{text-align:center;padding:30px 10px}.ldc .k-done b{font-size:44px;display:block;color:var(--a4,#0a7566)}',
      '@media(prefers-reduced-motion:reduce){.ldc .k-cd>.k-in{transition:none}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function block(b) {
    switch (b.t) {
      case 'def': return '<div class="k-d">' + md(b.x) + '</div>';
      case 'p': return '<p>' + md(b.x) + '</p>';
      case 'tip': return '<div class="k-tip">' + md(b.x) + '</div>';
      case 'note': return '<div class="k-note">' + md(b.x) + '</div>';
      case 'warn': return '<div class="k-warn">' + md(b.x) + '</div>';
      case 'grid': return '<div class="k-gr">' + b.i.map(function (it) { return '<div class="k-bx"><b>' + md(it[0]) + '</b>' + (it[1] ? '<span>' + md(it[1]) + '</span>' : '') + '</div>'; }).join('') + '</div>';
      case 'steps': return '<div class="k-st">' + b.i.map(function (it, k) { return (k ? '<i>←</i>' : '') + '<div class="k-bx"><b>' + md(it[0]) + '</b>' + (it[1] ? '<span>' + md(it[1]) + '</span>' : '') + '</div>'; }).join('') + '</div>';
      case 'vs': return '<div class="k-vs">' + [b.a, b.b].map(function (it) { return '<div class="k-bx"><b>' + md(it[0]) + '</b><span>' + md(it[1]) + '</span></div>'; }).join('') + '</div>';
      case 'table': return '<div class="k-tb"><table><thead><tr>' + b.h.map(function (h) { return '<th>' + md(h) + '</th>'; }).join('') + '</tr></thead><tbody>' + b.r.map(function (r) { return '<tr>' + r.map(function (c, i) { return (i ? '<td>' : '<th scope="row">') + md(c) + (i ? '</td>' : '</th>'); }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    }
    return '';
  }
  function cardHTML(c, isKnown) {
    var s = c.s[0], ac = ACC[(s - 1) % ACC.length];
    return '<div class="k-cd' + (isKnown ? ' k-got' : '') + '" data-id="' + c.id + '" style="--ac:' + ac + '"><div class="k-in">' +
      '<div class="k-fc"><div class="k-hd"><span class="k-no">کارت ' + fa(c.n) + '</span><span class="k-tg">جلسهٔ ' + c.s.map(fa).join(' و ') + ' · ' + esc(c.tag) + '</span></div><div class="k-q">' + esc(c.q) + '</div><div class="k-fh">برای دیدن پاسخ بزنید ⟲</div></div>' +
      '<div class="k-bk"><div class="k-hd"><span class="k-no">کارت ' + fa(c.n) + '</span><span class="k-tg">پاسخ</span></div><div class="k-tt">' + esc(c.title) + '</div><div class="k-bd">' + c.b.map(block).join('') + '</div><div class="k-ks">' + c.k.map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('') + '</div><div class="k-ac"><button type="button" class="k-kb">✓ بلدم</button></div></div>' +
      '</div></div>';
  }

  function mount(host, opts) {
    opts = opts || {}; css();
    host.innerHTML = '<div class="ldc"><div class="c-bar"><span class="c-cnt">در حال بارگذاری کارت‌ها…</span></div></div>';
    var root = host.firstChild, st = { ses: opts.session || 0, only: false, view: 'grid' };
    /* tap guard: a scroll / drag / momentum-stop must never count as a tap that flips a card */
    var tg = null, lastScroll = 0;
    addEventListener('scroll', function () { lastScroll = Date.now(); if (tg && Math.abs(window.scrollY - tg.sy) > 3) tg.m = true; }, { passive: true, capture: true });
    root.addEventListener('pointerdown', function (e) { tg = { x: e.clientX, y: e.clientY, sy: window.scrollY, t: Date.now(), m: Date.now() - lastScroll < 220 }; }, true);
    root.addEventListener('pointermove', function (e) { if (tg && Math.hypot(e.clientX - tg.x, e.clientY - tg.y) > 8) tg.m = true; }, true);
    root.addEventListener('pointercancel', function () { if (tg) tg.m = true; }, true);
    root.addEventListener('click', function (e) {
      var bad = tg && (tg.m || Date.now() - tg.t > 800 || Math.abs(window.scrollY - tg.sy) > 3);
      tg = null; if (bad) { e.stopImmediatePropagation(); e.preventDefault(); }
    }, true);
    load(opts.data || 'ld-data/cards.json').then(function () { draw(); }).catch(function () { root.innerHTML = '<p>بارگذاری کارت‌ها ناموفق بود.</p>'; });

    function list() { return DATA.filter(function (c) { return !st.ses || c.s.indexOf(st.ses) >= 0; }); }
    function draw() {
      var kn = known(), L = list(), shown = st.only ? L.filter(function (c) { return kn.indexOf(c.id) < 0; }) : L;
      var gotN = L.filter(function (c) { return kn.indexOf(c.id) >= 0; }).length;
      var h = '<div class="c-bar">';
      if (opts.chips) {
        h += '<button type="button" data-s="0" class="' + (st.ses === 0 ? 'on' : '') + '">همه</button>';
        for (var i = 1, mx = Math.max.apply(null, DATA.map(function (c) { return Math.max.apply(null, c.s); })); i <= mx; i++) h += '<button type="button" data-s="' + i + '" class="' + (st.ses === i ? 'on' : '') + '">جلسهٔ ' + fa(i) + '</button>';
      }
      h += '<span class="sp"></span><span class="c-cnt">' + fa(shown.length) + ' کارت · بلدم: ' + fa(gotN) + '</span>' +
        '<button type="button" data-a="only" class="' + (st.only ? 'on' : '') + '">فقط بلد نبودن‌ها</button>' +
        '<button type="button" data-a="view" class="on">' + (st.view === 'grid' ? '🎯 حالت مرور تک‌کارتی' : '▦ نمای شبکه') + '</button></div>';
      if (st.view === 'grid') {
        h += '<div class="c-grid">' + shown.map(function (c) { return cardHTML(c, kn.indexOf(c.id) >= 0); }).join('') + '</div>';
        root.innerHTML = h; bindGrid();
      } else { root.innerHTML = h + '<div class="k-study"></div>'; study(shown.length ? shown : L); }
      $('[data-s]', true).forEach(function (b) { b.onclick = function () { st.ses = +b.dataset.s; draw(); }; });
      $('[data-a="only"]').onclick = function () { st.only = !st.only; draw(); };
      $('[data-a="view"]').onclick = function () { st.view = st.view === 'grid' ? 'study' : 'grid'; draw(); };
    }
    function $(s, all) { return all ? [].slice.call(root.querySelectorAll(s)) : root.querySelector(s); }
    function bindGrid() {
      var g = $('.c-grid'); if (!g) return;
      g.onclick = function (e) {
        var cd = e.target.closest('.k-cd'); if (!cd) return;
        if (e.target.closest('.k-kb')) { var k = known(), i = k.indexOf(cd.dataset.id); i < 0 ? k.push(cd.dataset.id) : k.splice(i, 1); saveKnown(k); cd.classList.toggle('k-got', i < 0); var kb = cd.querySelector('.k-kb'); kb.textContent = i < 0 ? '✓ بلد شدم' : '✓ بلدم'; updCount(); return; }
        cd.classList.toggle('k-flip');
      };
    }
    function updCount() { var kn = known(), L = list(), el = $('.c-cnt:not(.sp)'); if (el) el.textContent = fa(st.only ? L.filter(function (c) { return kn.indexOf(c.id) < 0; }).length : L.length) + ' کارت · بلدم: ' + fa(L.filter(function (c) { return kn.indexOf(c.id) >= 0; }).length); }

    function study(cards) {
      var box = $('.k-study'), queue = cards.slice().sort(function () { return Math.random() - .5; }), total = queue.length, done = 0, again = 0;
      function show() {
        if (!queue.length) { box.innerHTML = '<div class="k-done"><b>' + fa(done) + ' / ' + fa(total) + '</b><p>مرور تمام شد؛ ' + fa(again) + ' بار «دوباره» زدید.</p><button type="button" class="on" data-r="1">↺ شروع دوباره</button></div>'; box.querySelector('[data-r]').onclick = function () { study(cards); }; return; }
        var c = queue[0];
        box.innerHTML = '<div class="k-pg"><i style="width:' + Math.round(done / total * 100) + '%"></i></div>' + cardHTML(c, false) + '<div class="k-sb"><button type="button" class="k-no2" data-k="0">↻ دوباره</button><button type="button" class="k-ok" data-k="1">✓ بلدم</button></div><div class="k-hint">کارت را بزنید تا برگردد · کلیدها: فاصله = برگرداندن، → دوباره، ← بلدم</div>';
        var cd = box.querySelector('.k-cd'); cd.onclick = function (e) { if (!e.target.closest('button')) cd.classList.toggle('k-flip'); };
        var ac = cd.querySelector('.k-ac'); if (ac) ac.remove();
        box.querySelectorAll('[data-k]').forEach(function (b) { b.onclick = function () { rate(b.dataset.k === '1'); }; });
      }
      function rate(ok) {
        var c = queue.shift();
        if (ok) { done++; var k = known(); if (k.indexOf(c.id) < 0) { k.push(c.id); saveKnown(k); } } else { again++; queue.push(c); var k2 = known(), i = k2.indexOf(c.id); if (i >= 0) { k2.splice(i, 1); saveKnown(k2); } }
        show();
      }
      show();
      if (!root._kb) { root._kb = function (e) { if (!root.isConnected || st.view !== 'study' || /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) return; var cd = root.querySelector('.k-study .k-cd'); if (!cd) return; if (e.key === ' ') { e.preventDefault(); cd.classList.toggle('k-flip'); } else if (e.key === 'ArrowRight') { e.preventDefault(); var b = root.querySelector('[data-k="0"]'); b && b.click(); } else if (e.key === 'ArrowLeft') { e.preventDefault(); var b2 = root.querySelector('[data-k="1"]'); b2 && b2.click(); } }; document.addEventListener('keydown', root._kb); }
    }
  }
  G.LDCards = { mount: mount };
})(window);
