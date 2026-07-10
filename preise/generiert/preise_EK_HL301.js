// ══════════════════════════════════════════════════════════════════════
// 709081 – EK Preisdatei  |  preise_EK_HL301.js
// ══════════════════════════════════════════════════════════════════════
//
//  *** NUR FÜR INTERNEN GEBRAUCH – NICHT AN KUNDEN WEITERGEBEN ***
//
//  Generiert am: 19.6.2026 durch Preisdatei Generator
//  EK-Preise direkt aus Excel (keine Marge)
//
//  HINWEIS ZUR JAHRESAKTUALISIERUNG:
//  1. Neue EK-Preisdatei von CD Automation erhalten
//  2. Datei im Generator laden, Marge prüfen, neu generieren
//  3. Heruntergeladene Datei auf SharePoint hochladen (gleicher Name)
//  4. Konfigurator im Browser neu laden → fertig
//
// ══════════════════════════════════════════════════════════════════════

window.PREISE_EK_HL301 = {

  gueltig_ab:   "2026-06-19",
  waehrung:     "EUR",
  jumo_nr:      "709081",

  // ────────────────────────────────────────────────────────────────────
  // BASISPREISE (EK – direkt aus Excel)
  // null = Kombination nicht lieferbar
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
  // FUNKTIONSERWEITERUNGEN AUFPREISE (0–V)
  optionen: {
    "0":     NaN, "1":     NaN, "2":     NaN, "3":     NaN,
    "4":     NaN, "5":     NaN, "6":     NaN, "7":     NaN,
    "8":     NaN, "9":     NaN, "A":     NaN, "B":     NaN,
    "C":     NaN, "D":     NaN, "E":     NaN, "F":     NaN,
    "G":     NaN, "H":     NaN, "I":     NaN, "J":     NaN,
    "K":     NaN, "L":     NaN, "M":     NaN, "N":     NaN,
    "O":     NaN, "P":     NaN, "Q":     NaN, "R":     NaN,
    "S":     NaN, "T":     NaN, "U":     NaN, "V":     NaN,
  },

  // ────────────────────────────────────────────────────────────────────
  // LÜFTER AUFPREISE
  luefter: {
    "1": 4.73,
    "2": 0.00,
    "3": 5.78,
  },

  // ────────────────────────────────────────────────────────────────────
  // KOMMUNIKATION + ANALOGAUSGANG AUFPREISE (0–H)
  kommunikation: {
    "0":     NaN, "1":     NaN, "2":     NaN,
    "3":     NaN, "4":     NaN, "5":     NaN,
    "6":     NaN, "7":     NaN, "8":     NaN,
    "9":     NaN, "A":     NaN, "B":     NaN,
    "C":     NaN, "D":     NaN, "E":     NaN,
    "F":     NaN, "G":     NaN, "H":     NaN,
  }

}; // Ende PREISE_EK_HL301
