/* ============================================================
   Portafolio v6 · Capa inmersiva 3D / futurista
   - Secuencia de arranque (boot) holográfica
   - Escena WebGL "viaje por el túnel": la cámara avanza con el scroll
   - HUD con sección activa, progreso, coordenadas y reloj
   - Navegación por puntos, retícula de cursor, botones magnéticos
   - Tarjetas holográficas y títulos con efecto "decode"
   Todo respeta prefers-reduced-motion y se degrada sin WebGL.
   ============================================================ */
(function () {
  "use strict";
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var touch = matchMedia("(hover: none)").matches;
  var mobile = Math.min(innerWidth, innerHeight) < 700;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------------- 1. Arranque ---------------- */
  function initBoot() {
    var el = $("#boot"); if (!el) return;
    var seen = false; try { seen = sessionStorage.getItem("dc_boot") === "1"; sessionStorage.setItem("dc_boot", "1"); } catch (e) {}
    if (reduced || seen) { el.remove(); return; }
    var bar = $(".boot-bar i", el), pct = $(".boot-num", el), log = $(".boot-log", el);
    var lines = [
      "> inicializando núcleo holográfico…",
      "> sincronizando 3 500 partículas…",
      "> cargando módulos: react · typescript · python",
      "> acceso concedido // DIEGO_CORAS"
    ];
    var t0 = performance.now(), D = 1700, shown = 0, finished = false;
    function finish() {
      if (finished) return; finished = true;
      el.classList.add("done"); document.documentElement.classList.add("booted");
      setTimeout(function () { el.remove(); }, 800);
    }
    el.addEventListener("click", finish);
    (function step(now) {
      if (finished) return;
      var p = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - p, 3);
      bar.style.width = (e * 100).toFixed(1) + "%";
      pct.textContent = String(Math.round(e * 100)).padStart(3, "0") + "%";
      var want = Math.min(lines.length, Math.floor(p * lines.length) + 1);
      while (shown < want) { log.textContent += (shown ? "\n" : "") + lines[shown]; shown++; }
      if (p < 1) requestAnimationFrame(step); else setTimeout(finish, 260);
    })(t0);
  }

  /* ---------------- 2. Escena WebGL ---------------- */
  window.__initImmersive = function (theme) {
    var canvas = $("#bg");
    if (!window.THREE || !canvas || reduced) return false;
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: !mobile, powerPreference: "high-performance" });
    } catch (e) { return false; }
    var PR = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75);
    renderer.setPixelRatio(PR);
    renderer.setClearColor(0x000000, 0);

    var scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080d18, 0.02);
    var camera = new THREE.PerspectiveCamera(65, 1, 0.1, 400);
    camera.position.set(0, 0, 10);

    var DEPTH = 180;
    var U = { uTime: { value: 0 }, uPulse: { value: 0 }, uSpeed: { value: 0 }, uPR: { value: PR }, uLight: { value: 0 }, uCamZ: { value: 10 } };
    var additive = [];   // materiales que cambian de mezcla según el tema

    /* --- Campo de estrellas en túnel (shader) --- */
    var N = mobile ? 1400 : 3500;
    var pos = new Float32Array(N * 3), col = new Float32Array(N * 3), size = new Float32Array(N), seed = new Float32Array(N);
    var PAL = [[0.30, 0.91, 1.0], [0.55, 0.36, 0.96], [1.0, 0.31, 0.85], [0.88, 0.94, 1.0], [0.64, 1.0, 0.42]];
    for (var i = 0; i < N; i++) {
      var a = Math.random() * Math.PI * 2, r = 3.5 + Math.pow(Math.random(), 0.7) * 30;
      pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = Math.sin(a) * r * 0.8; pos[i * 3 + 2] = 20 - Math.random() * (DEPTH + 60);
      var c = PAL[Math.random() < 0.45 ? 3 : (Math.random() * 3) | 0]; if (Math.random() < 0.03) c = PAL[4];
      col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
      size[i] = 0.6 + Math.random() * 2.2; seed[i] = Math.random();
    }
    var sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    sg.setAttribute("aColor", new THREE.BufferAttribute(col, 3));
    sg.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    sg.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    var starMat = new THREE.ShaderMaterial({
      uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: [
        "attribute vec3 aColor; attribute float aSize; attribute float aSeed;",
        "uniform float uTime, uSpeed, uPR, uPulse;",
        "varying vec3 vColor; varying float vAlpha;",
        "void main(){",
        "  vec3 p = position;",
        "  p.x += sin(uTime*0.3 + aSeed*6.283)*0.35;",
        "  p.y += cos(uTime*0.25 + aSeed*12.0)*0.35;",
        "  p.xy *= 1.0 + uPulse*0.28*(0.6+0.4*sin(aSeed*30.0));",
        "  vec4 mv = modelViewMatrix*vec4(p,1.0);",
        "  float tw = 0.55 + 0.45*sin(uTime*2.2 + aSeed*40.0);",
        "  gl_PointSize = aSize*uPR*(1.0+uSpeed*2.5)*(0.7+tw*0.5)*(42.0/max(-mv.z,0.5));",
        "  gl_Position = projectionMatrix*mv;",
        "  vColor = aColor; vAlpha = smoothstep(170.0, 12.0, -mv.z)*smoothstep(0.2, 3.0, -mv.z)*(0.45+tw*0.55);",
        "}"
      ].join("\n"),
      fragmentShader: [
        "uniform float uLight; varying vec3 vColor; varying float vAlpha;",
        "void main(){",
        "  float d = length(gl_PointCoord-0.5);",
        "  float a = pow(smoothstep(0.5, 0.0, d), 1.7);",
        "  vec3 c = mix(vColor, vColor*0.42, uLight);",
        "  gl_FragColor = vec4(c, a*vAlpha*(1.0 - uLight*0.45));",
        "}"
      ].join("\n")
    });
    additive.push(starMat);
    var stars = new THREE.Points(sg, starMat); scene.add(stars);

    /* --- Anillos hexagonales del túnel --- */
    var rings = [], RINGS = mobile ? 24 : 36;
    var cA = new THREE.Color(0x4de8ff), cB = new THREE.Color(0x8b5cf6), cC = new THREE.Color(0xff4fd8);
    for (var k = 0; k < RINGS; k++) {
      var R = 10 + (k % 3) * 0.6, pts = [];
      for (var s = 0; s < 6; s++) { var ang = s * Math.PI / 3 + Math.PI / 6; pts.push(new THREE.Vector3(Math.cos(ang) * R, Math.sin(ang) * R * 0.78, 0)); }
      var t = k / (RINGS - 1), cc = t < 0.5 ? cA.clone().lerp(cB, t * 2) : cB.clone().lerp(cC, (t - 0.5) * 2);
      var lm = new THREE.LineBasicMaterial({ color: cc, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false });
      lm.userData.base = cc.clone(); additive.push(lm);
      var ring = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), lm);
      ring.position.z = 4 - k * (DEPTH / RINGS); ring.rotation.z = k * 0.09; ring.userData.i = k;
      scene.add(ring); rings.push(ring);
    }

    /* --- Suelo de rejilla synthwave --- */
    var gridMat = new THREE.ShaderMaterial({
      uniforms: { uTime: U.uTime, uCamZ: U.uCamZ, uLight: U.uLight, uColor: { value: new THREE.Color(0x4de8ff) } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, extensions: { derivatives: true },
      vertexShader: "varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",
      fragmentShader: [
        "uniform float uTime, uCamZ, uLight; uniform vec3 uColor; varying vec3 vW;",
        "void main(){",
        "  vec2 c = vW.xz/3.0;",
        "  vec2 g = abs(fract(c-0.5)-0.5)/fwidth(c);",
        "  float line = 1.0 - min(min(g.x,g.y), 1.0);",
        "  float dist = abs(vW.z - uCamZ);",
        "  float fade = exp(-dist*0.03)*smoothstep(70.0, 8.0, abs(vW.x));",
        "  float scan = pow(max(0.0, sin((vW.z + uTime*12.0)*0.07)), 40.0);",
        "  vec3 col = mix(uColor, uColor*0.5, uLight);",
        "  gl_FragColor = vec4(col, (line*0.5 + scan*0.35)*fade);",
        "}"
      ].join("\n")
    });
    additive.push(gridMat);
    var L = DEPTH + 80;
    var floor = new THREE.Mesh(new THREE.PlaneGeometry(160, L, 1, 1), gridMat);
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, -7, 20 - L / 2); scene.add(floor);

    /* --- Núcleo holográfico (esfera deformable) --- */
    var coreMat = new THREE.ShaderMaterial({
      uniforms: { uTime: U.uTime, uPulse: U.uPulse, uLight: U.uLight, uA: { value: new THREE.Color(0x4de8ff) }, uB: { value: new THREE.Color(0xff4fd8) } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: [
        "uniform float uTime, uPulse;",
        "varying vec3 vN; varying vec3 vV; varying float vD; varying vec3 vW;",
        "float wave(vec3 p, float t){ return sin(p.x*2.7+t)*sin(p.y*3.1+t*1.3)*sin(p.z*2.3+t*0.8); }",
        "void main(){",
        "  float t = uTime*0.8;",
        "  float d = (wave(position, t)*0.22 + wave(position*2.1, t*1.7)*0.08)*(1.0 + uPulse*2.5);",
        "  vec3 p = position + normal*d; vD = d;",
        "  vec4 w = modelMatrix*vec4(p,1.0); vW = w.xyz;",
        "  vN = normalize(normalMatrix*normal);",
        "  vec4 mv = viewMatrix*w; vV = normalize(-mv.xyz);",
        "  gl_Position = projectionMatrix*mv;",
        "}"
      ].join("\n"),
      fragmentShader: [
        "uniform float uTime, uLight; uniform vec3 uA, uB;",
        "varying vec3 vN; varying vec3 vV; varying float vD; varying vec3 vW;",
        "void main(){",
        "  float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);",
        "  float scan = 0.5 + 0.5*sin(vW.y*26.0 - uTime*4.0);",
        "  vec3 col = mix(uA, uB, clamp(vD*3.0 + 0.5, 0.0, 1.0));",
        "  col = mix(col, col*0.55, uLight);",
        "  gl_FragColor = vec4(col*(0.55 + fres*1.5), fres*0.9 + scan*0.07 + 0.03);",
        "}"
      ].join("\n")
    });
    additive.push(coreMat);
    var core = new THREE.Group();
    core.add(new THREE.Mesh(new THREE.SphereGeometry(1.7, mobile ? 64 : 110, mobile ? 64 : 110), coreMat));
    function wire(geo, color, op) {
      var m = new THREE.MeshBasicMaterial({ color: color, wireframe: true, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false });
      m.userData.base = new THREE.Color(color); additive.push(m); return new THREE.Mesh(geo, m);
    }
    var shell = wire(new THREE.IcosahedronGeometry(2.45, 1), 0x8b5cf6, 0.35); core.add(shell);
    var orb1 = wire(new THREE.TorusGeometry(3.2, 0.015, 6, 140), 0x4de8ff, 0.5); orb1.rotation.x = 1.2; core.add(orb1);
    var orb2 = wire(new THREE.TorusGeometry(3.6, 0.015, 6, 140), 0xff4fd8, 0.45); orb2.rotation.y = 1.1; core.add(orb2);
    var sat = wire(new THREE.OctahedronGeometry(0.22, 0), 0xa3ff6b, 0.95); core.add(sat);
    scene.add(core);

    /* --- Hitos del viaje (uno por zona del sitio) --- */
    var knot = wire(new THREE.TorusKnotGeometry(2.2, 0.55, mobile ? 90 : 160, 14), 0x4de8ff, 0.28);
    knot.position.set(-7, 1.5, -48); scene.add(knot);

    var chip = new THREE.Group();
    chip.add(wire(new THREE.BoxGeometry(3.2, 0.4, 3.2), 0x4de8ff, 0.35));
    var die = wire(new THREE.BoxGeometry(1.5, 0.45, 1.5), 0xff4fd8, 0.6); chip.add(die);
    var pinM = new THREE.LineBasicMaterial({ color: 0x4de8ff, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false });
    pinM.userData.base = new THREE.Color(0x4de8ff); additive.push(pinM);
    for (var q = -3; q <= 3; q++) {
      var o = q * 0.42;
      [[o, 1.6, o, 2.3], [o, -1.6, o, -2.3], [1.6, o, 2.3, o], [-1.6, o, -2.3, o]].forEach(function (v) {
        chip.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(v[0], 0, v[1]), new THREE.Vector3(v[2], 0, v[3])]), pinM));
      });
    }
    chip.position.set(7, 0, -95); chip.scale.setScalar(1.3); scene.add(chip);

    var crystal = new THREE.Group();
    for (var cI = 0; cI < 5; cI++) {
      var cr = wire(new THREE.OctahedronGeometry(0.6 + Math.random() * 0.9, 0), [0x8b5cf6, 0x4de8ff, 0xff4fd8][cI % 3], 0.5);
      cr.position.set((Math.random() - 0.5) * 4, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3); cr.scale.y = 1.8; crystal.add(cr);
    }
    crystal.position.set(-6.5, 0.5, -132); scene.add(crystal);

    var portal = new THREE.Group();
    portal.add(wire(new THREE.TorusGeometry(6, 0.06, 8, 160), 0x4de8ff, 0.9));
    portal.add(wire(new THREE.TorusGeometry(5.2, 0.03, 8, 160), 0xff4fd8, 0.7));
    portal.add(wire(new THREE.RingGeometry(1.2, 4.8, 48, 6), 0x8b5cf6, 0.18));
    portal.position.set(0, 0, -172); scene.add(portal);

    /* --- Tema claro / oscuro --- */
    window.__sceneTheme = function (th) {
      var light = th === "light";
      U.uLight.value = light ? 1 : 0;
      scene.fog.color.setHex(light ? 0xeef2fb : 0x080d18);
      additive.forEach(function (m) {
        m.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
        if (m.userData.base && m.color) m.color.copy(m.userData.base).multiplyScalar(light ? 0.62 : 1);
        m.needsUpdate = true;
      });
    };
    window.__sceneTheme(theme);

    /* --- Interacción --- */
    var mx = 0, my = 0, cx = 0, cy = 0, sy = 0, lastSy = 0, speed = 0;
    addEventListener("pointermove", function (e) { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
    addEventListener("pointerdown", function (e) {
      if (e.target.closest && e.target.closest("input,textarea,select,.modal")) return;
      U.uPulse.value = 1;
    }, { passive: true });

    function resize() {
      renderer.setSize(innerWidth, innerHeight, false);
      camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
      var narrow = innerWidth < 860;
      core.position.set(narrow ? 2.6 : 4.6, narrow ? 2.2 : 0.2, -3);
      core.scale.setScalar(narrow ? 0.75 : 1);
    }
    addEventListener("resize", resize); resize();

    var running = true, t0 = performance.now(), last = t0, frames = 0, slow = 0;
    document.addEventListener("visibilitychange", function () { running = !document.hidden; if (running) { last = performance.now(); loop(); } });

    function loop() {
      if (!running) return;
      requestAnimationFrame(loop);
      var now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
      var t = (now - t0) / 1000; U.uTime.value = t;

      /* auto-ajuste: si el equipo va lento, baja la resolución */
      if (frames < 120) { frames++; if (dt > 0.034) slow++; if (frames === 120 && slow > 60) { renderer.setPixelRatio(1); U.uPR.value = 1; resize(); } }

      var max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      sy += (scrollY / max - sy) * 0.08;
      var v = Math.abs(sy - lastSy) * 60; lastSy = sy;
      speed += (Math.min(v * 6, 1) - speed) * 0.08; U.uSpeed.value = speed;
      U.uPulse.value *= 0.94;

      var camZ = 10 - sy * (DEPTH - 25);
      cx += (mx * 2.2 + Math.sin(sy * Math.PI * 2) * 2 - cx) * 0.05;
      cy += (-my * 1.4 - cy) * 0.05;
      camera.position.set(cx, cy, camZ);
      camera.lookAt(cx * 0.25, cy * 0.25, camZ - 20);
      camera.fov = 65 + speed * 22; camera.updateProjectionMatrix();
      U.uCamZ.value = camZ;

      stars.rotation.z = t * 0.01;
      for (var j = 0; j < rings.length; j++) {
        var rg = rings[j], idx = rg.userData.i;
        rg.rotation.z += 0.0015 * (idx % 2 ? 1 : -1);
        var wv = Math.pow(Math.max(0, Math.sin(t * 1.6 - idx * 0.45)), 6);
        rg.material.opacity = 0.12 + wv * 0.55 + U.uPulse.value * 0.4;
        rg.scale.setScalar(1 + wv * 0.04);
      }
      core.rotation.y = t * 0.18 + mx * 0.6; core.rotation.x = my * 0.4;
      shell.rotation.x = t * 0.2; shell.rotation.z = -t * 0.12;
      orb1.rotation.z = t * 0.5; orb2.rotation.x = 1.1 + t * 0.35;
      sat.position.set(Math.cos(t * 1.1) * 3.2, Math.sin(t * 1.1) * 1.1, Math.sin(t * 1.1) * 3.2); sat.rotation.y = t * 2;
      knot.rotation.x = t * 0.25; knot.rotation.y = t * 0.18;
      chip.rotation.y = t * 0.3 + sy * 8; chip.rotation.x = 0.5 + Math.sin(t * 0.7) * 0.25;
      die.scale.y = 1 + Math.sin(t * 2) * 0.25;
      crystal.rotation.y = t * 0.4; crystal.children.forEach(function (m, n) { m.position.y += Math.sin(t * 1.5 + n) * 0.004; });
      portal.rotation.z = t * 0.2; portal.children[1].rotation.z = -t * 0.5; portal.children[2].rotation.z = t * 0.1;

      renderer.render(scene, camera);
    }
    loop();
    document.documentElement.classList.add("webgl-on");
    return true;
  };

  /* ---------------- 3. HUD + navegación por puntos ---------------- */
  function sectionLabel(id) {
    var a = $('.topmenu[href="#' + id + '"]'); return a ? a.textContent.trim() : id;
  }
  function initHUD() {
    var hud = document.createElement("div"); hud.id = "hud"; hud.setAttribute("aria-hidden", "true");
    hud.innerHTML =
      '<i class="hc tl"></i><i class="hc tr"></i><i class="hc bl"></i><i class="hc br"></i>' +
      '<div class="hud-read"><span class="hud-on">SYS.ONLINE · <span id="hud-clock">--:--:--</span></span>' +
      '<b id="hud-sec">00 // —</b><span id="hud-pct">SYNC 000%</span><span id="hud-xy">X 0000 · Y 0000</span></div>';
    document.body.appendChild(hud);

    var ids = $$(".topmenu").map(function (a) { return a.getAttribute("href").slice(1); });
    var dots = document.createElement("div"); dots.className = "dotnav"; dots.setAttribute("role", "navigation"); dots.setAttribute("aria-label", "Secciones");
    ids.forEach(function (id, i) {
      var b = document.createElement("button"); b.type = "button"; b.dataset.target = id;
      b.setAttribute("aria-label", sectionLabel(id));
      var s = document.createElement("span"); s.textContent = String(i + 1).padStart(2, "0") + " · " + sectionLabel(id); b.appendChild(s);
      b.addEventListener("click", function () { var t = document.getElementById(id); if (t) t.scrollIntoView({ behavior: reduced ? "auto" : "smooth" }); });
      dots.appendChild(b);
    });
    document.body.appendChild(dots);

    var secEl = $("#hud-sec"), pctEl = $("#hud-pct"), xyEl = $("#hud-xy"), clk = $("#hud-clock");
    function setActive(id) {
      var i = ids.indexOf(id); if (i < 0) return;
      secEl.textContent = String(i + 1).padStart(2, "0") + " // " + sectionLabel(id);
      $$(".dotnav button").forEach(function (b) { b.classList.toggle("on", b.dataset.target === id); });
    }
    setActive(ids[0]);
    if ("IntersectionObserver" in window) {
      var map = { recommend: "recommendations" };
      var so = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) setActive(map[en.target.id] || en.target.id); });
      }, { rootMargin: "-45% 0px -50% 0px" });
      $$("main > section").forEach(function (s) { so.observe(s); });
    }
    var tick = false;
    function upd() {
      var max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      pctEl.textContent = "SYNC " + String(Math.round(scrollY / max * 100)).padStart(3, "0") + "%"; tick = false;
    }
    addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
    addEventListener("pointermove", function (e) {
      xyEl.textContent = "X " + String(Math.round(e.clientX)).padStart(4, "0") + " · Y " + String(Math.round(e.clientY)).padStart(4, "0");
    }, { passive: true });
    function clock() { var d = new Date(); clk.textContent = d.toLocaleTimeString("es-PE", { hour12: false }); }
    clock(); setInterval(clock, 1000);
  }

  /* ---------------- 4. Retícula de cursor ---------------- */
  function initReticle() {
    if (touch || reduced) return;
    var r = document.createElement("div"); r.id = "reticle"; r.setAttribute("aria-hidden", "true"); document.body.appendChild(r);
    var x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, on = false;
    var HOT = "a,button,input,textarea,select,label,[data-filter],.project-card,#sphere,#lab-canvas";
    addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!on) { on = true; r.classList.add("on"); }
      r.classList.toggle("hot", !!(e.target.closest && e.target.closest(HOT)));
    }, { passive: true });
    addEventListener("pointerdown", function () { r.classList.add("press"); });
    addEventListener("pointerup", function () { r.classList.remove("press"); });
    document.addEventListener("mouseleave", function () { on = false; r.classList.remove("on"); });
    (function loop() { x += (tx - x) * 0.2; y += (ty - y) * 0.2; r.style.transform = "translate3d(" + x + "px," + y + "px,0)"; requestAnimationFrame(loop); })();
  }

  /* ---------------- 5. Tarjetas holográficas + botones magnéticos ---------------- */
  var HOLO = ".project-card,.recommendation,.now-card,.skill,.certs .glass,.timeline li,.about-text,.gh,.contact-info,#contact-form,.academic-intro";
  var MAG = ".btn,.tool,.chip-btn,.iconbutton";
  function initHolo() {
    if (touch) return;
    var magEl = null;
    document.addEventListener("pointermove", function (e) {
      var tgt = e.target; if (!tgt.closest) return;
      var h = tgt.closest(HOLO);
      if (h) {
        if (!h.classList.contains("holo")) h.classList.add("holo");
        var rc = h.getBoundingClientRect();
        h.style.setProperty("--mx", (e.clientX - rc.left) + "px");
        h.style.setProperty("--my", (e.clientY - rc.top) + "px");
      }
      if (reduced) return;
      var m = tgt.closest(MAG);
      if (magEl && magEl !== m) { magEl.style.translate = ""; magEl = null; }
      if (m) {
        magEl = m; m.classList.add("magnetic");
        var b = m.getBoundingClientRect();
        var dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2);
        m.style.translate = (dx * 0.22).toFixed(1) + "px " + (dy * 0.32).toFixed(1) + "px";
      }
    }, { passive: true });
    document.addEventListener("pointerleave", function () { if (magEl) { magEl.style.translate = ""; magEl = null; } });
    $$(HOLO).forEach(function (el) { el.classList.add("holo"); });
  }

  /* ---------------- 6. Títulos que se "decodifican" ---------------- */
  var GLYPHS = "▓▒░<>/\\[]{}=+*#01アイウエカキ";
  function scramble(el) {
    if (el.__scr) return; el.__scr = true;
    var final = el.textContent; if (!final.trim()) return;
    el.setAttribute("aria-label", final);
    var len = final.length, total = Math.min(46, 16 + len), f = 0;
    (function step() {
      var p = f / total, out = "";
      for (var i = 0; i < len; i++) {
        var ch = final[i];
        out += (ch === " " || i / len < p) ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      if (++f <= total) requestAnimationFrame(step); else { el.textContent = final; el.removeAttribute("aria-label"); }
    })();
  }
  function initDecode() {
    if (reduced || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { scramble(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.6 });
    $$("main h2, .academic-intro h3, h3.sub").forEach(function (h) { io.observe(h); });
  }

  /* ---------------- 7. Héroe: glitch + indicador de viaje ---------------- */
  function initHero() {
    var hi = $('#about-me [data-i18n="hero.hi"]');
    if (hi) { hi.classList.add("glitch"); hi.setAttribute("data-text", hi.textContent); }
    var hero = $("#about-me");
    if (hero && !$(".warp-cue", hero)) {
      var cue = document.createElement("a"); cue.className = "warp-cue"; cue.href = "#skills";
      cue.innerHTML = '<span class="warp-mouse" aria-hidden="true"><i></i></span><span>INICIAR VIAJE</span>';
      hero.appendChild(cue);
    }
  }

  /* Al terminar la animación de entrada, las tarjetas vuelven a responder rápido al tilt */
  document.addEventListener("transitionend", function (e) {
    var el = e.target;
    if (e.propertyName === "transform" && el.classList && el.classList.contains("reveal") && el.classList.contains("in")) el.classList.add("settled");
  });

  function start() {
    initBoot(); initHUD(); initReticle(); initHolo(); initDecode(); initHero();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
