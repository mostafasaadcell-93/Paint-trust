/* The hero: their gold sign on a plaster wall. The wings open, a roller paints the wall
   behind it, the sign settles on. Picking a colour paints the wall again. */
var Emblem = (function () {
  'use strict';
  var T = window.THREE, api = { ok: false };
  var hero, canvas, R, scene, cam, sign, wall, roller, light, clock, size = {}, rtl = false;
  var wings = [], U, raf = 0, visible = true, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var S = { open: 1, lift: 0, side: 1, prog: 99, tx: 0, ty: 0, mx: 0, my: 0 };
  var job = null, t0 = 0, onReady = null;
  var K = 0.01, CX = 446, CY = 336;

  function ease(t) { t = Math.min(1, Math.max(0, t)); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function out(t) { t = Math.min(1, Math.max(0, t)); return 1 - Math.pow(1 - t, 3); }
  function back(t) { t = Math.min(1, Math.max(0, t)); var c = 1.25; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }
  function span(t, a, b) { return (t - a) / (b - a); }
  function pts(a) { return a.map(function (p) { return new T.Vector2((p[0] - CX) * K, -(p[1] - CY) * K); }); }
  function shape(p, holes) { var s = new T.Shape(pts(p)); (holes || []).forEach(function (h) { s.holes.push(new T.Path(pts(h))); }); return s; }
  function solid(shapes, depth, bev, mat) {
    var g = new T.ExtrudeGeometry(shapes, { depth: depth, bevelEnabled: true, bevelThickness: bev * 1.2, bevelSize: bev, bevelOffset: -bev * .6, bevelSegments: 2, curveSegments: 1 });
    var m = new T.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; return m;
  }
  /* wings fold like a fan around the centre of the G */
  function makeWing(points, mat, side) {
    var m = solid([shape(points)], .16, .035, mat), p = m.geometry.attributes.position, n = p.count, polar = new Float32Array(n * 3);
    for (var i = 0; i < n; i++) { var x = p.getX(i) * side, y = p.getY(i); polar[i * 3] = Math.hypot(x, y); polar[i * 3 + 1] = Math.atan2(y, x); polar[i * 3 + 2] = p.getZ(i); }
    /* x*side > 0, so angles run from about -70deg at the claws to +40deg at the top feather */
    wings.push({ m: m, polar: polar, side: side, k: -1 }); return m;
  }
  function setWings(k) {
    wings.forEach(function (w) {
      if (Math.abs(w.k - k) < .0004) return; w.k = k;
      var p = w.m.geometry.attributes.position, a0 = -1.18, q = w.polar;
      for (var i = 0; i < p.count; i++) {
        var r = q[i * 3], a = a0 + (q[i * 3 + 1] - a0) * k, far = Math.max(0, r - 1.6), rr = r - far * (1 - k) * .45;
        p.setXYZ(i, Math.cos(a) * rr * w.side, Math.sin(a) * rr, q[i * 3 + 2] + (1 - k) * far * .1);
      }
      p.needsUpdate = true; w.m.geometry.computeVertexNormals(); w.m.geometry.computeBoundingSphere();
    });
  }
  function env() {
    var pm = new T.PMREMGenerator(R), s = new T.Scene();
    s.add(new T.Mesh(new T.SphereGeometry(40, 24, 12), new T.MeshBasicMaterial({ color: 0x6b5636, side: T.BackSide })));
    function panel(v, x, y, z, w, h) { var m = new T.MeshBasicMaterial({ side: T.DoubleSide }); m.color.setRGB(v, v * .985, v * .95); var p = new T.Mesh(new T.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.lookAt(0, 0, 0); s.add(p); }
    panel(1.95, 4, 9, 24, 9, 16); panel(1.7, -11, 3, 22, 5, 26); panel(1.25, 15, -5, 18, 7, 14); panel(.12, -3, -3, 25, 7, 30);
    panel(3.2, 0, 26, 4, 34, 8); panel(1.9, -26, 4, 2, 6, 24); panel(1.5, 26, 6, 0, 6, 24); panel(.16, 0, -24, 4, 40, 12);
    var t = pm.fromScene(s, .035).texture; pm.dispose(); return t;
  }
  function noiseTex(sz, oct, scale) {
    /* tiling value noise turned into a normal map: hand-finished plaster */
    var h = new Float32Array(sz * sz), amp = 1, f = scale, x, y, seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var o = 0; o < oct; o++) {
      var g = []; for (x = 0; x < f * f; x++) g.push(rnd());
      for (y = 0; y < sz; y++) for (x = 0; x < sz; x++) {
        var u = x / sz * f, v = y / sz * f, i = u | 0, j = v | 0, a = u - i, b = v - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
        var i1 = (i + 1) % f, j1 = (j + 1) % f;
        h[y * sz + x] += amp * ((g[j * f + i] * (1 - a) + g[j * f + i1] * a) * (1 - b) + (g[j1 * f + i] * (1 - a) + g[j1 * f + i1] * a) * b);
      }
      amp *= .52; f *= 2;
    }
    var d = new Uint8Array(sz * sz * 4);
    for (y = 0; y < sz; y++) for (x = 0; x < sz; x++) {
      var c = y * sz + x, dx = h[c] - h[y * sz + (x + 1) % sz], dy = h[c] - h[((y + 1) % sz) * sz + x], q = 9, l = Math.sqrt(dx * dx * q * q + dy * dy * q * q + 1);
      d[c * 4] = 128 + 127 * dx * q / l; d[c * 4 + 1] = 128 + 127 * dy * q / l; d[c * 4 + 2] = 128 + 127 / l; d[c * 4 + 3] = 255;
    }
    var t = new T.DataTexture(d, sz, sz, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
  }
  function wallMat() {
    var n = noiseTex(256, 5, 6); n.repeat.set(9, 6);
    var m = new T.MeshStandardMaterial({ color: 0xffffff, roughness: .96, metalness: 0, normalMap: n, normalScale: new T.Vector2(.32, .32) });
    U = { uA: { value: new T.Color(0xf4f4f2) }, uB: { value: new T.Color(0x12495c) }, uProg: { value: 0 }, uPW: { value: 3 }, uHalf: { value: 9 }, uHH: { value: 6 }, uDir: { value: 1 }, uWet: { value: 0 } };
    m.onBeforeCompile = function (s) {
      for (var k in U) s.uniforms[k] = U[k];
      s.vertexShader = 'varying vec3 vGT;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvGT=(modelMatrix*vec4(transformed,1.)).xyz;');
      s.fragmentShader = 'varying vec3 vGT;uniform vec3 uA,uB;uniform float uProg,uPW,uHalf,uHH,uDir,uWet;float gtWet=0.;\n' +
        'float gh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}\n' +
        s.fragmentShader.replace('#include <color_fragment>',
          'float d=uDir*vGT.x+uHalf+(gn(vec2(vGT.y*1.3,3.))-.5)*.10+(gn(vec2(vGT.y*9.,7.))-.5)*.05;float ip=floor(d/uPW),up=mod(ip,2.);' +
          'float yn=(vGT.y+uHH+(gn(vec2(vGT.x*7.,1.))-.5)*.35)/(2.*uHH);if(up>.5)yn=1.-yn;float c=floor(uProg),f=fract(uProg);' +
          'float mk=ip<c?1.:(ip==c?step(yn,f):0.);float age=uProg-(ip+yn);gtWet=mk*exp(-max(age,0.)*.9)*uWet;' +
          'float st=(gn(vGT.xy*34.)-.5)*.022+(gn(vec2(vGT.x*16.,vGT.y*1.4))-.5)*.02;diffuseColor.rgb=mix(uA,uB*(1.+st-gtWet*.10),mk);')
          .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.30,gtWet);');
    };
    return m;
  }
  function makeRoller(gold) {
    var g = new T.Group(), fur = new T.MeshStandardMaterial({ color: 0x12495c, roughness: 1 }), core = new T.Group();
    var c = new T.Mesh(new T.CylinderGeometry(.34, .34, 1, 40, 1), fur); c.rotation.z = Math.PI / 2; core.add(c); g.userData = { fur: fur, core: core, body: c };
    g.add(core);
    function tube(p, r, m) { var t = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(function (q) { return new T.Vector3(q[0], q[1], q[2]); }), false, 'catmullrom', .12), 60, r, 10), m); t.castShadow = true; g.add(t); return t; }
    g.userData.build = function (w) {
      while (g.children.length > 1) { var o = g.children.pop(); o.geometry.dispose(); o.parent = null; }
      c.scale.y = w * .96; var e = w * .48;
      [-1, 1].forEach(function (s) { var k = new T.Mesh(new T.CylinderGeometry(.13, .13, .08, 24), gold); k.rotation.z = Math.PI / 2; k.position.x = s * (e + .04); g.add(k); });
      tube([[e, 0, 0], [e + .22, 0, 0], [e + .24, -.05, .05], [e + .24, -.75, .25], [e + .2, -.82, .27], [.04, -.95, .3], [0, -1, .3], [0, -1.5, .34]], .045, gold);
      var h = new T.Mesh(new T.CylinderGeometry(.13, .1, 1.7, 20), new T.MeshStandardMaterial({ color: 0x241a0e, roughness: .4 })); h.position.set(0, -2.3, .38); h.castShadow = true; g.add(h);
      c.castShadow = true;
    };
    g.visible = false; return g;
  }
  function layout() {
    var w = hero.clientWidth, h = hero.clientHeight; if (!w || !h) return;
    R.setPixelRatio(Math.min(devicePixelRatio || 1, w < 700 ? 2 : 1.6)); R.setSize(w, h, false);
    var a = w / h, tall = a < .95; cam.aspect = a; cam.fov = 30;
    var vh = tall ? 8.7 / a : Math.max(10.6, 16.4 / a); cam.position.z = vh / 2 / Math.tan(15 * Math.PI / 180); cam.updateProjectionMatrix();
    size = { vw: vh * a, vh: vh, tall: tall, s: tall ? .69 : Math.min(.86, vh * a * .50 / 11.3) };
    size.x = tall ? 0 : vh * a * .225 * (rtl ? -1 : 1); size.y = tall ? vh * .205 : .55;
    var n = Math.max(3, Math.round(size.vw / 3.3)); size.n = n; size.pw = (size.vw + 1.6) / n;
    U.uPW.value = size.pw; U.uHalf.value = size.vw / 2 + .8; U.uHH.value = vh / 2 + 1.2; roller.userData.build(size.pw);
    if (!job) { U.uProg.value = 99; } draw();
  }
  function paint(p) { /* p counts passes: 2.4 means two full and 40% of the third */
    var n = size.n, on = p > 0 && p < n; U.uProg.value = p >= n ? 99 : p; roller.visible = on; if (!on) return;
    var i = Math.floor(p), f = p - i, hh = U.uHH.value, y = (i % 2 ? 1 - f : f) * 2 * hh - hh;
    roller.position.set(U.uDir.value * (-U.uHalf.value + (i + .5) * size.pw), y, .36); roller.userData.core.rotation.x = -y / .34; roller.rotation.z = Math.sin(p * 6) * .015;
  }
  function draw() {
    if (!R) return;
    setWings(S.open);
    var x = size.x * S.side, y = size.y * S.side + .3 * (1 - S.side), s = size.s * (size.tall ? 1 : 1 + .12 * (1 - S.side));
    sign.position.set(x, y, .1 + S.lift * 2.6); sign.scale.setScalar(s * (1 - S.lift * .10));
    sign.rotation.set(-S.my * .10 * (1 + S.lift), S.mx * .16 * (1 + S.lift), 0);
    light.position.set(sign.position.x + 5.5 + S.mx * 3, 7.5 - S.my * 2, 11); light.target.position.set(sign.position.x * .6, 0, 0); light.target.updateMatrixWorld();
    R.render(scene, cam);
  }
  function tick(now) {
    raf = 0; if (!visible || document.hidden) return; now /= 1000;
    var drift = now * .55; S.tx += ((S.px || 0) + Math.sin(drift) * .22 - S.tx) * .06; S.ty += ((S.py || 0) + Math.cos(drift * .8) * .16 - S.ty) * .06; S.mx = S.tx; S.my = S.ty;
    if (job) { if (!job.t0) job.t0 = now; if (job.run(now - job.t0)) { var d = job.done; job = null; if (d) d(); } }
    draw(); raf = requestAnimationFrame(tick);
  }
  function wake() { if (!raf && !still && visible && !document.hidden) raf = requestAnimationFrame(tick); }

  api.init = function (o) {
    hero = o.hero; canvas = o.canvas; rtl = o.rtl; if (!T) return false;
    try { R = new T.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { return false; }
    R.outputEncoding = T.sRGBEncoding; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
    scene = new T.Scene(); cam = new T.PerspectiveCamera(30, 1, .1, 200);
    var e = env(), nt = noiseTex(128, 3, 4); nt.repeat.set(.35, .35);
    var gold = new T.MeshStandardMaterial({ color: 0xd8a650, metalness: 1, roughness: .27, envMap: e, envMapIntensity: 1, normalMap: nt, normalScale: new T.Vector2(.018, .018) });
    /* a slow swell across the flat faces, so light runs over them the way it does in the original picture */
    gold.onBeforeCompile = function (s) {
      s.vertexShader = 'varying vec2 vSw;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSw=transformed.xy;');
      s.fragmentShader = 'varying vec2 vSw;\n' + s.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif(normal.z>.8){float a=vSw.x*1.05+vSw.y*.55;normal=normalize(normal+vec3(.17*sin(a),.13*sin(a*.7+vSw.y*1.3+1.),0.));}');
    };
    var L = window.GT_LOGO; sign = new T.Group();
    sign.add(makeWing(L.wingL, gold, -1), makeWing(L.wingR, gold, 1), solid([shape(L.outer)], .2, .03, gold), solid([shape(L.inner)], .12, .022, gold), solid([shape(L.T)], .24, .03, gold));
    var letters = L.name.concat(L.paints).map(function (s) { return shape(s.p, s.h); }); sign.add(solid(letters, .11, .013, gold), solid([shape(L.barL), shape(L.barR)], .11, .02, gold));
    scene.add(sign);
    wall = new T.Mesh(new T.PlaneGeometry(60, 60), wallMat()); wall.receiveShadow = true; scene.add(wall);
    scene.add(new T.HemisphereLight(0xffffff, 0xe9e4da, .50));
    light = new T.DirectionalLight(0xfffaf0, .66); light.castShadow = true; light.shadow.mapSize.set(1024, 1024); var c = light.shadow.camera; c.left = -9; c.right = 9; c.top = 8; c.bottom = -8; c.near = 1; c.far = 34; light.shadow.radius = 4.5; light.shadow.bias = -.002; light.shadow.normalBias = .03; scene.add(light, light.target);
    roller = makeRoller(gold); scene.add(roller);
    U.uDir.value = rtl ? -1 : 1; api.setColour(o.colour, true); layout();
    addEventListener('resize', layout);
    if (matchMedia('(hover:hover)').matches) hero.addEventListener('pointermove', function (ev) { S.px = (ev.clientX / innerWidth - .5) * 2; S.py = (ev.clientY / innerHeight - .5) * 2; });
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; wake(); }).observe(hero);
    document.addEventListener('visibilitychange', wake);
    api.ok = true; return true;
  };
  api.intro = function (shown, done) {
    if (still) { S.open = 1; S.lift = 0; S.side = 1; paint(99); layout(); shown(); if (done) done(); return; }
    var told = false; S.open = .04; S.lift = 1; S.side = size.tall ? 1 : 0; paint(0); U.uWet.value = 1;
    job = { run: function (t) {
      S.open = .04 + .96 * back(span(t, .15, 1.65)); paint(size.n * Math.min(1, Math.max(0, span(t, 1.15, 3.35))));
      if (!size.tall) S.side = ease(span(t, 1.7, 3.1)); S.lift = 1 - ease(span(t, 3.1, 4.0)); U.uWet.value = 1 - out(span(t, 3.4, 5.6));
      if (!told && t > 2.0) { told = true; shown(); } return t > 5.7;
    }, done: done };
    wake();
  };
  api.finish = function () { job = null; S.open = 1; S.lift = 0; S.side = 1; U.uWet.value = 0; paint(99); draw(); wake(); };
  api.setColour = function (hex, now) {
    if (!U) return; var c = new T.Color(hex).convertSRGBToLinear();
    if (now || still || !visible || !size.n) { U.uA.value.setHex(0xf6f5f3).convertSRGBToLinear(); U.uB.value.copy(c); roller.userData.fur.color.copy(c); if (!job && size.n) { U.uProg.value = 99; draw(); } return; }
    if (job) { S.open = 1; S.side = 1; }
    U.uA.value.copy(U.uB.value); U.uB.value.copy(c); roller.userData.fur.color.copy(c); var l0 = S.lift; paint(0);
    job = { run: function (t) { S.lift = Math.max(l0 * (1 - t), ease(span(t, 0, .45)) * .8 * (1 - ease(span(t, 1.75, 2.5)))); paint(size.n * Math.min(1, Math.max(0.0001, span(t, .25, 1.9)))); U.uWet.value = 1 - out(span(t, 2, 4)); return t > 4.1; } }; wake();
  };
  api.setDir = function (r) { rtl = r; if (!api.ok) return; U.uDir.value = r ? -1 : 1; layout(); };
  api._seek = function (t) { cancelAnimationFrame(raf); raf = -1; if (job) job.run(t); draw(); };
  api._state = function () { return { job: !!job, prog: U.uProg.value, S: S }; };
  return api;
})();
