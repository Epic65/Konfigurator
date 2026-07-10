// ════════════════════════════════════════════════════════════════════════
// REVO C 1PH – VK Preisdatei  |  preise_vk_RC1.js
// ════════════════════════════════════════════════════════════════════════
//
//  HINWEIS ZUR JAHRESAKTUALISIERUNG:
//  1. Nur diese Datei öffnen (z.B. mit Notepad++ oder VS Code)
//  2. "gueltig_ab" anpassen
//  3. Preiszahlen in den Tabellen ersetzen
//  4. Datei speichern → Konfigurator im Browser neu laden → fertig
//
//  *** AKTUELL: PLATZHALTER-PREISE (EK-Preise) ***
//  Bitte durch gültige VK-Preise ersetzen!
//
// ════════════════════════════════════════════════════════════════════════

window.PREISE_VK = {

  gueltig_ab: "2025-01-01",
  waehrung:   "EUR",

  // ── BASISPREISE ─────────────────────────────────────────────────────────
  // Schlüssel: Stromstärke-Code (3-stellig)
  // Werte:  "480"     = Preis 480V  (gilt auch für 115V/230V/400V)
  //         "600"     = Preis 600V
  //         "690"     = Preis 690V
  //         "480_ul"  = Preis 480V mit cUL-Zertifizierung
  //         "600_ul"  = Preis 600V mit cUL-Zertifizierung
  //         null      = Kombination nicht lieferbar
  basispreise: {
    "120": { "480": null,    "600": null,    "690":  992.72, "480_ul": null,    "600_ul": null    },
    "150": { "480": null,    "600": null,    "690": 1052.78, "480_ul": null,    "600_ul": null    },
    "180": { "480": null,    "600": null,    "690": 1072.99, "480_ul": null,    "600_ul": null    },
    "210": { "480": null,    "600": null,    "690": 1226.03, "480_ul": null,    "600_ul": null    },
    "300": { "480": 1047.01, "600": 1152.11, "690": null,    "480_ul": 1099.56, "600_ul": 1209.29 },
    "400": { "480": 1242.78, "600": 1366.94, "690": 1435.09, "480_ul": 1304.57, "600_ul": 1435.09 },
    "500": { "480": 1514.21, "600": 1665.51, "690": 1748.67, "480_ul": 1589.86, "600_ul": 1748.67 },
    "600": { "480": 1695.54, "600": 1865.33, "690": 1957.73, "480_ul": 1780.43, "600_ul": 1958.30 },
    "700": { "480": 1846.27, "600": 2031.07, "690": 2132.71, "480_ul": 1938.67, "600_ul": 2132.71 },
    "800": { "480": 1979.67, "600": 2177.18, "690": 2286.32, "480_ul": 2277.66, "600_ul": 2504.04 }
  },

  // ── FUNKTIONSERWEITERUNGEN AUFPREISE ────────────────────────────────────
  // Code 0-V = kombinierter 5-Bit-Code der 5 Funktionserweiterungen
  // Reihenfolge Bits (MSB→LSB): Strombegrenzung | Teillast | Bluetooth | Logging | Energiezähler
  optionen: {
    "0":   0.00, "1":  18.48, "2":  24.83, "3":  43.89,
    "4":  15.59, "5":  34.07, "6":  40.43, "7":  59.48,
    "8":  56.02, "9":  75.08, "A":  81.43, "B":  99.91,
    "C":  71.61, "D":  90.67, "E":  97.02, "F": 115.50,
    "G":  37.54, "H":  56.02, "I":  62.37, "J":  81.43,
    "K":  53.13, "L":  71.61, "M":  77.96, "N":  97.02,
    "O":  93.56, "P": 112.61, "Q": 118.39, "R": 137.45,
    "S": 109.15, "T": 128.21, "U": 134.56, "V": 153.04
  },

  // ── LÜFTER AUFPREISE ────────────────────────────────────────────────────
  // Code "2" (230V Standard) ist im Basispreis enthalten → 0.00
  luefter: {
    "1":   5.78,   // 115 Vac
    "2":   0.00,   // 230 Vac – Standard (im Basispreis enthalten)
    "3":   9.24    // 24 Vdc
  },

  // ── KOMMUNIKATION + ANALOGAUSGANG AUFPREISE ─────────────────────────────
  // Kombinierter Code aus Schnittstelle (6 Optionen) × Analogausgang (3 Optionen)
  // Berechnung: Code = (Schn-Index-1)*3 + (Analog-Index-1) → OPTION_CODES[index]
  kommunikation: {
    "0":   0.00,  // kein Analog, keine Schnittstelle
    "1":  31.19,  // Analogausgang 4-20mA, keine Schnittstelle
    "2":  31.19,  // Analogausgang 0-10V,  keine Schnittstelle
    "3":  15.59,  // Modbus RTU,   kein Analog
    "4":  46.78,  // Modbus RTU  + Analog 4-20mA
    "5":  46.78,  // Modbus RTU  + Analog 0-10V
    "6": 174.98,  // Profibus DP,  kein Analog
    "7": 206.17,  // Profibus DP + Analog 4-20mA
    "8": 206.17,  // Profibus DP + Analog 0-10V
    "9": 174.98,  // Profinet IO,  kein Analog
    "A": 206.17,  // Profinet IO + Analog 4-20mA
    "B": 206.17,  // Profinet IO + Analog 0-10V
    "C": 162.28,  // Modbus TCP,   kein Analog
    "D": 193.46,  // Modbus TCP  + Analog 4-20mA
    "E": 193.46,  // Modbus TCP  + Analog 0-10V
    "F": 174.98,  // Ethernet IP,  kein Analog
    "G": 206.17,  // Ethernet IP + Analog 4-20mA
    "H": 206.17   // Ethernet IP + Analog 0-10V
  }

}; // Ende PREISE_VK
