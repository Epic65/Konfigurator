// ══════════════════════════════════════════════════════════════════════════
// Lädt EK-Preisdateien (Einkaufspreise) zur Laufzeit von SharePoint.
//
// Wird AUSSCHLIESSLICH von intern_*.html eingebunden. In kd_*.html taucht
// dieser Code nicht auf - EK-Ladecode ist dort physisch nicht vorhanden
// (Sicherheitskonzept Variante A, Lastenheft Kap. 3.2).
//
// Der eigentliche Schutz kommt nicht vom unveröffentlichten Dateinamen der
// intern_*.html, sondern von der SharePoint-Freigabe "Nur bestimmte Personen"
// auf den EK-Dateien: fetch() verlangt eine angemeldete Microsoft-Session,
// ohne Leserecht schlägt der Request fehl (401/403) - unabhängig davon, ob
// die interne URL bekannt ist (Lastenheft Kap. 7.2).
//
// OFFENER PUNKT (Lastenheft Kap. 9 #5): SHAREPOINT_BASE_URL muss auf die
// tatsächliche Freigabe zeigen, sobald diese eingerichtet ist.
// ══════════════════════════════════════════════════════════════════════════
const SHAREPOINT_BASE_URL = 'https://REPLACE-ME.sharepoint.com/sites/REPLACE/Freigegebene%20Dokumente/preise_generiert';

// Preisdateien bestehen aus "window.PREISE_EK_XXX = {...};" (Format siehe
// Lastenheft Kap. 7.1) - Ausführung per Function-Konstruktor, analog zu
// einem <script>-Tag. Läuft nur gegen die per SharePoint-Freigabe
// vertrauenswürdige, authentifizierte Quelle.
async function ladeEinzelneEkDatei(code) {
  const url = `${SHAREPOINT_BASE_URL}/preise_EK_${code}.js`;
  const res = await fetch(url, { credentials: 'include' });
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  const quelltext = await res.text();
  new Function(quelltext)();
}

// codes z.B. ['BL301','BL302','BL303'] oder ['HL301','HL302','HL303']
async function ladeEkPreise(codes) {
  const ergebnisse = await Promise.allSettled(codes.map(ladeEinzelneEkDatei));
  const fehler = ergebnisse.filter(r => r.status === 'rejected');

  if (fehler.length) {
    console.warn('EK-Preise konnten nicht vollständig geladen werden (SharePoint-Zugriff?):', fehler);
    document.dispatchEvent(new CustomEvent('ek-preise-fehler', { detail: fehler }));
  } else {
    document.dispatchEvent(new CustomEvent('ek-preise-geladen'));
  }
}
