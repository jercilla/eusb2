/* markak.js — esaldietako aztarnak (B motako galderak): aditz-forma zehazten
 * duten elementuak. Eskuz editagarria; ID bidez lotzen da (ikus assets/saioa.js).
 *
 * Azalpenean esaldia OSATUTA erakusten da, elementu hauek nabarmenduta:
 *   subjektua | osagarria | zehar-osagarria | denbora
 * (Aditza bera automatikoki markatzen da bere pertsona·numero·denborarekin.)
 *
 * Sarrera:  "ID": { markak: [ {t:"testua", m:"mota", o:"azalpen laburra"} ] }
 *   t : esaldian agertzen den hitza/zatia (zehazki)
 *   m : subjektua | osagarria | zehar-osagarria | denbora
 *   o : zergatik (ohar laburra)
 */
window.MARKAK = {
  "B-2b697": { markak: [
    { t: "beste bide bat", m: "subjektua", o: "singularra → hura (dago)" } ] },

  "B-80cef": { markak: [
    { t: "ni", m: "subjektua", o: "1. pertsona singularra → nago" } ] },

  "B-bfdc8": { markak: [
    { t: "etxekoek", m: "subjektua", o: "NORK, plurala (haiek)" },
    { t: "askori", m: "zehar-osagarria", o: "NORI (haiei) → diete" } ] },

  "B-e5eea": { markak: [
    { t: "kontuak eta katramilak", m: "osagarria", o: "plurala → -zki- (zizkidan)" } ] },

  "B-5c39f": { markak: [
    { t: "gehienek", m: "subjektua", o: "NORK, plurala → dute" } ] },

  "B-b516d": { markak: [
    { t: "Genghis Khanek", m: "subjektua", o: "NORK, singularra (hark)" },
    { t: "1208an", m: "denbora", o: "iraganaldia → zion" } ] },

  "B-09ef2": { markak: [
    { t: "amak", m: "subjektua", o: "NORK, singularra (hark)" },
    { t: "Sorkunde eta Bakarneri", m: "zehar-osagarria", o: "NORI, plurala (haiei)" },
    { t: "zintak", m: "osagarria", o: "plurala → -zki- (zizkien)" } ] },

  "B-2e44a": { markak: [
    { t: "Aitor", m: "subjektua", o: "singularra → hura (zen)" } ] },

  "B-f6d38": { markak: [
    { t: "Metro Bilbao enpresa", m: "subjektua", o: "NOR, singularra (hura)" },
    { t: "legeari", m: "zehar-osagarria", o: "NORI (hari) → zitzaion" } ] },

  "B-2bb40": { markak: [
    { t: "Bakarnek", m: "subjektua", o: "NORK, singularra (hark)" },
    { t: "susmoak", m: "osagarria", o: "plurala → zituen" } ] },

  "B-3eadd": { markak: [
    { t: "ahizpari", m: "zehar-osagarria", o: "NORI (hari) → zion" },
    { t: "sentimendua", m: "osagarria", o: "singularra (hura)" } ] }
};
