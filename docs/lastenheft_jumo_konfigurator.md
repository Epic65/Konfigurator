# Lastenheft – JUMO TYA HL Konfigurator

| Feld | Wert |
|---|---|
| Version | 1.1 |
| Datum | Juli 2026 |
| Ersteller | Andreas |
| Status | In Abstimmung |
| Änderung ggü. v1.0 | Sicherheits-/Zugriffskonzept (Variante A) für Trennung Kunden-/Interne Ansicht ergänzt |

## 1. Projektziel

Browserbasierte Web-App (HTML + Vanilla JavaScript) für 9 Produktgruppen der JUMO TYA HL Thyristor-Leistungssteller. Ersetzt die bisherige Excel-Konfiguration.

Kernfunktionen:
- Automatische Generierung von JUMO- und CD-Automation-Typencodes
- Preisberechnung EK (Einkauf) und VK (Verkauf)
- Rollenbasierte Ansichten (TVK, EK, KD)
- Mehrsprachigkeit: DE, EN, IT
- Jährliche Preisaktualisierung ohne Programmierkenntnisse
- Sichere Trennung: Kunden erhalten keine EK-Daten

## 2. Produktgruppen

| JUMO-Nr. | Bezeichnung | CD-Automation | Besonderheit |
|---|---|---|---|
| 709081 | JUMO TYA HL 301 | REVO C 1PH / RC1 | Referenz-Implementierung |
| 709082 | JUMO TYA HL 302 | REVO C 2PH / RC2 | 2-phasig, sonst wie HL301 |
| 709083 | JUMO TYA HL 303 | REVO C 3PH / RC3 | 3-phasig, sonst wie HL301 |
| 709071 | JUMO TYA BL 301 | REVO HB 1PH / RHB1 | Gleiche Struktur wie HL301 |
| 709072 | JUMO TYA BL 302 | REVO HB 2PH / RHB2 | Gleiche Struktur wie HL302 |
| 709073 | JUMO TYA BL 303 | REVO HB 3PH / RHB3 | Gleiche Struktur wie HL303 |
| 709090 | JUMO TYA HL (Sonder) | RC S | Eigene Konfigurationslogik, Spezifikation offen |

Hinweis: 709081–709083 und 709071–709073 sind strukturell ähnlich (Unterschiede: Strom-Ranges, Spannungsklassen, Preistabellen). 709090 ist ein separates Modul.

## 3. Systemarchitektur

### 3.1 Technologie-Stack

| Komponente | Ablageort / Technologie |
|---|---|
| Frontend | HTML5 + Vanilla JS, kein Framework-Build |
| VK-Preisdaten | `preise_vk_XXX.js` je Produktgruppe, unkritisch, öffentlich auf GitHub |
| EK-Preisdaten | Nicht im Quellcode – nur zur Laufzeit per `fetch()` von SharePoint, nur in interner Ansicht |
| Quellcode-Hosting | GitHub Repository (Konfigurator-HTML + VK-Preisdateien) |
| Datenhaltung EK | SharePoint (JUMO intern), Freigabe "Nur bestimmte Personen" |
| Deployment | Statische HTML-Datei(en), kein Server nötig |

### 3.2 Sicherheits- und Zugriffskonzept (Variante A — entschieden)

**Problem:** Ein URL-Parameter (`?rolle=tvk`) ist keine Zugriffskontrolle, nur eine UI-Weiche. Er steuert die Anzeige, nicht was der Browser lädt.

**Lösung:** Getrennte HTML-Dateien statt gemeinsamer Datei mit Parameter:

- `kd.html` — Kunden-Link, öffentlich. Bindet **ausschließlich** VK-Preisdateien ein. EK-Ladecode ist **physisch nicht vorhanden** im Quelltext (nicht nur versteckt).
- Interner Link (`x7f3k9-intern.html` o.ä.) — langer, nicht erratbarer Zufallspfad, nicht veröffentlicht/verlinkt, gezielt an TVK/EK-Mitarbeiter verteilt. Lädt EK-Preise zusätzlich per `fetch()` zur Laufzeit von SharePoint.

**Eigentlicher Schutzmechanismus:** nicht der geheime Dateiname (Security-by-Obscurity = nur zweite Hürde), sondern die SharePoint-Freigabe "Nur bestimmte Personen" auf der EK-Datei. `fetch()` verlangt eine angemeldete Microsoft-Session; ohne JUMO-Konto/Leserecht kein Zugriff, selbst bei bekannter interner URL. Freigabe ist vom Dateibesitzer direkt in SharePoint setzbar, keine IT-/Azure-AD-Konsultation nötig.

**Bewusster Kompromiss:** Nicht so robust wie vollständige Authentifizierung des Konfigurators selbst (Azure AD / MSAL.js = "Variante B"), aber ohne IT-Abstimmung umsetzbar. Für aktuellen Schutzbedarf als ausreichend bewertet. Kann später auf Variante B ausgebaut werden.

### 3.3 Geplante Dateistruktur (Ziel-Repo)

```
konfigurator/
├── kd.html                       # Kunden-Link (nur VK, öffentlich)
├── x7f3k9-intern.html            # TVK/EK-Link (VK+EK via SharePoint-fetch, unveröffentlicht)
├── preise/
│   ├── preise_VK_HL301.js
│   ├── preise_VK_HL302.js
│   ├── preise_VK_HL303.js
│   ├── preise_VK_BL301.js
│   ├── preise_VK_BL302.js
│   ├── preise_VK_BL303.js
│   └── preise_VK_709090.js
│   # EK-Preisdateien NICHT im Repo — nur auf SharePoint,
│   # Zugriff ausschließlich per fetch() aus x7f3k9-intern.html
├── i18n/
│   ├── de.js
│   ├── en.js
│   └── it.js
└── styles/
    └── konfigurator.css
```

**OFFENER PUNKT (kritisch, siehe Kap. 9 #9):** Die aktuelle Implementierung (`konfigurator_TYA_30x.html`) bindet EK-Preisdateien noch **bedingungslos** per `<script src="preise_ek_RC1.js">` ein und blendet die interne Ansicht nur per CSS (`.intern-only { display:none }`) aus. Das muss vor GitHub-Hosting behoben werden — sonst sind EK-Preise im Quelltext jeder ausgelieferten Seite sichtbar, auch beim Kunden. Umbau in getrennte `kd.html` / `intern.html` steht noch aus.

### 3.4 Jährliche Preisaktualisierung

1. Neue EK-Preisliste von CD Automation/JUMO erhalten
2. In `preise_generator.html` laden
3. Marge + Gültigkeitsdatum einstellen
4. "Generieren" → `preise_VK_HLxxx.js` herunterladen
5. VK-Datei auf GitHub hochladen, EK-Datei separat auf SharePoint (gleicher Pfad/Name)
6. Konfigurator im Browser neu laden

## 4. Nutzerrollen

Unterscheidung erfolgt über **getrennte Dateien mit eigenen Links**, nicht über URL-Parameter an gemeinsamer Datei. TVK und EK teilen sich dieselbe interne Datei (Feldsichtbarkeit dort per einfacher Rollenkennung, da EK-Preise für beide sichtbar sind).

### 4.1 TVK (Technischer Verkauf)
- Vollständiger JUMO Typencode + CD Automation Typencode
- EK-Preise (via SharePoint-fetch) + VK-Preise
- Angebotstext (copy-paste-fertig)
- Zugang: interner Link, nicht veröffentlicht

### 4.2 EK (Einkauf)
- Vereinfachter JUMO Typencode + CD Automation Typencode
- EK-Preise (via SharePoint-fetch) + VK-Preise
- Kein Angebotstext
- Zugang: gleicher interner Link wie TVK

### 4.3 KD (Kunde)
- Vereinfachter JUMO Typencode
- Nur VK-Preise (keine EK-Preise)
- Angebotstext
- Zugang: öffentlicher Link (`kd.html`)
- Sicherheit: EK-Ladecode physisch nicht im Quelltext enthalten

## 5. Mehrsprachigkeit

DE, EN, IT — alle Pflicht, alle Labels/Fehlermeldungen/Angebotstexte. Sprachstrings in `i18n/de.js`, `en.js`, `it.js`. Sprachauswahl per Dropdown, ohne Reload.

## 6. Konfigurationslogik

### 6.1 Gemeinsame Parameter (709081–083, 709071–073)

| Parameter | Typ | Anmerkung |
|---|---|---|
| Laststrom | Dropdown | 120–800 A, produktabhängig |
| Netzspannung | Dropdown | 115/230/400/480/600/690 Vac, Einschränkungen je Stromstärke |
| Zertifizierung | Dropdown | CE EMC oder cUL us® + CE; 690V+cUL nicht verfügbar |
| Schnittstelle | Dropdown | ohne / Modbus RTU / Profibus DP / Profinet IO / Modbus TCP / Ethernet IP |
| Analogausgang | Dropdown | ohne / 4–20mA / 0–10V |
| Lüfterspannung | Dropdown | 115 Vac / 230 Vac (Standard) / 24 Vdc |
| Funktionserweiterungen | 5× Checkbox | Strombegrenzung, Teillastbruch, Bluetooth, Logging, Energiezähler (5-Bit-Code) |
| Sollwert/Eingang | Dropdown | SSR/0–20mA/4–20mA/0–10V/Poti — kein Preiseinfluss |
| Betriebsart/Firing | Dropdown | Single/Half Cycle, Burst, Phasenanschnitt — kein Preiseinfluss |
| Regelung/Control | Dropdown | Open Loop/V/V²/A/A²/V×I — kein Preiseinfluss |
| Lastart | Dropdown | Normal-R/IR-Kurzwelle/MoSi2/SiC/Trafo — kein Preiseinfluss |

### 6.2 JUMO Typencode-Format

```
709081 / 0 – 600 – 600 – 000 – 00 – 00 – 2 / 000
```

Vereinfachter Typencode (Kunde/Einkauf): ohne interne Konfigurations-Bits — **Definition welcher Felder entfallen ist offen (Kap. 9 #3).**

### 6.3 Preisberechnung

```
Gesamtpreis = Basispreis + Optionsaufpreis(Funktionserweiterungen) + Lüfteraufpreis + Kommunikationsaufpreis
```

- **Basispreis:** Lookup über Strom × Spannungsklasse × UL-Flag → 5 Preisspalten (480V, 600V, 690V, 480V-cUL, 600V-cUL)
- **5-Bit-Funktionscode:** Bitkodierung der 5 Checkboxen → Index 0–31 → Aufpreis aus Tabelle (32 Einträge, Codes `0`–`V`)
- **Kommunikations-Index:** `(Schnittstellen-Index − 1) × 3 + (Analog-Index − 1)` → Index 0–17 → Aufpreis aus Tabelle (18 Einträge, Codes `0`–`H`)

### 6.4 Produktgruppe 709090

Eigenständige Konfigurationslogik, separates Modul. Anforderungen folgen sobald Spezifikation vorliegt.

## 7. Preisdaten und Datenhaltung

### 7.1 Dateiformat (Beispiel)

```js
// preise_VK_HL301.js — erzeugt durch VK-Preisdatei-Generator
window.PREISE_VK = {
  gueltig_ab:   "2025-01-01",
  waehrung:     "EUR",
  jumo_nr:      "709081",
  marge_pct:    35.0,
  marge_faktor: 1.538462,   // VK = EK × 1.5385 = EK / 0.6500
  basispreise: {
    "300": { "480": 1611.00, "600": 1772.48, "690": null, "480_ul": 1691.55, "600_ul": 1860.70 }
    // ...
  },
  optionen:      { "0": 0.00, "1": 28.43 /* ... 32 Einträge, Codes 0–V */ },
  luefter:       { "1": 8.89, "2": 0.00, "3": 14.22 },
  kommunikation: { "0": 0.00, "1": 47.98 /* ... 18 Einträge, Codes 0–H */ }
};
```

Zwei Dateien je Produktgruppe:
- `preise_VK_HL301.js` — GitHub (öffentlich, kd.html + intern.html)
- `preise_EK_HL301.js` — nur SharePoint, niemals im GitHub-Repo

**Wichtig für Code:** Preisdateien müssen produktspezifische globale Variablennamen nutzen (z.B. `PREISE_VK_RC1`, nicht generisch `PREISE_VK`), da sonst Platzhalter-Objekte echte Daten überschreiben können. Konditionale Guards verwenden.

### 7.2 SharePoint-Ablage (EK-Daten)

- Freigabe "Nur bestimmte Personen" — durch Dateibesitzer selbst einstellbar, keine IT-Konsultation
- `x7f3k9-intern.html` lädt EK-Preise via `fetch()`, erfordert angemeldete Microsoft-Session; ohne Leserecht → 401/403, unabhängig von Kenntnis der internen URL
- `kd.html` enthält keinerlei EK-Ladecode — fetch-Fehlschlag ist dort kein Szenario
- Bei SharePoint-Zugriffsproblemen in interner Ansicht: Warnung anzeigen, VK-Preise bleiben trotzdem berechenbar
- Restrisiko: kein vollständiger Auth-Schutz des Konfigurators selbst (das wäre Variante B); nutzt bestehende SharePoint-Zugriffskontrolle als Datenschutz-Mechanismus

## 8. Nicht-funktionale Anforderungen

| Kriterium | Anforderung |
|---|---|
| Browser | Chrome, Firefox, Edge (aktuell) — kein IE |
| Offline | `kd.html` muss lokal lauffähig sein; interne Ansicht braucht SharePoint für EK, VK bleibt offline berechenbar |
| Wartbarkeit Preise | Kein Programmierwissen für Jahresupdate nötig |
| Sicherheit EK | EK-Preise physisch nicht in `kd.html`, nur auf zugriffsbeschränktem SharePoint |
| Erweiterbarkeit | Neue Produktgruppen/Sprachen ohne Kernarchitektur-Umbau |
| Backend | Keins — rein statisch |
| Druckbarkeit | Print-CSS für Konfigurationsergebnis |

## 9. Offene Punkte

| # | Thema | Status |
|---|---|---|
| 1 | Spezifikation 709090 vollständig dokumentieren | Offen |
| 2 | Unterschiede 709071–073 vs. 709081–083 dokumentieren | Offen |
| 3 | Vereinfachter JUMO Typencode: welche Felder entfallen (Kunde/Einkauf) | Offen |
| 4 | Angebotstext-Format für alle 3 Sprachen | Offen |
| 5 | SharePoint-Freigabe "Nur bestimmte Personen" umsetzen | Konzept festgelegt (3.2/7.2), Umsetzung offen |
| 6 | GitHub Repository einrichten (public/private?) | Offen |
| 7 | VK-Preise für alle 9 Produktgruppen bereitstellen | Offen |
| 8 | Rollenzugang KD/TVK/EK | **Entschieden:** getrennte Dateien statt URL-Parameter |
| 9 | `konfigurator_TYA_30x.html` umbauen: bedingungslose EK-Einbindung entfernen, Aufteilung in `kd.html`/`intern.html` + fetch-Logik | Offen — **höchste Priorität vor GitHub-Hosting** |

## 10. Abnahmekriterien

- Alle 9 Produktgruppen konfigurierbar (709090 nach separater Spezifikation)
- JUMO Typencode identisch mit bisheriger Excel-Berechnung (100% Testfälle)
- Preisberechnung identisch mit Excel-Konfigurator für alle Kombinationen
- Sprachumschaltung DE/EN/IT ohne Reload
- Drei Varianten zeigen exakt vorgesehene Felder (keine EK-Daten im Quelltext der KD-Variante)
- EK-Preise nur über authentifizierte SharePoint-Session abrufbar
- Jahresaktualisierung ohne Code-Änderung im Konfigurator möglich
- Lauffähig als lokale HTML-Datei in Chrome, Firefox, Edge
