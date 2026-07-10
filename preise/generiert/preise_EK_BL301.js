// ══════════════════════════════════════════════════════════════════════
// 709071 – EK Preisdatei  |  preise_EK_BL301.js
// ══════════════════════════════════════════════════════════════════════
//
//  *** NUR FÜR INTERNEN GEBRAUCH – NICHT AN KUNDEN WEITERGEBEN ***
//
//  Generiert am: 20.6.2026 durch Preisdatei Generator (BL-Serie)
//  EK-Preise direkt aus Excel (keine Marge)
//
//  HINWEIS ZUR JAHRESAKTUALISIERUNG:
//  1. Neue EK-Preisdatei von CD Automation erhalten
//  2. Excel-Query-Datei aktualisieren (4 Sheets: C1_Basispreise, Eingangssignal, Funktionserweiterung, Luefter)
//  3. Datei im BL-Generator laden, Marge prüfen, neu generieren
//  4. Heruntergeladene Datei in Konfigurator-Ordner kopieren (gleicher Name)
//  5. Konfigurator im Browser neu laden → fertig
//
// ══════════════════════════════════════════════════════════════════════

window.PREISE_EK_BL301 = {

  gueltig_ab:   "2026-06-20",
  waehrung:     "EUR",
  jumo_nr:      "709071",

  // ────────────────────────────────────────────────────────────────────
  // BASISPREISE (EK – direkt aus Excel)
  // null = Kombination nicht verfügbar
  basispreise: {
    "120": { "480":   276.25, "600":   303.80, "690":   822.15, "480_ul":   290.00, "600_ul":   318.65 },
    "150": { "480":   339.60, "600":   373.75, "690":   850.50, "480_ul":   356.70, "600_ul":   392.50 },
    "180": { "480":   410.75, "600":   451.50, "690":   896.70, "480_ul":   431.10, "600_ul":   474.10 },
    "210": { "480":   489.00, "600":   538.05, "690":   946.05, "480_ul":   513.25, "600_ul":   564.50 },
    "300": { "480":   801.68, "600":   882.00, "690":  1003.80, "480_ul":   841.58, "600_ul":   926.10 },
    "400": { "480":  1026.38, "600":  1129.28, "690":  1185.45, "480_ul":  1077.83, "600_ul":  1185.45 },
    "500": { "480":  1190.70, "600":  1309.35, "690":  1376.55, "480_ul":  1250.03, "600_ul":  1374.98 },
    "600": { "480":  1400.18, "600":  1540.35, "690":  1617.53, "480_ul":  1470.53, "600_ul":  1617.53 },
    "700": { "480":  1544.03, "600":  1698.38, "690":  1783.43, "480_ul":  1621.20, "600_ul":  1783.43 },
    "800": { "480":  1664.78, "600":  1831.20, "690":  1922.03, "480_ul":  1798.13, "600_ul":  1977.68 },
    "060": { "480":    null, "600":    null, "690":   738.15, "480_ul":    null, "600_ul":    null },
    "090": { "480":    null, "600":    null, "690":   782.78, "480_ul":    null, "600_ul":    null },
  },

  // ────────────────────────────────────────────────────────────────────
  // EINGANGSSIGNAL AUFPREISE
  // 001=Binär (IBP=0), 002=0-10V, 003=4-20mA
  eingangssignal: {
    "001": 0.00,
    "002": 37.28,
    "003": 37.28,
  },

  // ────────────────────────────────────────────────────────────────────
  // TEILLASTBRUCHÜBERWACHUNG AUFPREISE (strom-abhängig)
  // "00" = keine (immer 0), "08" = HB Option (Preis je Strom)
  funktionserweiterung: {
    "00": 0.00,
    "08": {
      "120": 46.90,
      "150": 46.90,
      "180": 46.90,
      "210": 46.90,
      "300": 68.25,
      "400": 68.25,
      "500": 82.43,
      "600": 82.43,
      "700": 82.43,
      "800": 82.43,
      "060": 46.90,
      "090": 46.90,
    },
  },

  // ────────────────────────────────────────────────────────────────────
  // LÜFTER AUFPREISE
  luefter: {
    "1": 4.72,
    "2": 0.00,
    "3": 5.78,
  },

}; // Ende PREISE_EK_BL301
