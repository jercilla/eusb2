/* Euskara B2.2 — Aditz indikatiboaren paradigmak (datu kuratuak).
 * Iturria: ikastaroko PDFak (002__aditz_trinkoak_Nor.pdf,
 * 002__aditz_trinkoak_nor_nork_.pdf) eta laguntzaile estandarra (*edun).
 * Forma guztiak PDFetatik egiaztatuak. Datuak JS global gisa (fetch gabe).
 */
window.ADITZAK = {
  modua: "Indikatiboa",
  // Pertsona-etiketak paradigma motaren arabera.
  pertsonak: {
    "NOR":           ["ni", "hi", "hura", "gu", "zu", "zuek", "haiek"],
    "NOR-NORK":      ["nik", "hik", "hark", "guk", "zuk", "zuek", "haiek"],
    "NOR-NORI":      ["niri", "hiri", "hari", "guri", "zuri", "zuei", "haiei"],
    "NOR-NORI-NORK": ["nik", "hik", "hark", "guk", "zuk", "zuek", "haiek"]
  },
  // Mailak zailtasunaren arabera ordenatuta (maila: 1etik gorakoa).
  mailak: [
    {
      id: "trinko-nor-oraina", maila: 1, paradigma: "NOR", denbora: "Oraina",
      izena: "Aditz trinkoak · NOR · Oraina",
      laburpena: "Orainaldiko trinkoak: nor naiz, nor dator…",
      aditzak: [
        { aditza: "izan",   formak: ["naiz", "haiz", "da", "gara", "zara", "zarete", "dira"] },
        { aditza: "etorri", formak: ["nator", "hator", "dator", "gatoz", "zatoz", "zatozte", "datoz"] },
        { aditza: "joan",   formak: ["noa", "hoa", "doa", "goaz", "zoaz", "zoazte", "doaz"] },
        { aditza: "ibili",  formak: ["nabil", "habil", "dabil", "gabiltza", "zabiltza", "zabiltzate", "dabiltza"] },
        { aditza: "egon",   formak: ["nago", "hago", "dago", "gaude", "zaude", "zaudete", "daude"] }
      ]
    },
    {
      id: "trinko-nor-lehena", maila: 2, paradigma: "NOR", denbora: "Lehena",
      izena: "Aditz trinkoak · NOR · Lehena",
      laburpena: "Lehenaldiko trinkoak: nor nintzen, nor zetorren…",
      aditzak: [
        { aditza: "izan",   formak: ["nintzen", "hintzen", "zen", "ginen", "zinen", "zineten", "ziren"] },
        { aditza: "etorri", formak: ["nentorren", "hentorren", "zetorren", "gentozen", "zentozen", "zentozten", "zetozen"] },
        { aditza: "joan",   formak: ["nindoan", "hindoan", "zihoan", "gindoazen", "zindoazen", "zindoazten", "zihoazen"] },
        { aditza: "ibili",  formak: ["nenbilen", "henbilen", "zebilen", "genbiltzan", "zenbiltzan", "zenbiltzaten", "zebiltzan"] },
        { aditza: "egon",   formak: ["nengoen", "hengoen", "zegoen", "geunden", "zeunden", "zeundeten", "zeuden"] }
      ]
    },
    {
      id: "trinko-nornork-oraina", maila: 3, paradigma: "NOR-NORK", denbora: "Oraina",
      argibidea: "nor: hura",
      izena: "Aditz trinkoak · NOR-NORK · Oraina",
      laburpena: "Orainaldiko trinko iragankorrak (nor = hura): nik dakit…",
      aditzak: [
        { aditza: "eraman", formak: ["daramat", "daramak", "darama", "daramagu", "daramazu", "daramazue", "daramate"] },
        { aditza: "ekarri", formak: ["dakart", "dakark", "dakar", "dakargu", "dakarzu", "dakarzue", "dakarte"] },
        { aditza: "jakin",  formak: ["dakit", "dakik", "daki", "dakigu", "dakizu", "dakizue", "dakite"] },
        { aditza: "eduki",  formak: ["daukat", "daukak", "dauka", "daukagu", "daukazu", "daukazue", "daukate"] }
      ]
    },
    {
      id: "trinko-nornork-lehena", maila: 4, paradigma: "NOR-NORK", denbora: "Lehena",
      argibidea: "nor: hura",
      izena: "Aditz trinkoak · NOR-NORK · Lehena",
      laburpena: "Lehenaldiko trinko iragankorrak (nor = hura): nik nekien…",
      aditzak: [
        { aditza: "eraman", formak: ["neraman", "heraman", "zeraman", "generaman", "zeneraman", "zeneramaten", "zeramaten"] },
        { aditza: "ekarri", formak: ["nekarren", "hekarren", "zekarren", "genekarren", "zenekarren", "zenekarten", "zekarten"] },
        { aditza: "jakin",  formak: ["nekien", "hekien", "zekien", "genekien", "zenekien", "zenekiten", "zekiten"] },
        { aditza: "eduki",  formak: ["neukan", "heukan", "zeukan", "geneukan", "zeneukan", "zeneukaten", "zeukaten"] }
      ]
    },
    {
      id: "lagun-nornork-oraina", maila: 5, paradigma: "NOR-NORK", denbora: "Oraina",
      argibidea: "nor: hura",
      izena: "Aditz laguntzailea · NOR-NORK · Oraina",
      laburpena: "*edun laguntzailea, orainaldia (nor = hura): nik dut…",
      aditzak: [
        { aditza: "*edun", formak: ["dut", "duk", "du", "dugu", "duzu", "duzue", "dute"] }
      ]
    },
    {
      id: "lagun-nornork-lehena", maila: 6, paradigma: "NOR-NORK", denbora: "Lehena",
      argibidea: "nor: hura",
      izena: "Aditz laguntzailea · NOR-NORK · Lehena",
      laburpena: "*edun laguntzailea, lehenaldia (nor = hura): nik nuen…",
      aditzak: [
        { aditza: "*edun", formak: ["nuen", "huen", "zuen", "genuen", "zenuen", "zenuten", "zuten"] }
      ]
    },
    {
      id: "lagun-nori-oraina", maila: 7, paradigma: "NOR-NORI", denbora: "Oraina",
      argibidea: "nor: hura",
      izena: "Aditz laguntzailea · NOR-NORI · Oraina",
      laburpena: "izan + nori, orainaldia (nor = hura): niri zait…",
      aditzak: [
        { aditza: "izan (zait)", formak: ["zait", "zaik", "zaio", "zaigu", "zaizu", "zaizue", "zaie"] }
      ]
    },
    {
      id: "lagun-nori-lehena", maila: 8, paradigma: "NOR-NORI", denbora: "Lehena",
      argibidea: "nor: hura",
      izena: "Aditz laguntzailea · NOR-NORI · Lehena",
      laburpena: "izan + nori, lehenaldia (nor = hura): niri zitzaidan…",
      aditzak: [
        { aditza: "izan (zitzaion)", formak: ["zitzaidan", "zitzaikan", "zitzaion", "zitzaigun", "zitzaizun", "zitzaizuen", "zitzaien"] }
      ]
    },
    {
      id: "lagun-norinornork-oraina", maila: 9, paradigma: "NOR-NORI-NORK", denbora: "Oraina",
      argibidea: "nor: hura, nori: hari",
      izena: "Aditz laguntzailea · NOR-NORI-NORK · Oraina",
      laburpena: "*edun + nori, orainaldia (nor = hura, nori = hari): nik diot…",
      aditzak: [
        { aditza: "*edun (dio)", formak: ["diot", "diok", "dio", "diogu", "diozu", "diozue", "diote"] }
      ]
    },
    {
      id: "lagun-norinornork-lehena", maila: 10, paradigma: "NOR-NORI-NORK", denbora: "Lehena",
      argibidea: "nor: hura, nori: hari",
      izena: "Aditz laguntzailea · NOR-NORI-NORK · Lehena",
      laburpena: "*edun + nori, lehenaldia (nor = hura, nori = hari): nik nion…",
      aditzak: [
        { aditza: "*edun (zion)", formak: ["nion", "hion", "zion", "genion", "zenion", "zenioten", "zioten"] }
      ]
    },
    {
      id: "lagun-nori-pl-oraina", maila: 11, paradigma: "NOR-NORI", denbora: "Oraina",
      argibidea: "nor: haiek",
      izena: "Aditz laguntzailea · NOR-NORI · Oraina (nor pl.)",
      laburpena: "izan + nori, orainaldia (nor = haiek): niri zaizkit…",
      aditzak: [
        { aditza: "izan (zaizkio)", formak: ["zaizkit", "zaizkik", "zaizkio", "zaizkigu", "zaizkizu", "zaizkizue", "zaizkie"] }
      ]
    },
    {
      id: "lagun-nori-pl-lehena", maila: 12, paradigma: "NOR-NORI", denbora: "Lehena",
      argibidea: "nor: haiek",
      izena: "Aditz laguntzailea · NOR-NORI · Lehena (nor pl.)",
      laburpena: "izan + nori, lehenaldia (nor = haiek): niri zitzaizkidan…",
      aditzak: [
        { aditza: "izan (zitzaizkion)", formak: ["zitzaizkidan", "zitzaizkian", "zitzaizkion", "zitzaizkigun", "zitzaizkizun", "zitzaizkizuen", "zitzaizkien"] }
      ]
    },
    {
      id: "lagun-norinornork-pl-oraina", maila: 13, paradigma: "NOR-NORI-NORK", denbora: "Oraina",
      argibidea: "nor: haiek, nori: hari",
      izena: "Aditz laguntzailea · NOR-NORI-NORK · Oraina (nor pl.)",
      laburpena: "*edun + nori, orainaldia (nor = haiek, nori = hari): nik dizkiot…",
      aditzak: [
        { aditza: "*edun (dizkio)", formak: ["dizkiot", "dizkiok", "dizkio", "dizkiogu", "dizkiozu", "dizkiozue", "dizkiote"] }
      ]
    },
    {
      id: "lagun-norinornork-pl-lehena", maila: 14, paradigma: "NOR-NORI-NORK", denbora: "Lehena",
      argibidea: "nor: haiek, nori: hari",
      izena: "Aditz laguntzailea · NOR-NORI-NORK · Lehena (nor pl.)",
      laburpena: "*edun + nori, lehenaldia (nor = haiek, nori = hari): nik nizkion…",
      aditzak: [
        { aditza: "*edun (zizkion)", formak: ["nizkion", "hizkion", "zizkion", "genizkion", "zenizkion", "zenizkioten", "zizkioten"] }
      ]
    }
  ]
};
