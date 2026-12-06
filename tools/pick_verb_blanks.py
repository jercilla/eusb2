#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Atera ikastaroko galdetegietatik aditz-formako hutsuneak (tipo B galderak).

Iturria : <curso_html>/contenido/galderak/*.json  (Moodle hustuketa, FIDAGARRIA EZ)
Irteera : <app>/data/ariketak.js  ->  window.ARIKETAK = [...]

Heuristika: 'multianswer'/'ddwtos' galderetako 'select' motako hutsuneak,
aukera guztiak aditz-forma itxurakoak direnean (euskal aditz-amaierak).
Esaldia 'template' edo 'questionText'-etik hartzen da, hutsunea nabarmenduta.

python3 -I tools/pick_verb_blanks.py  [galderak_dir]  [out_js]
"""
import json, os, re, sys, glob, hashlib

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(HERE)
DEFAULT_SRC = os.path.normpath(os.path.join(
    APP, "..", "EOI", "moodle", "curso_html", "contenido", "galderak"))
DEFAULT_OUT = os.path.join(APP, "data", "ariketak.js")

# --- Aditz-forma finituen lexikoa (indikatiboa) -------------------------------
# Ezagutzen diren forma trinko eta laguntzaileak. 'zuzena' honetan egon behar da,
# horrela izen deklinatuak / lokailuak baztertzen ditugu, aditzak soilik hartuz.
def _load_trinko_forms():
    """aditzak.js fitxategitik forma guztiak atera (datu-iturri bera)."""
    forms = set()
    path = os.path.join(APP, "data", "aditzak.js")
    try:
        txt = open(path, encoding="utf-8").read()
        txt = txt[txt.index("{"): txt.rindex("}") + 1]
        data = json.loads(txt)
        for m in data.get("mailak", []):
            for a in m.get("aditzak", []):
                for f in a.get("formak", []):
                    forms.add(f.lower())
    except Exception:
        pass
    return forms

# Laguntzaile eta aditz trinko ohikoenak (NOR, NOR-NORK, NOR-NORI, NOR-NORI-NORK).
VERB_FORMS = {
    # NOR izan (oraina/lehena)
    "naiz","haiz","da","gara","zara","zarete","dira",
    "nintzen","hintzen","zen","ginen","zinen","zineten","ziren",
    # *edun NOR-NORK oraina (objektua hura / haiek)
    "dut","duk","dun","du","dugu","duzu","duzue","dute",
    "ditut","dituk","ditun","ditu","ditugu","dituzu","dituzue","dituzte",
    # *edun NOR-NORK lehena
    "nuen","huen","zuen","genuen","zenuen","zenuten","zuten",
    "nituen","hituen","zituen","genituen","zenituen","zenituzten","zituzten",
    # NOR-NORI (zait…)
    "zait","zaizu","zaio","zaigu","zaizue","zaie",
    "zaizkit","zaizkizu","zaizkio","zaizkigu","zaizkizue","zaizkie",
    "zitzaidan","zitzaizun","zitzaion","zitzaigun","zitzaizuen","zitzaien",
    "zitzaizkidan","zitzaizkizun","zitzaizkion","zitzaizkigun","zitzaizkien",
    # NOR-NORI-NORK (diot…) ohikoenak
    "diot","diozu","dio","diogu","diozue","diote","didate","dit","didazu","digu","die","diet","diezu","diegu","diete",
    "dizkiot","dizkio","dizkie","dizkit","dizkigu","dizkizu",
    "nion","hion","zion","genion","zenion","zenioten","zioten",
    "nien","zien","genien","zenien","zieten",
    "zidan","zizun","zion","zigun","zien","zizkidan","zizkion","zizkien","zizkigun",
    # beste trinko/laguntzaile ohikoak
    "dago","daude","nago","doa","dakit","daki","daramat",
}

def _verbset():
    s = set(VERB_FORMS)
    s |= _load_trinko_forms()
    return {f.lower() for f in s}

VERBSET = _verbset()

def is_verb(opt):
    return (opt or "").strip().lower() in VERBSET

def verb_blank(correct, options):
    """Aditz-hutsunea den erabaki: zuzena aditz-forma ezaguna izan behar da, eta
    aukeren erdiak gutxienez aditz itxura (izen-deklinabidea baztertzeko)."""
    if not is_verb(correct):
        return False
    opts = [o for o in options if (o or "").strip()]
    if len(opts) < 3:
        return False
    hits = sum(1 for o in opts if is_verb(o))
    return hits >= 2   # gutxienez zuzena + beste bat aditz ezaguna

SENT_SPLIT = re.compile(r"(?<=[.!?])\s+")
GAP = "⟨___⟩"           # ⟨___⟩

def _clean(txt):
    txt = re.sub(r"<[^>]+>", " ", txt)              # HTML etiketak kendu
    txt = re.sub(r"\(\s*\d+\s*\)", " ", txt)         # (2), (29)... zenbaki-markak kendu
    txt = re.sub(r"(?<!\w)\d+(?=\s*(?:⟦|⟨|…|\.{3}))", " ", txt)  # hutsune-zenbakiak
    txt = txt.replace(" ", " ")
    return re.sub(r"\s+", " ", txt).strip()

def sentence_for(template, blank_index, question_text):
    """Hutsunearen inguruko esaldia itzuli, hutsunea ⟨___⟩ gisa nabarmenduta.
    Beste hutsuneak ⋯ bihurtzen dira."""
    if template:
        def repl(m):
            return (" " + GAP + " ") if int(m.group(1)) == blank_index else " ⋯ "
        txt = re.sub(r"⟦(\d+)⟧", repl, template)
        txt = _clean(txt)
        for s in SENT_SPLIT.split(txt):             # hutsunea daukan esaldia bakarrik
            if GAP in s:
                return s.strip()
        return txt
    return _clean(question_text or "")

def main():
    src = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_SRC
    out = sys.argv[2] if len(sys.argv) > 2 else DEFAULT_OUT
    files = sorted(glob.glob(os.path.join(src, "*.json")))
    items = []
    seen = set()
    for f in files:
        try:
            with open(f, encoding="utf-8") as fh:
                d = json.load(fh)
        except Exception:
            continue
        title = (d.get("title") or "").strip()
        for q in d.get("questions", []):
            if q.get("type") not in ("multianswer", "ddwtos"):
                continue
            template = q.get("template")
            qtext = q.get("questionText") or ""
            for b in q.get("blanks", []):
                if b.get("kind") != "select":
                    continue
                opts = [str(o) for o in (b.get("options") or []) if str(o).strip()]
                correct = b.get("correct")
                if not correct or correct not in opts:
                    continue
                if not verb_blank(correct, opts):
                    continue
                if not template:          # template gabe ezin da hutsunea kokatu
                    continue
                sent = sentence_for(template, b.get("blankIndex"), qtext)
                if not sent or GAP not in sent:
                    continue
                if len(sent) > 240 or len(sent) < 12:
                    continue
                key = (sent, correct)
                if key in seen:
                    continue
                seen.add(key)
                # ID egonkorra (edukian oinarritua): akatsak errazago jakinarazteko.
                h = hashlib.md5((sent + "|" + correct).encode("utf-8")).hexdigest()[:5]
                items.append({
                    "id": "B-" + h,
                    "esaldia": sent,
                    "aukerak": opts,
                    "zuzena": correct,
                    "iturria": title,
                })
    items.sort(key=lambda x: x["esaldia"])
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as fh:
        fh.write("/* Auto-sortua: tools/pick_verb_blanks.py. Ez editatu eskuz. */\n")
        fh.write("window.ARIKETAK = ")
        json.dump(items, fh, ensure_ascii=False, indent=1)
        fh.write(";\n")
    print(f"{len(items)} esaldi-hutsune idatzi dira -> {out}")

if __name__ == "__main__":
    main()
