# Bestellcode-Konvertierung (JUMO TYA)

Web-basierte Konfiguratoren, die aus Bestellcode-Optionen (Firing, Ctrl,
Lastart, ...) Einkaufs-/Verkaufspreise berechnen. Reine statische HTML/JS-
Anwendungen, kein Build-Prozess, kein Backend.

## Struktur

- `konfiguratoren/` — Kunden-/Vertriebs-facing Konfiguratoren
  (`konfigurator_TYA_BL30x.html`, `konfigurator_TYA_HL30x.html`). Binden die
  generierten Preisdateien aus `preise/generiert/` per `<script src>` ein.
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

- `preise/generiert/preise_ek_RC2.js`, `preise_ek_RC3.js`, `preise_vk_RC1.js`
  existieren bereits, werden aber noch von keinem Konfigurator eingebunden
  (Produktlinie RC noch nicht umgesetzt).
- CDA-Dropdown-Codes (FIRING/CTRL/LASTART/OPT-Tabelle) sind laut
  `docs/offene_fragen_dropdown_codes.txt` noch nicht final geklärt.
