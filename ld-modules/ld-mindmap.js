/* LDMindMap v2 — native animated mind map (SVG + tween engine, no images).
   Wide screens: bilateral mind map (root in the centre). Narrow screens: animated outline tree.
   Extras: coloured branches, typed relations (arcs + list), guided tour, recall mode, search, accordion.
   Usage: LDMindMap.mount(el, {data:'ld-data/mindmap.json', session:1})   (session 1..12, 0 = all) */
(function (G) {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var KIND = { ex: ['🧪', 'مثال'], tip: ['💡', 'نکته'], book: ['📖', 'ارجاع'], cue: ['🔑', 'کلید'] };
  var KCOL = { ex: '#e8710a', tip: '#d4a100', book: '#2f7bd6', cue: '#c2327f' };
  var PAL = ['#e8590c', '#2f9e44', '#1971c2', '#9c36b5', '#e03131', '#0c8599', '#d9480f', '#5f3dc4', '#c2255c', '#2b8a3e', '#1864ab', '#a61e4d'];
  var fa = function (n) { return String(n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  var norm = function (s) { return String(s).toLowerCase().replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[‌ً-ٟ]/g, '').replace(/\s+/g, ''); };
  var DATA = null, LOADING = null;
  var BASE = (document.currentScript && document.currentScript.src) || '';

  /* ---------- data ---------- */
  function load(url) {
    return LOADING || (LOADING = fetch(url).then(function (r) { return r.json(); }).then(function (d) { prep(d); DATA = d; return d; }));
  }
  function prep(d) {
    var n = 0; d.byId = {}; d.byKey = {};
    (function w(x, p, dep) {
      x._p = p; x._dep = dep; x._k = 'n' + (n++); d.byKey[x._k] = x;
      if (x.id) d.byId[x.id] = x;
      x._n = norm(x.t);
      (x.c || []).forEach(function (c) { w(c, x, dep + 1); });
    })(d.root, null, 0);
    d.links = (d.links || []).map(function (l) { return { a: l[0], b: l[1], type: l[2], desc: l[3], s: l[4] }; });
    d.rel = d.rel || {};
  }
  function sessionRoot(x) { while (x && x._p && x._p !== DATA.root) x = x._p; return x; }
  function sessionColor(x) { var s = sessionRoot(x); return (s && s.col) || '#6a4c93'; }

  /* ---------- css (injected once) ---------- */
  function css() {
    if (document.getElementById('ldmm-css')) return;
    var s = document.createElement('style'); s.id = 'ldmm-css';
    s.textContent = [
      '.ldmm{--mm-bg:var(--card,#fff);--mm-ink:var(--ink,#1b1840);--mm-line:var(--line,#0002);--mm-acc:var(--a2,#0a6f8a);position:relative;border:1px solid var(--mm-line);border-radius:20px;background:var(--mm-bg);overflow:hidden;color:var(--mm-ink);font-family:inherit}',
      '.ldmm.mm-full{position:fixed;inset:0;z-index:130;border-radius:0;border:0;background:var(--bg,#fff);overflow:auto}',
      '.ldmm .mm-bar{display:flex;flex-direction:column;gap:7px;padding:10px 12px;border-bottom:1px solid var(--mm-line);background:color-mix(in srgb,var(--mm-bg) 94%,transparent)}',
      '.ldmm .mm-row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}',
      '.ldmm .mm-ses{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}',
      '.ldmm .mm-ses::-webkit-scrollbar{display:none}',
      '.ldmm .mm-bar{gap:6px;padding:8px 10px}',
      '.ldmm .mm-row{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding:1px 1px 3px}',
      '.ldmm .mm-row::-webkit-scrollbar{display:none}',
      '.ldmm .mm-row>*{flex:none}',
      '.ldmm .mm-row input[type=search]{flex:1 0 140px;min-width:140px}',
      '.ldmm .mm-r2 button{padding:3px 11px;font-size:12px}',
      '.ldmm .mm-r2 button.on:before{content:"✓ "}',
      '.ldmm .mm-row .sep{width:1px;height:18px;background:var(--mm-line);margin:0 2px}',
      '.ldmm button.ic{padding:5px 11px}',
      '.ldmm .mm-ses button{padding:4px 11px;font-size:12.5px}',
      '.ldmm button{font:inherit;font-size:13px;border:1px solid var(--mm-line);background:var(--card-s,#f3f0ff);color:inherit;border-radius:99px;padding:5px 13px;cursor:pointer;white-space:nowrap;transition:.2s}',
      '.ldmm button:hover{border-color:var(--mm-acc);color:var(--mm-acc);transform:translateY(-1px)}',
      '.ldmm button.on{background:var(--mm-acc);color:#fff;border-color:var(--mm-acc)}',
      '.ldmm .mm-ses button{display:flex;align-items:center;gap:6px}',
      '.ldmm .mm-ses button:before{content:"";width:9px;height:9px;border-radius:50%;background:var(--c);flex:none}',
      '.ldmm .mm-ses button.on{background:var(--c);border-color:var(--c);color:#fff}',
      '.ldmm .mm-ses button.on:before{background:#fff}',
      '.ldmm input[type=search]{flex:1;min-width:120px;font:inherit;font-size:13px;padding:6px 15px;border-radius:99px;border:1px solid var(--mm-line);background:var(--card-s,#f3f0ff);color:inherit;outline:none}',
      '.ldmm input[type=search]:focus{border-color:var(--mm-acc);box-shadow:0 0 0 3px color-mix(in srgb,var(--mm-acc) 25%,transparent)}',
      '.ldmm .mm-stage{position:relative;height:var(--mmh,66vh);touch-action:pan-y;cursor:grab;background-image:radial-gradient(circle at 15% 0%,color-mix(in srgb,var(--mm-acc) 10%,transparent),transparent 55%),radial-gradient(color-mix(in srgb,var(--mm-ink) 11%,transparent) 1px,transparent 1.2px);background-size:auto,22px 22px}',
      '.ldmm.mm-full .mm-stage{height:calc(100vh - var(--barh,110px));touch-action:none}',
      '.ldmm .mm-stage.list{height:auto;cursor:default}',
      '.ldmm .mm-stage.drag{cursor:grabbing}',
      '.ldmm svg,.lab .ldmm svg{width:100%;height:100%;max-height:none!important;display:block;user-select:none;-webkit-user-select:none}',
      '.ldmm .mmn{cursor:pointer;outline:none}',
      '.ldmm .mmn .sh{display:none}.ldmm .mmn.d0 .sh,.ldmm .mmn.d1 .sh{display:block}',
      '@keyframes mmflow{to{stroke-dashoffset:-42}}',
      '@keyframes mmbreath{50%{filter:drop-shadow(0 14px 30px var(--gl,#0007))}}',
      '.ldmm .mml.flow{opacity:1!important;stroke-width:5px!important}',
      '.ldmm .mmn.d0 rect:first-child{animation:none}',
      '.ldmm .mmn{transition:opacity .25s,filter .25s}',
      '.ldmm .mmn:hover rect:first-child{filter:brightness(1.08)}',
      '@media(prefers-reduced-motion:reduce){.ldmm .mml.flow,.ldmm .mmn.d0 rect{animation:none!important}}',
      '.ldmm .mmn rect{stroke-width:1.6;transition:stroke-width .15s}',
      '.ldmm .mmn:hover rect,.ldmm .mmn:focus-visible rect{stroke-width:3.2}',
      '.ldmm .mmn text{font-family:inherit;font-size:13px;fill:var(--mm-ink);pointer-events:none}',
      '.ldmm .mmn.d0 text{font-weight:900;font-size:16px;fill:#fff}',
      '.ldmm .mmn.d1 text{font-weight:800;font-size:14px;fill:#fff}',
      '.ldmm .mmn.d0 rect{filter:drop-shadow(0 4px 10px var(--gl,#0003))}',
      '.ldmm .mmn.d1 rect{filter:drop-shadow(0 2px 6px var(--gl,#0002))}',
      '.ldmm .mmn.dim{opacity:.2!important}.ldmm .mmn.dim2{opacity:.38!important}',
      '.ldmm .mmn.hit rect{stroke:#ffcf3d!important;stroke-width:4.5}',
      '.ldmm .mmn.sel rect{stroke:var(--mm-ink)!important;stroke-width:3.4}',
      '.ldmm .mmn.pulse rect{animation:mmpulse 1s ease-in-out 3}',
      '@keyframes mmpulse{50%{stroke-width:7;stroke:#ffcf3d}}',
      '.ldmm .mmn.blur text{filter:blur(5.5px)}',
      '.ldmm .mmn .tg{font-size:11px;font-weight:800;fill:#fff}',
      '.ldmm .mml{fill:none;stroke-linecap:round;stroke-linejoin:round}',
      '.ldmm .mmx{fill:none;stroke-width:1.7;stroke-dasharray:3 6;opacity:.42}',
      '.ldmm .mmx.hl{stroke-width:3.4;opacity:1;stroke-dasharray:7 5}',
      '@keyframes mmdash{to{stroke-dashoffset:-26}}',
      '.ldmm .mmxl{cursor:pointer;opacity:.0;transition:opacity .2s}.ldmm .mmxl text{fill:#fff;font-size:11px;font-weight:800}.ldmm .mm-stage:hover .mmxl,.ldmm .mmxl:hover{opacity:.95}',
      '.ldmm .mm-info{position:absolute;inset-inline:10px;bottom:10px;background:var(--mm-bg);border:1px solid var(--mm-line);border-radius:16px;padding:12px 16px;box-shadow:0 16px 40px -14px #000b;font-size:14px;line-height:1.85;max-height:46%;overflow:auto;transition:transform .32s cubic-bezier(.2,.8,.2,1),opacity .3s;z-index:3}',
      '.ldmm .mm-stage.list .mm-info{position:sticky;margin:0 10px 10px;max-height:40vh}',
      '.ldmm .mm-info[hidden]{display:block;transform:translateY(130%);opacity:0;pointer-events:none}',
      '.ldmm .mm-info small{color:var(--muted,#667);display:block}',
      '.ldmm .mm-info{padding-inline-end:58px}.ldmm .mm-info .x{position:absolute;top:8px;inset-inline-end:8px;width:40px;height:40px;padding:0}',
      '.ldmm .mm-info a{color:var(--mm-acc);cursor:pointer;text-decoration:underline}',
      '.ldmm .pill{display:inline-block;font-size:11.5px;font-weight:800;color:#fff;border-radius:99px;padding:0 10px;margin-inline-end:6px}',
      '.ldmm .mm-zoom{position:absolute;top:12px;inset-inline-start:12px;display:flex;flex-direction:column;gap:6px;z-index:2}',
      '.ldmm .mm-stage.list .mm-zoom{display:none}',
      '.ldmm .mm-zoom button{width:38px;height:38px;border-radius:50%;padding:0;font-size:17px;background:var(--mm-bg)}',
      '.ldmm .mm-mini{position:absolute;top:12px;inset-inline-end:12px;width:150px;height:96px;border-radius:12px;border:1px solid var(--mm-line);background:color-mix(in srgb,var(--mm-bg) 88%,transparent);z-index:2;cursor:crosshair;touch-action:none;overflow:hidden;opacity:.28;transition:opacity .25s}.ldmm .mm-mini:hover,.ldmm .mm-stage:hover .mm-mini{opacity:.95}',
      '.ldmm .mm-mini svg{width:100%;height:100%;display:block}',
      '.ldmm .mm-stage.list .mm-mini,.ldmm.mm-full .mm-mini.hide{display:none}',
      '@media(max-width:700px){.ldmm .mm-mini{width:110px;height:70px}}',
      '.ldmm .mmd{cursor:pointer}.ldmm .mmd:hover circle{fill:var(--mm-acc)}.ldmm .mmd text{pointer-events:none}',
      '.mmfp{position:fixed;inset:0;z-index:200;background:#0007;display:grid;place-items:center;padding:14px;direction:rtl;animation:mmfin .25s both}',
      '@keyframes mmfin{from{opacity:0}to{opacity:1}}',
      '.mmfp .box{background:var(--mm-bg,#fff);color:var(--mm-ink,#1b1840);width:min(760px,100%);max-height:92vh;border-radius:22px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 80px -20px #000c;font-family:inherit;animation:mmfup .3s cubic-bezier(.3,1.2,.4,1) both}',
      '@keyframes mmfup{from{transform:translateY(24px) scale(.97);opacity:0}to{transform:none;opacity:1}}',
      '.mmfp .hd{padding:16px 18px 12px;border-bottom:1px solid var(--mm-line,#0002);background:linear-gradient(135deg,color-mix(in srgb,var(--fc) 16%,transparent),transparent)}',
      '.mmfp .hd h3{margin:0 0 4px;font-size:18px;line-height:1.7}.mmfp .hd small{opacity:.7;font-size:12.5px}',
      '.mmfp .bd{padding:14px 18px;overflow:auto;line-height:1.95;font-size:14.5px}',
      '.mmfp .bd ul{margin:4px 0;padding-inline-start:20px;list-style:none;border-inline-start:2px solid color-mix(in srgb,var(--fc) 35%,transparent)}',
      '.mmfp .bd li{margin:3px 0;padding-inline-start:4px}.mmfp .bd li>b{font-weight:800}',
      '.mmfp .bd .kd{display:inline-block;font-size:11px;font-weight:800;color:#fff;border-radius:99px;padding:0 8px;margin-inline-end:6px;vertical-align:1px}',
      '.mmfp .rl{margin-top:12px;display:flex;flex-wrap:wrap;gap:6px}.mmfp .rl span{font-size:12.5px;border:1px solid var(--c);border-radius:12px;padding:3px 10px;line-height:1.6}',
      '.mmfp .ft{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px 18px;border-top:1px solid var(--mm-line,#0002)}',
      '.mmfp .ft a,.mmfp .ft button{font:inherit;font-size:13px;border-radius:99px;padding:6px 16px;border:1px solid var(--mm-line,#0003);background:var(--card-s,#f3f0ff);color:inherit;text-decoration:none;cursor:pointer}',
      '.mmfp .ft a.pri{background:var(--fc);border-color:var(--fc);color:#fff;font-weight:800}',
      '.mmfp .ft .src{flex:1;font-size:12px;opacity:.65;min-width:150px}',
      '.ldmm .mm-hint{position:absolute;bottom:8px;inset-inline-start:14px;font-size:11.5px;color:var(--muted,#667);pointer-events:none}',
      '.ldmm .mm-stage.list .mm-hint{display:none}',
      '.ldmm .mm-load{position:absolute;inset:0;display:grid;place-items:center;color:var(--muted,#667)}',
      '.ldmm .mm-rels{border-top:1px solid var(--mm-line);padding:10px 12px 12px}',
      '.ldmm .mm-rels h4{font-size:14px;margin-bottom:6px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
      '.ldmm .mm-leg{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 8px}',
      '.ldmm .mm-leg button{padding:2px 11px;font-size:12px;display:flex;gap:6px;align-items:center}',
      '.ldmm .mm-leg button:before{content:"";width:9px;height:9px;border-radius:50%;background:var(--c)}',
      '.ldmm .mm-leg button.off{opacity:.4;text-decoration:line-through}',
      '.ldmm .mm-rl{display:grid;gap:6px}',
      '.ldmm .mm-ri{display:block;text-align:right;white-space:normal;border-radius:14px;padding:8px 12px;line-height:1.8;font-size:13px}',
      '.ldmm .mm-ri b{font-weight:800}',
      '@media(prefers-reduced-motion:reduce){.ldmm .mmx,.ldmm .mmn.pulse rect{animation:none}}',
      /* ---- v3 modern layer ---- */
      '.ldmm{border-radius:24px;box-shadow:0 20px 50px -28px color-mix(in srgb,var(--mm-acc) 55%,#000),0 0 0 1px color-mix(in srgb,var(--mm-acc) 8%,transparent)}',
      '.ldmm .mm-bar{background:linear-gradient(180deg,color-mix(in srgb,var(--mm-acc) 7%,var(--mm-bg)),var(--mm-bg));backdrop-filter:blur(10px);position:relative;z-index:4}',
      '.ldmm button{box-shadow:0 1px 0 #fff3 inset,0 1px 2px #0001}',
      '.ldmm button.on{box-shadow:0 4px 12px -4px var(--mm-acc)}',
      '.ldmm .mm-ses button.on{box-shadow:0 4px 12px -4px var(--c)}',
      '.ldmm .mmn.d0 rect:first-child,.ldmm .mmn.d1 rect:first-child{filter:drop-shadow(0 6px 12px var(--gl,#0003))}',
      '.ldmm .mmn.d2 rect:first-child,.ldmm .mmn.d3 rect:first-child{filter:drop-shadow(0 1px 3px #0002)}',
      '.ldmm .mmn.sel rect:first-child{filter:drop-shadow(0 0 10px var(--gl,#0006))}',
      '.ldmm .mmn.fdim{opacity:.13!important}',
      '.ldmm .mm-prog{padding:7px 12px;border-bottom:1px solid var(--mm-line);display:flex;align-items:center;gap:10px;font-size:12px;color:var(--muted,#667)}',
      '.ldmm .mm-row.mm-prog{flex-wrap:wrap;overflow:visible;gap:6px 10px}',
      '@media(max-width:700px){.ldmm .mm-prog span{order:3;flex:1 1 100%;white-space:normal;font-size:11.5px}.ldmm .mm-prog .bar{flex:1 1 40%}}',
      '.ldmm .mm-prog .bar{flex:1;height:7px;border-radius:99px;background:color-mix(in srgb,var(--mm-ink) 10%,transparent);overflow:hidden;min-width:60px}',
      '.ldmm .mm-prog .bar i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#2f9e44,#94d82d);transition:width .5s cubic-bezier(.2,.8,.2,1)}',
      '.ldmm .mm-prog span{white-space:nowrap;font-weight:700;color:var(--mm-ink)}',
      '.ldmm .mm-prog button{padding:3px 12px;font-size:12px;background:var(--mm-acc);color:#fff;border-color:var(--mm-acc)}',
      '.ldmm .mm-info{border-radius:20px;border-inline-start:5px solid var(--ic,var(--mm-acc));background:color-mix(in srgb,var(--mm-bg) 92%,transparent);backdrop-filter:blur(12px);box-shadow:0 22px 50px -18px #000b}',
      '.ldmm .mm-info>b{font-size:15.5px;display:block;margin:2px 0}',
      '.ldmm .ia{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}',
      '.ldmm .ia button{font-size:12.5px;padding:4px 12px}',
      '.ldmm .ia button.ok{background:#2f9e44;border-color:#2f9e44;color:#fff}',
      '.ldmm .mm-zoom button{backdrop-filter:blur(8px);box-shadow:0 6px 16px -6px #0006}',
      '.ldmm .mm-mini{border-radius:14px;box-shadow:0 8px 20px -10px #0006}',
      '.ldmm .mmd path{fill:none;stroke:var(--mm-acc);stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round;pointer-events:none}.ldmm .mmd:hover path{stroke:#fff}',
      '.ldmm .mm-tl{display:none}',
      /* phone: sessions, search and progress stay; the rest opens from one button */
      '@media(max-width:700px){.ldmm .mm-tl{display:block}.ldmm .mm-bar:not(.tools) .mm-row>button:not(.mm-tl),.ldmm .mm-bar:not(.tools) .mm-r2{display:none}.ldmm .mm-bar.tools .mm-row{flex-wrap:wrap}.ldmm .mm-r2 .sep{display:none}.ldmm .mm-bar button{min-height:38px}.ldmm .mm-bar .mm-row input[type=search]{flex:1 1 200px;min-height:38px;font-size:16px}.ldmm .mm-row.mm-prog{padding:6px 12px 8px;gap:6px 10px}.ldmm .mm-prog span{order:0;flex:1 1 0;font-size:13px}.ldmm .mm-prog button{min-height:36px}.ldmm .mm-prog .bar{order:3;flex:1 1 100%;height:5px}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* ---------- text measuring ---------- */
  var cv = document.createElement('canvas').getContext('2d');
  function wrap(t, maxw, size, bold) {
    cv.font = (bold ? 'bold ' : '') + size + 'px Vazirmatn, Tahoma, sans-serif';
    var words = String(t).split(/\s+/), lines = [], cur = '';
    words.forEach(function (w) {
      var test = cur ? cur + ' ' + w : w;
      if (cv.measureText(test).width > maxw && cur) { lines.push(cur); cur = w; } else cur = test;
    });
    if (cur) lines.push(cur);
    var wd = 0; lines.forEach(function (l) { wd = Math.max(wd, cv.measureText(l).width); });
    return { lines: lines, w: wd };
  }

  /* ---------- component ---------- */
  function mount(host, opts) {
    opts = opts || {};
    css();
    var st = { focus: null, exp: new Set(), kinds: true, links: !(window.matchMedia && matchMedia('(max-width:700px)').matches), recall: false, reveal: new Set(), q: '', sel: null, ses: opts.session || 0, acc: true, mode: 'bi', pref: 'auto', relOff: new Set(), hover: null, hl: null, rhl: null };
    var el = document.createElement('div'); el.className = 'ldmm';
    el.innerHTML = '<div class="mm-bar"><div class="mm-ses" role="tablist"></div><div class="mm-row">' +
      '<input type="search" placeholder="جستجو در نقشه…" aria-label="جستجو در نقشه">' +
      '<button type="button" class="mm-tl" data-a="tl" aria-expanded="false">ابزارها</button><button type="button" data-a="tour" title="تور راهنما: شاخه‌ها یکی‌یکی باز می‌شوند">تور</button>' +
      '<button type="button" data-a="orb" title="نمای مداری: مفهوم در مرکز، زیرمفاهیم در مدار">مدارها</button>' +
      '<button type="button" data-a="stp" title="مرور مرحله‌ای: هر شاخه یک مرحله، نکته‌ها یکی‌یکی ظاهر می‌شوند">مرحله‌ای</button>' +
      '<button type="button" data-a="lay" class="ic" title="تغییر نمای نقشه / فهرست">تغییر نما</button>' +
      '<button type="button" data-a="full" class="ic" title="تمام‌صفحه">تمام‌صفحه</button></div>' +
      '<div class="mm-row mm-r2">' +
      '<button type="button" data-a="open">بازکردن همه</button><button type="button" data-a="close">جمع‌کردن</button><i class="sep"></i>' +
      '<button type="button" data-a="acc" class="on" title="با باز شدن یک شاخه، شاخه‌های هم‌سطح بسته می‌شوند">تک‌شاخه</button>' +
      '<button type="button" data-a="det" class="on" title="مثال، نکته، ارجاع و کلید">جزئیات</button>' +
      '<button type="button" data-a="lnk" class="'+((window.matchMedia && matchMedia('(max-width:700px)').matches)?'':'on')+'" title="خطوط ارتباط بین مفاهیم">روابط</button>' +
      '<button type="button" data-a="rec" title="متن برگ‌ها محو می‌شود؛ با لمس هر برگ آشکار می‌شود">حالت مرور</button><button type="button" data-a="rst" title="پاک‌کردن پیشرفت این جلسه">پاک‌کردن پیشرفت</button></div></div>' +
      '<div class="mm-row mm-prog"><div class="bar"><i></i></div><span></span><button type="button" data-a="next" title="رفتن به اولین مفهومی که هنوز «یاد گرفتم» نزده‌اید">بعدی نخوانده</button></div>' +
      '<div class="mm-stage"><svg role="img" aria-label="نقشهٔ ذهنی"><g class="mm-world"><g class="mm-links"></g><g class="mm-x"></g><g class="mm-nodes"></g></g></svg>' +
      '<div class="mm-load">در حال بارگذاری نقشه…</div>' +
      '<div class="mm-zoom"><button type="button" data-a="zin" aria-label="بزرگ‌نمایی">＋</button><button type="button" data-a="zout" aria-label="کوچک‌نمایی">－</button><button type="button" data-a="fit" aria-label="جاگیری">⤢</button></div>' +
      '<div class="mm-mini" title="مینی‌مپ: بکشید یا بزنید"><svg viewBox="0 0 150 96"></svg></div><div class="mm-hint"></div><div class="mm-info" hidden></div></div><div class="mm-rels" hidden></div>';
    host.innerHTML = ''; host.appendChild(el);
    var $ = function (s) { return el.querySelector(s); };
    var $$ = function (s) { return Array.prototype.slice.call(el.querySelectorAll(s)); };
    var stage = $('.mm-stage'), svg = $('svg'), world = $('.mm-world'), gL = $('.mm-links'), gX = $('.mm-x'), gN = $('.mm-nodes'), mini = $('.mm-mini'), msvg = $('.mm-mini svg'), info = $('.mm-info'), hint = $('.mm-hint'), relBox = $('.mm-rels');
    var cam = { s: 1, x: 0, y: 0, ts: 1, tx: 0, ty: 0 };
    var nodes = new Map(), order = [], raf = 0, W = 0, H = 0, destroyed = false, tourT = 0, tourI = -1;
    /* ---------- study progress + focus ---------- */
    var DK = 'ldmm:done', done = new Set();
    try { done = new Set(JSON.parse(localStorage.getItem(DK) || '[]')); } catch (_) { }
    function nid(n) { var a = []; for (var x = n; x && x !== DATA.root; x = x._p) a.push(x._n.slice(0, 22)); return a.join('/'); }
    function saveDone() { try { localStorage.setItem(DK, JSON.stringify(Array.from(done))); } catch (_) { } }
    function units() {
      var top = st.ses ? DATA.root.c[st.ses - 1] : DATA.root, u = [];
      (function w(n) { if (n.k || /^(fullbr|cardsbr)/.test(n.id || '')) return; if (n._dep === 2 || n._dep === 3) u.push(n); if (n._dep < 3) (n.c || []).forEach(w); })(top);
      return u;
    }
    function renderProg() {
      if (!DATA) return; var u = units(), d = u.filter(function (n) { return done.has(nid(n)); }).length, p = u.length ? Math.round(d * 100 / u.length) : 0;
      var bar = $('.mm-prog .bar i'); if (bar) bar.style.width = p + '%';
      var sp = $('.mm-prog span'); if (sp) sp.textContent = fa(d) + ' از ' + fa(u.length) + ' مفهوم را یاد گرفته‌اید';
    }
    function applyFocus() {
      var on = null;
      if (st.fcs && DATA.byKey[st.fcs]) { on = new Set(); var n = DATA.byKey[st.fcs]; for (var a = n; a; a = a._p) on.add(a._k); (function w(m) { on.add(m._k); (m.c || []).forEach(w); })(n); }
      nodes.forEach(function (o, k) { o.fdim = !!on && !on.has(k); o.g.classList.toggle('fdim', o.fdim); });
    }
    function nextTodo() {
      var n = units().filter(function (x) { return !done.has(nid(x)); })[0];
      if (!n) { info.innerHTML = '<button type="button" class="x" aria-label="بستن">✕</button><b>🎉 همهٔ مفهوم‌های این بخش را یاد گرفته‌اید</b>'; info.hidden = false; return; }
      stopTour(); st.sel = n._k; st.fcs = null; focusNode(n); showInfo(n);
    }

    /* the element that really scrolls the page: the map page scrolls the map box itself, the lesson scrolls the window */
    function scroller() {
      if (el.classList.contains('mm-full')) return el;
      for (var p = el; p && p !== document.documentElement; p = p.parentElement) {
        if (p === document.body && getComputedStyle(document.documentElement).overflowY === 'visible') break;
        if (/auto|scroll/.test(getComputedStyle(p).overflowY) && p.scrollHeight > p.clientHeight + 1) return p;
      }
      return document.scrollingElement || document.documentElement;
    }
    function setHint() { hint.textContent = el.classList.contains('mm-full') ? 'کشیدن: جابه‌جایی · چرخ یا دو انگشت: بزرگ‌نمایی · لمس گره: باز/بسته' : 'برای جابه‌جایی و بزرگ‌نمایی کامل «تمام‌صفحه» را بزنید · Ctrl+چرخ: زوم'; }
    function size() { var r = stage.getBoundingClientRect(); W = r.width; H = r.height; }
    function pickMode() {
      size(); var w = el.getBoundingClientRect().width || W;
      st.mode = st.pref === 'auto' ? (w < 640 ? 'list' : 'bi') : st.pref;
      stage.classList.toggle('list', st.mode === 'list');
      if (st.mode === 'list') W = w;
    }

    /* ---------- chips / relations ---------- */
    function buildChips() {
      var h = '<button type="button" data-s="0" class="' + (st.ses === 0 ? 'on' : '') + '" style="--c:var(--mm-acc)">همهٔ جلسه‌ها</button>';
      DATA.root.c.forEach(function (c, i) { h += '<button type="button" data-s="' + (i + 1) + '" class="' + (st.ses === i + 1 ? 'on' : '') + '" style="--c:' + c.col + '" title="' + c.t.replace(/"/g, '') + '">جلسهٔ ' + fa(i + 1) + '</button>'; });
      $('.mm-ses').innerHTML = h;
    }
    function buildRels() {
      var ls = DATA.links.filter(function (l) { return l.s === st.ses; });
      if (!st.ses || !ls.length) { relBox.hidden = true; relBox.innerHTML = ''; return; }
      var types = []; ls.forEach(function (l) { if (types.indexOf(l.type) < 0) types.push(l.type); });
      var h = '<h4>🔗 ارتباط‌های مفهومی این جلسه <small style="color:var(--muted,#667);font-weight:400">(روی هر مورد بزنید تا روی نقشه دیده شود)</small></h4><div class="mm-leg">' +
        types.map(function (t) { return '<button type="button" data-rt="' + t + '" class="' + (st.relOff.has(t) ? 'off' : '') + '" style="--c:' + (DATA.rel[t] || '#777') + '">' + t + '</button>'; }).join('') + '</div><div class="mm-rl">';
      ls.forEach(function (l) {
        if (st.relOff.has(l.type)) return;
        var A = DATA.byId[l.a], B = DATA.byId[l.b]; if (!A || !B) return;
        var c = DATA.rel[l.type] || '#777';
        h += '<button type="button" class="mm-ri" data-l="' + DATA.links.indexOf(l) + '" style="border-color:' + c + ';background:color-mix(in srgb,' + c + ' 9%,var(--card-s,#f3f0ff))"><span class="pill" style="background:' + c + '">' + l.type + '</span><b>' + esc(A.t) + '</b> ⟷ <b>' + esc(B.t) + '</b><br><span style="color:var(--muted,#667)">' + esc(l.desc) + '</span></button>';
      });
      relBox.innerHTML = h + '</div>'; relBox.hidden = false;
    }
    function setSession(n, keepCam) {
      if (orbit) closeOrbit();
      stopTour(); st.ses = n; st.focus = n ? DATA.root.c[n - 1] : DATA.root; st.exp = new Set(); st.sel = null; st.fcs = null; st.reveal = new Set(); st.hl = null; info.hidden = true; st.q = ''; expB = null; $('input[type=search]').value = '';
      st.exp.add(st.focus._k);
      $$('.mm-ses button').forEach(function (b) { b.classList.toggle('on', +b.dataset.s === n); });
      buildRels(); update(true); if (!keepCam) fit(true);
    }

    /* ---------- layout ---------- */
    function vk(n) { return (n.c || []).filter(function (c) { return st.kinds || !c.k; }); }
    function kids(n) { if (!n.c || !st.exp.has(n._k)) return []; return n.c.filter(function (c) { return st.kinds || !c.k; }); }
    function measure(n, d, maxw) {
      var size = d === 0 ? 16 : d === 1 ? 14 : 13, bold = d < 2;
      var m = wrap(n.t.replace(/\((\d+)(?= )/, function (_, x) { return '(' + fa(+x); }), maxw || (d === 0 ? 240 : d === 1 ? 220 : 200), size, bold);
      n._lines = m.lines; n._fs = size; n._h = m.lines.length * (size + 7) + (d < 2 ? 18 : 14);
      n._w = Math.max(d < 2 ? 86 : 60, m.w * 1.08 + (d < 2 ? 38 : 30) + (n.k ? 20 : 0) + (n.c && n.c.length ? 6 : 0));
    }
    function layout() { return st.mode === 'list' ? layoutList() : layoutBi(); }
    function layoutList() {
      var vis = [], y = 8, indent = 28, wp = Math.max(240, W - 24);
      (function w(n, d) {
        n._vd = d; n._side = 1; vis.push(n);
        measure(n, Math.min(d, 2), Math.max(120, wp - d * indent - (d === 1 || d === 2 ? 98 : 70)));
        n._w = Math.min(n._w, wp - d * indent);
        n._x = wp + 12 - d * indent - n._w; n._y = y + n._h / 2; y += n._h + 9;
        kids(n).forEach(function (c) { w(c, d + 1); });
      })(st.focus, 0);
      st._contentH = y + 12; return vis;
    }
    function weight(n) { var k = kids(n); return k.length ? k.reduce(function (a, c) { return a + weight(c); }, 0) : 1; }
    function layoutBi() {
      var f = st.focus, vis = [f]; f._vd = 0; f._side = 0; measure(f, 0);
      f._x = -f._w / 2; f._y = 0;
      var R = [], L = [], wr = 0, wl = 0;
      kids(f).forEach(function (c) { var w = weight(c); if (wr <= wl) { R.push(c); wr += w; } else { L.push(c); wl += w; } });
      [[R, 1], [L, -1]].forEach(function (side) {
        var arr = side[0], dir = side[1]; if (!arr.length) return;
        var byD = [], mine = [];
        arr.forEach(function (top) {
          (function w(n, d) { n._vd = d; n._side = dir; mine.push(n); vis.push(n); measure(n, d); (byD[d] = byD[d] || []).push(n); kids(n).forEach(function (c) { w(c, d + 1); }); })(top, 1);
        });
        var maxW = []; byD.forEach(function (a, d) { if (a) maxW[d] = Math.max.apply(null, a.map(function (n) { return n._w; })); });
        var off = [], x = f._w / 2 + 70;
        for (var d = 1; d < byD.length; d++) { off[d] = x; x += maxW[d] + 62; }
        mine.forEach(function (n) { n._x = dir > 0 ? off[n._vd] : -off[n._vd] - n._w; });
        var yy = 0;
        var shiftSub = function (n, dy) { n._y += dy; kids(n).forEach(function (c) { shiftSub(c, dy); }); };
        var place = function (n) {
          var k = kids(n); if (!k.length) { n._y = yy + n._h / 2; yy += n._h + 11; return; }
          var start = yy; k.forEach(place);
          var ext = yy - 11 - start;
          if (ext < n._h) { var pad = (n._h - ext) / 2; k.forEach(function (c) { shiftSub(c, pad); }); yy += n._h - ext; }
          n._y = (k[0]._y + k[k.length - 1]._y) / 2;
        };
        arr.forEach(place);
        var y0 = Math.min.apply(null, mine.map(function (n) { return n._y - n._h / 2; })), y1 = Math.max.apply(null, mine.map(function (n) { return n._y + n._h / 2; }));
        var shift = (y0 + y1) / 2; mine.forEach(function (n) { n._y -= shift; });
      });
      return vis;
    }

    /* ---------- colours ---------- */
    function branchColor(n) {
      if (st.focus === DATA.root) return sessionColor(n);
      if (n === st.focus) return st.focus.col || '#6a4c93';
      var b = n; while (b._p && b._p !== st.focus) b = b._p;
      return PAL[st.focus.c.indexOf(b) % PAL.length];
    }
    function nodeStyle(n) {
      var c = branchColor(n), d = n._vd;
      if (n.k) return { fill: 'color-mix(in srgb,' + KCOL[n.k] + ' 14%,var(--mm-bg))', stroke: KCOL[n.k], dash: '5 3', c: c };
      if (d === 0) return { fill: st.focus === DATA.root ? 'var(--mm-acc)' : c, stroke: 'transparent', c: c };
      if (d === 1) return { fill: c, stroke: 'transparent', c: c };
      var pct = d === 2 ? 20 : d === 3 ? 13 : 8;
      return { fill: 'color-mix(in srgb,' + c + ' ' + pct + '%,var(--mm-bg))', stroke: 'color-mix(in srgb,' + c + ' 70%,transparent)', c: c };
    }

    /* ---------- render ---------- */
    function makeNode() {
      var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'mmn'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
      var r = document.createElementNS(NS, 'rect'); g.appendChild(r);
      if (!svg.querySelector('#mmsheen')) { var df = document.createElementNS(NS, 'defs'); df.innerHTML = '<linearGradient id="mmsheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".06"/></linearGradient>'; svg.insertBefore(df, svg.firstChild); }
      var sh = document.createElementNS(NS, 'rect'); sh.setAttribute('class', 'sh'); sh.setAttribute('fill', 'url(#mmsheen)'); sh.setAttribute('pointer-events', 'none'); g.appendChild(sh); r._sh = sh;
      var t = document.createElementNS(NS, 'text'); t.setAttribute('direction', 'rtl'); t.setAttribute('text-anchor', 'middle'); g.appendChild(t);
      var bd = document.createElementNS(NS, 'g'); g.appendChild(bd);
      var p = document.createElementNS(NS, 'path'); p.setAttribute('class', 'mml');
      gN.appendChild(g); gL.appendChild(p);
      return { g: g, r: r, t: t, bd: bd, path: p };
    }
    function relCount(n) { if (!n.id) return 0; var c = 0; DATA.links.forEach(function (l) { if (l.a === n.id || l.b === n.id) c++; }); return c; }
    function paint(n, o) {
      var cl = nodeStyle(n), d = n._vd, fs = n._fs, lh = fs + 7, L = n._lines.length;
      var cls = 'mmn d' + Math.min(d, 2) + (st.sel === n._k ? ' sel' : '') + (o.hit ? ' hit' : '') + (o.pulse ? ' pulse' : '') + (st.recall && !(n.c && n.c.length) && n._vd >= 2 && !st.reveal.has(n._k) ? ' blur' : '');
      o.g.setAttribute('class', cls); o.g.dataset.k = n._k; o.g.style.setProperty('--gl', cl.c + '88');
      o.r.setAttribute('width', n._w); o.r.setAttribute('height', n._h); o.r.setAttribute('rx', Math.min(n._h / 2, d < 2 ? 18 : 12));
      if (o.r._sh) { o.r._sh.setAttribute('width', n._w); o.r._sh.setAttribute('height', n._h); o.r._sh.setAttribute('rx', Math.min(n._h / 2, d < 2 ? 18 : 12)); }
      o.r.style.fill = cl.fill; o.r.style.stroke = cl.stroke; o.r.setAttribute('stroke-dasharray', cl.dash || '');
      var tx = n._w / 2 - (n.k ? 8 : 0) + (n.c && n.c.length ? 3 : 0), s = '';
      n._lines.forEach(function (l, i) { s += '<tspan x="' + tx + '" y="' + (n._h / 2 + (i - (L - 1) / 2) * lh + fs * 0.35) + '">' + esc(l) + '</tspan>'; });
      o.t.innerHTML = s;
      var b = '';
      if (n.k) b += '<text x="' + (n._w - 14) + '" y="' + (n._h / 2 + 4) + '" font-size="13" style="fill:inherit">' + KIND[n.k][0] + '</text>';
      if (vk(n).length) {
        var open = st.exp.has(n._k), cnt = vk(n).length, bx, by = n._h / 2;
        if (st.mode === 'list') bx = -2; else if (n._side === 1) bx = n._w + 2; else if (n._side === -1) bx = -2; else { bx = n._w / 2; by = n._h + 2; }
        b += '<g transform="translate(' + bx + ',' + by + ')"><circle r="9" fill="' + (open ? 'var(--mm-acc)' : cl.c) + '" stroke="var(--mm-bg)" stroke-width="2.4"/><text class="tg" text-anchor="middle" y="4">' + (open ? '−' : fa(cnt)) + '</text></g>';
      }
      if (st.ses && relCount(n)) b += '<g transform="translate(' + (n._w - 7) + ',3)"><title>با بخش‌های دیگر ارتباط دارد</title><circle r="4.500" fill="#ffcf3d" stroke="var(--mm-bg)" stroke-width="1.8"/></g>';
      if (n._vd >= 1 && n._vd <= 2 && n.c && n.c.length) b += '<g class="mmd" transform="translate(' + (st.mode === 'list' ? '-27,' + n._h / 2 : '5,-4') + ')"><title>مطالب کامل این بخش</title>' + (st.mode === 'list' ? '<rect x="-15" y="-19" width="30" height="38" style="fill:transparent;stroke:none;filter:none"/>' : '') + '<circle r="' + (st.mode === 'list' ? 11.5 : 9.5) + '" fill="var(--mm-bg)" stroke="var(--mm-line)" stroke-width="1.2"/><path d="M0-3.4C-1.600-4.700-4-4.900-5.600-4.500V3.700C-4 3.300-1.600 3.500 0 4.800 1.600 3.500 4 3.300 5.600 3.700V-4.500C4-4.900 1.600-4.700 0-3.400ZV4.800"/></g>';
      if (n._dep >= 2 && n._dep <= 3 && !n.k && done.has(nid(n))) b += '<g transform="translate(' + (n._w - 6) + ',' + (n._h - 1) + ')"><circle r="8" fill="#2f9e44" stroke="var(--mm-bg)" stroke-width="2"/><text text-anchor="middle" y="3.6" font-size="10" style="fill:#fff;font-weight:900">✓</text></g>';
      o.bd.innerHTML = b;
    }
    function update(instant) {
      pickMode();
      var vis = layout(), keep = new Set(), mq = st.q ? norm(st.q) : '', anyHit = false;
      vis.forEach(function (n) { keep.add(n._k); });
      vis.forEach(function (n) {
        var o = nodes.get(n._k);
        if (!o) {
          o = makeNode(); nodes.set(n._k, o);
          var par = n._p && nodes.get(n._p._k);
          o.x = par ? par.x + (par.n._w - n._w) / 2 : n._x; o.y = par ? par.y + (par.n._h - n._h) / 2 : n._y - n._h / 2; o.op = 0;
        }
        o.n = n; o.tx = n._x; o.ty = n._y - n._h / 2; o.top = 1; o.gone = false; o.g.style.pointerEvents = '';
        o.hit = !!mq && n._n.indexOf(mq) >= 0; if (o.hit) anyHit = true;
        o.pulse = !!(st.hl && st.hl.indexOf(n._k) >= 0);
        paint(n, o);
        if (instant) { o.x = o.tx; o.y = o.ty; o.op = 1; }
      });
      vis.forEach(function (n) { var o = nodes.get(n._k); o.dim = !!mq && anyHit && !o.hit; o.g.classList.toggle('dim', o.dim); });
      nodes.forEach(function (o, k) {
        if (!keep.has(k)) {
          var anc = o.n; while (anc && !keep.has(anc._k)) anc = anc._p;
          var a = anc && nodes.get(anc._k); if (a) { o.tx = a.tx + (a.n._w - o.n._w) / 2; o.ty = a.ty + (a.n._h - o.n._h) / 2; }
          o.top = 0; o.gone = true; o.g.style.pointerEvents = 'none';
        }
      });
      order = vis; applyFocus(); renderProg();
      if (st.mode === 'list') {
        stage.style.height = Math.ceil(st._contentH) + 'px'; svg.style.height = Math.ceil(st._contentH) + 'px';
        cam.s = cam.ts = 1; cam.x = cam.tx = 0; cam.y = cam.ty = 0;
      } else { stage.style.height = ''; svg.style.height = ''; }
      tick();
    }
    var mb = null;
    function drawMini() {
      if (st.mode !== 'bi' || !order.length) return;
      var b = bbox(), bw = Math.max(1, b.x1 - b.x0), bh = Math.max(1, b.y1 - b.y0), ms = Math.min(138 / bw, 84 / bh), ox = (150 - bw * ms) / 2, oy = (96 - bh * ms) / 2;
      mb = { b: b, ms: ms, ox: ox, oy: oy };
      var h = '';
      order.forEach(function (n) { var o = nodes.get(n._k); if (!o) return; h += '<rect x="' + (ox + (o.x - b.x0) * ms).toFixed(1) + '" y="' + (oy + (o.y - b.y0) * ms).toFixed(1) + '" width="' + Math.max(2, n._w * ms).toFixed(1) + '" height="' + Math.max(1.6, n._h * ms).toFixed(1) + '" rx="1.5" fill="' + nodeStyle(n).c + '" opacity="' + (n._vd < 2 ? 0.95 : 0.55) + '"/>'; });
      var vx = ox + (-cam.x / cam.s - b.x0) * ms, vy = oy + (-cam.y / cam.s - b.y0) * ms, vw = W / cam.s * ms, vh = H / cam.s * ms;
      h += '<rect x="' + vx.toFixed(1) + '" y="' + vy.toFixed(1) + '" width="' + vw.toFixed(1) + '" height="' + vh.toFixed(1) + '" fill="none" stroke="var(--mm-acc)" stroke-width="1.6" rx="2"/>';
      msvg.innerHTML = h;
    }
    function miniGo(e) {
      if (!mb) return; var r = mini.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * 150, py = (e.clientY - r.top) / r.height * 96;
      var wx = (px - mb.ox) / mb.ms + mb.b.x0, wy = (py - mb.oy) / mb.ms + mb.b.y0;
      cam.tx = W / 2 - wx * cam.ts; cam.ty = H / 2 - wy * cam.ts; tick();
    }
    var mdrag = false;
    mini.addEventListener('pointerdown', function (e) { e.stopPropagation(); mdrag = true; mini.setPointerCapture(e.pointerId); miniGo(e); });
    mini.addEventListener('pointermove', function (e) { if (mdrag) { e.stopPropagation(); miniGo(e); } });
    mini.addEventListener('pointerup', function () { mdrag = false; });
    var lastT = 0;
    function tick() { if (!raf && !destroyed) { lastT = 0; raf = requestAnimationFrame(frame); } }
    function frame(now) {
      raf = 0; if (!DATA || destroyed) return; var moving = false, dt = lastT ? Math.min(400, now - lastT) / 16.7 : 1; lastT = now;
      /* same speed on slow and fast screens */
      var ease = 1 - Math.pow(.78, dt), ce = 1 - Math.pow(.8, dt);
      nodes.forEach(function (o, k) {
        var dx = o.tx - o.x, dy = o.ty - o.y, dop = o.top - o.op;
        if (Math.abs(dx) > .4 || Math.abs(dy) > .4 || Math.abs(dop) > .02) { o.x += dx * ease; o.y += dy * ease; o.op += dop * ease; moving = true; }
        else { o.x = o.tx; o.y = o.ty; o.op = o.top; if (o.gone) { o.g.remove(); o.path.remove(); nodes.delete(k); return; } }
        o.g.setAttribute('transform', 'translate(' + o.x + ',' + o.y + ')');
        if (!o.dim) o.g.style.opacity = o.op;
      });
      nodes.forEach(function (o) {
        var n = o.n; if (!n || !n._p || n === st.focus) { o.path.setAttribute('d', ''); return; }
        var po = nodes.get(n._p._k); if (!po) { o.path.setAttribute('d', ''); return; }
        var pn = po.n, d, c = branchColor(n);
        if (st.mode === 'list') {
          var x1 = po.x + pn._w - 16, y1 = po.y + pn._h, x2 = o.x + n._w, y2 = o.y + n._h / 2;
          d = 'M' + x1 + ' ' + y1 + 'V' + (y2 - 9) + 'Q' + x1 + ' ' + y2 + ' ' + (x1 - 9) + ' ' + y2 + 'H' + x2;
        } else {
          var dir = n._side;
          var x1b = pn._side === 0 ? (po.x + pn._w / 2 + dir * pn._w / 2) : po.x + (dir > 0 ? pn._w : 0);
          var y1b = po.y + pn._h / 2, x2b = o.x + (dir > 0 ? 0 : n._w), y2b = o.y + n._h / 2, mx = (x1b + x2b) / 2;
          d = 'M' + x1b + ' ' + y1b + 'C' + mx + ' ' + y1b + ' ' + mx + ' ' + y2b + ' ' + x2b + ' ' + y2b;
        }
        o.path.setAttribute('d', d);
        o.path.style.stroke = c; o.path.style.color = c;o.path.style.strokeWidth = st.mode === 'list' ? 2.4 : Math.max(1.6, 7.5 - n._vd * 1.4);
        o.path.style.opacity = Math.min(o.op, 1) * ((o.dim || o.fdim) ? .1 : .8);
      });
      drawCross();
      var cd = (cam.ts - cam.s), cx = (cam.tx - cam.x), cy = (cam.ty - cam.y);
      if (st.mode !== 'list' && (Math.abs(cd) > .002 || Math.abs(cx) > .3 || Math.abs(cy) > .3)) { cam.s += cd * ce; cam.x += cx * ce; cam.y += cy * ce; moving = true; } else { cam.s = cam.ts; cam.x = cam.tx; cam.y = cam.ty; }
      world.setAttribute('transform', 'translate(' + cam.x + ',' + cam.y + ') scale(' + cam.s + ')');
      drawMini();
      if (moving) raf = requestAnimationFrame(frame);
    }
    function drawCross() {
      gX.innerHTML = '';
      if (!DATA || !st.links || !st.ses) return;
      DATA.links.forEach(function (l, li) {
        if (l.s !== st.ses || st.relOff.has(l.type)) return;
        var A = DATA.byId[l.a], B = DATA.byId[l.b]; if (!A || !B) return;
        var a = nodes.get(A._k), b = nodes.get(B._k); if (!a || !b || a.gone || b.gone || a.op < .3 || b.op < .3) return;
        var col = DATA.rel[l.type] || '#777', d, qx, qy;
        if (st.mode === 'list') {
          var ax = a.x, ay = a.y + A._h / 2, bx = b.x, by = b.y + B._h / 2, ox = Math.min(ax, bx) - 26 - Math.min(40, Math.abs(ay - by) * .08);
          d = 'M' + ax + ' ' + ay + 'C' + ox + ' ' + ay + ' ' + ox + ' ' + by + ' ' + bx + ' ' + by; qx = ox + 8; qy = (ay + by) / 2;
        } else {
          var cx1 = a.x + A._w / 2, cy1 = a.y + A._h / 2, cx2 = b.x + B._w / 2, cy2 = b.y + B._h / 2;
          var mx = (cx1 + cx2) / 2 + (cy2 - cy1) * .18, my = (cy1 + cy2) / 2 - (cx2 - cx1) * .18;
          d = 'M' + cx1 + ' ' + cy1 + 'Q' + mx + ' ' + my + ' ' + cx2 + ' ' + cy2;
          var cw = l.type.length * 7.2 + 18, best = null;
          [.5, .42, .58, .34, .66, .26, .74, .18, .82].some(function (t) {
            var px = (1 - t) * (1 - t) * cx1 + 2 * (1 - t) * t * mx + t * t * cx2, py = (1 - t) * (1 - t) * cy1 + 2 * (1 - t) * t * my + t * t * cy2, hit = false;
            if (!best) best = [px, py];
            nodes.forEach(function (o) { if (hit || o.gone || o.op < .2) return; if (px + cw / 2 + 4 > o.x && px - cw / 2 - 4 < o.x + o.n._w && py + 14 > o.y && py - 14 < o.y + o.n._h) hit = true; });
            if (!hit) { best = [px, py]; return true; } return false;
          });
          qx = best[0]; qy = best[1];
        }
        var p = document.createElementNS(NS, 'path'); p.setAttribute('class', 'mmx' + (st.rhl === li ? ' hl' : '')); p.setAttribute('d', d); p.style.stroke = col; gX.appendChild(p);
        var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'mmxl'); g.dataset.l = li;
        var wd = l.type.length * 7.2 + 18; g.setAttribute('transform', 'translate(' + (qx - wd / 2) + ',' + (qy - 10) + ')');
        g.innerHTML = '<rect width="' + wd + '" height="20" rx="10" style="fill:' + col + '"/><text x="' + wd / 2 + '" y="14" text-anchor="middle" direction="rtl">' + esc(l.type) + '</text>';
        gX.appendChild(g);
      });
    }

    /* ---------- camera ---------- */
    function bbox() {
      var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      order.forEach(function (n) { x0 = Math.min(x0, n._x); x1 = Math.max(x1, n._x + n._w); y0 = Math.min(y0, n._y - n._h / 2); y1 = Math.max(y1, n._y + n._h / 2); });
      return { x0: x0, x1: x1, y0: y0, y1: y1 };
    }
    function fit(anim) {
      if (st.mode === 'list') { tick(); return; }
      size(); var b = bbox(), pad = 30, bw = b.x1 - b.x0, bh = b.y1 - b.y0;
      var s = Math.min((W - pad * 2) / bw, (H - pad * 2) / bh, 1.25);
      cam.ts = s; cam.tx = (W - bw * s) / 2 - b.x0 * s; cam.ty = (H - bh * s) / 2 - b.y0 * s;
      if (!anim) { cam.s = cam.ts; cam.x = cam.tx; cam.y = cam.ty; }
      tick();
    }
    function zoomAt(f, px, py) {
      if (st.mode === 'list') return;
      var s2 = Math.max(.15, Math.min(3.2, cam.ts * f)), k = s2 / cam.ts;
      cam.tx = px - (px - cam.tx) * k; cam.ty = py - (py - cam.ty) * k; cam.ts = s2; tick();
    }
    function ensureVisible(n) {
      if (st.mode === 'list') return;
      size(); var ks = kids(n); if (!ks.length) return; var pad = 26, s = cam.ts;
      var xs = ks.map(function (c) { return c._x; }).concat(ks.map(function (c) { return c._x + c._w; })).concat([n._x, n._x + n._w]);
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs);
      var y0 = Math.min.apply(null, ks.map(function (c) { return c._y - c._h / 2; })), y1 = Math.max.apply(null, ks.map(function (c) { return c._y + c._h / 2; }));
      var L = cam.tx + x0 * s, R = cam.tx + x1 * s, T = cam.ty + y0 * s, B = cam.ty + y1 * s;
      if (B - T > H - pad * 2) cam.ty += (H / 2) - ((T + B) / 2); else { if (T < pad) cam.ty += pad - T; else if (B > H - pad) cam.ty -= B - (H - pad); }
      if (R - L > W - pad * 2) cam.tx += (W / 2) - ((L + R) / 2); else { if (L < pad) cam.tx += pad - L; else if (R > W - pad) cam.tx -= R - (W - pad); }
    }
    function expandTo(n) { var a = n._p; while (a && a !== st.focus._p) { st.exp.add(a._k); a = a._p; } }
    function centerOn(ns, zoom) {
      if (st.mode === 'list') { var o = nodes.get(ns[0]._k); if (o) { var r = o.g.getBoundingClientRect(); scroller().scrollBy({ top: r.top + (o.ty - o.y) - 120, behavior: 'smooth' }); } return; }
      size(); var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      ns.forEach(function (n) { x0 = Math.min(x0, n._x); x1 = Math.max(x1, n._x + n._w); y0 = Math.min(y0, n._y - n._h / 2); y1 = Math.max(y1, n._y + n._h / 2); });
      var s = Math.min((W - 80) / (x1 - x0 + 40), (H - 120) / (y1 - y0 + 40), zoom || 1.15); s = Math.max(.35, s);
      cam.ts = s; cam.tx = W / 2 - ((x0 + x1) / 2) * s; cam.ty = H / 2 - ((y0 + y1) / 2) * s; tick();
    }
    function focusNode(n) { expandTo(n); update(); centerOn([n]); }

    /* ---------- info / relations ---------- */
    function pathOf(n) { var a = []; while (n && n !== DATA.root) { a.unshift(n.t); n = n._p; } return a; }
    function relsOf(n) {
      var h = ''; if (!n.id) return h;
      DATA.links.forEach(function (l) {
        var other = l.a === n.id ? l.b : l.b === n.id ? l.a : null; if (!other || !DATA.byId[other]) return;
        var c = DATA.rel[l.type] || '#777';
        h += '<div style="margin-top:4px"><span class="pill" style="background:' + c + '">' + l.type + '</span>' + esc(l.desc) + ' ← <a data-go="' + DATA.byId[other]._k + '">' + esc(DATA.byId[other].t) + '</a></div>';
      });
      return h;
    }
    function showInfo(n) {
      var p = pathOf(n._p || n).slice(-4).map(esc).join(' ‹ ');
      var h = '<button type="button" class="x" aria-label="بستن">✕</button>' + (p ? '<small>' + p + '</small>' : '') + '<b>' + (n.k ? KIND[n.k][0] + ' ' + KIND[n.k][1] + ': ' : '') + esc(n.t) + '</b>';
      if (vk(n).length) h += '<small>' + fa(vk(n).length) + ' زیرشاخه' + (st.exp.has(n._k) ? '' : ' · برای باز شدن بزنید') + '</small>';
      h += relsOf(n);
      if (n._dep >= 2 && n !== st.focus) {
        var dn = done.has(nid(n)), hasK = n.c && n.c.length;
        h += '<div class="ia" data-n="' + n._k + '">' + (hasK ? '<button type="button" data-ia="full">📖 مطالب کامل</button><button type="button" data-ia="fcs" class="' + (st.fcs === n._k ? 'on' : '') + '">🎯 ' + (st.fcs === n._k ? 'لغو تمرکز' : 'تمرکز روی این شاخه') + '</button>' : '') +
          '<button type="button" data-ia="done" class="' + (dn ? 'ok' : '') + '">' + (dn ? '✓ یاد گرفته‌ام' : '☐ یاد گرفتم') + '</button></div>';
      }
      info.style.setProperty('--ic', branchColor(n));
      info.innerHTML = h; info.hidden = false;
    }
    function showRel(li) {
      var l = DATA.links[li], A = DATA.byId[l.a], B = DATA.byId[l.b]; if (!A || !B) return;
      stopTour(); st.rhl = li; st.hl = [A._k, B._k];
      expandTo(A); expandTo(B); update();
      centerOn([A, B], 1.05);
      var c = DATA.rel[l.type] || '#777';
      info.innerHTML = '<button type="button" class="x" aria-label="بستن">✕</button><span class="pill" style="background:' + c + '">' + l.type + '</span><b>' + esc(A.t) + '</b> ⟷ <b>' + esc(B.t) + '</b><div>' + esc(l.desc) + '</div>'; info.hidden = false;
      setTimeout(function () { st.hl = null; st.rhl = null; update(); }, 3600);
    }

    /* ---------- tour ---------- */
    function stopTour() { clearTimeout(tourT); tourT = 0; tourI = -1; var b = $('[data-a="tour"]'); if (b) { b.classList.remove('on'); b.textContent = 'تور'; } }
    function tourStep() {
      var ks = st.focus.c.filter(function (c) { return st.kinds || !c.k; });
      tourI++; if (tourI >= ks.length) { stopTour(); st.exp = new Set([st.focus._k]); update(); fit(true); info.hidden = true; return; }
      var n = ks[tourI];
      st.exp = new Set([st.focus._k]); st.exp.add(n._k); st.sel = n._k; update();
      var sub = kids(n);
      centerOn([n].concat(sub), 1.05);
      info.innerHTML = '<button type="button" class="x" aria-label="بستن">✕</button><small>تور ' + fa(tourI + 1) + ' از ' + fa(ks.length) + '</small><b>' + esc(n.t) + '</b><small>' + sub.slice(0, 6).map(function (c) { return esc(c.t); }).join(' · ') + '</small>'; info.hidden = false;
      tourT = setTimeout(tourStep, 4200);
    }
    function startTour() {
      if (tourT) { stopTour(); return; }
      var b = $('[data-a="tour"]'); b.classList.add('on'); b.textContent = 'توقف تور'; tourI = -1; tourStep();
    }

    /* ---------- events ---------- */
    var drag = null, pts = new Map(), pinch0 = 0, lastScroll = 0;
    var onScroll = function () { if (st.mode === 'list' && !ownScroll) lastScroll = Date.now(); };
    addEventListener('scroll', onScroll, { passive: true, capture: true });
    stage.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.mm-zoom,.mm-info')) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) { var a = Array.from(pts.values()); pinch0 = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y); }
      drag = { x: e.clientX, y: e.clientY, tx: cam.tx, ty: cam.ty, moved: false, t: e.target.closest('.mmn'), l: e.target.closest('.mmxl'), d: e.target.closest('.mmd') };
      if (st.mode === 'bi' && (el.classList.contains('mm-full') || e.pointerType === 'mouse')) { try { stage.setPointerCapture(e.pointerId); } catch (_) { } }
    });
    stage.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'mouse' && !pts.size) { hoverAt(e); return; }
      if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (st.mode !== 'bi') { if (drag && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) drag.moved = true; return; }
      if (pts.size === 2 && el.classList.contains('mm-full')) {
        var a = Array.from(pts.values()), d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y), r = stage.getBoundingClientRect();
        if (pinch0) { zoomAt(d / pinch0, (a[0].x + a[1].x) / 2 - r.left, (a[0].y + a[1].y) / 2 - r.top); cam.s = cam.ts; cam.x = cam.tx; cam.y = cam.ty; } pinch0 = d; if (drag) drag.moved = true; return;
      }
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 5) { drag.moved = true; stage.classList.add('drag'); }
      if (drag.moved && (el.classList.contains('mm-full') || e.pointerType === 'mouse')) { cam.tx = drag.tx + dx; cam.ty = drag.ty + dy; cam.x = cam.tx; cam.y = cam.ty; world.setAttribute('transform', 'translate(' + cam.x + ',' + cam.y + ') scale(' + cam.s + ')'); }
    });
    function nearestX(n) { for (var a = n; a; a = a._p) if (a.x) return a.x; return null; }
    function openFull(n) {
      if (!n) return; var old = document.querySelector('.mmfp'); if (old) old.remove();
      var col = branchColor(n), base = BASE.replace(/ld-modules\/[^\/]*$/, ''), x = nearestX(n), sr = sessionRoot(n), pg = sr && DATA.pages && DATA.pages[sr.id];
      var list = function (m, d) { var h = '<ul>'; (m.c || []).forEach(function (c) { var k = c.k ? KIND[c.k] : null; h += '<li>' + (k ? '<span class="kd" style="background:' + KCOL[c.k] + '">' + k[0] + ' ' + k[1] + '</span>' : '') + ((c.c && c.c.length) ? '<b>' + esc(c.t) + '</b>' : esc(c.t)) + ((c.c && c.c.length) ? list(c, d + 1) : '') + '</li>'; }); return h + '</ul>'; };
      var rs = []; (function w(m) { if (m.id) DATA.links.forEach(function (l) { var o = l.a === m.id ? DATA.byId[l.b] : l.b === m.id ? DATA.byId[l.a] : null; if (o) rs.push('<span style="--c:' + (DATA.rel[l.type] || '#777') + '"><b style="color:' + (DATA.rel[l.type] || '#777') + '">' + esc(l.type) + ':</b> ' + esc(o.t) + '</span>'); }); (m.c || []).forEach(w); })(n);
      var path = []; for (var a = n._p; a && a !== DATA.root; a = a._p) path.unshift(esc(a.t));
      var ov = document.createElement('div'); ov.className = 'mmfp'; ov.style.setProperty('--fc', col);
      ov.innerHTML = '<div class="box" role="dialog" aria-modal="true"><div class="hd"><small>' + path.join(' ‹ ') + '</small><h3>' + esc(n.t) + '</h3></div><div class="bd">' + list(n, 0) + (rs.length ? '<div class="rl">' + rs.slice(0, 12).join('') + '</div>' : '') + '</div>' +
        '<div class="ft">' + (x ? '<a class="pri" href="' + base + 'Learning-Disorders-Sessions-1-8-Explorer.html#' + x + '" target="_blank" rel="noopener">📖 متن کامل این بخش در مرورگر جلسات</a>' : '') +
        '<a href="' + base + 'Learning-Disorders-Animated-Lesson.html" target="_blank" rel="noopener">🎓 درس تعاملی</a><button type="button" data-x>بستن ✕</button>' + (pg ? '<span class="src">منبع: ' + esc(pg) + '</span>' : '') + '</div></div>';
      var close = function () { ov.remove(); document.removeEventListener('keydown', kk); };
      var kk = function (e) { if (e.key === 'Escape') close(); };
      ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('[data-x]')) close(); });
      document.addEventListener('keydown', kk); document.body.appendChild(ov);
    }
    function nearestXDummy() { }
    function flowFor(k) {
      var key = k || st.sel, on = new Set();
      if (key && DATA.byKey[key]) { var n = DATA.byKey[key]; while (n) { on.add(n._k); n = n._p; } (DATA.byKey[key].c || []).forEach(function (c) { on.add(c._k); }); }
      nodes.forEach(function (o, kk) { o.path.classList.toggle('flow', !!key && on.has(kk) && !!o.n && !!o.n._p && on.has(o.n._p._k)); });
    }
    function hoverAt(e) {
      var g = e.target.closest && e.target.closest('.mmn'), k = g ? g.dataset.k : null;
      if (k === st.hover) return; st.hover = k;
      if (st.q) return;
      var on = new Set(); if (k) { var n = DATA.byKey[k]; while (n) { on.add(n._k); n = n._p; } (DATA.byKey[k].c || []).forEach(function (c) { on.add(c._k); }); }
      nodes.forEach(function (o, kk) { o.g.classList.toggle('dim2', !!k && !on.has(kk)); });
      flowFor(k);
    }
    stage.addEventListener('pointerleave', function () { if (st.hover) { st.hover = null; nodes.forEach(function (o) { o.g.classList.remove('dim2'); }); flowFor(null); } });
    function up(e) {
      pts.delete(e.pointerId); pinch0 = 0; stage.classList.remove('drag');
      if (e.type === 'pointercancel' || Date.now() - lastScroll < 120) { if (drag) drag.moved = true; }
      if (drag && !drag.moved) {
        if (drag.d && drag.t) { openFull(DATA.byKey[drag.t.dataset.k]); }
        else if (drag.l) { showRel(+drag.l.dataset.l); }
        else if (drag.t) toggle(DATA.byKey[drag.t.dataset.k]);
        else info.hidden = true;
      }
      if (!pts.size) drag = null;
    }
    stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
    stage.addEventListener('wheel', function (e) {
      if (st.mode !== 'bi' || (!el.classList.contains('mm-full') && !e.ctrlKey && !e.metaKey)) return;
      e.preventDefault(); var r = stage.getBoundingClientRect(); zoomAt(e.deltaY < 0 ? 1.12 : 1 / 1.12, e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    stage.addEventListener('keydown', function (e) { var g = e.target.closest && e.target.closest('.mmn'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(DATA.byKey[g.dataset.k]); } });
    info.addEventListener('click', function (e) {
      if (e.target.closest('.x')) { info.hidden = true; return; }
      var ia = e.target.closest('[data-ia]');
      if (ia) {
        var n0 = DATA.byKey[ia.parentNode.dataset.n], k0 = ia.dataset.ia; if (!n0) return;
        if (k0 === 'full') openFull(n0);
        else if (k0 === 'fcs') { st.fcs = st.fcs === n0._k ? null : n0._k; if (st.fcs) { expandTo(n0); st.exp.add(n0._k); update(); centerOn([n0].concat(kids(n0)), 1.05); } else applyFocus(); showInfo(n0); tick(); }
        else if (k0 === 'done') { var id0 = nid(n0); done.has(id0) ? done.delete(id0) : done.add(id0); saveDone(); update(); showInfo(n0); }
        return;
      } var a = e.target.closest('[data-go]'); if (a) { var n = DATA.byKey[a.dataset.go]; st.sel = n._k; st.hl = [n._k]; focusNode(n); showInfo(n); setTimeout(function () { st.hl = null; update(); }, 3200); } });
    var orbit = null, stepper = null;
    function openSteps() {
      var go = function () {
        if (orbit) { orbit.destroy(); orbit = null; } if (stepper) stepper.destroy();
        var top = st.ses && DATA.byId['S' + st.ses] ? DATA.byId['S' + st.ses] : DATA.root;
        stepper = G.LDSteps.mount(el, { DATA: DATA, top: top, onClose: closeOrbit });
        el.classList.add('orbit'); stepper.open();
        if (!el.classList.contains('mm-full')) { var r = el.getBoundingClientRect(); if (r.top < 0 || r.top > 200) scroller().scrollBy({ top: r.top - 80, behavior: 'smooth' }); }
      };
      if (G.LDSteps) return go();
      var s = document.createElement('script'); s.src = BASE.replace(/ld-mindmap\.js.*$/, 'ld-steps.js'); s.onload = go; document.head.appendChild(s);
    }
    function closeOrbit() { el.classList.remove('orbit'); if (orbit) { orbit.destroy(); orbit = null; } if (stepper) { stepper.destroy(); stepper = null; } setTimeout(function () { update(true); fit(false); }, 30); }
    function openOrbit() {
      var go = function () {
        if (orbit) orbit.destroy(); if (stepper) { stepper.destroy(); stepper = null; }
        var top = st.ses && DATA.byId['S' + st.ses] ? DATA.byId['S' + st.ses] : DATA.root;
        var start = st.sel && DATA.byKey[st.sel]; var ok = false; for (var x = start; x; x = x._p) if (x === top) ok = true;
        orbit = G.LDOrbit.mount(el, { DATA: DATA, top: top, norm: norm, onClose: closeOrbit });
        el.classList.add('orbit'); orbit.open(ok ? start : top);
        if (el.scrollIntoView && !el.classList.contains('mm-full')) { var r = el.getBoundingClientRect(); if (r.top < 0 || r.top > 200) scroller().scrollBy({ top: r.top - 80, behavior: 'smooth' }); }
      };
      if (G.LDOrbit) return go();
      var s = document.createElement('script'); s.src = BASE.replace(/ld-mindmap\.js.*$/, 'ld-orbit.js'); s.onload = go; document.head.appendChild(s);
    }    function collapse(n) { st.exp.delete(n._k); (n.c || []).forEach(collapse); }
    var ownScroll = 0;
    function holdRow(dy) {
      if (Math.abs(dy) < 1) return;
      var sc = scroller(), was = sc.scrollTop;
      clearTimeout(ownScroll); ownScroll = setTimeout(function () { ownScroll = 0; }, 90);
      sc.scrollBy({ top: dy, left: 0, behavior: 'instant' });
      var d = sc.scrollTop - was; nodes.forEach(function (o) { o.y += d; o.g.setAttribute('transform', 'translate(' + o.x + ',' + o.y + ')'); });
    }
    function toggle(n) {
      if (!n) return; stopTour();
      if (st.recall && !(n.c && n.c.length) && n._vd >= 2) { st.reveal.add(n._k); st.sel = n._k; update(); showInfo(n); return; }
      st.sel = n._k;
      var o0 = nodes.get(n._k), y0 = o0 ? o0.ty : 0, sx = o0 ? cam.tx + (o0.tx + n._w / 2) * cam.ts : 0, sy = o0 ? cam.ty + (o0.ty + n._h / 2) * cam.ts : 0, opening = false;
      if (n.c && n.c.length) {
        if (st.exp.has(n._k)) collapse(n);
        else {
          opening = true;
          if (st.acc && n._p) (n._p.c || []).forEach(function (sib) { if (sib !== n) collapse(sib); });
          st.exp.add(n._k);
        }
      }
      update(); showInfo(n);
      if (st.mode === 'list' && o0) holdRow(o0.ty - y0);
      if (st.mode === 'bi') { cam.tx = sx - (n._x + n._w / 2) * cam.ts; cam.ty = sy - n._y * cam.ts; if (opening) ensureVisible(n); }
      tick(); flowFor(null);
    }
    var qi = $('input[type=search]'), qt = 0, expB = null;
    qi.addEventListener('input', function () {
      clearTimeout(qt); qt = setTimeout(function () {
        st.q = qi.value.trim(); stopTour();
        if (st.q.length > 1) {
          if (!expB) expB = new Set(st.exp); else st.exp = new Set(expB);
          var m = norm(st.q), first = null;
          (function w(n) { if (n._n.indexOf(m) >= 0) { if (!first) first = n; var p = n._p; while (p && p !== st.focus._p) { st.exp.add(p._k); p = p._p; } } (n.c || []).forEach(w); })(st.focus);
          update(); if (first) centerOn([first], 1);
        } else { st.q = ''; if (expB) { st.exp = expB; expB = null; } update(); }
      }, 220);
    });
    el.addEventListener('click', function (e) {
      var rt = e.target.closest('[data-rt]'); if (rt) { var t = rt.dataset.rt; st.relOff.has(t) ? st.relOff.delete(t) : st.relOff.add(t); buildRels(); drawCross(); return; }
      var ri = e.target.closest('.mm-ri'); if (ri) { showRel(+ri.dataset.l); stage.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; }
      var b = e.target.closest('button[data-a],button[data-s]'); if (!b) return;
      if (b.dataset.s !== undefined) { setSession(+b.dataset.s); return; }
      var a = b.dataset.a;
      if (a === 'tl' || /^(tour|orb|stp|lay|open|close|full)$/.test(a)) { var tb = $('.mm-bar'), on = a === 'tl' && !tb.classList.contains('tools'); tb.classList.toggle('tools', on); $('.mm-tl').setAttribute('aria-expanded', on); $('.mm-tl').textContent = on ? 'بستن ابزارها' : 'ابزارها'; }
      if (a === 'open') { stopTour(); (function w(x) { if (x.c && x.c.length) { if (/^(fullbr|cardsbr)/.test(x.id || '') && x !== st.focus) return; st.exp.add(x._k); x.c.forEach(w); } })(st.focus); update(); fit(true); }
      else if (a === 'close') { stopTour(); st.exp = new Set([st.focus._k]); update(); fit(true); }
      else if (a === 'tour') startTour();
      else if (a === 'next') nextTodo();
      else if (a === 'rst') { if (confirm('پیشرفت این جلسه پاک شود؟')) { units().forEach(function (n) { done.delete(nid(n)); }); saveDone(); update(); } }
      else if (a === 'acc') { st.acc = !st.acc; b.classList.toggle('on', st.acc); }
      else if (a === 'det') { st.kinds = !st.kinds; b.classList.toggle('on', st.kinds); update(); fit(true); }
      else if (a === 'lnk') { st.links = !st.links; b.classList.toggle('on', st.links); drawCross(); }
      else if (a === 'rec') { st.recall = !st.recall; st.reveal = new Set(); b.classList.toggle('on', st.recall); update(); }
      else if (a === 'orb') { openOrbit(); }
      else if (a === 'stp') { openSteps(); }
      else if (a === 'lay') { st.pref = st.mode === 'list' ? 'bi' : 'list'; update(true); fit(false); }
      else if (a === 'zin') zoomAt(1.3, W / 2, H / 2);
      else if (a === 'zout') zoomAt(1 / 1.3, W / 2, H / 2);
      else if (a === 'fit') fit(true);
      else if (a === 'full') setFull(!el.classList.contains('mm-full'));
    });
    function setFull(on) {
      el.classList.toggle('mm-full', on); document.body.style.overflow = on ? 'hidden' : '';
      var btn = $('[data-a="full"]'); btn.textContent = on ? 'خروج' : 'تمام‌صفحه'; btn.classList.toggle('on', on);
      setHint();
      setTimeout(function () { el.style.setProperty('--barh', ($('.mm-bar').offsetHeight || 110) + 'px'); update(true); fit(true); }, 60);
    }
    var kd = function (e) { if (e.key === 'Escape') { if (st.fcs) { st.fcs = null; applyFocus(); tick(); } else if (el.classList.contains('mm-full')) setFull(false); } };
    document.addEventListener('keydown', kd);
    var lastW = 0;
    var ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(function () {
      if (!DATA || !st.focus) return; var w = Math.round(el.getBoundingClientRect().width); if (!w || w === lastW) return; lastW = w;
      var before = st.mode; update(true); if (st.mode !== before || cam.s === cam.ts) fit(false);
    }) : null; if (ro) ro.observe(el);

    /* ---------- boot ---------- */
    var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    Promise.all([load(opts.data || 'ld-data/mindmap.json'), fontsReady]).then(function () {
      var l = $('.mm-load'); if (l) l.remove(); buildChips(); setHint();
      setSession(st.ses, false); size(); fit(false);
      if (opts.full) setFull(true);
    }).catch(function (err) { var l = $('.mm-load'); if (l) l.textContent = 'بارگذاری نقشه ناموفق بود'; console.error(err); });
    el._dbg = { st: st, nodes: nodes, cam: cam, byKey: function (k) { return DATA.byKey[k]; } };
    return { el: el, setSession: function (n) { if (DATA) setSession(n); else opts.session = n; }, destroy: function () { destroyed = true; stopTour(); removeEventListener('scroll', onScroll, true); document.removeEventListener('keydown', kd); if (ro) ro.disconnect(); } };
  }
  G.LDMindMap = { mount: mount };
})(window);
