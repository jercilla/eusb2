/* progress.js — aurrerapena localStorage-en: metatutako estatistikak,
 * mailaz mailako asmatze-maila eta saioen historia (bilakaera). */
(function (global) {
  "use strict";
  const KEY = "eus.aditzak.v1";

  const hutsa = () => ({
    guztira: { erantzunak: 0, zuzenak: 0 },
    mailaka: {},                 // id -> {erantzunak, zuzenak, izena}
    saioak: [],                  // {data, n, zuzenak, ehuneko}
    bolada: { oraingoa: 0, onena: 0 }
  });

  function irakurri() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return hutsa();
      const d = JSON.parse(raw);
      const base = hutsa();
      return Object.assign(base, d, {
        guztira: Object.assign(base.guztira, d.guztira || {}),
        bolada: Object.assign(base.bolada, d.bolada || {}),
        mailaka: d.mailaka || {},
        saioak: d.saioak || []
      });
    } catch (e) { return hutsa(); }
  }

  function idatzi(d) {
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
  }

  // Erantzun bat gehitu: maila (id eta izena) eta asmatu/huts.
  function gehituErantzuna(maila, izena, zuzena) {
    const d = irakurri();
    d.guztira.erantzunak++;
    if (zuzena) d.guztira.zuzenak++;
    if (maila) {
      const m = d.mailaka[maila] || { erantzunak: 0, zuzenak: 0, izena: izena || maila };
      m.erantzunak++; if (zuzena) m.zuzenak++;
      m.izena = izena || m.izena;
      d.mailaka[maila] = m;
    }
    if (zuzena) {
      d.bolada.oraingoa++;
      if (d.bolada.oraingoa > d.bolada.onena) d.bolada.onena = d.bolada.oraingoa;
    } else {
      d.bolada.oraingoa = 0;
    }
    idatzi(d);
    return d;
  }

  // Saio oso bat gorde historian.
  function gordeSaioa(n, zuzenak) {
    const d = irakurri();
    const ehuneko = n ? Math.round(100 * zuzenak / n) : 0;
    d.saioak.push({ data: new Date().toISOString(), n: n, zuzenak: zuzenak, ehuneko: ehuneko });
    if (d.saioak.length > 60) d.saioak = d.saioak.slice(-60);
    idatzi(d);
    return d;
  }

  function garbitu() { idatzi(hutsa()); return hutsa(); }

  // Asmatze-maila orokorra (%).
  function asmatzeMaila(d) {
    d = d || irakurri();
    const g = d.guztira;
    return g.erantzunak ? Math.round(100 * g.zuzenak / g.erantzunak) : null;
  }

  global.EUSprog = { irakurri, gehituErantzuna, gordeSaioa, garbitu, asmatzeMaila };
})(window);
