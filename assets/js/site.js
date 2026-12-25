(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var L = root.lang === 'en' ? 0 : 1, store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  function t(k) { return T[k] ? T[k][L] : k; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ltr(s) { return '<bdi dir="ltr">' + s + '</bdi>'; }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function rtl() { return root.dir === 'rtl'; }

  /* ---------- colours ---------- */
  var SHADE = {}; FAMILIES.forEach(function (f) { f.shades.forEach(function (s) { SHADE[s[0]] = { code: s[0], name: [s[1], s[2]], hex: s[3], fam: f }; }); });
  function lum(h) { var c = [1, 3, 5].map(function (i) { var v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
  function on(h) { var l = lum(h); return 1.05 / (l + .05) >= (l + .05) / .064 ? '#ffffff' : '#2a2015'; }
  var wall = SHADE[store.get('gt-code')] ? store.get('gt-code') : DEFAULT_COLOUR;
  function setWall(code, first) {
    if (!SHADE[code]) return; var same = code === wall; wall = code; var s = SHADE[code], o = on(s.hex);
    root.style.setProperty('--wall', s.hex); root.style.setProperty('--on', o); root.style.setProperty('--on2', o === '#ffffff' ? 'rgba(255,255,255,.82)' : 'rgba(42,32,21,.82)');
    store.set('gt-code', code); store.set('gt-wall', s.hex);
    if (!same || first) { if (Emblem.ok) Emblem.setColour(s.hex, !!first); paintRoom(s.hex, !!first); }
    $$('[data-code]').forEach(function (b) { var is = b.dataset.code === code; b.setAttribute('aria-pressed', is); b.classList.toggle('on', is); });
    var top = $('.wings .cell.on'); if (top) top.parentNode.appendChild(top);
    $('#ch-name').textContent = s.name[L]; $('#ch-code').innerHTML = ltr('GT ' + code) + ' · ' + s.fam.name[L];
    var inReq = req.colour === code; $('#ch-add').textContent = inReq ? t('col.added') : t('col.add'); $('#ch-add').classList.toggle('has', inReq);
  }

  /* masks travel inside masks.js, so the colours also work when the page is opened straight from a folder */
  function mask(n) { return 'url(' + (window.GT_MASKS && GT_MASKS[n] || '') + ')'; }

  /* ---------- the painted room: five roller passes ---------- */
  var ROOMS = { room: ['s5', 's5_coat'], house: ['house', 'house_coat'] }, roomNow = 'room', roomJob = 0;
  function buildRoom() { var r = ROOMS[roomNow], b = $('#room'); b.innerHTML = '<img src="assets/media/' + r[0] + '.webp" alt="' + esc(t(roomNow === 'room' ? 'col.room' : 'col.house')) + '" width="1440" height="900"><i class="coat" style="--m:' + mask(r[1]) + ';--c:' + SHADE[wall].hex + '"></i>'; }
  function paintRoom(hex, now) {
    var box = $('#room'), old = $('.coat', box); if (!old) return; cancelAnimationFrame(roomJob); $$('.coat', box).slice(0, -1).forEach(function (n) { n.remove(); }); old = $('.coat', box); old.style.clipPath = '';
    var r = box.getBoundingClientRect(), seen = r.bottom > 0 && r.top < innerHeight && r.width;
    if (now || still || !seen) { old.style.setProperty('--c', hex); return; }
    var nu = old.cloneNode(); nu.style.setProperty('--c', hex); box.appendChild(nu); var n = 5, start = 0, dir = rtl();
    function X(x) { return ((dir ? 1 - x : x) * 100).toFixed(2) + '%'; }
    function P(a) { return 'polygon(' + a.map(function (p) { return X(p[0]) + ' ' + (p[1] * 100).toFixed(2) + '%'; }).join(',') + ')'; }
    (function step(ts) {
      start = start || ts; var p = clamp((ts - start) / 1250, 0, 1) * n, i = Math.min(n - 1, Math.floor(p)), f = p - i, a = i / n, b = (i + 1) / n;
      var down = i % 2, y = down ? f : 1 - f;  /* odd passes come down, even go up */
      nu.style.clipPath = down ? P([[0, 0], [b, 0], [b, y], [a, y], [a, 1], [0, 1]]) : P([[0, 0], [a, 0], [a, y], [b, y], [b, 1], [0, 1]]);
      old.style.clipPath = down ? P([[1, 0], [b, 0], [b, y], [a, y], [a, 1], [1, 1]]) : P([[1, 0], [a, 0], [a, y], [b, y], [b, 1], [1, 1]]);
      if (p < n) roomJob = requestAnimationFrame(step); else { old.remove(); nu.style.clipPath = ''; }
    })(performance.now());
  }

  /* ---------- wings: every big feather of the logo is a colour family ---------- */
  function buildWings() {
    var W = GT_LOGO.wingL, cx = GT_LOGO.cx, A = [[294.5, 375], [299, 401], [309, 425], [322, 443]];
    var F = [[W[0], W[1], W[2], W[3], A[0]], [A[0], W[3], W[4], W[5], W[6], A[1]], [A[1], W[6], W[7], W[8], W[9], A[2]], [A[2], W[9], W[10], W[11], W[12], A[3]]];
    var claws = [A[3]].concat(W.slice(12, 24), [[388, 487], [360, 474], [338, 459]]);
    function half(poly, nx, ny, d) { var o = [], i, a, b, da, db, k; for (i = 0; i < poly.length; i++) { a = poly[i]; b = poly[(i + 1) % poly.length]; da = a[0] * nx + a[1] * ny - d; db = b[0] * nx + b[1] * ny - d; if (da >= 0) o.push(a); if (da * db < 0) { k = da / (da - db); o.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); } } return o; }
    function path(p, m) { return 'M' + p.map(function (q) { return (m ? 2 * cx - q[0] : q[0]).toFixed(1) + ' ' + q[1].toFixed(1); }).join('L') + 'Z'; }
    var h = '';
    [0, 1].forEach(function (m) {
      h += '<path class="g f" style="--fold:' + (m ? 6 : -6) + 'deg" d="' + path(claws, m) + '"/>';
      F.forEach(function (p, i) {
        var fam = FAMILIES[m * 4 + i], tip = p[i ? 2 : 1], r0 = p[0], r1 = p[p.length - 1], base = [(r0[0] + r1[0]) / 2, (r0[1] + r1[1]) / 2], dx = tip[0] - base[0], dy = tip[1] - base[1], len = Math.hypot(dx, dy); dx /= len; dy /= len;
        var d0 = base[0] * dx + base[1] * dy, cut = [-.2, .30, .50, .71, 1.2];
        h += '<g class="f" style="--fold:' + (m ? 1 : -1) * (58 - i * 13) + 'deg;transition-delay:' + (3 - i) * 70 + 'ms">';
        for (var k = 0; k < 4; k++) { var s = fam.shades[3 - k], c = half(half(p, dx, dy, d0 + cut[k] * len), -dx, -dy, -(d0 + cut[k + 1] * len)); h += '<path class="cell" role="button" tabindex="0" data-code="' + s[0] + '" fill="' + s[3] + '" d="' + path(c, m) + '" aria-label="' + esc(s[1 + L]) + '"><title>' + esc(s[1 + L]) + '</title></path>'; }
        h += '</g>';
      });
    });
    h += '<path class="g" fill-rule="evenodd" d="' + path(GT_LOGO.outer) + path(GT_LOGO.inner) + path(GT_LOGO.T) + '"/>';
    $('#wings').innerHTML = h;
    $('#grid-sw').innerHTML = [0, 1, 2, 3].map(function (r) { return FAMILIES.map(function (f) { return sw(f.shades[r][0], ''); }).join(''); }).join('');
  }
  function sw(code, cls) { var s = SHADE[code]; return '<button type="button" class="' + cls + '" data-code="' + code + '" style="--c:' + s.hex + '" aria-label="' + esc(s.name[L]) + '" title="' + esc(s.name[L]) + '"></button>'; }

  /* ---------- stone to key ---------- */
  function buildStages() {
    $('#shots').innerHTML = STAGES.map(function (s, i) { return '<div class="shot"><div class="paintable"><img ' + (i ? 'loading="lazy" ' : '') + 'src="assets/media/' + s.img + '.webp" alt="' + esc(s.name[L]) + '" width="1440" height="900">' + (s.coat ? '<i class="coat" style="--m:' + mask(s.coat) + '"></i>' : '') + '</div></div>'; }).join('') + '<i class="seam"></i>';
    $('#stage-rail').innerHTML = STAGES.map(function (s, i) { return '<li><button type="button" data-stage="' + i + '" aria-label="' + esc(s.name[L]) + '"><i></i></button></li>'; }).join('');
    stageNow = -1; onScroll();
  }
  var stageNow = -1;
  function onScroll() {
    var hero = $('#top').getBoundingClientRect(), onHome = !$('#home').hidden;
    $('#bar').classList.toggle('solid', !onHome || hero.bottom < 90 || $('#nav').classList.contains('open'));
    if (!onHome) return;
    var sec = $('#stages'), r = sec.getBoundingClientRect(), run = r.height - innerHeight; if (r.bottom < -50 || r.top > innerHeight + 50) return;
    var p = clamp(-r.top / run, 0, 1) * (STAGES.length - .55), shots = $$('.shot', sec), seam = $('.seam', sec), dir = rtl(), sx = null, now = 0;
    shots.forEach(function (s, i) { if (!i) return; var f = clamp((p - (i - 1) - .42) / .58, 0, 1); f = f * f * (3 - 2 * f); s.style.setProperty(dir ? '--l' : '--r', (1 - f) * 100 + '%'); s.style.setProperty(dir ? '--r' : '--l', '0%'); if (f > .5) now = i; if (f > 0 && f < 1) sx = dir ? 1 - f : f; });
    seam.style.setProperty('--o', sx === null ? 0 : 1); if (sx !== null) seam.style.setProperty('--x', sx * 100 + '%');
    $$('#stage-rail i').forEach(function (b, i) { b.style.setProperty('--p', i < now ? 1 : i === now ? 1 : 0); });
    if (now !== stageNow) { stageNow = now; $('#stage-now').innerHTML = '<h3>' + esc(STAGES[now].name[L]) + '</h3><p>' + esc(STAGES[now].text[L]) + '</p>'; }
  }
  function goStage(i) { var s = $('#stages'), run = s.offsetHeight - innerHeight; scrollTo({ top: s.offsetTop + run * clamp((i + .2) / (STAGES.length - .55), 0, 1), behavior: still ? 'auto' : 'smooth' }); }

  /* ---------- shelf ---------- */
  var P = {}; PRODUCTS.forEach(function (p) { P[p.slug] = p; }); var cat = 'all';
  function can(p) { return '<a class="can" href="#/paint/' + p.slug + '"><span class="pic"><img src="assets/media/can_' + p.slug + '.webp" alt="" loading="lazy" width="520" height="582"></span><span class="ledge"></span><span class="tag"><b>' + esc(p.name[L]) + '</b><span>' + esc(p.line[L]) + '</span></span></a>'; }
  function buildShelf() {
    $('#cats').innerHTML = CATS.map(function (c) { return '<button type="button" data-cat="' + c[0] + '" aria-pressed="' + (c[0] === cat) + '">' + esc(c[1][L]) + '</button>'; }).join('');
    $('#shelf').innerHTML = PRODUCTS.filter(function (p) { return cat === 'all' || p.cat === cat; }).map(can).join('');
  }

  /* ---------- one paint ---------- */
  var size = '';
  function buildProduct(slug) {
    var p = P[slug], m = $('#product'), kg = p.per === 'kg'; size = p.sizes[Math.min(1, p.sizes.length - 1)];
    m.style.setProperty('--pc', p.colour); m.style.setProperty('--pon', on(p.colour));
    function row(k, v) { return '<div><dt>' + esc(t(k)) + '</dt><dd>' + v + '</dd></div>'; }
    m.innerHTML = '<section class="pd-top"><a class="pd-back" href="#products">' + esc(t('pd.back')) + '</a><div class="pd-pic' + (/^(rust-stop|hard-gloss|cedar-varnish|gold-leaf)$/.test(slug) ? ' tin' : '') + '"><img src="assets/media/can_' + slug + '.webp" alt="' + esc(p.name[L]) + '" width="520" height="582"></div><div class="pd-txt"><h1>' + esc(p.name[L]) + '</h1><p class="lead">' + esc(p.line[L]) + '</p><p>' + esc(p.text[L]) + '</p></div></section><div class="pd-ledge"></div>' +
      '<div class="pd-buy"><div><span id="sz-l">' + esc(t('pd.size')) + '</span><div class="chips" role="group" aria-labelledby="sz-l">' + p.sizes.map(function (s) { return '<button type="button" data-size="' + s + '" aria-pressed="' + (s === size) + '">' + ltr(s) + '</button>'; }).join('') + '</div></div><button class="btn gold" type="button" id="pd-add">' + esc(t('pd.add')) + '</button><p class="price">' + esc(t('pd.price')) + '</p></div>' +
      '<section class="pd-info"><div><h2>' + esc(t('pd.use')) + '</h2><ul class="pd-use">' + p.use.map(function (u) { return '<li>' + esc(u[L]) + '</li>'; }).join('') + '</ul><dl>' + row('pd.finish', esc(p.finish[L])) + row('pd.base', esc(p.base[L])) + row('pd.cov', p.cov + ' ' + esc(t(kg ? 'pd.unitkg' : 'pd.unit'))) + row('pd.coats', p.coats) + row('pd.touch', esc(p.touch[L])) + row('pd.recoat', esc(p.recoat[L])) + row('pd.tint', p.tint ? '<a href="#colours">' + esc(t('pd.tint1')) + '</a>' : esc(t('pd.tint0'))) + '</dl></div>' +
      '<div><h2>' + esc(t('pd.surface')) + '</h2><div class="surf"><img src="assets/media/surf_' + p.surf + '.webp" alt="" width="980" height="700"></div></div></section>' +
      '<section class="pd-next"><h2>' + esc(t('pd.next')) + '</h2><div class="shelf">' + p.next.map(function (s) { return can(P[s]); }).join('') + '</div></section>';
    m.dataset.slug = slug; document.title = p.name[L] + ' | ' + (L ? 'غولدن ترست للدهانات' : GT.brand);
  }
  function route(first) {
    var h = location.hash, m = h.match(/^#\/paint\/([\w-]+)$/), home = $('#home'), pd = $('#product'); menu(false);
    if (m && P[m[1]]) { home.hidden = true; pd.hidden = false; buildProduct(m[1]); scrollTo({ top: 0, behavior: 'instant' }); onScroll(); return; }
    var was = home.hidden; home.hidden = false; pd.hidden = true; document.title = t('doc.title');
    if (was) { if (Emblem.ok) dispatchEvent(new Event('resize')); var el = h.length > 1 && $(h); if (el) el.scrollIntoView({ behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' }); } onScroll();
  }

  /* ---------- calculator ---------- */
  var C = { mode: 'in', in: { l: 5, w: 4, h: 3, d: 1, win: 2, c: 2 }, out: { l: 12, w: 10, h: 7, d: 1, win: 8, c: 2 } }, picks = [];
  var RANGE = { in: { l: [2, 12, .5], w: [2, 12, .5], h: [2.4, 5, .1] }, out: { l: [5, 30, 1], w: [5, 30, 1], h: [3, 20, .5] } };
  function buildCalc() {
    var v = C[C.mode], r = RANGE[C.mode];
    $('#calc-form').innerHTML = '<div class="seg" role="group"><button type="button" data-mode="in" aria-pressed="' + (C.mode === 'in') + '">' + esc(t('ca.in')) + '</button><button type="button" data-mode="out" aria-pressed="' + (C.mode === 'out') + '">' + esc(t('ca.out')) + '</button></div>' +
      [['l', 'ca.l'], ['w', 'ca.w'], ['h', 'ca.ht']].map(function (f) { return '<label class="slide"><span>' + esc(t(f[1])) + '</span><input type="range" data-k="' + f[0] + '" min="' + r[f[0]][0] + '" max="' + r[f[0]][1] + '" step="' + r[f[0]][2] + '" value="' + v[f[0]] + '"><output></output></label>'; }).join('') +
      '<div class="steps">' + [['d', 'ca.d'], ['win', 'ca.win'], ['c', 'ca.c']].map(function (f) { return '<div class="step"><span>' + esc(t(f[1])) + '</span><button type="button" data-st="' + f[0] + '" data-by="-1" aria-label="' + esc(t('ca.less') + ' ' + t(f[1])) + '">−</button><output data-o="' + f[0] + '"></output><button type="button" data-st="' + f[0] + '" data-by="1" aria-label="' + esc(t('ca.more') + ' ' + t(f[1])) + '">+</button></div>'; }).join('') + '</div>';
    calc();
  }
  function calc() {
    var v = C[C.mode], p = P[C.mode === 'in' ? 'velour-matt' : 'facade-shield'], area = Math.max(2, 2 * (v.l + v.w) * v.h - v.d * 1.9 - v.win * 1.6), L_ = Math.max(1, Math.ceil(area * v.c / p.cov));
    $$('.slide').forEach(function (s) { var i = $('input', s); $('output', s).innerHTML = ltr(v[i.dataset.k]) + ' ' + t('ca.m'); }); $$('[data-o]').forEach(function (o) { o.textContent = v[o.dataset.o]; });
    var one = p.sizes.indexOf('1 L') >= 0, a = Math.floor(L_ / 18), rem = L_ - a * 18, b = Math.floor(rem / 3.6 + 1e-6), c = Math.ceil(rem - b * 3.6 - .05); if (c > 0 && (!one || c > 2)) { b++; c = 0; } if (b > 3) { a++; b = 0; c = 0; }
    picks = [['18 L', a, 's18'], ['3.6 L', b, 's3'], ['1 L', Math.max(0, c), 's1']].filter(function (x) { return x[1] > 0; }).map(function (x) { return { slug: p.slug, size: x[0], n: x[1], cls: x[2] }; });
    $('#ca-l').textContent = L_; $('#ca-for').textContent = t('ca.for').replace('{a}', Math.round(area)).replace('{c}', v.c).replace('{p}', p.name[L]);
    var img = { s18: C.mode === 'in' ? 'pure-ceiling' : 'facade-shield', s3: 'velour-matt', s1: 'gold-leaf' }; if (C.mode === 'in') img = { s18: 'velour-matt', s3: 'velour-matt', s1: 'velour-matt' }; else img = { s18: 'facade-shield', s3: 'facade-shield', s1: 'facade-shield' };
    $('#ca-pick').innerHTML = picks.map(function (x) { return '<figure class="' + x.cls + '"><img src="assets/media/can_' + img[x.cls] + '.webp" alt=""><figcaption>' + ltr(x.n + ' × ' + x.size) + '</figcaption></figure>'; }).join('');
  }

  /* ---------- request ---------- */
  var req; try { req = JSON.parse(store.get('gt-req')) || {}; } catch (e) { req = {}; } req.items = (req.items || []).filter(function (i) { return P[i.slug]; }); req.what = req.what || []; if (!SHADE[req.colour]) req.colour = '';
  function add(slug, sz, n) { var f = req.items.filter(function (i) { return i.slug === slug && i.size === sz; })[0]; if (f) f.n += n; else req.items.push({ slug: slug, size: sz, n: n }); saveReq(); }
  function saveReq() { store.set('gt-req', JSON.stringify(req)); buildSlip(); }
  function buildSlip() {
    var n = req.items.reduce(function (a, i) { return a + i.n; }, 0) + (req.colour ? 1 : 0), b = $('#req-n'); b.textContent = n; b.hidden = !n; var h = '';
    if (req.colour) { var s = SHADE[req.colour]; h += '<li><i style="--c:' + s.hex + '"></i><div><b>' + esc(s.name[L]) + '</b><span>' + esc(t('rq.colour')) + ' ' + ltr('GT ' + s.code) + '</span></div><div class="qty" style="flex:none"><button type="button" data-rm="colour" aria-label="' + esc(t('rq.remove') + ' ' + s.name[L]) + '">×</button></div></li>'; }
    req.items.forEach(function (i, k) { var p = P[i.slug]; h += '<li><img src="assets/media/can_' + i.slug + '.webp" alt=""><div><b>' + esc(p.name[L]) + '</b><span>' + ltr(i.size) + '</span></div><div class="qty" style="flex:none"><button type="button" data-q="' + k + '" data-by="-1" aria-label="' + esc(t('ca.less') + ' ' + p.name[L]) + '">−</button><output>' + i.n + '</output><button type="button" data-q="' + k + '" data-by="1" aria-label="' + esc(t('ca.more') + ' ' + p.name[L]) + '">+</button></div></li>'; });
    $('#slip-list').innerHTML = h ? '<ul>' + h + '</ul>' : '<p class="empty">' + esc(t('rq.empty')) + '</p>';
    $('#ch-add').textContent = req.colour === wall ? t('col.added') : t('col.add');
  }
  function buildWhat() { $('#rq-what').innerHTML = SERVICES.map(function (s) { return [s.id, s.name[L]]; }).concat([['paints', t('rq.paints')]]).map(function (s) { return '<button type="button" data-what="' + s[0] + '" aria-pressed="' + (req.what.indexOf(s[0]) >= 0) + '">' + esc(s[1]) + '</button>'; }).join(''); }
  function message() {
    var o = [t('wa.hi'), ''], v = function (id) { return $(id).value.trim(); }, what = SERVICES.filter(function (s) { return req.what.indexOf(s.id) >= 0; }).map(function (s) { return s.name[L]; }); if (req.what.indexOf('paints') >= 0) what.push(t('rq.paints'));
    o.push(t('wa.need') + ': ' + what.join(L ? '، ' : ', '), t('wa.name') + ': ' + v('#rq-name'), t('wa.phone') + ': ' + v('#rq-phone')); if (v('#rq-place')) o.push(t('wa.place') + ': ' + v('#rq-place'));
    if (req.colour) o.push(t('wa.colour') + ': ' + SHADE[req.colour].name[L] + ' (GT ' + req.colour + ')');
    if (req.items.length) { o.push('', t('wa.items') + ':'); req.items.forEach(function (i) { o.push('- ' + i.n + ' × ' + P[i.slug].name[L] + ' ' + i.size); }); }
    if (v('#rq-notes')) o.push('', t('wa.notes') + ': ' + v('#rq-notes')); return o.join('\n');
  }

  /* ---------- language ---------- */
  function paintText() {
    $$('[data-t]').forEach(function (n) { n.textContent = t(n.dataset.t); }); $$('[data-ta]').forEach(function (n) { n.setAttribute('aria-label', t(n.dataset.ta)); }); $$('[data-tp]').forEach(function (n) { n.placeholder = t(n.dataset.tp); });
    var b = $('#lang'); b.textContent = L ? 'EN' : 'عربي'; b.lang = L ? 'en' : 'ar'; b.setAttribute('aria-label', L ? 'Switch to English' : 'التبديل إلى العربية');
    $('#hero-sw').innerHTML = HERO_SWATCHES.map(function (c) { return sw(c, 'dot'); }).join('');
    $('#svc-list').innerHTML = SERVICES.map(function (s) { return '<li><button type="button" data-svc="' + s.id + '"><b>' + esc(s.name[L]) + '</b><span>' + esc(s.text[L]) + '</span><em>' + esc(t('svc.ask')) + '</em></button></li>'; }).join('');
    $('#phones').innerHTML = $('#phones2').innerHTML = GT.phones.map(function (p) { return '<a dir="ltr" href="tel:' + p[1] + '">' + p[0] + '</a>'; }).join(''); $('#ig').href = GT.instagram;
    buildWings(); buildRoom(); buildStages(); buildShelf(); buildCalc(); buildWhat(); buildSlip(); setWall(wall); if (!$('#product').hidden) buildProduct($('#product').dataset.slug); else document.title = t('doc.title');
  }
  function setLang(l) { var y = scrollY; root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr'; L = l === 'ar' ? 1 : 0; store.set('gt-lang', l); paintText(); if (Emblem.ok) Emblem.setDir(rtl()); scrollTo({ top: y, behavior: 'instant' }); onScroll(); }
  function menu(o) { $('#nav').classList.toggle('open', o); $('#burger').setAttribute('aria-expanded', o); $('#burger').setAttribute('aria-label', t(o ? 'nav.close' : 'nav.menu')); onScroll(); }
  function press(btns, b) { btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button,a,[data-code]'); if (!b) return; var d = b.dataset;
    if (d.code) setWall(d.code);
    else if (b.id === 'lang') setLang(L ? 'en' : 'ar');
    else if (b.id === 'burger') menu(!$('#nav').classList.contains('open'));
    else if (b.closest('#nav')) menu(false);
    else if (d.svc) { if (req.what.indexOf(d.svc) < 0) req.what.push(d.svc); saveReq(); buildWhat(); $('#f-what').classList.remove('bad'); $('#request').scrollIntoView(); }
    else if (d.stage) goStage(+d.stage);
    else if (d.room) { roomNow = d.room; press($$('#room-tabs button'), b); buildRoom(); }
    else if (b.id === 'ch-add') { req.colour = wall; saveReq(); }
    else if (d.cat) { cat = d.cat; buildShelf(); $('[data-cat="' + cat + '"]').focus({ preventScroll: true }); }
    else if (d.size) { size = d.size; press($$('[data-size]'), b); var a = $('#pd-add'); a.textContent = t('pd.add'); delete a.dataset.ok; }
    else if (b.id === 'pd-add') { if (d.ok) { location.hash = '#request'; return; } add($('#product').dataset.slug, size, 1); b.textContent = t('pd.added'); b.dataset.ok = 1; }
    else if (d.mode) { C.mode = d.mode; buildCalc(); $('[data-mode="' + d.mode + '"]').focus({ preventScroll: true }); }
    else if (d.st) { var v = C[C.mode]; v[d.st] = clamp(v[d.st] + +d.by, d.st === 'c' ? 1 : 0, d.st === 'c' ? 4 : 30); calc(); }
    else if (b.id === 'ca-add') { picks.forEach(function (p) { add(p.slug, p.size, p.n); }); $('#request').scrollIntoView(); }
    else if (d.what) { var i = req.what.indexOf(d.what); if (i < 0) req.what.push(d.what); else req.what.splice(i, 1); b.setAttribute('aria-pressed', i < 0); $('#f-what').classList.remove('bad'); saveReq(); }
    else if (d.rm) { req.colour = ''; saveReq(); }
    else if (d.q) { var it = req.items[+d.q]; it.n += +d.by; if (it.n < 1) req.items.splice(+d.q, 1); saveReq(); }
  });
  document.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('cell')) { e.preventDefault(); var c = e.target.dataset.code; setWall(c); $('.cell[data-code="' + c + '"]').focus(); } if (e.key === 'Escape') menu(false); });
  document.addEventListener('input', function (e) { if (e.target.dataset.k) { C[C.mode][e.target.dataset.k] = +e.target.value; calc(); } var l = e.target.closest('.bad'); if (l) l.classList.remove('bad'); });
  $('#rq').addEventListener('submit', function (e) {
    e.preventDefault(); var bad = []; function chk(id, ok) { $(id).classList.toggle('bad', !ok); if (!ok) bad.push(id); }
    chk('#f-what', req.what.length); chk('#f-name', $('#rq-name').value.trim()); chk('#f-phone', $('#rq-phone').value.replace(/\D/g, '').length >= 7);
    if (bad.length) { var f = $(bad[0] + ' button,' + bad[0] + ' input'); f.focus(); return; }
    var url = 'https://wa.me/' + GT.whatsapp + '?text=' + encodeURIComponent(message()); window.__wa = url; window.open(url, '_blank', 'noopener');
  });
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); addEventListener('hashchange', function () { route(); });

  /* a rolled-on edge, like the band on the cans */
  (function () { var n = 15, a = ['0 100%'], s = 3; function r() { s = s * 16807 % 2147483647; return s / 2147483647; } for (var i = 0; i < n; i++) { var y = r() * 24, x0 = i / n * 100, x1 = (i + 1) / n * 100; a.push(x0.toFixed(2) + '% ' + (y + r() * 2).toFixed(1) + 'px', x1.toFixed(2) + '% ' + (y + r() * 2).toFixed(1) + 'px'); } a.push('100% 100%'); root.style.setProperty('--edge', 'polygon(' + a.join(',') + ')'); })();

  /* ---------- start ---------- */
  $('.group .coat').style.setProperty('--m', mask('group_mask'));
  paintText(); setWall(wall, true); route(true);
  new IntersectionObserver(function (en, o) { if (en[0].isIntersecting) { $('#wings').classList.add('open'); o.disconnect(); } }, { threshold: .35 }).observe($('#wings'));
  var body = document.body, seen = false; try { seen = sessionStorage.getItem('gt-intro') === '1'; } catch (e) {}
  function go() {
    if (!Emblem.init({ hero: $('#top'), canvas: $('#sign'), colour: SHADE[wall].hex, rtl: rtl() })) { root.classList.add('no3d'); body.classList.remove('wait'); return; }
    if (seen || !body.classList.contains('wait') || scrollY > 200) { body.classList.remove('wait'); Emblem.finish(); return; }
    Emblem.intro(function () { body.classList.remove('wait'); }); try { sessionStorage.setItem('gt-intro', '1'); } catch (e) {}
  }
  try { go(); } catch (e) { console.error(e); body.classList.remove('wait'); root.classList.add('no3d'); }
  window.GTS = { setWall: setWall, message: message, req: req };
})();
