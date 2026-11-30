/* LDSteps — "مرحله‌ای": a guided, step-by-step walk through a mind map.
   One branch per step; its points appear one by one (Next), with progress, recap and keyboard support.
   Usage: LDSteps.mount(el, {DATA, top, onClose}) -> {open(), destroy()} */
(function (G) {
  'use strict';
  var PAL = ['#e8590c', '#2f9e44', '#1971c2', '#9c36b5', '#e03131', '#0c8599', '#d9480f', '#5f3dc4', '#c2255c', '#2b8a3e', '#1864ab', '#a61e4d'];
  var KIND = { ex: ['🧪', 'مثال'], tip: ['💡', 'نکته'], book: ['📖', 'ارجاع'], cue: ['🔑', 'کلید'] };
  var KC = { ex: '#e8710a', tip: '#d4a100', book: '#2f7bd6', cue: '#c2327f' };
  var fa = function (n) { return String(n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };

  function css() {
    if (document.getElementById('ldstp-css')) return;
    var s = document.createElement('style'); s.id = 'ldstp-css';
    s.textContent = [
      '.stp{display:none;flex-direction:column;--sc:var(--mm-acc,#0a6f8a)}',
      '.ldmm.orbit .stp{display:flex}',
      '.ldmm.orbit .mm-bar input[type=search]{display:none}',
      '.ldmm.orbit .mm-stage,.ldmm.orbit .mm-rels,.ldmm.orbit .mm-r2,.ldmm.orbit .mm-ses{display:none!important}',
      '.stp-top{display:flex;gap:8px;align-items:center;padding:8px 10px;border-bottom:1px solid var(--mm-line)}',
      '.stp-dots{flex:1;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px 1px;min-width:0}',
      '.stp-dots::-webkit-scrollbar{display:none}',
      '.ldmm .stp-dots button{flex:none;width:32px;height:32px;padding:0;border-radius:50%;font-weight:800;font-size:13px;display:grid;place-items:center;position:relative}',
      '.ldmm .stp-dots button.done{background:color-mix(in srgb,var(--c) 22%,var(--mm-bg));border-color:var(--c);color:var(--mm-ink)}',
      '.ldmm .stp-dots button.cur{background:var(--c);border-color:var(--c);color:#fff;box-shadow:0 0 0 4px color-mix(in srgb,var(--c) 28%,transparent);transform:scale(1.08)}',
      '.ldmm .stp-dots button.weak{border-color:#e03131;box-shadow:0 0 0 2px color-mix(in srgb,#e03131 32%,transparent)}',
      '.ldmm .stp-dots button.mast:after{content:"✓";position:absolute;bottom:-5px;inset-inline-end:-3px;width:15px;height:15px;border-radius:50%;background:#16a34a;color:#fff;font-size:10px;display:grid;place-items:center}',
      '.stp-wk{margin-top:16px;padding:12px;border-radius:14px;border:1px dashed #e03131;background:color-mix(in srgb,#e03131 7%,var(--mm-bg))}',
      '.stp-bar{height:5px;background:color-mix(in srgb,var(--mm-ink) 9%,transparent);position:relative;overflow:hidden}',
      '.stp-bar i{position:absolute;inset-block:0;inset-inline-start:0;width:0;background:linear-gradient(90deg,var(--sc),color-mix(in srgb,var(--sc) 50%,#fff));transition:width .5s cubic-bezier(.3,.8,.2,1)}',
      '.stp-body{padding:18px 16px 8px;min-height:380px;max-height:min(64vh,620px);overflow:auto;scroll-behavior:smooth;background:radial-gradient(circle at 100% 0%,color-mix(in srgb,var(--sc) 11%,transparent),transparent 55%)}',
      '.stp-hd{display:flex;align-items:center;gap:14px;margin-bottom:16px;animation:stpin .5s both}',
      '.stp-num{flex:none;width:54px;height:54px;border-radius:18px;background:linear-gradient(135deg,var(--sc),color-mix(in srgb,var(--sc) 55%,#000));color:#fff;display:grid;place-items:center;font-size:22px;font-weight:900;box-shadow:0 12px 24px -12px var(--sc)}',
      '.stp-hd h3{margin:0;font-size:clamp(17px,3.4vw,22px);line-height:1.6}',
      '.stp-hd small{display:block;opacity:.7;font-size:12.5px;margin-top:2px}',
      '.stp-list{display:flex;flex-direction:column;gap:9px}',
      '.stp-it{position:relative;border-radius:14px;padding:9px 14px;line-height:1.85;font-size:14.5px;background:color-mix(in srgb,var(--sc) var(--p,8%),var(--mm-bg));border:1px solid color-mix(in srgb,var(--sc) 30%,transparent);border-inline-start:5px solid var(--sc);animation:stpin .45s cubic-bezier(.3,1.2,.4,1) both;margin-inline-start:calc(var(--dp) * 22px)}',
      '.stp-it.new{box-shadow:0 0 0 3px color-mix(in srgb,var(--sc) 35%,transparent),0 12px 26px -14px var(--sc)}',
      '.stp-it.h{font-weight:800;font-size:15.5px}',
      '.stp-it .kd{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:800;color:#fff;background:var(--kc);border-radius:99px;padding:0 9px;margin-inline-end:8px}',
      '.stp-it.k{border-style:dashed;border-inline-start-style:solid;border-inline-start-color:var(--kc);background:color-mix(in srgb,var(--kc) 11%,var(--mm-bg));border-color:color-mix(in srgb,var(--kc) 45%,transparent)}',
      '.stp-it .rl{display:inline-block;margin-inline-start:6px;cursor:pointer;font-size:12px;background:#ffcf3d;color:#3a2d00;border-radius:99px;padding:0 8px;font-weight:800}',
      '.stp-it .rd{display:none;margin-top:6px;font-size:13px;opacity:.9;border-top:1px dashed var(--mm-line);padding-top:5px}',
      '.stp-it.open .rd{display:block}',
      '@keyframes stpin{from{opacity:0;transform:translateX(26px) scale(.97)}to{opacity:1;transform:none}}',
      '.stp-q{border:1px solid color-mix(in srgb,var(--sc) 35%,transparent);border-radius:18px;padding:16px;background:color-mix(in srgb,var(--sc) 7%,var(--mm-bg));animation:stpin .45s both}',
      '.stp-qp{font-size:16px;line-height:1.9;margin-bottom:12px}',
      '.stp-qa{display:flex;flex-direction:column;gap:8px;margin-bottom:12px}',
      '.stp-qb{display:flex;gap:8px;flex-wrap:wrap}',
      '.ldmm .stp-qb button{padding:7px 20px;font-size:13.5px}',
      '.ldmm .stp-qb button.pri{background:var(--sc);color:#fff;border-color:var(--sc);font-weight:800}',
      '.stp-end{text-align:center;padding:26px 8px;animation:stpin .5s both}',
      '.stp-end h3{font-size:20px;margin:6px 0}',
      '.stp-rc{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:14px}',
      '.ldmm .stp-rc button{border-radius:14px;padding:6px 14px;border-color:var(--c);white-space:normal;text-align:start;line-height:1.6}',
      '.stp-ft{display:flex;align-items:center;gap:8px;padding:10px 12px;border-top:1px solid var(--mm-line);background:color-mix(in srgb,var(--mm-bg) 96%,var(--sc))}',
      '.stp-ft .sp{flex:1;font-size:12.5px;opacity:.75;text-align:center}',
      '.ldmm .stp-ft button{padding:7px 18px;font-size:13.5px}',
      '.ldmm .stp-ft button.pri{background:var(--sc);color:#fff;border-color:var(--sc);font-weight:800;padding:8px 26px}',
      '.ldmm .stp-ft button:disabled{opacity:.4;cursor:default;transform:none}',
      '@media(max-width:700px){.stp-ft{flex-wrap:wrap;gap:6px;padding:8px 10px}.stp-ft .sp{order:-1;flex:1 0 100%;font-size:12px}.ldmm .stp-ft button{padding:7px 11px;font-size:12.5px}.ldmm .stp-ft button.pri{margin-inline-start:auto;padding:8px 18px}}',
      '@media(max-width:700px){.stp-body{min-height:340px;padding:14px 10px 6px}.stp-it{margin-inline-start:calc(var(--dp) * 14px);font-size:14px}.ldmm .stp-ft button{padding:7px 12px}.ldmm .stp-ft button.pri{padding:8px 20px}}',
      '@media(prefers-reduced-motion:reduce){.stp-hd,.stp-it,.stp-end{animation:none!important}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function mount(host, o) {
    css();
    var DATA = o.DATA, TOP = o.top || DATA.root, steps = TOP.c || [];
    var root = document.createElement('div'); root.className = 'stp'; root.tabIndex = 0;
    root.innerHTML = '<div class="stp-top"><button type="button" data-a="x" title="بازگشت به نقشهٔ درختی">✕ نقشه</button><div class="stp-dots"></div></div><div class="stp-bar"><i></i></div>' +
      '<div class="stp-body"></div>' +
      '<div class="stp-ft"><button type="button" data-a="prev">▶ قبلی</button><div class="sp"></div><button type="button" data-a="auto" title="پخش خودکار: نکته‌ها و مرحله‌ها خودشان جلو می‌روند">▶ خودکار</button><button type="button" data-a="all" title="نمایش همهٔ نکته‌های این مرحله">نمایش همه</button><button type="button" data-a="next" class="pri">بعدی ◀</button></div>';
    host.appendChild(root);
    var $ = function (q) { return root.querySelector(q); };
    var body = $('.stp-body'), dots = $('.stp-dots'), bar = $('.stp-bar i'), sp = $('.sp');
    var cur = 0, shown = 0, items = [], ended = false, seen = {}, quiz = null, score = { k: 0, t: 0 }, auto = false, tm = 0;
    var SK = 'ldstp:' + (TOP.id || 'root'), mem = { k: {}, w: {} };
    try { var sv = JSON.parse(localStorage.getItem(SK) || 'null'); if (sv && sv.k && sv.w) mem = sv; } catch (e) {}
    function save() { try { localStorage.setItem(SK, JSON.stringify(mem)); } catch (e) {} }
    function candOf(i) { return flat(steps[i], 0, []).filter(function (x) { return x.n.c && x.n.c.length >= 2 && !x.n.k && x.d <= 1; }).map(function (x) { return x.n; }); }

    function colorOf(i) { var b = steps[i]; return b && b.col ? b.col : PAL[i % PAL.length]; }
    function flat(n, depth, out) { (n.c || []).forEach(function (c) { out.push({ n: c, d: depth }); flat(c, depth + 1, out); }); return out; }
    function relsOf(n) { if (!n.id) return []; var out = []; DATA.links.forEach(function (l) { var x = l.a === n.id ? DATA.byId[l.b] : l.b === n.id ? DATA.byId[l.a] : null; if (x) out.push({ l: l, n: x }); }); return out; }

    function total() { return steps.reduce(function (a, b, i) { return a + 1 + flat(b, 0, []).length; }, 0); }
    function doneCount() { var c = 0; steps.forEach(function (b, i) { if (i < cur) c += 1 + flat(b, 0, []).length; else if (i === cur) c += shown; }); return ended ? total() : c; }

    function weakCls(i) { var c = candOf(i); if (c.some(function (n) { return mem.w[n.t]; })) return ' weak'; if (c.length && c.every(function (n) { return mem.k[n.t]; })) return ' mast'; return ''; }
    function dotsHTML() {
      dots.innerHTML = steps.map(function (b, i) {
        return '<button type="button" data-s="' + i + '" style="--c:' + colorOf(i) + '" class="' + (i === cur && !ended ? 'cur' : (seen[i] || i < cur || ended ? 'done' : '')) + weakCls(i) + '" title="' + esc(b.t) + '">' + fa(i + 1) + '</button>';
      }).join('');
      var c = dots.querySelector('.cur'); if (c) dots.scrollLeft = c.offsetLeft - dots.clientWidth / 2;
    }
    function itemHTML(x, isNew) {
      var n = x.n, kd = n.k ? KIND[n.k] : null, rs = relsOf(n), has = n.c && n.c.length;
      var st = '--dp:' + x.d + (kd ? ';--kc:' + KC[n.k] : '') + ';--p:' + Math.max(4, 12 - x.d * 3) + '%';
      return '<div class="stp-it' + (kd ? ' k' : '') + (has ? ' h' : '') + (isNew ? ' new' : '') + '" style="' + st + '" data-k="' + n._k + '">' +
        (kd ? '<span class="kd">' + kd[0] + ' ' + kd[1] + '</span>' : '') + esc(n.t) +
        (rs.length ? '<span class="rl" title="ارتباط مفهومی">🔗 ' + fa(rs.length) + '</span><div class="rd">' + rs.map(function (r) { return '<div><b style="color:' + (DATA.rel[r.l.type] || '#666') + '">' + esc(r.l.type) + ':</b> ' + esc(r.n.t) + (r.l.desc ? ' — ' + esc(r.l.desc) : '') + '</div>'; }).join('') + '</div>' : '') + '</div>';
    }
    function setProgress() {
      bar.style.width = (doneCount() / total() * 100).toFixed(1) + '%';
      root.style.setProperty('--sc', ended ? 'var(--mm-acc,#0a6f8a)' : colorOf(cur));
      var b = steps[cur];
      sp.textContent = ended ? 'پایان مرور' : 'مرحلهٔ ' + fa(cur + 1) + ' از ' + fa(steps.length) + ' · ' + fa(Math.min(shown, items.length)) + '/' + fa(items.length) + ' نکته';
      $('[data-a=prev]').disabled = !ended && cur === 0 && shown === 0;
      var nx = $('[data-a=next]'); nx.textContent = ended ? '↻ از اول' : (shown >= items.length && cur === steps.length - 1 ? 'پایان ✓' : (shown >= items.length ? 'مرحلهٔ بعد ◀' : 'بعدی ◀'));
      $('[data-a=all]').disabled = ended || shown >= items.length;
    }
    function renderStep(reveal) {
      ended = false; var b = steps[cur]; items = flat(b, 0, []); shown = Math.min(reveal == null ? 0 : reveal, items.length); seen[cur] = 1;
      var h = '<div class="stp-hd"><div class="stp-num">' + fa(cur + 1) + '</div><div><h3>' + esc(b.t) + '</h3><small>' + fa(items.length) + ' نکته در این مرحله</small></div></div><div class="stp-list">';
      for (var i = 0; i < shown; i++) h += itemHTML(items[i], false);
      body.innerHTML = h + '</div>'; body.scrollTop = 0; dotsHTML(); setProgress();
    }
    function reveal1() {
      var list = body.querySelector('.stp-list'); if (!list) return;
      body.querySelectorAll('.stp-it.new').forEach(function (e) { e.classList.remove('new'); });
      var tmp = document.createElement('div'); tmp.innerHTML = itemHTML(items[shown], true); var el = tmp.firstChild; list.appendChild(el); shown++;
      body.scrollTop = el.offsetTop - body.clientHeight + el.offsetHeight + 24; setProgress();
    }
    function weakHTML() {
      var w = []; steps.forEach(function (b, i) { candOf(i).forEach(function (n) { if (mem.w[n.t]) w.push({ i: i, t: n.t }); }); });
      if (!w.length) return '';
      return '<div class="stp-wk"><b>⚠ برای مرور دوباره (ذخیره شده در این مرورگر)</b><div class="stp-rc">' + w.map(function (x) { return '<button type="button" data-s="' + x.i + '" style="--c:#e03131">' + esc(x.t) + ' <small>· مرحلهٔ ' + fa(x.i + 1) + '</small></button>'; }).join('') + '</div></div>';
    }
    function finish() {
      ended = true; dotsHTML();
      body.innerHTML = '<div class="stp-end"><div style="font-size:46px">🎉</div><h3>مرور این جلسه تمام شد</h3>' + (score.t ? '<div style="font-size:15px;margin:4px 0 8px"><b>نتیجهٔ خودآزمایی: ' + fa(score.k) + ' از ' + fa(score.t) + '</b></div>' : '') + '<div style="opacity:.75">روی هر مرحله بزنید تا دوباره مرورش کنید</div><div class="stp-rc">' +
        steps.map(function (b, i) { return '<button type="button" data-s="' + i + '" style="--c:' + colorOf(i) + '"><b style="color:' + colorOf(i) + '">' + fa(i + 1) + '.</b> ' + esc(b.t) + '</button>'; }).join('') + '</div>' + weakHTML() + '</div>';
      setProgress();
    }
    function pickQs() {
      var c = items.filter(function (x) { return x.n.c && x.n.c.length >= 2 && !x.n.k && x.d <= 1; });
      if (!c.length && steps[cur].c && steps[cur].c.length >= 2) return [steps[cur]];
      var qs = [], pool = c.map(function (x) { return x.n; }), rank = function (n) { return mem.w[n.t] ? 0 : mem.k[n.t] ? 2 : 1; };
      var pick = [0, Math.floor(pool.length / 2), pool.length - 1].map(function (i) { return pool[i]; }).filter(function (n, i, a) { return n && a.indexOf(n) === i; });
      pool.forEach(function (n) { if (rank(n) === 0 && pick.indexOf(n) < 0) pick.unshift(n); });
      qs = pick.sort(function (a, b) { return rank(a) - rank(b); }).slice(0, 3);
      return qs;
    }
    function showQuiz() {
      quiz.on = true; var q = quiz.qs[quiz.i], b = steps[cur];
      body.innerHTML = '<div class="stp-hd"><div class="stp-num">🧠</div><div><h3>خودآزمایی مرحلهٔ ' + fa(cur + 1) + '</h3><small>سؤال ' + fa(quiz.i + 1) + ' از ' + fa(quiz.qs.length) + ' · قبل از دیدن پاسخ، در ذهن مرور کنید</small></div></div>' +
        '<div class="stp-q"><div class="stp-qp">زیرمجموعه‌های «<b>' + esc(q.t) + '</b>» را به یاد بیاورید</div>' +
        '<div class="stp-qa' + (quiz.rev ? ' on' : '') + '">' + (quiz.rev ? q.c.map(function (c) { return '<div class="stp-it" style="--dp:0;--p:10%">' + esc(c.t) + '</div>'; }).join('') : '') + '</div>' +
        (quiz.rev ? '<div class="stp-qb"><button type="button" data-a="qk" class="pri">✓ بلدم</button><button type="button" data-a="qn">✗ دوباره می‌خوانم</button></div>' : '<div class="stp-qb"><button type="button" data-a="qr" class="pri">نمایش پاسخ</button></div>') + '</div>';
      setProgress(); sp.textContent = 'خودآزمایی · ' + fa(quiz.i + 1) + '/' + fa(quiz.qs.length);
      $('[data-a=next]').textContent = 'رد کردن ◀'; $('[data-a=all]').disabled = true; $('[data-a=prev]').disabled = false;
    }
    function quizAns(ok) {
      var qt = quiz.qs[quiz.i].t; score.t++; if (ok) { score.k++; mem.k[qt] = 1; delete mem.w[qt]; } else { mem.w[qt] = 1; delete mem.k[qt]; } save();
      quiz.i++; quiz.rev = false;
      if (quiz.i < quiz.qs.length) { showQuiz(); return; }
      quiz = null; if (cur < steps.length - 1) { cur++; renderStep(0); } else finish();
    }
    function stopAuto() { auto = false; clearTimeout(tm); var b = $('[data-a=auto]'); if (b) b.textContent = '▶ خودکار'; }
    function autoStep() {
      clearTimeout(tm); if (!auto) return;
      if (ended) { stopAuto(); return; }
      var last = items[shown - 1], len = last ? last.n.t.length : 30, delay = Math.min(6500, 1500 + len * 38);
      tm = setTimeout(function () {
        if (!auto) return;
        if (shown < items.length) reveal1();
        else if (cur < steps.length - 1) { cur++; renderStep(0); reveal1(); }
        else { finish(); stopAuto(); return; }
        autoStep();
      }, delay);
    }
    function startAuto(fromStep) {
      quiz = null; if (fromStep != null) { cur = fromStep; renderStep(0); } else if (ended) { cur = 0; seen = {}; renderStep(0); }
      if (shown === 0 && items.length) reveal1();
      auto = true; $('[data-a=auto]').textContent = '⏸ توقف'; autoStep();
    }
    function next() {
      if (ended) { cur = 0; seen = {}; score = { k: 0, t: 0 }; quiz = null; renderStep(0); return; }
      if (quiz && quiz.on) { quiz = null; if (cur < steps.length - 1) { cur++; renderStep(0); } else finish(); return; }
      if (shown < items.length) { reveal1(); return; }
      if (!quiz) { var qs = pickQs(); if (qs.length) { quiz = { qs: qs, i: 0, rev: false, on: false }; showQuiz(); return; } }
      if (cur < steps.length - 1) { cur++; renderStep(0); } else finish();
    }
    function prev() {
      if (quiz && quiz.on) { quiz = null; renderStep(items.length); return; }
      if (ended) { cur = steps.length - 1; renderStep(steps.length ? flat(steps[cur], 0, []).length : 0); return; }
      if (shown > 0) { var k = shown - 1; renderStep(k); return; }
      if (cur > 0) { cur--; renderStep(flat(steps[cur], 0, []).length); }
    }
    function showAll() { if (ended) return; while (shown < items.length) { var l = body.querySelector('.stp-list'); var tmp = document.createElement('div'); tmp.innerHTML = itemHTML(items[shown], false); l.appendChild(tmp.firstChild); shown++; } setProgress(); }

    root.addEventListener('click', function (e) {
      var rl = e.target.closest('.rl'); if (rl) { rl.closest('.stp-it').classList.toggle('open'); return; }
      var b = e.target.closest('button'); if (!b || !root.contains(b)) return;
      var a = b.dataset.a;
      if (a === 'auto') { if (auto) stopAuto(); else startAuto(); return; }
      if (auto && a !== 'x') stopAuto();
      if (a === 'x') o.onClose && o.onClose();
      else if (a === 'next') next(); else if (a === 'prev') prev(); else if (a === 'all') showAll();
      else if (a === 'qr') { quiz.rev = true; showQuiz(); }
      else if (a === 'qk') quizAns(true); else if (a === 'qn') quizAns(false);
      else if (b.dataset.s != null) { startAuto(+b.dataset.s); }
    });
    function kd(e) {
      if (!root.offsetParent || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.key === 'ArrowLeft' || e.key === ' ' || e.key === 'Enter') { if (e.target.closest && e.target.closest('button') && e.key !== 'ArrowLeft') return; e.preventDefault(); stopAuto(); next(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); stopAuto(); prev(); }
    }
    document.addEventListener('keydown', kd);
    return {
      el: root,
      open: function () { cur = 0; seen = {}; quiz = null; score = { k: 0, t: 0 }; steps = TOP.c || []; renderStep(0); next(); },
      destroy: function () { clearTimeout(tm); document.removeEventListener('keydown', kd); root.remove(); }
    };
  }
  G.LDSteps = { mount: mount };
})(window);
