// ══════════════════════════════════════════════════════════════════════════
// Konfigurations- und Preislogik JUMO TYA HL30x (709081–709083)
// Wird von kd_HL30x.html UND intern_HL30x.html eingebunden.
// Enthält bewusst KEINE EK-Referenzen (Sicherheitskonzept, Lastenheft Kap. 3.2) -
// EK-Preise werden ausschließlich von intern_HL30x.html über
// shared/ek-sharepoint-loader.js geladen.
//
// Erwartet, dass die einbindende Seite vorher eine ROLLE-Konstante
// ('kd' | 'tvk' | 'ek') deklariert hat.
// ══════════════════════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════════════════════════
// MAPPING-TABELLEN  (aus 709081 Berechnung-Sheet abgeleitet)
// ══════════════════════════════════════════════════════════════════════════

const TYP = {
  1: {
    jumo: '709081', internTyp: 'R C 1', beschr: 'Einphasig',
    stroeme: [120, 150, 180, 210, 300, 400, 500, 600, 700, 800],
    defaultStrom: 600,
    only690: new Set([120, 150, 180, 210]),
    no690:   new Set([300]),
    // VK: preise_VK_HL301.js  setzt window.PREISE_VK_HL301
    preisObjVK: () => window.PREISE_VK_HL301,
  },
  2: {
    jumo: '709082', internTyp: 'R C 2', beschr: 'Zweiphasig (Sparschaltung)',
    stroeme: [120, 150, 180, 210, 300, 400, 450, 500, 600, 700, 800],
    defaultStrom: 600,
    only690: new Set([120, 150, 180, 210]),
    no690:   new Set([300]),
    preisObjVK: () => window.PREISE_VK_HL302,
  },
  3: {
    jumo: '709083', internTyp: 'R C 3', beschr: 'Dreiphasig',
    stroeme: [120, 150, 180, 210, 300, 400, 450, 500, 600, 700, 800],
    defaultStrom: 600,
    only690: new Set([120, 150, 180, 210]),
    no690:   new Set([300]),
    preisObjVK: () => window.PREISE_VK_HL303,
  },
};

// ── PLATZHALTER – NUR wenn keine echte VK-Datei geladen wurde ────────────
// (wird durch preise_VK_HL302.js ersetzt sobald verfügbar)
if (!window.PREISE_VK_HL302) {
  window.PREISE_VK_HL302 = { PLACEHOLDER: true, gueltig_ab: '—', waehrung: 'EUR', basispreise: {}, optionen: {}, luefter: {}, kommunikation: {} };
}

// Netzspannung: index (1-6) → { volt, maxV, auxV, priceKey }
// maxV/auxV = interne Codes für Max/Aux Voltage Position im Typencode
const NETZ = {
  1: { volt: 115,  maxV: '4', auxV: '2', priceKey: '480',  label: '100/120 Vac' },
  2: { volt: 230,  maxV: '4', auxV: '2', priceKey: '480',  label: '200–240 Vac' },
  3: { volt: 400,  maxV: '4', auxV: '5', priceKey: '480',  label: '380–415 Vac' },
  4: { volt: 480,  maxV: '4', auxV: '5', priceKey: '480',  label: '480 Vac' },
  5: { volt: 600,  maxV: '6', auxV: '6', priceKey: '600',  label: '600 Vac' },
  6: { volt: 690,  maxV: '7', auxV: '7', priceKey: '690',  label: '690 Vac' },
};

const ANALOG = {
  1: { jumo: '000', label: 'ohne Analogausgang' },
  2: { jumo: '005', label: 'Analogausgang 4..20 mA' },
  3: { jumo: '040', label: 'Analogausgang 0..10 V' },
};

const SCHN = {
  1: { jumo: '0',  label: 'ohne Schnittstelle' },
  2: { jumo: '54', label: 'Modbus RTU' },
  3: { jumo: '64', label: 'Profibus DP' },
  4: { jumo: '63', label: 'Profinet IO' },
  5: { jumo: '85', label: 'Modbus TCP' },
  6: { jumo: '86', label: 'Ethernet IP + Modbus RTU' },
};

const LUEFTER = {
  1: { code: '1', label: 'Lüfter 115 Vac' },
  2: { code: '2', label: 'Lüfter 230 Vac (Standard)' },
  3: { code: '3', label: 'Lüfter 24 Vdc' },
};

const CERT = {
  1: { jumo: '000', internCode: '0', label: 'CE EMC',         isUL: false },
  2: { jumo: '061', internCode: 'L', label: 'cUL us® + CE',  isUL: true  },
};

// OPTION_CODES: Zeile aus Berechnung Spalte R (0-indexiert: Index 0 = '0')
// Wird für BEIDE Lookups verwendet:
//   Funktionserweiterungen: Index = j7Value (0-31)
//   COM/Analog:             Index = q5      (0-17)
const OPT = ['0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V'];

// Strom-Einschränkungen sind jetzt pro TYP definiert (siehe TYP-Objekt oben)

// ══════════════════════════════════════════════════════════════════════════
// STROM-DROPDOWN neu aufbauen wenn Produktgruppe wechselt
// ══════════════════════════════════════════════════════════════════════════
function onTypChange() {
  const typIdx = getInt('typ');
  const typ    = TYP[typIdx];
  const sel    = $('strom');
  const curVal = parseInt(sel.value);

  // Dropdown neu befüllen
  sel.innerHTML = typ.stroeme
    .map(a => `<option value="${a}">${a} A</option>`)
    .join('');

  // Vorherigen Wert beibehalten wenn vorhanden, sonst Default
  if (typ.stroeme.includes(curVal)) {
    sel.value = String(curVal);
  } else {
    sel.value = String(typ.defaultStrom);
  }

  onStromChange();
}

// ══════════════════════════════════════════════════════════════════════════
// NETZSPANNUNG-DROPDOWN anpassen je nach Strom (produktspezifische Regeln)
// ══════════════════════════════════════════════════════════════════════════
function onStromChange() {
  const typIdx = getInt('typ');
  const typ    = TYP[typIdx];
  const strom  = getInt('strom');
  const sel    = $('netz');
  const cur    = getInt('netz');

  Array.from(sel.options).forEach(opt => {
    const v = parseInt(opt.value);
    if (typ.only690.has(strom)) {
      opt.disabled = (v !== 6);
    } else if (typ.no690.has(strom)) {
      opt.disabled = (v === 6);
    } else {
      opt.disabled = false;
    }
  });

  // Auto-Korrektur falls aktuelle Auswahl jetzt deaktiviert
  if (typ.only690.has(strom) && cur !== 6) sel.value = '6';
  if (typ.no690.has(strom)   && cur === 6) sel.value = '5';

  calc();
}

// ══════════════════════════════════════════════════════════════════════════
// HILFSFUNKTIONEN
// ══════════════════════════════════════════════════════════════════════════

const $ = id => document.getElementById(id);
const fmtEur = v => (v == null || isNaN(v))
  ? '–'
  : v.toLocaleString('de-DE', {minimumFractionDigits:2, maximumFractionDigits:2}) + ' €';

function copyEl(id) {
  navigator.clipboard.writeText($(id).textContent).catch(() => {});
}

function getInt(id) { return parseInt($(id).value); }
function getVal(id) { return $(id).value; }
function chk(id)    { return $(id).checked; }

// ══════════════════════════════════════════════════════════════════════════
// HAUPTBERECHNUNG
// ══════════════════════════════════════════════════════════════════════════
function calc() {
  const typIdx = getInt('typ');
  const typ    = TYP[typIdx];
  const P      = typ.preisObjVK();   // VK-Preise für Anzeige

  // ── Eingaben ──────────────────────────────────────────────────────────
  const konfig    = getInt('konfig');
  const strom     = getInt('strom');
  const netzIdx   = getInt('netz');
  const analogIdx = getInt('analog');
  const schnIdx   = getInt('schn');
  const luefterIdx= getInt('luefter');
  const certIdx   = getInt('cert');

  const netz   = NETZ[netzIdx];
  const analog = ANALOG[analogIdx];
  const schn   = SCHN[schnIdx];
  const lueft  = LUEFTER[luefterIdx];
  const cert   = CERT[certIdx];

  // ── J7: Funktionserweiterungen 5-Bit-Kodierung ────────────────────────
  // Formel: (H5-1)*16 + (I5-1)*8 + (J5-1)*4 + (K5-1)*2 + (L5-1)
  // In JS: direkte Checkbox-Auswertung (1=an, 0=aus)
  const fx = [chk('fx_strom'),chk('fx_teilllast'),chk('fx_bt'),chk('fx_log'),chk('fx_energy')];
  const j7Val  = (fx[0]?16:0)+(fx[1]?8:0)+(fx[2]?4:0)+(fx[3]?2:0)+(fx[4]?1:0);
  const j7Code = String(j7Val).padStart(2,'0');   // z.B. "00", "03", "31"

  // ── Q5: Schnittstelle + Analogausgang kombinierter Index ──────────────
  // Formel: (G5-1)*3 + (F5-1)  →  Index 0-17
  const q5 = (schnIdx - 1) * 3 + (analogIdx - 1);

  // ── Option-Codes via OPT-Array ─────────────────────────────────────────
  const fxOptCode  = OPT[j7Val];   // Funktionserweiterungen-Code (0-V, max Index 31)
  const comOptCode = OPT[q5];      // COM/Analog-Code (0-H, max Index 17)

  // ── JUMO Typencode ─────────────────────────────────────────────────────
  // Format: 709081/0-600-600-000-00-00-2/000
  const g7 = schn.jumo.padStart(2,'0');
  const jumoCode = `${typ.jumo}/${konfig}-${strom}-${netz.volt}-${analog.jumo}-${g7}-${j7Code}-${lueft.code}/${cert.jumo}`;

  // ── Interner Typencode ────────────────────────────────────────────────
  // Format: R C 1-600-6-6-A-B-Q-0-2-0-1-0
  const internStrom = String(strom).padStart(3,'0');
  const internCode = `${typ.internTyp}-${internStrom}-${netz.maxV}-${netz.auxV}-${getVal('sollwert')}-${getVal('firing')}-${getVal('ctrl')}-${fxOptCode}-${luefterIdx}-${cert.internCode}-${getVal('lastart')}-${comOptCode}`;

  $('jumo-code').textContent = jumoCode;
  $('intern-code').textContent  = internCode;

  // ── Validierung ────────────────────────────────────────────────────────
  const msgs = [];
  if (P?.PLACEHOLDER) {
    msgs.push({ cls:'warn', txt:`Preise für ${typ.jumo} noch nicht hinterlegt – Typencode ist korrekt, Preisberechnung nicht möglich.` });
  }
  if (cert.isUL && netz.priceKey === '690') {
    msgs.push({ cls:'err', txt:'690V + cUL ist nicht verfügbar – bitte Spannung oder Zertifizierung ändern.' });
  }
  // HL302: Optionscodes G–V nicht lieferbar
  if (P?.optionen?.[fxOptCode] === null) {
    msgs.push({ cls:'err', txt:`Funktionserweiterungs-Kombination (Code ${fxOptCode}) ist bei ${typ.jumo} nicht verfügbar. Bitte Auswahl reduzieren.` });
  }

  $('msgs').innerHTML = msgs.map(m =>
    `<div class="info-box ${m.cls}">⚠ ${m.txt}</div>`
  ).join('');

  if (msgs.some(m => m.cls === 'err') || !P || P.PLACEHOLDER) {
    $('ptbody').innerHTML = '<tr><td colspan="3" style="text-align:center;color:#aaa;padding:18px">Keine Preisberechnung möglich</td></tr>';
    $('offer-sec').style.display = 'none';
    return;
  }

  // ── Preisberechnung ────────────────────────────────────────────────────
  const stromKey = String(strom).padStart(3,'0');
  const priceCol = cert.isUL ? `${netz.priceKey}_ul` : netz.priceKey;
  const basis    = P.basispreise[stromKey]?.[priceCol];

  if (basis === null || basis === undefined) {
    $('ptbody').innerHTML = `<tr><td colspan="3"><div class="info-box err">⚠ Kombination ${strom} A / ${netz.volt} V${cert.isUL?' cUL':''} nicht verfügbar.</div></td></tr>`;
    $('offer-sec').style.display = 'none';
    return;
  }

  const fxPreis    = P.optionen[fxOptCode]        ?? 0;
  const luefterP   = P.luefter[lueft.code]         ?? 0;
  const comPreis   = P.kommunikation[comOptCode]   ?? 0;
  const total      = basis + fxPreis + luefterP + comPreis;

  // Aktive Funktionserweiterungen als Text
  const fxNames = ['Strombegrenzung','Teillastbruch-Überwachung','Bluetooth','Datenlogging','Energiezähler'];
  const activeFx = fx.map((on,i) => on ? fxNames[i] : null).filter(Boolean);

  // COM-Beschreibung
  const comDescMap = {
    '0':'–','1':'Analog 4–20mA','2':'Analog 0–10V',
    '3':'Modbus RTU','4':'Modbus RTU + Analog 4–20mA','5':'Modbus RTU + Analog 0–10V',
    '6':'Profibus DP','7':'Profibus DP + Analog 4–20mA','8':'Profibus DP + Analog 0–10V',
    '9':'Profinet IO','A':'Profinet IO + Analog 4–20mA','B':'Profinet IO + Analog 0–10V',
    'C':'Modbus TCP','D':'Modbus TCP + Analog 4–20mA','E':'Modbus TCP + Analog 0–10V',
    'F':'Ethernet IP','G':'Ethernet IP + Analog 4–20mA','H':'Ethernet IP + Analog 0–10V',
  };

  const rows = [
    { pos: 'Basistyp',                desc: `${typ.beschr} / ${strom} A / ${netz.label}${cert.isUL?' / cUL':''}`,   preis: basis    },
    { pos: 'Funktionserweiterungen',  desc: activeFx.length ? activeFx.join(', ') : '–',                         preis: fxPreis  },
    { pos: 'Lüfterspannung',          desc: lueft.label,                                                          preis: luefterP },
    { pos: 'Kommunikation / Analog',  desc: comDescMap[comOptCode] || comOptCode,                                  preis: comPreis },
  ];

  $('ptbody').innerHTML = rows.map(r => `
    <tr>
      <td>${r.pos}</td>
      <td>${r.desc}</td>
      <td class="pr ${r.preis === 0 ? 'zero' : ''}">${fmtEur(r.preis)}</td>
    </tr>`).join('') + `
    <tr class="total">
      <td colspan="2">Gesamtpreis VK &nbsp;(zzgl. MwSt.)</td>
      <td class="pr">${fmtEur(total)}</td>
    </tr>`;

  // Angebotstext
  const descComm  = comOptCode === '0' ? '' : ` mit ${comDescMap[comOptCode]}`;
  const descFx    = activeFx.length ? ` inkl. ${activeFx.join(', ')}` : '';
  const offerText = `${typ.jumo} / JUMO TYA HL Thyristor-Leistungssteller\n${typ.beschr} ${strom} A, ${netz.label}${cert.isUL?' (cUL us® + CE)':' (CE EMC)'}${descComm}${descFx}\nTypencode: ${jumoCode}`;

  $('offer-text').textContent = offerText;
  $('offer-sec').style.display = 'block';
}

// ══════════════════════════════════════════════════════════════════════════
// ROLLEN-STEUERUNG
// ROLLE wird von der einbindenden Seite (kd_HL30x.html / intern_HL30x.html)
// vor diesem Script deklariert.
// ══════════════════════════════════════════════════════════════════════════
function applyRolle() {
  document.body.classList.remove('rolle-tvk', 'rolle-ek', 'rolle-kd');
  document.body.classList.add(`rolle-${ROLLE}`);
}

// ══════════════════════════════════════════════════════════════════════════
// INITIALISIERUNG
// ══════════════════════════════════════════════════════════════════════════
window.addEventListener('DOMContentLoaded', () => {
  applyRolle();

  const P  = window.PREISE_VK_HL301;
  const el = $('price-badge');
  if (P && !P.PLACEHOLDER) {
    el.textContent = `✓ Preisstand: ${P.gueltig_ab}`;
    el.classList.add('ok');
    $('price-date').textContent = P.gueltig_ab;
  }

  onTypChange();  // Strom-Dropdown befüllen + erste Berechnung
});
