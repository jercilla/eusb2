/* zuzenketak.js — galderen zuzenketak eta baztertzeak (eskuz editagarria).
 *
 * Ikasleek jakinarazitako akatsak hemen konpontzen dira, galderaren ID bidez.
 * Appak kargatzean aplikatzen ditu (ikus assets/saioa.js).
 *
 * Sarrera bakoitza:  "ID": { ... }
 *   zuzena : "forma"   -> erantzun zuzena ordezkatu (aukeretan egon behar du)
 *   kendu  : true      -> galdera kendu (ez da gehiago agertuko)
 *   esaldia: "testua"  -> esaldia/enuntziatua zuzendu (aukerakoa)
 *   oharra : "..."     -> barne-oharra (ez da bistaratzen)
 *
 * IDa galdera bakoitzean ikusgai dago; "⚑ Akatsa jakinarazi" botoiak GitHub
 * issue bat irekitzen du ID horrekin.
 */
window.ZUZENKETAK = {
  // Aitor singularra da (hura) -> "zen", ez "ziren" (haiek). Moodle hustuketaren akatsa.
  "B-2e44a": { zuzena: "zen", oharra: "Aitor = singularra (hura)" }
};
