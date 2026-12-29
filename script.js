/* ==========================================================
   Pintura Profesional · Gerardo Martínez · Morelia, Mich.
   JavaScript vanilla (sin librerías): todo se ve completo si algo falla.
   ========================================================== */

/* Único lugar donde vive el número de WhatsApp (formato 52 + 10 dígitos). */
const WHATSAPP_NUMERO = "524436324645";

(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const mqDesk = window.matchMedia("(min-width: 900px)");

  /* ---------------- WhatsApp ---------------- */
  const MSG = {
    default: "Hola Gerardo, vi tu página de Pintura Profesional y quiero cotizar la pintura de mi espacio.",
    local: "Hola Gerardo, vi tu página de Pintura Profesional y quiero cotizar la pintura de mi local comercial.",
    casa: "Hola Gerardo, vi tu página de Pintura Profesional y quiero cotizar la pintura de mi casa.",
    industrial: "Hola Gerardo, vi tu página de Pintura Profesional y quiero cotizar un proyecto industrial (muros, pisos o señalización).",
    galeria: "Hola Gerardo, vi tus trabajos en la página de Pintura Profesional y quiero cotizar mi proyecto.",
    proceso: "Hola Gerardo, ya vi cómo trabajan en Pintura Profesional y estoy listo para empezar. Te mando fotos de mi proyecto.",
    bento: "Hola Gerardo, me gustaría platicar de mi proyecto de pintura.",
    faq: "Hola Gerardo, tengo una duda sobre pintura y quería preguntarte.",
    probador: "Hola Gerardo, quiero cotizar la pintura de mi fachada."
  };
  const waUrl = (texto) => `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
  const hasWa = Boolean(WHATSAPP_NUMERO);
  if (!hasWa) root.classList.add("no-wa");
  $$("[data-wa]").forEach((a) => {
    if (!hasWa) return;
    a.href = waUrl(MSG[a.dataset.wa] || MSG.default);
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------------- Cargador ---------------- */
  const loader = $("#loader");
  const loaderNum = $("#loaderNum");
  const loaderMsg = $("#loaderMsg");
  let loaderDone = false;
  function endLoader() {
    if (loaderDone) return;
    loaderDone = true;
    root.classList.remove("is-loading");
    root.classList.add("is-ready");
    if (loader) loader.style.display = "none";
  }
  function runLoader() {
    if (!loader) return endLoader();
    const dur = reduced ? 400 : 1000;
    const t0 = performance.now();
    const msgs = ["Preparando la superficie", "Aplicando la primera mano", "Dando el acabado final"];
    (function tick(now) {
      const k = clamp((now - t0) / dur, 0, 1);
      const pct = Math.round(k * 100);
      if (loaderNum) loaderNum.textContent = String(pct).padStart(2, "0");
      if (loaderMsg) loaderMsg.textContent = pct < 35 ? msgs[0] : pct < 75 ? msgs[1] : msgs[2];
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
    if (reduced) { setTimeout(endLoader, 450); return; }
    setTimeout(() => loader.classList.add("is-out"), 1100);
    setTimeout(() => root.classList.add("is-ready"), 1450);
    setTimeout(endLoader, 2150);
  }
  runLoader();

  /* ---------------- Header y menú ---------------- */
  const header = $("#header");
  const burger = $("#burger");
  const menu = $("#menu");
  function setMenu(open) {
    root.classList.toggle("menu-open", open);
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    menu.setAttribute("aria-hidden", String(!open));
  }
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  mqDesk.addEventListener("change", () => { if (mqDesk.matches) setMenu(false); });

  /* ---------------- Revelados con respaldo por geometría ---------------- */
  const revealEls = $$("[data-reveal]");
  const showEl = (el) => el.classList.add("is-in");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { showEl(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach(showEl);
  }
  function revealByGeometry() {
    const vh = window.innerHeight;
    revealEls.forEach((el) => {
      if (el.classList.contains("is-in")) return;
      if (el.getBoundingClientRect().top < vh * 0.92) showEl(el);
    });
  }

  /* ---------------- Método: palabras ---------------- */
  const metodoText = $("#metodoText");
  let words = [];
  if (metodoText) {
    const frag = document.createDocumentFragment();
    Array.from(metodoText.childNodes).forEach((n) => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          const s = document.createElement("span");
          s.className = "w"; s.textContent = part; frag.appendChild(s);
        });
      } else if (n.nodeType === 1) {
        const s = document.createElement("span");
        s.className = "w " + n.className; s.textContent = n.textContent;
        s.style.fontWeight = "800";
        frag.appendChild(s);
      }
    });
    metodoText.textContent = "";
    metodoText.appendChild(frag);
    words = $$(".w", metodoText);
  }
  const stats = $("#stats");
  let statsCounted = false;
  function countStats() {
    if (statsCounted || !stats) return;
    statsCounted = true;
    $$("b[data-count]", stats).forEach((b) => {
      const to = Number(b.dataset.count);
      const t0 = performance.now();
      (function step(now) {
        const k = reduced ? 1 : clamp((now - t0) / 1100, 0, 1);
        b.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3)))).padStart(2, "0");
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }

  /* ---------------- Referencias de escenas ---------------- */
  const scenes = $$("[data-scene]");
  const hero = $("#inicio");
  const heroH1 = $(".h1", hero);
  const fan = $("#fan");
  const bandEl = $("#cintaBand");
  const marqTrack = $("#marqueeTrack");
  const cards = $$(".svc");
  const hgal = $("#hgal");
  const hgalTrack = $("#hgalTrack");
  const hgalNow = $("#hgalNow");
  const wks = $$(".wk", hgalTrack);
  const psteps = $("#psteps");
  const pstepEls = $$(".pstep");
  const pimgs = $$(".pimg");
  const procNow = $("#procNow");
  const contacto = $("#contacto");
  const coloresCta = $("#coloresCta");
  const navLinks = $$(".nav a");
  const navTargets = navLinks.map((a) => $(a.getAttribute("href")));

  /* ---------------- Galería horizontal fijada ---------------- */
  let pinned = false;
  function setupHgal() {
    const want = mqDesk.matches && !reduced;
    if (want) {
      hgal.classList.add("is-pinned");
      const h = hgalTrack.scrollWidth - window.innerWidth + window.innerHeight;
      hgal.style.setProperty("--hgal-h", Math.max(h, window.innerHeight * 1.5) + "px");
      hgalTrack.scrollLeft = 0;
    } else {
      hgal.classList.remove("is-pinned");
      hgal.style.removeProperty("--hgal-h");
      hgal.style.removeProperty("--tx");
      $$(".wk__ph img", hgal).forEach((i) => { i.style.removeProperty("--px"); i.style.removeProperty("--sc"); });
    }
    pinned = want;
  }
  hgalTrack.addEventListener("scroll", () => {
    if (pinned) return;
    const max = hgalTrack.scrollWidth - hgalTrack.clientWidth;
    const i = max > 0 ? Math.round((hgalTrack.scrollLeft / max) * (wks.length - 1)) : 0;
    hgalNow.textContent = String(i + 1).padStart(2, "0");
  }, { passive: true });

  /* ---------------- Actualización ligada al scroll ---------------- */
  let dirty = true;
  let lastY = window.scrollY;
  const markDirty = () => { dirty = true; };
  window.addEventListener("scroll", markDirty, { passive: true });

  function updateScroll() {
    dirty = false;
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const y = window.scrollY;
    const docH = root.scrollHeight - vh;
    root.style.setProperty("--page-p", docH > 0 ? clamp(y / docH, 0, 1).toFixed(4) : 0);
    header.classList.toggle("is-solid", y > 40);

    /* Escenas sticky: --p */
    if (!reduced) {
      scenes.forEach((s) => {
        const r = s.getBoundingClientRect();
        const p = clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
        s.style.setProperty("--p", p.toFixed(4));
        if (s.id === "metodo") {
          const n = words.length;
          words.forEach((w, i) => w.classList.toggle("on", p >= (i / n) * 0.8 + 0.01));
          const showStats = p > 0.9;
          stats.classList.toggle("on", showStats);
          if (showStats) countStats();
        }
        if (s.id === "colores") coloresCta.classList.toggle("on", p > 0.85);
      });
    }

    /* Hero */
    if (y < vh * 1.4) {
      const k = clamp(y / vh, 0, 1);
      hero.style.setProperty("--hy", Math.min(y, vh).toFixed(1));
      hero.style.setProperty("--hs", (1 - k * 0.06).toFixed(4));
      hero.style.setProperty("--vo", (1 - k * 0.5).toFixed(3));
    }

    /* Servicios apilados */
    const stacking = mqDesk.matches && window.innerHeight >= 700 && !reduced;
    cards.forEach((c, i) => {
      const next = cards[i + 1];
      if (stacking && next) {
        const nr = next.getBoundingClientRect();
        const stickyTop = parseFloat(getComputedStyle(next).top) || 0;
        const q = clamp(1 - (nr.top - stickyTop) / nr.height, 0, 1);
        c.style.setProperty("--s", (1 - q * 0.06).toFixed(4));
        c.style.setProperty("--dim", (q * 0.35).toFixed(3));
      } else {
        c.style.removeProperty("--s"); c.style.removeProperty("--dim");
      }
      const ph = $(".svc__ph", c);
      const img = $(".svc__ph > img", c);
      if (ph && img) {
        if (mqDesk.matches && !reduced) {
          const pr = ph.getBoundingClientRect();
          const off = ((pr.top + pr.height / 2) - vh / 2) / vh;
          const max = pr.height * 0.075;
          img.style.setProperty("--py", clamp(-off * pr.height * 0.12, -max, max).toFixed(1) + "px");
        } else img.style.removeProperty("--py");
      }
    });

    /* Galería horizontal */
    if (pinned) {
      const r = hgal.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
      const maxX = hgalTrack.scrollWidth - vw;
      hgal.style.setProperty("--tx", (-p * Math.max(0, maxX)).toFixed(1) + "px");
      hgalNow.textContent = String(Math.round(p * (wks.length - 1)) + 1).padStart(2, "0");
      wks.forEach((wk) => {
        const img = $(".wk__ph img", wk);
        if (!img) return;
        const wr = wk.getBoundingClientRect();
        const d = ((wr.left + wr.width / 2) - vw / 2) / vw;
        img.style.setProperty("--px", (-d * 40).toFixed(1) + "px");
        img.style.setProperty("--sc", (1 + 0.12 * clamp(Math.abs(d) * 1.6, 0, 1)).toFixed(3));
      });
    }

    /* Proceso: línea y paso activo */
    if (psteps) {
      const r = psteps.getBoundingClientRect();
      psteps.style.setProperty("--p", clamp((vh * 0.6 - r.top) / r.height, 0, 1).toFixed(4));
      let best = 0, bestD = Infinity;
      pstepEls.forEach((el, i) => {
        const sr = el.getBoundingClientRect();
        const d = Math.abs((sr.top + sr.height / 2) - vh / 2);
        if (d < bestD) { bestD = d; best = i; }
      });
      pstepEls.forEach((el, i) => el.classList.toggle("is-active", i === best));
      pimgs.forEach((im, i) => im.classList.toggle("is-on", i === best));
      if (procNow) procNow.textContent = String(best + 1).padStart(2, "0");
    }

    /* Contacto: el titular crece */
    if (contacto) {
      const r = contacto.getBoundingClientRect();
      contacto.style.setProperty("--g", (0.9 + 0.1 * clamp((vh - r.top) / (vh * 0.8), 0, 1)).toFixed(3));
    }

    /* Navegación activa */
    let active = -1;
    navTargets.forEach((t, i) => {
      if (!t) return;
      const r = t.getBoundingClientRect();
      if (r.top < vh * 0.45 && r.bottom > vh * 0.45) active = i;
    });
    navLinks.forEach((a, i) => a.classList.toggle("is-active", i === active));

    revealByGeometry();
  }

  /* ---------------- Gotas del hero (canvas) ---------------- */
  const drops = (() => {
    const cv = $("#drops");
    if (!cv || !cv.getContext) return { step() {}, resize() {}, setVisible() {} };
    const ctx = cv.getContext("2d");
    const colors = ["#E0067A", "#12A8DC", "#FFB400", "#7A35D8", "#22B573", "#FF5A36"];
    let W = 0, H = 0, list = [], visible = true, mx = -999, my = -999;
    function make() {
      list = Array.from({ length: 28 }, (_, i) => ({
        x: Math.random() * W, y: Math.random() * H, r: 2 + Math.random() * 6,
        c: colors[i % colors.length], vy: -(0.12 + Math.random() * 0.35), ph: Math.random() * 6.28, sp: 0.4 + Math.random() * 0.8, ox: 0, oy: 0
      }));
    }
    function resize() {
      const r = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      make();
      if (reduced) draw(0);
    }
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = 0.78;
      list.forEach((d) => {
        if (!reduced) {
          d.y += d.vy;
          if (d.y < -12) { d.y = H + 12; d.x = Math.random() * W; }
          const dx = d.x + d.ox - mx, dy = d.y + d.oy - my, dist = Math.hypot(dx, dy);
          if (dist < 130) { const f = (130 - dist) / 130; d.ox += (dx / (dist || 1)) * f * 3; d.oy += (dy / (dist || 1)) * f * 3; }
          d.ox *= 0.94; d.oy *= 0.94;
        }
        const px = d.x + d.ox + Math.sin(t * 0.0006 * d.sp + d.ph) * 10;
        const py = d.y + d.oy;
        ctx.fillStyle = d.c;
        ctx.beginPath(); ctx.arc(px, py, d.r, 0, 6.2832); ctx.fill();
      });
    }
    hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    hero.addEventListener("pointerleave", () => { mx = my = -999; });
    return { step(t) { if (visible && !reduced) draw(t); }, resize, setVisible(v) { visible = v; } };
  })();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((en) => drops.setVisible(en[0].isIntersecting)).observe(hero);
  }

  /* ---------------- Tilt 3D del abanico del hero ---------------- */
  let tiltT = { x: 0, y: 0 }, tiltC = { x: 0, y: 0 };
  if (finePointer && !reduced) {
    hero.addEventListener("pointermove", (e) => {
      const r = fan.getBoundingClientRect();
      const nx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2 + 200), -1, 1);
      const ny = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2 + 200), -1, 1);
      tiltT.y = nx * 8; tiltT.x = -ny * 8;
    });
    hero.addEventListener("pointerleave", () => { tiltT.x = tiltT.y = 0; });
  }

  /* ---------------- Cursor «gota» ---------------- */
  const cursor = $("#cursor");
  const cursorLabel = $("#cursorLabel");
  let cur = { x: -100, y: -100, tx: -100, ty: -100 };
  if (finePointer && cursor) {
    window.addEventListener("pointermove", (e) => { cur.tx = e.clientX; cur.ty = e.clientY; }, { passive: true });
    document.addEventListener("pointerover", (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      const tone = t.closest("[data-tone]");
      if (tone) cursor.style.setProperty("--cur", tone.dataset.tone);
      cursor.classList.toggle("is-light", Boolean(t.closest("[data-dark]")));
      const lab = t.closest("[data-cursor]");
      cursor.classList.toggle("is-label", Boolean(lab));
      cursorLabel.textContent = lab ? lab.dataset.cursor : "";
      cursor.classList.toggle("is-big", !lab && Boolean(t.closest("a, button, summary, .sw, .pill, input, select, textarea")));
    });
  }

  /* ---------------- Bucle principal ---------------- */
  function frame(t) {
    const y = window.scrollY;
    const vel = y - lastY;
    lastY = y;
    if (dirty) updateScroll();

    /* Cinta: skew y velocidad según el scroll */
    if (bandEl && !reduced) {
      const target = clamp(vel * 0.25, -6, 6);
      const curSkew = parseFloat(bandEl.dataset.skew || "0");
      const next = curSkew + (target - curSkew) * 0.1;
      bandEl.dataset.skew = next.toFixed(3);
      bandEl.style.setProperty("--skew", next.toFixed(2) + "deg");
      const anim = marqTrack.getAnimations ? marqTrack.getAnimations()[0] : null;
      if (anim) anim.playbackRate = 1 + Math.min(Math.abs(vel) * 0.12, 5);
    }

    /* Tilt abanico */
    if (finePointer && !reduced) {
      tiltC.x += (tiltT.x - tiltC.x) * 0.1;
      tiltC.y += (tiltT.y - tiltC.y) * 0.1;
      fan.style.setProperty("--tx", tiltC.x.toFixed(3));
      fan.style.setProperty("--ty", tiltC.y.toFixed(3));
    }

    /* Cursor */
    if (finePointer && cursor) {
      cur.x += (cur.tx - cur.x) * 0.18;
      cur.y += (cur.ty - cur.y) * 0.18;
      cursor.style.transform = `translate3d(${cur.x.toFixed(1)}px, ${cur.y.toFixed(1)}px, 0)`;
    }

    drops.step(t);
    requestAnimationFrame(frame);
  }

  /* ---------------- Probador de fachada ---------------- */
  (() => {
    const svgNS = "http://www.w3.org/2000/svg";
    const zones = {
      muro: { base: $('use.zb[data-zone="muro"]'), over: $('use.zo[data-zone="muro"]'), mask: $("#mk-muro"), y: 250, c: "#F4F1EA", n: "Blanco Nube" },
      det: { base: $('use.zb[data-zone="det"]'), over: $('use.zo[data-zone="det"]'), mask: $("#mk-det"), y: 150, c: "#E0067A", n: "Fucsia Rodillo" },
      door: { base: $('use.zb[data-zone="door"]'), over: $('use.zo[data-zone="door"]'), mask: $("#mk-door"), y: 290, c: "#2B2A33", n: "Grafito Urbano" }
    };
    if (!zones.muro.base) return;
    const rollerG = $("#rollerG");
    const halo = $("#probador");
    const names = { muro: "Muro", det: "Detalles", door: "Puerta" };
    const segBtns = $$("#seg button");
    const seg = $("#seg");
    const pills = $$("#pills .pill");
    const nowSw = $("#nowSw"), nowZone = $("#nowZone"), nowName = $("#nowName"), nowHex = $("#nowHex");
    const sum = { muro: $("#sumMuro"), det: $("#sumDet"), door: $("#sumDoor") };
    const cta = $("#probCta");
    let zone = "muro";
    let running = 0;
    const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

    function msg() {
      return `Hola Gerardo, quiero pintar mi fachada así: Muro ${zones.muro.n}, Detalles ${zones.det.n} y Puerta ${zones.door.n}. ¿Me ayudas a cotizarlo?`;
    }
    function refreshUI() {
      const z = zones[zone];
      nowSw.style.background = z.c;
      nowZone.textContent = names[zone];
      nowName.textContent = z.n;
      nowHex.textContent = z.c.toUpperCase();
      sum.muro.textContent = zones.muro.n; sum.det.textContent = zones.det.n; sum.door.textContent = zones.door.n;
      pills.forEach((p) => p.classList.toggle("is-on", p.dataset.c.toLowerCase() === z.c.toLowerCase()));
      if (hasWa && cta) cta.href = waUrl(msg());
    }
    function paint(zoneKey, color, name) {
      const z = zones[zoneKey];
      if (z.c.toLowerCase() === color.toLowerCase() && !z.anim) return;
      if (z.anim) { z.base.setAttribute("fill", z.c); z.anim = false; }
      z.c = color; z.n = name;
      z.over.setAttribute("fill", color);
      if (reduced) {
        z.base.setAttribute("fill", color);
        return;
      }
      z.anim = true;
      running++;
      rollerG.setAttribute("opacity", "1");
      const t0 = performance.now(), dur = 900, mySerial = (z.serial = (z.serial || 0) + 1);
      (function step(now) {
        if (z.serial !== mySerial) { running = Math.max(0, running - 1); return; }
        const k = clamp((now - t0) / dur, 0, 1);
        const w = 640 * ease(k);
        z.mask.setAttribute("width", w.toFixed(1));
        rollerG.setAttribute("transform", `translate(${w.toFixed(1)} ${z.y})`);
        if (k < 1) requestAnimationFrame(step);
        else {
          z.base.setAttribute("fill", color);
          z.mask.setAttribute("width", "0");
          z.anim = false;
          running = Math.max(0, running - 1);
          if (!running) rollerG.setAttribute("opacity", "0");
        }
      })(t0);
    }
    pills.forEach((p) => p.addEventListener("click", () => {
      paint(zone, p.dataset.c, p.dataset.n);
      halo.style.setProperty("--halo", p.dataset.c);
      refreshUI();
    }));
    segBtns.forEach((b, i) => b.addEventListener("click", () => {
      zone = b.dataset.zone;
      segBtns.forEach((o) => { const on = o === b; o.classList.toggle("is-on", on); o.setAttribute("aria-checked", String(on)); });
      seg.style.setProperty("--idx", i);
      refreshUI();
    }));
    halo.style.setProperty("--halo", "#E0067A");
    refreshUI();
  })();

  /* ---------------- FAQ animado ---------------- */
  $$(".qa").forEach((d) => {
    const s = $("summary", d);
    d.addEventListener("toggle", () => d.classList.toggle("is-open", d.open));
    s.addEventListener("click", (e) => {
      if (reduced) return;
      e.preventDefault();
      if (d.open) {
        d.classList.remove("is-open");
        setTimeout(() => { if (!d.classList.contains("is-open")) d.open = false; }, 520);
      } else {
        d.open = true;
        requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add("is-open")));
      }
    });
  });

  /* ---------------- Tarjetas bento: tilt y brillo ---------------- */
  if (finePointer && !reduced) {
    $$(".bc").forEach((c) => {
      c.addEventListener("pointermove", (e) => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        c.style.setProperty("--my", (y * 100).toFixed(1) + "%");
        c.style.setProperty("--rx", ((0.5 - y) * 7).toFixed(2) + "deg");
        c.style.setProperty("--ry", ((x - 0.5) * 7).toFixed(2) + "deg");
      });
      c.addEventListener("pointerleave", () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
    });
  }

  /* ---------------- Formulario → WhatsApp ---------------- */
  const form = $("#form");
  if (form) {
    const nombre = $("#f-nombre"), err = $("#e-nombre"), ok = $("#formOk");
    nombre.addEventListener("input", () => { err.textContent = ""; nombre.parentElement.classList.remove("has-err"); nombre.removeAttribute("aria-invalid"); });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!hasWa) return;
      const n = nombre.value.trim();
      if (!n) {
        err.textContent = "Cuéntanos tu nombre para saber con quién hablamos.";
        nombre.parentElement.classList.add("has-err");
        nombre.setAttribute("aria-invalid", "true");
        nombre.focus();
        return;
      }
      const serv = $("#f-serv").value;
      const zona = $("#f-zona").value.trim();
      const det = $("#f-msg").value.trim();
      let texto = `Hola Gerardo, soy ${n}. Quiero cotizar pintura ${serv === "No estoy seguro" ? "(aún no sé qué servicio necesito)" : serv.toLowerCase()}`;
      if (zona) texto += ` en ${zona}`;
      texto += ".";
      if (det) texto += ` ${det}`;
      ok.textContent = "¡Listo! Abrimos tu WhatsApp";
      window.open(waUrl(texto), "_blank", "noopener");
    });
  }

  /* ---------------- Botón flotante: tooltip ---------------- */
  const wafloat = $("#wafloat");
  if (hasWa && wafloat && !reduced) {
    setTimeout(() => { wafloat.classList.add("is-tip"); setTimeout(() => wafloat.classList.remove("is-tip"), 6000); }, 5000);
  }

  /* ---------------- Volver arriba ---------------- */
  $("#toTop").addEventListener("click", (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); });

  /* ---------------- Movimiento reducido: todo encendido ---------------- */
  if (reduced) {
    words.forEach((w) => w.classList.add("on"));
    if (stats) { stats.classList.add("on"); countStats(); }
    if (coloresCta) coloresCta.classList.add("on");
    revealEls.forEach(showEl);
  }

  /* ---------------- Arranque ---------------- */
  let resizeRaf = 0;
  function onResize() {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(() => { setupHgal(); drops.resize(); dirty = true; });
  }
  window.addEventListener("resize", onResize);
  mqDesk.addEventListener("change", onResize);
  window.addEventListener("load", () => { setupHgal(); drops.resize(); dirty = true; setTimeout(() => { setupHgal(); dirty = true; revealByGeometry(); }, 600); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { setupHgal(); dirty = true; });
  setTimeout(revealByGeometry, 2000);
  setTimeout(revealByGeometry, 4500);

  setupHgal();
  drops.resize();
  updateScroll();
  requestAnimationFrame(frame);
})();
