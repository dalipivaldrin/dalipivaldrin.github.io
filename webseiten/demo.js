// Menü und Buchungskalender für alle Beispiel-Webseiten. Es wird nichts gespeichert oder verschickt.
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const K = window.KALENDER;
$('mbtn').addEventListener('click', () => $('mbtn').setAttribute('aria-expanded', $('menu').classList.toggle('open')));
$('menu').addEventListener('click', e => { if (e.target.closest('a')) { $('menu').classList.remove('open'); $('mbtn').setAttribute('aria-expanded', false); } });

const MONATE = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const TAGE = ['Mo','Di','Mi','Do','Fr','Sa','So'];
const heute = new Date(); heute.setHours(0, 0, 0, 0);
const cur = new Date(heute); cur.setDate(1);

function kalender() {
  const g = $('calGrid'); g.replaceChildren();
  $('calTitle').textContent = MONATE[cur.getMonth()] + ' ' + cur.getFullYear();
  TAGE.forEach(t => g.append(el('div', 'dow', t)));
  for (let i = (cur.getDay() + 6) % 7; i > 0; i--) g.append(el('span'));
  const n = new Date(cur.getFullYear(), cur.getMonth() + 1, 0).getDate();
  for (let d = 1; d <= n; d++) {
    const tag = new Date(cur.getFullYear(), cur.getMonth(), d), b = el('button', 'cal-day', d);
    b.type = 'button'; b.disabled = tag <= heute || K.zu.includes(tag.getDay());
    b.addEventListener('click', () => waehleTag(tag, b)); g.append(b);
  }
}
function markiere(b, art) { document.querySelectorAll('.' + art + '.sel').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); }
function waehleTag(tag, b) {
  markiere(b, 'cal-day'); $('confirm').hidden = true;
  const text = TAGE[(tag.getDay() + 6) % 7] + ', ' + tag.getDate() + '. ' + MONATE[tag.getMonth()];
  const grid = el('div', 'slot-grid'), schluss = tag.getDay() === 6 ? K.sa : '24:00';
  K.zeiten.filter((t, i) => (tag.getDate() + tag.getMonth() * 2 + i) % 3 && t < schluss).forEach(t => {
    const s = el('button', 'slot', t); s.type = 'button';
    s.addEventListener('click', () => { markiere(s, 'slot'); formular(text + ' um ' + t + ' Uhr'); }); grid.append(s);
  });
  $('slots').replaceChildren(el('h3', '', 'Freie Termine am ' + text), grid);
}
function formular(termin) {
  const f = el('form'), felder = el('div', 'fields'), wahl = el('select', 'wide');
  wahl.required = true; wahl.setAttribute('aria-label', 'Leistung');
  const leer = new Option('Leistung wählen …', ''); leer.disabled = leer.selected = true; wahl.add(leer);
  K.leistungen.forEach(l => wahl.add(new Option(l)));
  const feld = (ph, typ, cls) => { const i = el('input', cls); i.type = typ; i.placeholder = ph; i.setAttribute('aria-label', ph); i.required = typ !== 'email'; return i; };
  const name = feld('Vorname', 'text');
  felder.append(wahl, name, feld('Nachname', 'text'), feld('Telefonnummer', 'tel', 'wide'), feld('E-Mail (optional)', 'email', 'wide'));
  const ok = el('button', 'btn btn-main', 'Termin bestätigen');
  f.append(el('p', '', 'Gewählt: ' + termin), felder, ok, el('p', 'hint', 'Demo: Deine Eingaben werden weder gespeichert noch verschickt.'));
  f.addEventListener('submit', e => {
    e.preventDefault();
    $('confirm').replaceChildren(el('p', '', `✓ Danke, ${name.value.trim()}! So sähe die Bestätigung aus: ${wahl.value}, ${termin}.`), el('p', 'hint', 'Demo: Es wurde kein Termin gebucht.'));
  });
  $('confirm').replaceChildren(f); $('confirm').hidden = false;
}
$('prevM').addEventListener('click', () => { if (cur > heute) { cur.setMonth(cur.getMonth() - 1); kalender(); } });
$('nextM').addEventListener('click', () => { cur.setMonth(cur.getMonth() + 1); kalender(); });
kalender();
