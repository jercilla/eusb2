#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Erreferentzia: aditz indikatiboaren taulen iturria (egiaztapenerako).

data/aditzak.js eskuz kuratu da PDF hauetatik ateratako testutik (pdftotext -layout),
forma bakoitza egiaztatuz. Script honek iturri-testua inprimatzen du berriz sortu edo
egiaztatu ahal izateko. Ez du data/aditzak.js gainidazten (kurazioa babesteko).

Erabilera:
    python3 -I tools/build_aditzak.py            # PDF guztien testua inprimatu
    python3 -I tools/build_aditzak.py <doc_dir>  # beste iturri-direktorio bat
"""
import os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(HERE)
DEFAULT_DOC = os.path.normpath(os.path.join(
    APP, "..", "EOI", "moodle", "curso_html", "contenido", "doc"))

# Indikatiboaren iturri-fitxategiak.
SOURCES = [
    ("Trinkoak · NOR (oraina + lehena)", "002__aditz_trinkoak_Nor.pdf"),
    ("Trinkoak · NOR-NORK (oraina + lehena)", "002__aditz_trinkoak_nor_nork_.pdf"),
    ("Trinko bereziak", "002__Trinko_bereziak.pdf"),
    # Laguntzailea (*edun): 023__EUSKAL_ADITZ_LAGUNTZAILEA.docx irudi-taula da (testurik gabe);
    # paradigma estandarretik kuratua: dut/duk/du... eta nuen/huen/zuen...
]

def main():
    doc = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_DOC
    if not os.path.isdir(doc):
        sys.exit(f"Ez da aurkitu doc direktorioa: {doc}")
    for izena, fitx in SOURCES:
        path = os.path.join(doc, fitx)
        print("=" * 70)
        print(izena, "—", fitx)
        print("=" * 70)
        if not os.path.exists(path):
            print("  (ez dago eskuragarri)\n")
            continue
        try:
            out = subprocess.run(
                ["pdftotext", "-layout", path, "-"],
                capture_output=True, text=True, check=True).stdout
            print(out)
        except Exception as e:
            print(f"  errorea: {e}\n")

if __name__ == "__main__":
    main()
