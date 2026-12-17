/* Portafolio v3 · Diego Coras */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var tactil = window.matchMedia("(hover: none)").matches;
  var SITE, PROJECTS, TIMELINE, CERTS, DEFAULT_RECS, SKILLS, I18N;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  var state = { lang: "es", theme: "dark", filter: "all" };

  function t(key) { var d = I18N[state.lang]; return (d && d[key]) || I18N.es[key] || key; }

  /* ---------- Revelado ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.1 }) : null;
  function reveal(el) { el.classList.add("reveal"); if (io) io.observe(el); else el.classList.add("in"); }

  /* ---------- Inclinación 3D ---------- */
  function attachTilt(el) {
    if (reducido || tactil) return;
    var max = parseFloat(el.getAttribute("data-tilt")) || 8;
    el.addEventListener("mousemove", function (e) {
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = "perspective(900px) rotateY(" + (x * max * 2) + "deg) rotateX(" + (-y * max * 2) + "deg) translateZ(10px)";
    });
    el.addEventListener("mouseleave", function () { el.style.transform = ""; });
  }

  /* ---------- Toast ---------- */
  var toastT;
  function toast(msg) {
    var el = $("#toast"); el.textContent = msg; el.classList.add("on");
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove("on"); }, 2600);
  }

  /* ---------- Idioma ---------- */
  function applyI18n() {
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":"); if (p.length === 2) el.setAttribute(p[0], t(p[1]));
      });
    });
    document.documentElement.lang = state.lang;
    var m = $('meta[name="description"]'); if (m) m.setAttribute("content", t("meta.desc"));
    document.title = state.lang === "es" ? "Diego Coras · Portafolio | Ingeniería de Sistemas · UNSCH" : "Diego Coras · Portfolio | Systems Engineering · UNSCH";
    $("#cv-link").setAttribute("href", "assets/Diego_Coras_CV_ES.pdf");
  }


  /* ---------- Tema ---------- */
  function setTheme(th) {
    state.theme = th; store("dc_theme", th);
    document.documentElement.setAttribute("data-theme", th);
    $("#btn-theme").textContent = th === "dark" ? "☾" : "☀";
    var mt = $('meta[name="theme-color"]'); if (mt) mt.setAttribute("content", th === "dark" ? "#0a0e1d" : "#eef2fb");
    if (window.__sceneTheme) window.__sceneTheme(th);
  }

  /* ---------- Terminal ---------- */
  var termToken = 0;
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  async function runTerminal() {
    var my = ++termToken, pre = $("#term"); pre.textContent = "";
    var cur = document.createElement("span"); cur.className = "cur";
    async function type(node, text, ms) {
      if (reducido) { node.textContent += text; return true; }
      for (var i = 0; i < text.length; i++) {
        if (my !== termToken) return false;
        node.textContent += text[i]; pre.appendChild(cur); await sleep(ms);
      }
      return true;
    }
    for (var i = 1; i <= 4; i++) {
      if (my !== termToken) return;
      var p = document.createElement("span"); p.className = "p"; p.textContent = "$ ";
      var c = document.createElement("span");
      var o = document.createElement("span"); o.className = "o";
      pre.append(p, c, document.createTextNode("\n"), o, document.createTextNode("\n")); pre.appendChild(cur);
      if (!(await type(c, t("term.l" + i), 55))) return;
      if (!reducido) await sleep(220);
      if (!(await type(o, t("term.o" + i), 12))) return;
      if (!reducido) await sleep(260);
    }
  }

  /* ---------- Proyectos ---------- */
  function renderProjects() {
    var box = $("#projects-container"); box.textContent = "";
    PROJECTS.forEach(function (p) {
      var d = p[state.lang];
      var card = document.createElement("article");
      card.className = "project-card tilt"; card.setAttribute("data-tilt", "8");
      card.setAttribute("data-tags", p.tags.join(" "));
      card.hidden = !(state.filter === "all" || p.tags.indexOf(state.filter) > -1);
      var img = document.createElement("img"); img.src = p.img; img.alt = d.title; img.width = 640; img.height = 400; img.loading = "lazy";
      var body = document.createElement("div"); body.className = "card-body";
      var h = document.createElement("h3"); h.textContent = d.title;
      var ul = document.createElement("ul"); var li = document.createElement("li"); li.textContent = d.short; ul.appendChild(li);
      var chips = document.createElement("div"); chips.className = "chips";
      p.stack.slice(0, 3).forEach(function (s) { var sp = document.createElement("span"); sp.textContent = s; chips.appendChild(sp); });
      var links = document.createElement("div"); links.className = "card-links";
      var more = document.createElement("button"); more.type = "button"; more.className = "mini"; more.textContent = t("card.more");
      more.addEventListener("click", function (e) { e.stopPropagation(); openModal(p, more); });
      links.appendChild(more);
      addLinks(links, p, true);
      if (p.tags.indexOf("academico") > -1) { var badge = document.createElement("span"); badge.className = "lab-label"; badge.textContent = state.lang === "es" ? "EVIDENCIA ACADÉMICA" : "COURSEWORK"; body.appendChild(badge); }
      body.append(h, ul, chips, links); card.append(img, body);
      card.addEventListener("click", function (e) { if (!e.target.closest("a,button")) openModal(p, more); });
      box.appendChild(card); attachTilt(card); reveal(card);
    });
  }
  function addLinks(parent, p, mini) {
    [["demo", "btn.demo", false], ["code", "btn.code", true]].forEach(function (x) {
      if (!p[x[0]]) return;
      var a = document.createElement("a"); a.href = p[x[0]]; a.target = "_blank"; a.rel = "noopener";
      a.className = mini ? "mini" + (x[2] ? " ghost" : "") : "btn" + (x[2] ? " ghost" : "");
      a.textContent = t(x[1]); a.addEventListener("click", function (e) { e.stopPropagation(); });
      parent.appendChild(a);
    });
  }
  var lastFocus = null;
  function openModal(p, from) {
    var d = p[state.lang]; lastFocus = from || document.activeElement;
    $("#m-img").src = p.img; $("#m-img").alt = t("modal.capture") + " — " + d.title;
    $("#m-title").textContent = d.title;
    $("#m-problem").textContent = d.problem; $("#m-solution").textContent = d.solution; $("#m-result").textContent = d.result;
    var st = $("#m-stack"); st.textContent = "";
    p.stack.forEach(function (s) { var sp = document.createElement("span"); sp.textContent = s; st.appendChild(sp); });
    var lk = $("#m-links"); lk.textContent = ""; addLinks(lk, p, false);
    showOverlay($("#modal"), true); $("#m-close").focus();
  }
  function showOverlay(el, on) {
    el.hidden = !on; document.body.classList.toggle("noscroll", on || !$("#modal").hidden || !$("#cmd").hidden);
    if (!on && lastFocus && el.id === "modal") { try { lastFocus.focus(); } catch (e) {} }
  }
  function trapFocus(e, box) {
    if (e.key !== "Tab") return;
    var f = $$("button,a[href],input", box).filter(function (x) { return !x.disabled && x.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------- Trayectoria ---------- */
  function renderTimeline() {
    var ol = $("#timeline"); ol.textContent = "";
    TIMELINE.forEach(function (it) {
      var d = it[state.lang];
      var li = document.createElement("li"); li.className = "glass " + it.state;
      var h = document.createElement("h4"); h.append(document.createTextNode(d.t + " "));
      var s = document.createElement("span"); s.className = "state"; s.textContent = t(it.state === "now" ? "tl.now" : "tl.done"); h.appendChild(s);
      var p = document.createElement("p"); p.textContent = d.d; li.append(h, p);
      if (it.link) { var a = document.createElement("a"); a.href = it.link; a.target = "_blank"; a.rel = "noopener"; a.textContent = it.link.replace("https://", ""); li.appendChild(a); }
      ol.appendChild(li); reveal(li);
    });
    var cb = $("#certs"); cb.textContent = "";
    if (!CERTS.length) {
      var e = document.createElement("div"); e.className = "glass"; var p2 = document.createElement("p"); p2.textContent = t("certs.empty"); e.appendChild(p2); cb.appendChild(e);
    } else CERTS.forEach(function (c) {
      var e2 = document.createElement("div"); e2.className = "glass";
      var h4 = document.createElement("h4"); h4.textContent = c[state.lang].t; var pp = document.createElement("p"); pp.textContent = c[state.lang].d;
      e2.append(h4, pp); cb.appendChild(e2);
    });
  }

  /* ---------- Recomendaciones (localStorage) ---------- */
  function loadUserRecs() { try { return JSON.parse(store("dc_recs_v3") || "[]"); } catch (e) { return []; } }
  function recEl(name, text, demo) {
    var parts = name.split(" \u00b7 ");
    var authorName = parts.shift();
    var authorRole = parts.join(" \u00b7 ");

    var el = document.createElement("article"); el.className = "recommendation tilt"; el.setAttribute("data-tilt", "3");
    var quoteMark = document.createElement("span"); quoteMark.className = "recommendation-mark"; quoteMark.setAttribute("aria-hidden", "true"); quoteMark.textContent = "\u201c";
    var quote = document.createElement("blockquote");
    var copy = document.createElement("p"); copy.textContent = text; quote.appendChild(copy);

    var footer = document.createElement("footer"); footer.className = "recommendation-footer";
    var avatar = document.createElement("span"); avatar.className = "recommendation-avatar"; avatar.setAttribute("aria-hidden", "true"); avatar.textContent = (authorName.trim().charAt(0) || "?").toUpperCase();
    var author = document.createElement("span"); author.className = "recommendation-author";
    var strong = document.createElement("strong"); strong.textContent = authorName;
    author.appendChild(strong);
    if (authorRole) { var role = document.createElement("small"); role.textContent = authorRole; author.appendChild(role); }
    footer.append(avatar, author);
    if (demo) { var tag = document.createElement("span"); tag.className = "recommendation-tag"; tag.textContent = t("recs.demo"); footer.appendChild(tag); }

    el.append(quoteMark, quote, footer); attachTilt(el); reveal(el); return el;
  }
  function renderRecs() {
    var box = $("#all_recommendations"); box.textContent = "";
    DEFAULT_RECS.forEach(function (r) { box.appendChild(recEl(r.name, r.text, r.demo)); });
    loadUserRecs().forEach(function (r) { box.appendChild(recEl(r.name || t("recs.visitor"), r.text, false)); });
  }
  window.addRecommendation = function () {
    var msg = $("#new_recommendation"), nm = $("#new_name");
    var text = msg.value.trim(); if (!text) return;
    var list = loadUserRecs(); list.push({ name: nm.value.trim(), text: text });
    store("dc_recs_v3", JSON.stringify(list.slice(-50)));
    $("#all_recommendations").appendChild(recEl(nm.value.trim() || t("recs.visitor"), text, false));
    msg.value = ""; nm.value = ""; showPopup(true);
  };
  window.showPopup = function (b) { $("#popup").style.visibility = b ? "visible" : "hidden"; };

  /* ---------- Contacto ---------- */
  function initContact() {
    var f = $("#contact-form"), st = $("#c_status"), btn = $("#c_send");
    f.addEventListener("submit", async function (e) {
      e.preventDefault();
      if (f._gotcha.value) return;
      var name = f.name.value.trim(), mail = f.email.value.trim(), msg = f.message.value.trim();
      if (!name || !mail || !msg || !f.email.checkValidity()) { f.reportValidity(); return; }
      if (SITE.formspreeId) {
        btn.disabled = true; st.textContent = t("contact.sending");
        try {
          var r = await fetch("https://formspree.io/f/" + SITE.formspreeId, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ name: name, email: mail, message: msg }) });
          if (!r.ok) throw new Error("http " + r.status);
          st.textContent = t("contact.ok"); f.reset();
        } catch (err) { st.textContent = t("contact.err") + " " + SITE.email; }
        btn.disabled = false;
      } else {
        var subj = encodeURIComponent("Portafolio · " + name);
        var body = encodeURIComponent(msg + "\n\n— " + name + " (" + mail + ")");
        st.textContent = t("contact.mailto");
        location.href = "mailto:" + SITE.email + "?subject=" + subj + "&body=" + body;
      }
    });
  }

  /* ---------- GitHub en vivo ---------- */
  var ghData = null, ghLoading = true;
  var LANGCOL = { JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572a5", HTML: "#e34c26", CSS: "#563d7c", Java: "#b07219", PLpgSQL: "#336790", Shell: "#89e051" };
  async function loadGH() {
    var cached = null; try { cached = JSON.parse(store("dc_gh") || "null"); } catch (e) {}
    if (cached && Date.now() - cached.t < 3600e3) { ghData = cached.d; ghLoading = false; renderGH(); return; }
    try {
      var u = await (await fetch("https://api.github.com/users/" + SITE.github)).json();
      var rp = await (await fetch("https://api.github.com/users/" + SITE.github + "/repos?per_page=100&sort=updated")).json();
      if (!Array.isArray(rp) || typeof u.public_repos === "undefined") throw new Error("api");
      ghData = { repos: u.public_repos, followers: u.followers, list: rp.filter(function (r) { return !r.fork; }).map(function (r) { return { n: r.name, u: r.html_url, l: r.language }; }) };
      store("dc_gh", JSON.stringify({ t: Date.now(), d: ghData }));
    } catch (e) { ghData = cached ? cached.d : null; }
    ghLoading = false; renderGH();
  }
  function renderGH() {
    var box = $("#gh"); if (!box) return; box.textContent = "";
    if (!ghData) {
      var p = document.createElement("p"); p.className = "muted"; p.textContent = ghLoading ? t("gh.loading") : t("gh.err");
      var a = document.createElement("a"); a.href = SITE.githubUrl; a.target = "_blank"; a.rel = "noopener"; a.textContent = " " + t("gh.profile") + " →";
      p.appendChild(a); box.appendChild(p); return;
    }
    var top = document.createElement("div"); top.className = "gh-top";
    [[ghData.repos, "gh.repos"], [ghData.followers, "gh.followers"]].forEach(function (x) {
      var s = document.createElement("div"); s.className = "gh-stat"; var b = document.createElement("b"); b.textContent = x[0];
      var sp = document.createElement("span"); sp.textContent = t(x[1]); s.append(b, sp); top.appendChild(s);
    });
    var pa = document.createElement("a"); pa.className = "mini ghost"; pa.href = SITE.githubUrl; pa.target = "_blank"; pa.rel = "noopener"; pa.textContent = t("gh.profile") + " →"; top.appendChild(pa);
    box.appendChild(top);
    var counts = {}; ghData.list.forEach(function (r) { if (r.l) counts[r.l] = (counts[r.l] || 0) + 1; });
    var langs = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
    if (langs.length) {
      var tot = langs.reduce(function (s, k) { return s + counts[k]; }, 0);
      var h = document.createElement("p"); h.className = "muted small"; h.textContent = t("gh.langs"); box.appendChild(h);
      var bar = document.createElement("div"); bar.className = "langbar"; var key = document.createElement("div"); key.className = "langkey";
      langs.forEach(function (k, i) {
        var col = LANGCOL[k] || ["#4de8ff", "#8b5cf6", "#ff4fd8", "#a3ff6b"][i % 4];
        var seg = document.createElement("i"); seg.style.width = (counts[k] / tot * 100) + "%"; seg.style.background = col; seg.title = k; bar.appendChild(seg);
        var kk = document.createElement("span"); var dot = document.createElement("b"); dot.style.background = col; kk.append(dot, document.createTextNode(k + " · " + counts[k])); key.appendChild(kk);
      });
      box.append(bar, key);
    }
    var h2 = document.createElement("p"); h2.className = "muted small"; h2.style.marginTop = "18px"; h2.textContent = t("gh.latest"); box.appendChild(h2);
    var ul = document.createElement("ul"); ul.className = "repos";
    ghData.list.slice(0, 6).forEach(function (r) {
      var li = document.createElement("li"), a = document.createElement("a"); a.href = r.u; a.target = "_blank"; a.rel = "noopener"; a.textContent = r.n + (r.l ? " · " + r.l : ""); li.appendChild(a); ul.appendChild(li);
    });
    box.appendChild(ul);
  }

  /* ---------- Paleta Ctrl+K ---------- */
  var cmdItems = [], cmdSel = 0;
  function buildCmds() {
    var secs = [["about-me", "nav.about"], ["skills", "nav.skills"], ["journey", "nav.journey"], ["projects", "nav.projects"], ["now", "nav.now"], ["recommendations", "nav.recs"], ["contact", "nav.contact"]];
    cmdItems = secs.map(function (s) { return { label: t(s[1]), hint: "#" + s[0], run: function () { location.hash = s[0]; } }; });
    cmdItems.push(
      { label: t("cmd.theme"), hint: "theme", run: function () { setTheme(state.theme === "dark" ? "light" : "dark"); } },
      { label: t("cmd.cv"), hint: "PDF", run: function () { $("#cv-link").click(); } },
      { label: t("cmd.email"), hint: SITE.email, run: function () { (navigator.clipboard ? navigator.clipboard.writeText(SITE.email) : Promise.reject()).then(function () { toast(t("cmd.copied")); }, function () { toast(SITE.email); }); } },
      { label: t("cmd.gh"), hint: "github", run: function () { window.open(SITE.githubUrl, "_blank", "noopener"); } }
    );
  }
  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function renderPalette() {
    buildCmds();
    var q = norm($("#cmd-input").value || ""), ul = $("#cmd-list"); ul.textContent = "";
    var items = cmdItems.filter(function (c) { return norm(c.label + " " + c.hint).indexOf(q) > -1; });
    if (cmdSel >= items.length) cmdSel = 0;
    if (!items.length) { var li0 = document.createElement("li"); li0.textContent = t("cmd.none"); ul.appendChild(li0); }
    items.forEach(function (c, i) {
      var li = document.createElement("li"); li.setAttribute("role", "option"); if (i === cmdSel) li.className = "sel";
      var a = document.createElement("span"); a.textContent = c.label; var b = document.createElement("small"); b.textContent = c.hint; li.append(a, b);
      li.addEventListener("click", function () { runCmd(c); }); ul.appendChild(li);
    });
    ul._items = items;
  }
  function runCmd(c) { closePalette(); c.run(); }
  function openPalette() { $("#cmd-input").value = ""; cmdSel = 0; renderPalette(); showOverlay($("#cmd"), true); $("#cmd-input").focus(); }
  function closePalette() { showOverlay($("#cmd"), false); }
  function initPalette() {
    $("#btn-palette").addEventListener("click", openPalette);
    $("#cmd").addEventListener("click", function (e) { if (e.target.id === "cmd") closePalette(); });
    $("#cmd-input").addEventListener("input", function () { cmdSel = 0; renderPalette(); });
    $("#cmd-input").addEventListener("keydown", function (e) {
      var items = $("#cmd-list")._items || [];
      if (e.key === "ArrowDown") { e.preventDefault(); cmdSel = (cmdSel + 1) % Math.max(items.length, 1); renderPalette(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); cmdSel = (cmdSel - 1 + items.length) % Math.max(items.length, 1); renderPalette(); }
      else if (e.key === "Enter" && items[cmdSel]) { e.preventDefault(); runCmd(items[cmdSel]); }
    });
  }

  /* ---------- Teclado global ---------- */
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); $("#cmd").hidden ? openPalette() : closePalette(); return; }
    if (e.key === "Escape") { window.showPopup(false); if (!$("#modal").hidden) showOverlay($("#modal"), false); if (!$("#cmd").hidden) closePalette(); }
    if (!$("#modal").hidden) trapFocus(e, $("#modal"));
  });

  /* ---------- Scroll: progreso y sección activa ---------- */
  function initScroll() {
    var bar = $("#progress"), tick = false;
    function upd() {
      var max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      bar.style.width = Math.min(100, scrollY / max * 100) + "%"; tick = false;
    }
    addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
    var map = { recommend: "recommendations" };
    var links = {}; $$(".topmenu").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    if (!("IntersectionObserver" in window)) return;
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = map[en.target.id] || en.target.id;
        $$(".topmenu").forEach(function (a) { a.classList.remove("active"); a.removeAttribute("aria-current"); });
        if (links[id]) { links[id].classList.add("active"); links[id].setAttribute("aria-current", "true"); }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    $$("main > section").forEach(function (s) { so.observe(s); });
  }

  /* ---------- Cursor luminoso ---------- */
  function initHalo() {
    if (tactil || reducido) return;
    var h = $("#cursor-halo"), x = 0, y = 0, tx = 0, ty = 0;
    addEventListener("mousemove", function (e) { tx = e.clientX; ty = e.clientY; h.classList.add("on"); }, { passive: true });
    document.addEventListener("mouseleave", function () { h.classList.remove("on"); });
    (function loop() { x += (tx - x) * 0.14; y += (ty - y) * 0.14; h.style.transform = "translate(" + x + "px," + y + "px)"; requestAnimationFrame(loop); })();
  }

  /* ---------- Esfera 3D de habilidades ---------- */
  function initSphere() {
    var cv = $("#sphere"); if (!cv) return;
    var ctx = cv.getContext("2d"), S = 520, dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = S * dpr; cv.height = S * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var N = SKILLS.length, pts = [], R = 190, golden = Math.PI * (3 - Math.sqrt(5));
    SKILLS.forEach(function (s, i) {
      var y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = golden * i;
      var img = new Image(); img.src = "html_finalprojimages/" + s.i;
      pts.push({ x: Math.cos(th) * r, y: y, z: Math.sin(th) * r, n: s.n, img: img });
    });
    var dots = []; for (var i = 0; i < 70; i++) { var yy = 1 - (i / 69) * 2, rr = Math.sqrt(1 - yy * yy), tt = golden * i * 1.7; dots.push({ x: Math.cos(tt) * rr, y: yy, z: Math.sin(tt) * rr }); }
    var ax = 0.3, ay = 0, vx = 0, vy = reducido ? 0 : 0.004, drag = false, lx = 0, ly = 0, vis = true;
    cv.addEventListener("pointerdown", function (e) { drag = true; lx = e.clientX; ly = e.clientY; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", function (e) { if (!drag) return; var dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY; vy = dx * 0.006; vx = dy * 0.006; ay += vy; ax += vx; });
    function up() { drag = false; }
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(cv);
    function rot(p) {
      var cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
      var x1 = p.x * cy + p.z * sy, z1 = -p.x * sy + p.z * cy, y1 = p.y * cx - z1 * sx, z2 = p.y * sx + z1 * cx;
      return { x: x1, y: y1, z: z2 };
    }
    function col() { return getComputedStyle(document.documentElement).getPropertyValue("--cian").trim() || "#4de8ff"; }
    function txt() { return getComputedStyle(document.documentElement).getPropertyValue("--texto").trim() || "#fff"; }
    function frame() {
      requestAnimationFrame(frame); if (!vis) return;
      if (!drag) { vx *= 0.95; vy += ((reducido ? 0 : 0.004) - vy) * 0.03; ay += vy; ax += vx; }
      ctx.clearRect(0, 0, S, S); var c = col(), tc = txt();
      var list = [];
      dots.forEach(function (d) { var r = rot(d); list.push({ k: "d", r: r }); });
      pts.forEach(function (p) { list.push({ k: "i", r: rot(p), p: p }); });
      list.sort(function (a, b) { return a.r.z - b.r.z; });
      list.forEach(function (o) {
        var sc = 420 / (420 - o.r.z * R), X = S / 2 + o.r.x * R * sc, Y = S / 2 + o.r.y * R * sc, depth = (o.r.z + 1) / 2;
        if (o.k === "d") { ctx.globalAlpha = 0.15 + depth * 0.5; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(X, Y, 1.6 * sc, 0, 6.283); ctx.fill(); return; }
        var sz = 54 * sc; ctx.globalAlpha = 0.35 + depth * 0.65;
        ctx.fillStyle = "#eef2ff"; ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(X - sz / 2, Y - sz / 2, sz, sz, sz * 0.26); else ctx.rect(X - sz / 2, Y - sz / 2, sz, sz);
        ctx.shadowColor = "rgba(0,0,0,.4)"; ctx.shadowBlur = 12 * sc; ctx.fill(); ctx.shadowBlur = 0;
        if (o.p.img.complete && o.p.img.naturalWidth) ctx.drawImage(o.p.img, X - sz * 0.38, Y - sz * 0.38, sz * 0.76, sz * 0.76);
        ctx.fillStyle = tc; ctx.font = "700 " + Math.round(13 * sc) + "px 'Space Grotesk', sans-serif"; ctx.textAlign = "center";
        ctx.fillText(o.p.n, X, Y + sz / 2 + 15 * sc);
      });
      ctx.globalAlpha = 1;
    }
    frame();
  }

  /* ---------- Escena WebGL ---------- */
  function initScene() {
    var canvas = $("#bg");
    if (!window.THREE || !canvas || reducido) return;
    var renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true }); } catch (e) { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    var scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0e1d, 0.045);
    var camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100); camera.position.z = 8;

    var N = innerWidth < 700 ? 700 : 1600, base = new Float32Array(N * 3), pos = new Float32Array(N * 3);
    for (var i = 0; i < N; i++) {
      base[i * 3] = (Math.random() - 0.5) * 40; base[i * 3 + 1] = (Math.random() - 0.5) * 60; base[i * 3 + 2] = (Math.random() - 0.5) * 30 - 5;
    }
    pos.set(base);
    var geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    var pm = new THREE.PointsMaterial({ color: 0x7fe9ff, size: 0.05, transparent: true, opacity: 0.8 });
    var points = new THREE.Points(geo, pm); scene.add(points);

    /* Chip 3D procedural (sin archivos externos) */
    var chip = new THREE.Group();
    var cm = new THREE.MeshBasicMaterial({ color: 0x4de8ff, wireframe: true, transparent: true, opacity: 0.3 });
    chip.add(new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.4, 3.2), cm));
    var die = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 1.5), new THREE.MeshBasicMaterial({ color: 0xff4fd8, wireframe: true, transparent: true, opacity: 0.55 }));
    chip.add(die);
    var pinM = new THREE.LineBasicMaterial({ color: 0x4de8ff, transparent: true, opacity: 0.6 });
    function pin(x1, z1, x2, z2) { chip.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x1, 0, z1), new THREE.Vector3(x2, 0, z2)]), pinM)); }
    for (var k = -3; k <= 3; k++) {
      var o = k * 0.42;
      pin(o, 1.6, o, 2.3); pin(o, -1.6, o, -2.3); pin(1.6, o, 2.3, o); pin(-1.6, o, -2.3, o);
    }
    chip.position.set(5, 1, -2); chip.rotation.x = 0.5; scene.add(chip);

    var ico = new THREE.Mesh(new THREE.IcosahedronGeometry(1.8, 1), new THREE.MeshBasicMaterial({ color: 0xff4fd8, wireframe: true, transparent: true, opacity: 0.3 })); ico.position.set(-6, -9, -3);
    var oct = new THREE.Mesh(new THREE.OctahedronGeometry(1.4, 0), new THREE.MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true, transparent: true, opacity: 0.45 })); oct.position.set(6, -20, -2);
    var tor = new THREE.Mesh(new THREE.TorusGeometry(2, 0.05, 12, 80), new THREE.MeshBasicMaterial({ color: 0xa3ff6b, transparent: true, opacity: 0.4 })); tor.position.set(-5, -31, -3);
    var chip2 = chip.clone(); chip2.position.set(5.5, -14, -3); chip2.scale.setScalar(0.7);
    scene.add(ico, oct, tor, chip2);

    window.__sceneTheme = function (th) {
      var light = th === "light";
      scene.fog.color.setHex(light ? 0xeef2fb : 0x0a0e1d);
      pm.color.setHex(light ? 0x0a7fa3 : 0x7fe9ff); pm.opacity = light ? 0.55 : 0.8;
      cm.color.setHex(light ? 0x0a7fa3 : 0x4de8ff); pinM.color.setHex(light ? 0x0a7fa3 : 0x4de8ff);
    };
    window.__sceneTheme(state.theme);

    var mx = 0, my = 0, cx = 0, cy = 0;
    addEventListener("mousemove", function (e) { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
    function size() { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }
    addEventListener("resize", size); size();
    var t0 = performance.now(), visible = true;
    document.addEventListener("visibilitychange", function () { visible = !document.hidden; });
    (function loop() {
      requestAnimationFrame(loop); if (!visible) return;
      var t = (performance.now() - t0) / 1000;
      var max = Math.max(1, document.documentElement.scrollHeight - innerHeight), sy = scrollY / max;
      cx += (mx * 2 - cx) * 0.04; cy += (-sy * 34 - my * 1.5 - cy) * 0.06;
      camera.position.x = cx; camera.position.y = cy; camera.lookAt(cx * 0.3, cy - 1, 0);
      /* distorsión ondulante de partículas */
      var arr = geo.attributes.position.array;
      for (var i = 0; i < N; i++) {
        var bx = base[i * 3];
        arr[i * 3 + 1] = base[i * 3 + 1] + Math.sin(t * 0.8 + bx * 0.35) * 0.35;
        arr[i * 3] = bx + Math.cos(t * 0.6 + base[i * 3 + 1] * 0.2) * 0.2;
      }
      geo.attributes.position.needsUpdate = true;
      points.rotation.y = t * 0.02;
      /* el chip reacciona al scroll */
      chip.rotation.y = sy * Math.PI * 6 + t * 0.15; chip.rotation.x = 0.5 + Math.sin(sy * 9) * 0.4;
      chip.position.y = 1 + Math.sin(t) * 0.2; die.scale.y = 1 + Math.sin(t * 2) * 0.25;
      chip2.rotation.y = -sy * Math.PI * 4 - t * 0.2; chip2.rotation.x = 0.6;
      ico.rotation.x = -t * 0.25; ico.rotation.z = t * 0.2;
      oct.rotation.y = t * 0.4; oct.rotation.x = t * 0.15;
      tor.rotation.x = t * 0.5; tor.rotation.y = t * 0.3;
      renderer.render(scene, camera);
    })();
  }

  /* ---------- PWA ---------- */
  function initPWA() {
    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    }
    addEventListener("offline", function () { toast(t("offline")); });
  }

  /* ---------- Arranque ---------- */
  function boot() {
    SITE = window.SITE; PROJECTS = window.PROJECTS; TIMELINE = window.TIMELINE; CERTS = window.CERTS; DEFAULT_RECS = window.DEFAULT_RECS; SKILLS = window.SKILLS; I18N = window.I18N;
    document.documentElement.classList.add("js");
    state.lang = "es"; store("dc_lang", "es");
    var sth = store("dc_theme"); state.theme = sth === "light" || sth === "dark" ? sth : "dark";
    setTheme(state.theme); applyI18n();
    renderProjects(); renderTimeline(); renderRecs(); initContact(); initPalette(); initScroll(); initHalo();
    $$("section h2, .skill, fieldset, .now-card, .gh").forEach(reveal);
    $$(".tilt").forEach(attachTilt);
    $("#btn-theme").addEventListener("click", function () { setTheme(state.theme === "dark" ? "light" : "dark"); });
    $("#filters").addEventListener("click", function (e) {
      var b = e.target.closest("[data-filter]"); if (!b) return;
      state.filter = b.getAttribute("data-filter");
      $$("#filters .chip-btn").forEach(function (x) { x.classList.toggle("active", x === b); });
      $$("#projects-container .project-card").forEach(function (c, i) { c.hidden = !(state.filter === "all" || PROJECTS[i].tags.indexOf(state.filter) > -1); });
    });
    $("#m-close").addEventListener("click", function () { showOverlay($("#modal"), false); });
    $("#modal").addEventListener("click", function (e) { if (e.target.id === "modal") showOverlay($("#modal"), false); });
    $("#popup").addEventListener("click", function (e) { if (e.target.id === "popup") window.showPopup(false); });
    runTerminal(); renderPalette(); initSphere(); loadGH(); initPWA();
    addEventListener("load", function () { if (!(window.__initImmersive && window.__initImmersive(state.theme))) initScene(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
