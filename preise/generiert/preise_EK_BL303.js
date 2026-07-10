// ══════════════════════════════════════════════════════════════════════
// 709073 – EK Preisdatei  |  preise_EK_BL303.js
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

window.PREISE_EK_BL303 = {

  gueltig_ab:   "2026-06-20",
  waehrung:     "EUR",
  jumo_nr:      "709073",

  // ────────────────────────────────────────────────────────────────────
  // BASISPREISE (EK – direkt aus Excel)
  // null = Kombination nicht verfügbar
  basispreise: {
    "120": { "480":   826.90, "600":   909.60, "690":  1315.13, "480_ul":   868.25, "600_ul":   954.80 },
    "150": { "480":   862.75, "600":   949.30, "690":  1380.75, "480_ul":   905.75, "600_ul":   996.70 },
    "180": { "480":  1121.85, "600":  1233.70, "690":  1449.53, "480_ul":  1177.50, "600_ul":  1295.45 },
    "210": { "480":  1449.30, "600":  1594.25, "690":  1594.43, "480_ul":  1522.05, "600_ul":  1674.20 },
    "300": { "480":  1713.08, "600":  1884.23, "690":  1978.73, "480_ul":  1798.65, "600_ul":  1978.73 },
    "350": { "480":  2224.43, "600":  2446.50, "690":  2568.30, "480_ul":  2335.20, "600_ul":  2568.30 },
    "400": { "480":  2335.20, "600":  2568.30, "690":  2696.93, "480_ul":  2451.75, "600_ul":  2696.93 },
    "450": { "480":  2618.70, "600":  2880.15, "690":  3024.00, "480_ul":  2749.43, "600_ul":  3024.00 },
    "500": { "480":  2968.88, "600":  3265.50, "690":  3428.25, "480_ul":  3116.93, "600_ul":  3428.25 },
    "800": { "480":  3899.70, "600":  4289.78, "690":  4503.98, "480_ul":  4211.55, "600_ul":  4633.13 },
    "060": { "480":    null, "600":    null, "690":  1027.95, "480_ul":    null, "600_ul":    null },
    "090": { "480":    null, "600":    null, "690":  1105.65, "480_ul":    null, "600_ul":    null },
  },

  // ────────────────────────────────────────────────────────────────────
  // EINGANGSSIGNAL AUFPREISE
  // 001=Binär (IBP=0), 002=0-10V, 003=4-20mA
  eingangssignal: {
    "001": 0.00,
    "002": 50.93,
    "003": 50.93,
  },

  // ────────────────────────────────────────────────────────────────────
  // TEILLASTBRUCHÜBERWACHUNG AUFPREISE (strom-abhängig)
  // "00" = keine (immer 0), "08" = HB Option (Preis je Strom)
  funktionserweiterung: {
    "00": 0.00,
    "08": {
      "120": 78.90,
      "150": 78.90,
      "180": 78.90,
      "210": 78.90,
      "300": 89.25,
      "350": 89.25,
      "400": 89.25,
      "450": 137.03,
      "500": 137.03,
      "800": 137.03,
      "060": 78.90,
      "090": 78.90,
    },
  },

  // ────────────────────────────────────────────────────────────────────
  // LÜFTER AUFPREISE
  luefter: {
    "1": 4.72,
    "2": 0.00,
    "3": 5.78,
  },

}; // Ende PREISE_EK_BL303
