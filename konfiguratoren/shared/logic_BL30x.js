// ══════════════════════════════════════════════════════════════════════════
// Konfigurations- und Preislogik JUMO TYA BL30x (709071–709073)
// Wird von kd_BL30x.html UND intern_BL30x.html eingebunden.
// Enthält bewusst KEINE EK-Referenzen (Sicherheitskonzept, Lastenheft Kap. 3.2) -
// EK-Preise werden ausschließlich von intern_BL30x.html über
// shared/ek-sharepoint-loader.js geladen.
//
// Erwartet, dass die einbindende Seite vorher eine ROLLE-Konstante
// ('kd' | 'tvk' | 'ek') deklariert hat.
// ══════════════════════════════════════════════════════════════════════════

// ── PLATZHALTER – nur falls eine VK-Preisdatei nicht geladen werden konnte ──
['BL301','BL302','BL303'].forEach(code => {
  const vk = `PREISE_VK_${code}`;
  if (!window[vk]) window[vk] = { PLACEHOLDER: true, gueltig_ab: '—', waehrung: 'EUR', basispreise: {}, eingangssignal: {}, funktionserweiterung: {}, luefter: {} };
});

// ══════════════════════════════════════════════════════════════════════════
// PRODUKTDEFINITIONEN
// ══════════════════════════════════════════════════════════════════════════
const TYP = {
  1: {
    jumo: '709071', internTyp: 'R S 1', beschr: 'Einphasig',
    stroeme: [120, 150, 180, 210, 300, 400, 500, 600, 700, 800],
    defaultStrom: 300,
    preisObjVK: () => window.PREISE_VK_BL301,
  },
  2: {
    jumo: '709072', internTyp: 'R S 2', beschr: 'Dreiphasig Sparschaltung',
    stroeme: [120, 150, 180, 210, 300, 400, 450, 500, 600, 700, 800],
    defaultStrom: 300,
    preisObjVK: () => window.PREISE_VK_BL302,
  },
  3: {
    jumo: '709073', internTyp: 'R S 3', beschr: 'Dreiphasig',
    stroeme: [120, 150, 180, 210, 300, 350, 400, 450, 500, 800],
    defaultStrom: 300,
    preisObjVK: () => window.PREISE_VK_BL303,
  },
};

// Netzspannung: index → { volt, maxV (interner Max-Voltage-Code), auxV (interner Aux-Voltage-Code), priceKey }
// maxV/auxV: 4=480V, 6=600V, 7=690V | auxV: 1=115V, 2=230V, 5=380-480V, 6=600V, 7=690V
const NETZ = {
  1: { volt: 115,  maxV: '4', auxV: '1', priceKey: '480',  label: '115 Vac' },
  2: { volt: 230,  maxV: '4', auxV: '2', priceKey: '480',  label: '230 Vac' },
  3: { volt: 400,  maxV: '4', auxV: '5', priceKey: '480',  label: '400 Vac' },
  4: { volt: 480,  maxV: '4', auxV: '5', priceKey: '480',  label: '480 Vac' },
  5: { volt: 600,  maxV: '6', auxV: '6', priceKey: '600',  label: '600 Vac' },
  6: { volt: 690,  maxV: '7', auxV: '7', priceKey: '690',  label: '690 Vac' },
};

// Eingangssignal
const EINGANG = {
  '001': { internCode: 'S', label: 'Binärsignal (SSR)' },
  '002': { internCode: 'V', label: '0...10 V' },
  '003': { internCode: 'A', label: '4...20 mA' },
};

const LUEFTER = {
  1: { code: '1', label: 'Lüfter 115 Vac' },
  2: { code: '2', label: 'Lüfter 230 Vac (Standard)' },
  3: { code: '3', label: 'Lüfter 24 Vdc' },
};

const CERT = {
  1: { jumo: '000', internCode: '0', label: 'CE EMC',        isUL: false },
  2: { jumo: '061', internCode: 'L', label: 'cUL us® + CE', isUL: true  },
};

// ══════════════════════════════════════════════════════════════════════════
// STROM-DROPDOWN neu aufbauen wenn Produktgruppe wechselt
// ══════════════════════════════════════════════════════════════════════════
function onTypChange() {
  const typIdx = getInt('typ');
  const typ    = TYP[typIdx];
  const sel    = $('strom');
  const curVal = parseInt(sel.value);

  sel.innerHTML = typ.stroeme
    .map(a => `<option value="${a}">${a} A</option>`)
    .join('');

  if (typ.stroeme.includes(curVal)) {
    sel.value = String(curVal);
  } else {
    sel.value = String(typ.defaultStrom);
  }

  // Preis-Badge aktualisieren
  const P  = typ.preisObjVK();
  const el = $('price-badge');
  if (P && !P.PLACEHOLDER) {
    el.textContent = `✓ Preisstand: ${P.gueltig_ab}`;
    el.className = 'ok';
    $('price-date').textContent = P.gueltig_ab;
  } else {
    el.textContent = '⚠ Preisdatei fehlt';
    el.className = '';
  }

  onStromChange();
}

// ══════════════════════════════════════════════════════════════════════════
// NETZSPANNUNG anpassen je nach Strom
// ══════════════════════════════════════════════════════════════════════════
function onStromChange() {
  calc();
}

// ══════════════════════════════════════════════════════════════════════════
// NETZ-CHANGE: 690 V → kein UL möglich
// ══════════════════════════════════════════════════════════════════════════
function onNetzChange() {
  const netzIdx = getInt('netz');
  if (netzIdx === 6) {
    // 690V: UL nicht verfügbar → auf CE setzen
    const certSel = $('cert');
    if (getInt('cert') === 2) certSel.value = '1';
    certSel.options[1].disabled = true;
  } else {
    $('cert').options[1].disabled = false;
  }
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

// ══════════════════════════════════════════════════════════════════════════
// HAUPTBERECHNUNG
// ══════════════════════════════════════════════════════════════════════════
function calc() {
  const typIdx    = getInt('typ');
  const typ       = TYP[typIdx];
  const P         = typ.preisObjVK();

  const konfig    = getInt('konfig');
  const strom     = getInt('strom');
  const netzIdx   = getInt('netz');
  const luefterIdx= getInt('luefter');
  const certIdx   = getInt('cert');
  const eingangVal= getVal('eingang');   // '001' / '002' / '003'
  const fktVal    = getVal('fkt');       // '00' / '08'

  const netz   = NETZ[netzIdx];
  const lueft  = LUEFTER[luefterIdx];
  const cert   = CERT[certIdx];
  const eingang= EINGANG[eingangVal];

  // ── JUMO Typencode ─────────────────────────────────────────────────────
  // Format: 709071/2-120-230-003-00-00-2/000
  const jumoCode = `${typ.jumo}/${konfig}-${strom}-${netz.volt}-${eingangVal}-00-${fktVal}-${lueft.code}/${cert.jumo}`;

  // ── Interner Typencode ────────────────────────────────────────────────
  // Format: R S 1-120-4-2-A-6-0-F-2-0-1-0
  // Felder: Typ | Strom | MaxV | AuxV | Sollwert | Firing | Regelung | Option | Lüfter | UL | Lastart | Feldbus
  const internStrom  = String(strom).padStart(3, '0');
  const fktInternOpt = fktVal === '08' ? 'H' : 'F';
  const internCode   = `${typ.internTyp}-${internStrom}-${netz.maxV}-${netz.auxV}-${eingang.internCode}-6-0-${fktInternOpt}-${luefterIdx}-${cert.internCode}-1-0`;

  $('jumo-code').textContent = jumoCode;
  $('intern-code').textContent  = internCode;

  // ── Validierung ────────────────────────────────────────────────────────
  const msgs = [];
  if (P?.PLACEHOLDER) {
    msgs.push({ cls:'warn', txt:`Preise für ${typ.jumo} noch nicht hinterlegt – Typencode ist korrekt, Preisberechnung nicht möglich.` });
  }
  if (cert.isUL && netzIdx === 6) {
    msgs.push({ cls:'err', txt:'690 V + cUL ist nicht verfügbar – bitte Spannung oder Zertifizierung ändern.' });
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
  const stromKey = String(strom).padStart(3, '0');
  const priceCol = cert.isUL ? `${netz.priceKey}_ul` : netz.priceKey;
  const basis    = P.basispreise[stromKey]?.[priceCol];

  if (basis === null || basis === undefined) {
    $('ptbody').innerHTML = `<tr><td colspan="3"><div class="info-box err">⚠ Kombination ${strom} A / ${netz.volt} V${cert.isUL?' cUL':''} nicht verfügbar.</div></td></tr>`;
    $('offer-sec').style.display = 'none';
    return;
  }

  // Eingangssignal-Aufpreis (Binär = IBP = 0, 0-10V und 4-20mA kosten extra)
  const eingPreis  = P.eingangssignal?.[eingangVal] ?? 0;

  // Teillastbruch-Aufpreis (strom-abhängig, je Typ unterschiedlich)
  const hbPreis    = fktVal === '08'
    ? (P.funktionserweiterung?.['08']?.[stromKey] ?? 0)
    : 0;

  const luefterP   = P.luefter?.[lueft.code] ?? 0;
  const total      = basis + eingPreis + hbPreis + luefterP;

  const rows = [
    { pos: 'Basistyp',                  desc: `${typ.beschr} / ${strom} A / ${netz.label}${cert.isUL?' / cUL':''}`,  preis: basis     },
    { pos: 'Eingangssignal',            desc: `${eingangVal} – ${eingang.label}`,                                   preis: eingPreis },
    { pos: 'Teillastbruchüberwachung',  desc: fktVal === '08' ? 'Option 08 (CT + HB)' : '–',                       preis: hbPreis,  hide: fktVal !== '08' },
    { pos: 'Lüfterspannung',            desc: lueft.label,                                                          preis: luefterP  },
  ];

  $('ptbody').innerHTML = rows
    .filter(r => !r.hide)
    .map(r => `
      <tr>
        <td>${r.pos}</td>
        <td>${r.desc}</td>
        <td class="pr ${r.preis === 0 ? 'zero' : ''}">${fmtEur(r.preis)}</td>
      </tr>`).join('') + `
    <tr class="total">
      <td colspan="2">Gesamtpreis VK &nbsp;(zzgl. MwSt.)</td>
      <td class="pr">${fmtEur(total)}</td>
    </tr>`;

  // ── Angebotstext ───────────────────────────────────────────────────────
  const descFkt   = fktVal === '08' ? ' inkl. Teillastbruchüberwachung' : '';
  const descEingang = eingangVal !== '001' ? ` / ${eingang.label}` : '';
  const offerText = `${typ.jumo} / JUMO TYA BL Thyristor-Leistungssteller\n${typ.beschr} ${strom} A, ${netz.label}${cert.isUL?' (cUL us® + CE)':' (CE EMC)'}${descEingang}${descFkt}\nTypencode: ${jumoCode}`;

  $('offer-text').textContent = offerText;
  $('offer-sec').style.display = 'block';
}

// ══════════════════════════════════════════════════════════════════════════
// ROLLEN-STEUERUNG
// ROLLE wird von der einbindenden Seite (kd_BL30x.html / intern_BL30x.html)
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
  onTypChange();  // Strom-Dropdown befüllen + erste Berechnung
});
