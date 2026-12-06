/* saioa.js — quiz-saioaren motorra.
 * A mota: forma aukeratu (ADITZAK tauletatik auto-sortua).
 * B mota: esaldiko hutsunea (ARIKETAK, ikastaroko galdetegietatik).
 * Biak aukera anitzeko, berehalako feedback-arekin eta azalpenekin. */
(function (global) {
  "use strict";

  const A = global.ADITZAK || { mailak: [], pertsonak: {} };
  const B = global.ARIKETAK || [];
  const ZUZ = global.ZUZENKETAK || {};     // akatsen zuzenketak (ID bidez)
  const MRK = global.MARKAK || {};          // esaldietako aztarnak (ID bidez)
  const REPO = "jercilla/eusb2";            // GitHub repo-a (akatsak jakinarazteko)
  const GAP = "⟨___⟩";
  const HIKA = new Set(["hi", "hik", "hiri"]);   // 2. pertsona familiarra (aukerakoa)
  const NUM = {                             // pertsona → numeroa
    ni: "singularra", hi: "singularra", hura: "singularra", gu: "plurala",
    zu: "singularra", zuek: "plurala", haiek: "plurala",
    nik: "singularra", hik: "singularra", hark: "singularra", guk: "plurala", zuk: "singularra"
  };

  // ---- utils ----
  const esc = (s) => (s == null ? "" : String(s)).replace(/[&<>"]/g,
    c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const rnd = (n) => Math.floor(Math.random() * n);
  const pick = (arr) => arr[rnd(arr.length)];
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const DENB = { "Oraina": "orainaldia", "Lehena": "lehenaldia" };

  // ---- alderantzizko indizea: forma -> [{aditza, pertsona, denbora, paradigma}] ----
  const INDEX = {};
  (A.mailak || []).forEach(m => {
    const pert = (A.pertsonak[m.paradigma] || []);
    (m.aditzak || []).forEach(ad => {
      (ad.formak || []).forEach((f, i) => {
        const key = (f || "").toLowerCase();
        (INDEX[key] = INDEX[key] || []).push({
          aditza: ad.aditza, pertsona: pert[i] || "?",
          denbora: m.denbora, paradigma: m.paradigma
        });
      });
    });
  });
  function glosaObj(forma, verb) {
    const hits = INDEX[(forma || "").toLowerCase()];
    if (!hits || !hits.length) return null;
    let h = hits[0];
    if (verb) { const sv = hits.find(x => x.aditza === verb); if (sv) h = sv; }
    return h;
  }
  function glosa(forma, verb) {
    const h = glosaObj(forma, verb);
    return h ? `${h.pertsona} · ${DENB[h.denbora] || h.denbora}` : null;
  }

  // Forma baten paradigma asmatu (B galderak iragazteko).
  function paradigmaOf(forma) {
    const f = (forma || "").toLowerCase();
    if (/^(zitzai|zai)/.test(f)) return "NOR-NORI";               // zait, zaio, zitzaion…
    if (/zki/.test(f) && /^[dznhg]i/.test(f)) return "NOR-NORI-NORK"; // dizkio, zizkien…
    if (/^[dznhg]i(o|e)/.test(f)) return "NOR-NORI-NORK";         // dio, die, zion, zien, diote, zioten…
    if (/^(d(it)?u|z(it)?u|geni?tu|genu|nitu|nu|hu|zeni)/.test(f)) return "NOR-NORK"; // *edun
    const h = glosaObj(f);
    if (h) return h.paradigma;
    return "NOR";
  }

  // Esaldia OSATUTA markatu: hutsunea erantzunarekin + aztarnak nabarmenduta.
  function markatu(esaldia, zuzena, denbInfo, userMarks) {
    let nodes = [];
    esaldia.split(GAP).forEach((p, i) => {
      if (i) nodes.push({ t: zuzena, m: "aditza", o: denbInfo });
      if (p) nodes.push(p);
    });
    (userMarks || []).forEach(mk => {
      for (let i = 0; i < nodes.length; i++) {
        if (typeof nodes[i] === "string" && nodes[i].indexOf(mk.t) >= 0) {
          const s = nodes[i], j = s.indexOf(mk.t);
          nodes.splice(i, 1, s.slice(0, j), { t: mk.t, m: mk.m, o: mk.o }, s.slice(j + mk.t.length));
          break;
        }
      }
    });
    const html = nodes.map(n => typeof n === "string"
      ? esc(n)
      : `<span class="mk mk-${esc(n.m)}">${esc(n.t)}</span>`).join("");
    const legenda = nodes.filter(n => typeof n !== "string").map(n => ({ t: n.t, m: n.m, o: n.o }));
    return { html, legenda };
  }

  // ---- ID eta akatsen jakinarazpena ----
  const sanId = (s) => String(s).replace(/[^a-z0-9]+/gi, "-").replace(/(^-|-$)/g, "").toLowerCase();
  function erreportaUrl(q) {
    const title = `Akatsa: ${q.id}`;
    const body = [
      `**ID:** ${q.id}`, `**Mota:** ${q.mota}`,
      `**Galdera:** ${q.testua}`,
      `**Aukerak:** ${q.aukerak.join(", ")}`,
      `**Zuzena (appak):** ${q.zuzena}`,
      "", "**Zer dago gaizki?**", ""
    ].join("\n");
    return `https://github.com/${REPO}/issues/new?labels=akatsa`
      + `&title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  }

  // ---- A mota: forma aukeratu ----
  function sortuFormaGaldera(mailak, hika) {
    const m = pick(mailak);
    const pert = A.pertsonak[m.paradigma] || [];
    const ad = pick(m.aditzak);
    // pertsona onargarriak (hika kanpoan, aktibatu ezean)
    const idxs = [];
    ad.formak.forEach((f, i) => { if (hika || !HIKA.has((pert[i] || "").toLowerCase())) idxs.push(i); });
    if (!idxs.length) return null;
    const p = pick(idxs);
    const zuzena = ad.formak[p];

    const id = "A-" + sanId(m.id + "-" + ad.aditza + "-" + p);
    if (ZUZ[id] && ZUZ[id].kendu) return null;   // baztertua

    // distraktoreak: aditz bereko beste pertsona onargarriak (sinesgarriak).
    const besteak = [];
    idxs.forEach(i => { const f = ad.formak[i]; if (i !== p && f.toLowerCase() !== zuzena.toLowerCase() && besteak.indexOf(f) < 0) besteak.push(f); });
    const distr = shuffle(besteak).slice(0, 3);
    const aukerak = shuffle([zuzena, ...distr]);

    // azalpena
    const okTxt = `<b>${esc(zuzena)}</b> = <i>${esc(ad.aditza)}</i> aditza, ${esc(m.paradigma)} ${DENB[m.denbora] || m.denbora}, <b>${esc(pert[p])}</b> pertsonarako.`;
    const okerTxt = distr.map(f => {
      const i = ad.formak.indexOf(f);
      return `<b>${esc(f)}</b> → <b>${esc(pert[i])}</b> (ez <b>${esc(pert[p])}</b>).`;
    });

    const arg = m.argibidea ? ` (${esc(m.argibidea)})` : "";
    const q = {
      id, mota: "A", mailaId: m.id, mailaIzena: m.izena, paradigma: m.paradigma,
      testua: `${ad.aditza} · ${m.paradigma}${m.argibidea ? " (" + m.argibidea + ")" : ""} · ${DENB[m.denbora] || m.denbora} · ${pert[p]}`,
      galdera: `Osatu <i>${esc(ad.aditza)}</i> aditza — ${esc(m.paradigma)}${arg}, ${DENB[m.denbora] || m.denbora}:`,
      azpia: `<span class="pert-nabari">${esc(pert[p])}</span> → ?`,
      aukerak, zuzena,
      azalpena: { ok: okTxt, oker: okerTxt, mota: `A mota · ${esc(m.izena)}` }
    };
    q.erreporta = erreportaUrl(q);
    return q;
  }

  // ---- B mota: esaldiko hutsunea ----
  function esaldiHTML(esaldia) {
    return esc(esaldia).replace(esc(GAP), '<span class="hutsunea">____</span>');
  }
  function sortuEsaldiGaldera(item) {
    const z = ZUZ[item.id] || {};              // zuzenketak aplikatu
    const zuzena = z.zuzena || item.zuzena;
    const esaldia = z.esaldia || item.esaldia;
    const aukerak = item.aukerak.slice();
    if (zuzena && aukerak.indexOf(zuzena) < 0) aukerak.push(zuzena);  // zuzena beti aukeretan

    const okerrak = aukerak.filter(o => o !== zuzena).map(o => {
      const g = glosa(o);
      return g ? `<b>${esc(o)}</b> → ${g}.` : `<b>${esc(o)}</b>: ez da forma egokia testuinguru honetan.`;
    });
    const go = glosaObj(zuzena);
    const gZ = go ? `${go.pertsona} · ${DENB[go.denbora] || go.denbora}` : null;
    const denbInfo = go
      ? [go.pertsona, NUM[go.pertsona], DENB[go.denbora] || go.denbora].filter(Boolean).join(" · ")
      : "bete da";
    // esaldi markatua (azalpenerako): hutsunea beteta + aztarnak
    const userMarks = (MRK[item.id] && MRK[item.id].markak) || [];
    const markatua = markatu(esaldia, zuzena, denbInfo, userMarks);

    const q = {
      id: item.id, mota: "B", mailaId: "esaldiak", mailaIzena: "Esaldiak",
      testua: esaldia.replace(GAP, "____"),
      galdera: "Aukeratu hutsunea betetzen duen forma:",
      azpia: `<span class="esaldi">${esaldiHTML(esaldia)}</span>`,     // garbia (galderarako)
      aukerak: shuffle(aukerak), zuzena: zuzena,
      azalpena: {
        ok: `<b>${esc(zuzena)}</b> da zuzena${gZ ? " (" + gZ + ")" : ""}.`,
        markatua: markatua,                                            // osatua + markak (azalpenerako)
        oker: okerrak,
        mota: item.iturria ? `B mota · ${esc(item.iturria)}` : "B mota"
      }
    };
    q.erreporta = erreportaUrl(q);
    return q;
  }

  // ---- saioa osatu: A eta B nahastuta ----
  // Erabilgarri dauden paradigmak (aukeratzailerako).
  function paradigmak() {
    const set = [];
    (A.mailak || []).forEach(m => { if (set.indexOf(m.paradigma) < 0) set.push(m.paradigma); });
    return set;   // ["NOR","NOR-NORK","NOR-NORI-NORK"]
  }

  // paradigma: string ("NOR"…) edo hutsa/"dena" = guztiak. hika: hi/hik sartu (lehenetsia: ez).
  function sortuSaioa(n, paradigma, hika) {
    const bat = paradigma && paradigma !== "dena";
    let mailak = A.mailak || [];
    if (bat) mailak = mailak.filter(m => m.paradigma === paradigma);
    if (!mailak.length) mailak = A.mailak || [];
    const galderak = [];
    // B: baztertutakoak (kendu) kanpoan; paradigma hautatua bada, bat datozenak soilik
    let bList = B.filter(it => !(ZUZ[it.id] && ZUZ[it.id].kendu));
    if (bat) {
      bList = bList.filter(it => {
        const z = (ZUZ[it.id] && ZUZ[it.id].zuzena) || it.zuzena;
        return paradigmaOf(z) === paradigma;
      });
    }
    const bItems = shuffle(bList);
    const bKop = Math.min(Math.round(n * 0.4), bItems.length);  // ~% 40 B (eskuragarri bada)
    for (let i = 0; i < bKop; i++) galderak.push(sortuEsaldiGaldera(bItems[i]));
    // A: osatu arte; kendutako galderak saihestu (berriz saiatu)
    let aldaketak = 0;
    while (galderak.length < n && mailak.length && aldaketak < n * 30) {
      const q = sortuFormaGaldera(mailak, hika);
      aldaketak++;
      if (q) galderak.push(q);
    }
    return shuffle(galderak).slice(0, n);
  }

  // ---- render ----
  const T = {
    azalpena: "Azalpena", ezkutatu: "Azalpena ezkutatu", hurrengoa: "Hurrengoa",
    amaitu: "Saioa amaitu", zuzena: "Ondo!", okerra: "Ez da zuzena",
    emaitza: "Emaitza", beste: "Beste saio bat", hasierara: "Hasierara",
    zuzenaHau: "Erantzun zuzena:"
  };

  function martxanJarri(host, opts) {
    opts = opts || {};
    const n = opts.n || 10;
    const galderak = sortuSaioa(n, opts.paradigma, opts.hika);
    let idx = 0, zuzenak = 0;

    function amaieraPantaila() {
      EUSprog.gordeSaioa(galderak.length, zuzenak);
      const pct = galderak.length ? Math.round(100 * zuzenak / galderak.length) : 0;
      host.innerHTML = "";
      const c = el("div", "card emaitza-card");
      let marka = pct >= 80 ? "🎉" : pct >= 50 ? "👍" : "💪";
      c.appendChild(el("div", "emaitza-marka", marka));
      c.appendChild(el("h2", null, T.emaitza));
      c.appendChild(el("div", "emaitza-zbk", `${zuzenak} / ${galderak.length}`));
      c.appendChild(el("div", "emaitza-pct", `% ${pct}`));
      const acts = el("div", "saio-actions");
      const berriz = el("button", "btn btn-primary", T.beste);
      const home = el("button", "btn btn-ghost", T.hasierara);
      berriz.onclick = () => martxanJarri(host, opts);
      home.onclick = () => { location.hash = "#/hasiera"; };
      acts.appendChild(berriz); acts.appendChild(home);
      c.appendChild(acts);
      host.appendChild(c);
    }

    function erakutsi() {
      if (idx >= galderak.length) return amaieraPantaila();
      const q = galderak[idx];
      host.innerHTML = "";

      // progresioa
      const prog = el("div", "progress-wrap");
      const bar = el("div", "progress-bar");
      const fill = el("div", "progress-fill");
      fill.style.width = (100 * idx / galderak.length) + "%";
      bar.appendChild(fill); prog.appendChild(bar);
      prog.appendChild(el("div", "progress-txt", `${idx + 1} / ${galderak.length}`));
      host.appendChild(prog);

      const c = el("div", "card q-card");
      c.appendChild(el("div", "q-mota", q.mota === "A" ? "Forma" : "Esaldia"));
      c.appendChild(el("div", "q-galdera", q.galdera));
      if (q.azpia) c.appendChild(el("div", "q-azpia", q.azpia));

      const aukWrap = el("div", "aukerak");
      const botoiak = [];
      q.aukerak.forEach(a => {
        const bt = el("button", "aukera", esc(a));
        bt.onclick = () => erantzun(a, bt);
        aukWrap.appendChild(bt); botoiak.push({ a, bt });
      });
      c.appendChild(aukWrap);

      const feedback = el("div", "feedback");
      c.appendChild(feedback);

      // oina: ID ikusgai + akatsa jakinarazteko esteka
      const qfoot = el("div", "q-foot");
      qfoot.appendChild(el("span", "q-id", "#" + q.id));
      const rep = el("a", "q-report", "⚑ Akatsa jakinarazi");
      rep.href = q.erreporta; rep.target = "_blank"; rep.rel = "noopener";
      qfoot.appendChild(rep);
      c.appendChild(qfoot);

      host.appendChild(c);

      let erantzunda = false;
      function erantzun(aukera, bt) {
        if (erantzunda) return;
        erantzunda = true;
        const ok = aukera === q.zuzena;
        if (ok) zuzenak++;
        EUSprog.gehituErantzuna(q.mailaId, q.mailaIzena, ok);
        botoiak.forEach(o => {
          o.bt.disabled = true;
          if (o.a === q.zuzena) o.bt.classList.add("ondo");
          else if (o.a === aukera) o.bt.classList.add("gaizki");
        });
        // feedback + azalpena
        const emaitza = el("div", "feedback-emaitza " + (ok ? "ondo" : "gaizki"),
          ok ? "✓ " + T.zuzena : "✗ " + T.okerra + " — " + T.zuzenaHau + " <b>" + esc(q.zuzena) + "</b>");
        feedback.appendChild(emaitza);

        const azalBtn = el("button", "btn btn-azal", T.azalpena);
        const azalBox = el("div", "azalpena-box");
        azalBox.style.display = "none";
        let bistan = false;
        azalBtn.onclick = () => {
          bistan = !bistan;
          azalBox.style.display = bistan ? "block" : "none";
          azalBtn.textContent = bistan ? T.ezkutatu : T.azalpena;
        };
        const mk = q.azalpena.markatua;
        const mkHtml = mk
          ? `<div class="azal-esaldi-wrap">
               <div class="azal-izen">Esaldia osatuta</div>
               <div class="azal-esaldi">${mk.html}</div>`
            + (mk.legenda && mk.legenda.length
               ? '<ul class="azal-legenda">' + mk.legenda.map(l =>
                   `<li><span class="mk mk-${esc(l.m)}">${esc(l.t)}</span>`
                   + `<span class="lg-rol">${esc(l.m)}</span>`
                   + (l.o ? `<span class="lg-ohar">${esc(l.o)}</span>` : "") + "</li>").join("")
                 + "</ul>"
               : "")
            + "</div>"
          : "";
        azalBox.innerHTML =
          `<div class="azal-ok">✓ ${q.azalpena.ok}</div>` +
          mkHtml +
          (q.azalpena.oker && q.azalpena.oker.length
            ? '<div class="azal-oker"><div class="azal-izen">Zergatik ez besteak:</div>'
              + q.azalpena.oker.map(x => `<div class="azal-lerro">✗ ${x}</div>`).join("") + "</div>"
            : "") +
          `<div class="azal-mota">${q.azalpena.mota}</div>`;
        feedback.appendChild(azalBtn);
        feedback.appendChild(azalBox);

        const azkena = idx === galderak.length - 1;
        const hurr = el("button", "btn btn-primary btn-hurr", azkena ? T.amaitu : T.hurrengoa);
        hurr.onclick = () => { idx++; erakutsi(); };
        feedback.appendChild(hurr);
        hurr.focus();
      }
    }

    erakutsi();
  }

  global.EUSsaio = { martxanJarri, sortuSaioa, sortuEsaldiGaldera, sortuFormaGaldera, paradigmak, paradigmaOf, INDEX };
})(window);
