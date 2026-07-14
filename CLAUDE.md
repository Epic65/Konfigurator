# Bestellcode-Konvertierung (JUMO TYA)

Web-basierte Konfiguratoren, die aus Bestellcode-Optionen (Firing, Ctrl,
Lastart, ...) Einkaufs-/Verkaufspreise berechnen. Reine statische HTML/JS-
Anwendungen, kein Build-Prozess, kein Backend.

## Struktur

- `konfiguratoren/` — pro Produktfamilie (BL30x, HL30x) zwei getrennte
  Einstiegspunkte statt einer gemeinsamen Datei (Sicherheitskonzept
  Lastenheft Kap. 3.2):
  - `kd_BL30x.html` / `kd_HL30x.html` — Kunden-Ansicht, nur VK-Preise.
    EK-Ladecode ist in diesen Dateien physisch nicht vorhanden.
  - `intern_BL30x.html` / `intern_HL30x.html` — TVK/EK-Ansicht. Bindet VK
    wie die Kunden-Variante ein, lädt EK-Preise zusätzlich zur Laufzeit per
    `fetch()` von SharePoint (`shared/ek-sharepoint-loader.js`) statt per
    `<script src>`.
  - `shared/konfigurator.css` — gemeinsames Stylesheet aller vier Dateien.
  - `shared/logic_BL30x.js` / `shared/logic_HL30x.js` — Preistabellen,
    Typencode-Berechnung (`calc()`), Dropdown-Logik je Produktfamilie;
    von kd- und intern-Variante gleichermaßen eingebunden, enthalten
    bewusst keine EK-Referenzen.
  - `shared/ek-sharepoint-loader.js` — fetch()-Loader für EK-Preise, nur von
    den `intern_*.html`-Dateien eingebunden. `SHAREPOINT_BASE_URL` darin ist
    ein Platzhalter (offener Punkt, siehe unten).
  - VK-Preisdateien werden weiterhin aus `preise/generiert/` per
    `<script src>` eingebunden (öffentlich, unkritisch).
- `preise/generator/` — interne Tools (`preise_generator_BL.html`,
  `preise_generator_HL.html`), die aus einer hochgeladenen Excel-Datei
  (`Input_Aufpreise`, `C1_Basispreise`, ... Sheets) die `preise_VK_*.js` und
  `preise_EK_*.js` Dateien erzeugen. Formel: `VK = EK ÷ (1 − Marge%)`.
  Ergebnis wird als Download angeboten und muss manuell nach
  `preise/generiert/` gelegt werden.
- `preise/quelldaten/` — Excel-Rohdaten je Baugruppe (`709071...709083_EK_VK_Preise_Query.xlsx`).
- `preise/generiert/` — generierte `preise_EK_*.js` / `preise_VK_*.js`
  (von den Konfiguratoren zur Laufzeit geladen). Jede Datei hat oben einen
  `gueltig_ab`-Stempel — beim Ersetzen prüfen, dass der neue Stand
  tatsächlich neuer ist.
- `docs/offene_fragen_dropdown_codes.txt` — offene Fragen zur CDA-Code-
  Zuordnung (FIRING/CTRL/LASTART/OPT-Tabelle), noch unbeantwortet.
- `archiv/konfigurator.html` — älterer, generischer Prototyp (nur HL301),
  abgelöst durch die BL30x/HL30x-Varianten. Referenziert die ebenfalls
  archivierten, veralteten Preisdateien in `archiv/preise/`.

## Offene Punkte

- `preise/generiert/preise_vk_RC1.js` existiert bereits, wird aber noch von
  keinem Konfigurator eingebunden (Produktlinie RC noch nicht umgesetzt).
  `preise_ek_RC2.js`/`preise_ek_RC3.js` wurden entfernt.
- CDA-Dropdown-Codes (FIRING/CTRL/LASTART/OPT-Tabelle) sind laut
  `docs/offene_fragen_dropdown_codes.txt` noch nicht final geklärt.
- `konfiguratoren/shared/ek-sharepoint-loader.js`: `SHAREPOINT_BASE_URL` ist
  ein Platzhalter — muss auf die tatsächliche SharePoint-Freigabe zeigen,
  sobald diese mit "Nur bestimmte Personen" eingerichtet ist (Lastenheft
  Kap. 7.2 / 9 #5).
- Mehrsprachigkeit (DE/EN/IT, Lastenheft Kap. 5) ist in den neuen
  kd_*/intern_*.html noch nicht umgesetzt — Texte sind aktuell hartcodiert
  Deutsch, wie in den bisherigen Dateien.
