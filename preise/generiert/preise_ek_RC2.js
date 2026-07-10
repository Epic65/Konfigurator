// ════════════════════════════════════════════════════════════════════════
// 709082 – EK Preisdatei  |  preise_ek_RC2.js  [→ ersetzt durch preise_EK_HL302.js]
// ════════════════════════════════════════════════════════════════════════
//
//  *** NUR FÜR INTERNEN GEBRAUCH – NICHT AN KUNDEN WEITERGEBEN ***
//
//  HINWEIS ZUR JAHRESAKTUALISIERUNG:
//  1. Nur diese Datei öffnen (z.B. mit Notepad++ oder VS Code)
//  2. "gueltig_ab" anpassen
//  3. Preiszahlen in den Tabellen ersetzen
//  4. Datei speichern → Konfigurator im Browser neu laden → fertig
//
//  WICHTIG HL302:
//  Funktionserweiterungs-Codes G–V (Bit-Kombinationen > F) sind bei
//  REVO C 2PH NICHT lieferbar → Wert null → Konfigurator zeigt Fehler.
//
// ════════════════════════════════════════════════════════════════════════

window.PREISE_EK_HL302 = {

  gueltig_ab: "2025-01-01",
  waehrung:   "EUR",

  // ── BASISPREISE ─────────────────────────────────────────────────────────
  basispreise: {
    "120": { "480": null,       "600": null,       "690": 1371.56,  "480_ul": null,       "600_ul": null       },
    "150": { "480": null,       "600": null,       "690": 1440.29,  "480_ul": null,       "600_ul": null       },
    "180": { "480": null,       "600": null,       "690": 1511.90,  "480_ul": null,       "600_ul": null       },
    "210": { "480": null,       "600": null,       "690": 1587.55,  "480_ul": null,       "600_ul": null       },
    "300": { "480": 1653.38,    "600": 1818.55,    "690": 1909.22,  "480_ul": 1735.97,    "600_ul": 1909.79    },
    "400": { "480": 2256.87,    "600": 2482.67,    "690": 2605.68,  "480_ul": 2370.06,    "600_ul": 2606.84    },
    "450": { "480": 2554.86,    "600": 2810.12,    "690": 2951.03,  "480_ul": 2682.49,    "600_ul": 2951.03    },
    "500": { "480": 2806.07,    "600": 3086.16,    "690": 3240.93,  "480_ul": 2946.41,    "600_ul": 3240.93    },
    "600": { "480": 2973.55,    "600": 3270.96,    "690": 3434.39,  "480_ul": 3122.54,    "600_ul": 3434.39    },
    "700": { "480": 3141.60,    "600": 3455.76,    "690": 3628.43,  "480_ul": 3298.68,    "600_ul": 3628.43    },
    "800": { "480": 3370.87,    "600": 3708.13,    "690": 3893.51,  "480_ul": 3876.76,    "600_ul": 4264.26    }
  },

  // ── FUNKTIONSERWEITERUNGEN AUFPREISE ────────────────────────────────────
  // ACHTUNG: Codes G–V = null → bei HL302 nicht lieferbar!
  optionen: {
    "0":   0.00, "1":  18.48, "2":  24.83, "3":  43.89,
    "4":  15.59, "5":  34.07, "6":  40.43, "7":  59.48,
    "8":  56.02, "9":  75.08, "A":  81.43, "B":  99.91,
    "C":  71.61, "D":  90.67, "E":  97.02, "F": 115.50,
    "G":  null,  "H":  null,  "I":  null,  "J":  null,
    "K":  null,  "L":  null,  "M":  null,  "N":  null,
    "O":  null,  "P":  null,  "Q":  null,  "R":  null,
    "S":  null,  "T":  null,  "U":  null,  "V":  null
  },

  // ── LÜFTER AUFPREISE ────────────────────────────────────────────────────
  luefter: {
    "1":  5.78,
    "2":  0.00,
    "3":  9.24
  },

  // ── KOMMUNIKATION + ANALOGAUSGANG AUFPREISE ─────────────────────────────
  kommunikation: {
    "0":   0.00,
    "1":  31.19,  "2":  31.19,
    "3":  15.59,  "4":  46.78,  "5":  46.78,
    "6": 174.98,  "7": 206.17,  "8": 206.17,
    "9": 174.98,  "A": 206.17,  "B": 206.17,
    "C": 162.28,  "D": 193.46,  "E": 193.46,
    "F": 174.98,  "G": 206.17,  "H": 206.17
  }

}; // Ende PREISE_EK_HL302
