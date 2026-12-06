/* app.js — shell: gaia (theme), hash router eta Hasiera (portada). */
(function (global) {
  "use strict";
  const $ = (s, r) => (r || document).querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => (s == null ? "" : String(s)).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

  // ---- gaia (argia/iluna) ----
  const GKEY = "eus.gaia";
  function gaiaEzarri(g) {
    document.documentElement.setAttribute("data-gaia", g);
    try { localStorage.setItem(GKEY, g); } catch (e) {}
    const b = $("#gaiaBtn"); if (b) b.textContent = g === "iluna" ? "☀️" : "🌙";
  }
  function gaiaAbiatu() {
    let g = "argia";
    try { g = localStorage.getItem(GKEY) || (matchMedia("(prefers-color-scheme: dark)").matches ? "iluna" : "argia"); } catch (e) {}
    gaiaEzarri(g);
  }
  function gaiaTxandakatu() {
    gaiaEzarri(document.documentElement.getAttribute("data-gaia") === "iluna" ? "argia" : "iluna");
  }

  // ---- paradigma hautatua (NOR / NOR-NORK / NOR-NORI-NORK / dena) ----
  const PKEY = "eus.paradigma";
  function getParadigma() { try { return localStorage.getItem(PKEY) || "dena"; } catch (e) { return "dena"; } }
  function setParadigma(p) { try { localStorage.setItem(PKEY, p); } catch (e) {} }

  // hika (hi/hik/hiri) sartu? Lehenetsia: ez (zailtasun gehigarria).
  const HKEY = "eus.hika";
  function getHika() { try { return localStorage.getItem(HKEY) === "1"; } catch (e) { return false; } }
  function setHika(v) { try { localStorage.setItem(HKEY, v ? "1" : "0"); } catch (e) {} }

  // ---- sparkline (bilakaera) ----
  function sparkline(ehunekoak) {
    const W = 260, H = 54, pad = 4;
    if (!ehunekoak.length) return "";
    const pts = ehunekoak.slice(-15);
    const n = pts.length;
    const x = (i) => pad + (n === 1 ? (W - 2 * pad) / 2 : (W - 2 * pad) * i / (n - 1));
    const y = (v) => H - pad - (H - 2 * pad) * (v / 100);
    const path = pts.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
    const dots = pts.map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="2.4"/>`).join("");
    return `<svg class="spark" viewBox="0 0 ${W} ${H}" width="100%" height="${H}" preserveAspectRatio="none" aria-hidden="true">
      <polyline class="spark-line" fill="none" points="${pts.map((v, i) => x(i).toFixed(1) + "," + y(v).toFixed(1)).join(" ")}"/>
      <g class="spark-dots">${dots}</g></svg>`;
  }

  // ---- Hasiera ----
  function renderHasiera(host) {
    const d = EUSprog.irakurri();
    const pct = EUSprog.asmatzeMaila(d);
    const saioKop = d.saioak.length;
    host.innerHTML = "";

    const hero = el("div", "hero");
    hero.appendChild(el("p", "hero-kicker", "Euskara B2.2 · Aditzak"));
    hero.appendChild(el("h1", "hero-izen", "Indikatiboa"));
    hero.appendChild(el("p", "hero-azpi", "Ariketa azkarrak, 10 galdera saioko. Aukeratu erantzuna eta ikusi azalpena."));
    host.appendChild(hero);

    // aukeratzailea: zer paradigma landu
    const aukPar = getParadigma();
    const chooser = el("div", "card");
    chooser.appendChild(el("div", "card-izen", "Zer landu?"));
    const chips = el("div", "chip-row");
    const defs = [{ id: "dena", izen: "Dena" }].concat(
      (global.EUSsaio.paradigmak() || []).map(p => ({ id: p, izen: p })));
    defs.forEach(dd => {
      const b = el("button", "chip" + (dd.id === aukPar ? " chip-on" : ""), esc(dd.izen));
      b.onclick = () => { setParadigma(dd.id); renderHasiera(host); };
      chips.appendChild(b);
    });
    chooser.appendChild(chips);

    // hika aukera (hi/hik/hiri) — lehenetsia itzalita
    const hikaRow = el("label", "toggle-row");
    const cb = el("input"); cb.type = "checkbox"; cb.checked = getHika();
    cb.onchange = () => { setHika(cb.checked); };
    hikaRow.appendChild(cb);
    hikaRow.appendChild(el("span", null, "Hika sartu (hi · hik · hiri)"));
    chooser.appendChild(hikaRow);

    host.appendChild(chooser);

    const hasi = el("button", "btn btn-primary btn-handi", "▶ Hasi saioa");
    hasi.onclick = () => { location.hash = "#/saioa"; };
    host.appendChild(hasi);

    // estatistika-txartelak
    const stats = el("div", "stat-grid");
    const stat = (etiketa, balioa) => { const s = el("div", "stat"); s.appendChild(el("div", "stat-balio", balioa)); s.appendChild(el("div", "stat-etiketa", etiketa)); return s; };
    stats.appendChild(stat("Asmatze-maila", pct == null ? "—" : "% " + pct));
    stats.appendChild(stat("Saioak", String(saioKop)));
    stats.appendChild(stat("Bolada onena", String(d.bolada.onena)));
    stats.appendChild(stat("Erantzunak", String(d.guztira.erantzunak)));
    host.appendChild(stats);

    // bilakaera
    if (saioKop) {
      const bil = el("div", "card");
      bil.appendChild(el("div", "card-izen", "Bilakaera (azken saioak)"));
      bil.insertAdjacentHTML("beforeend", sparkline(d.saioak.map(s => s.ehuneko)));
      host.appendChild(bil);
    }

    // mailaz mailako asmatze-maila
    const mailak = (global.ADITZAK && global.ADITZAK.mailak) || [];
    const lerroak = [];
    mailak.forEach(m => {
      const st = d.mailaka[m.id];
      const p = st && st.erantzunak ? Math.round(100 * st.zuzenak / st.erantzunak) : null;
      lerroak.push({ izena: m.izena, p, n: st ? st.erantzunak : 0 });
    });
    const bst = d.mailaka["esaldiak"];
    if (bst && bst.erantzunak) lerroak.push({ izena: "Esaldiak (ikastaroa)", p: Math.round(100 * bst.zuzenak / bst.erantzunak), n: bst.erantzunak });

    const maila = el("div", "card");
    maila.appendChild(el("div", "card-izen", "Mailak"));
    lerroak.forEach(l => {
      const row = el("div", "maila-row");
      row.appendChild(el("span", "maila-izen", esc(l.izena)));
      const barWrap = el("div", "maila-bar");
      const fill = el("div", "maila-fill");
      fill.style.width = (l.p == null ? 0 : l.p) + "%";
      if (l.p != null) fill.classList.add(l.p >= 80 ? "ona" : l.p >= 50 ? "erdi" : "txar");
      barWrap.appendChild(fill);
      row.appendChild(barWrap);
      row.appendChild(el("span", "maila-pct", l.p == null ? "—" : "% " + l.p));
      maila.appendChild(row);
    });
    host.appendChild(maila);

    // berrezarri
    const foot = el("div", "foot");
    const reset = el("button", "btn btn-ghost btn-sm", "Aurrerapena berrezarri");
    reset.onclick = () => {
      if (confirm("Aurrerapen guztia ezabatu nahi duzu?")) { EUSprog.garbitu(); renderHasiera(host); }
    };
    foot.appendChild(reset);
    host.appendChild(foot);
  }

  // ---- router ----
  function router() {
    const host = $("#view");
    const ruta = (location.hash || "#/hasiera").replace(/^#/, "");
    document.querySelectorAll(".nav-item").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + ruta));
    if (ruta === "/saioa") {
      EUSsaio.martxanJarri(host, { n: 10, paradigma: getParadigma(), hika: getHika() });
    } else {
      renderHasiera(host);
    }
    window.scrollTo(0, 0);
  }

  function abiatu() {
    gaiaAbiatu();
    const gb = $("#gaiaBtn"); if (gb) gb.onclick = gaiaTxandakatu;
    window.addEventListener("hashchange", router);
    router();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", abiatu);
  else abiatu();

  global.EUSapp = { renderHasiera };
})(window);
