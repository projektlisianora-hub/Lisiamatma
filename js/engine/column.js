// Działania pisemne krok po kroku: każda cyfra wyniku to jeden krok (jeden cios w potwora).

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const COL = ['jedności', 'dziesiątek', 'setek', 'tysięcy', 'dziesiątek tysięcy', 'setek tysięcy'];
const digitsR = n => String(n).split('').reverse().map(Number);

// Siatka kolumn: wiersze wyrównane do prawej; width = liczba kolumn
function grid(width, rows, cur = -1) {
  const html = rows.map(r => {
    const cells = Array.from({ length: width }, (_, k) => {
      const i = width - 1 - k; // indeks kolumny od prawej
      const v = r.cells[i] ?? '';
      const on = r.cursor && i === cur ? ' cur' : '';
      return `<span class="cc${on}">${v}</span>`;
    }).join('');
    return `<div class="cr ${r.cls || ''}"><span class="cs">${r.sign || ''}</span>${cells}</div>`;
  }).join('');
  return `<div class="colw" style="--w:${width}">${html}</div>`;
}

export function addTask(a, b) {
  const da = digitsR(a), db = digitsR(b), L = Math.max(da.length, db.length);
  const steps = [], res = [], carries = [];
  let c = 0;
  for (let i = 0; i < L; i++) {
    const x = da[i] || 0, y = db[i] || 0, s = x + y + c;
    steps.push({
      q: `Kolumna ${COL[i]}: <b>${x} + ${y}${c ? ' + 1' : ''}</b>. Jaką cyfrę piszesz?`,
      a: String(s % 10), input: 'keypad',
      hint: `${x} + ${y}${c ? ' + 1 (przeniesienie)' : ''} = ${s}. Piszesz <b>${s % 10}</b>${s >= 10 ? ', a <b>1</b> przenosisz do następnej kolumny' : ''}.`,
    });
    res.push(s % 10); c = s >= 10 ? 1 : 0; carries.push(c);
  }
  if (c) { steps.push({ q: 'Zostało przeniesienie. Jaką cyfrę dopisujesz na początku?', a: '1', input: 'keypad', hint: 'Przeniesione <b>1</b> wpisujemy na początek wyniku.' }); res.push(1); }
  const W = res.length;
  return {
    steps, title: `${a} + ${b}`,
    visual: k => grid(W, [
      { cells: carries.map((x, i) => (i < k && x ? '1' : '')).map((x, i, arr) => arr[i - 1] || ''), cls: 'carry' },
      { cells: da }, { cells: db, sign: '+', cls: 'line' },
      { cells: res.map((x, i) => (i < k ? x : i === k ? '?' : '')), cursor: true, cls: 'res' },
    ], k),
  };
}

export function subTask(a, b) {
  const da = digitsR(a), db = digitsR(b);
  const steps = [], res = [], borrow = [];
  let br = 0;
  for (let i = 0; i < da.length; i++) {
    const x = da[i], y = db[i] || 0;
    let top = x - br, out = 0;
    const need = top < y;
    if (need) { top += 10; out = 1; }
    const d = top - y;
    steps.push({
      q: `Kolumna ${COL[i]}: <b>${x}${br ? ' − 1' : ''} − ${y}</b>${need ? ' (za mało, pożycz!)' : ''}. Jaką cyfrę piszesz?`,
      a: String(d), input: 'keypad',
      hint: need
        ? `${x - br} to za mało, by odjąć ${y}. Pożyczamy 10 z sąsiedniej kolumny: ${top} − ${y} = <b>${d}</b>.`
        : `${x}${br ? ' − 1 (pożyczka)' : ''} − ${y} = <b>${d}</b>.`,
    });
    res.push(d); borrow.push(out); br = out;
  }
  return {
    steps, title: `${a} − ${b}`,
    visual: k => grid(da.length, [
      { cells: borrow.map((x, i) => (i < k && x ? '−1' : '')).map((x, i, arr) => arr[i - 1] || ''), cls: 'carry neg' },
      { cells: da }, { cells: db, sign: '−', cls: 'line' },
      { cells: res.map((x, i) => (i < k ? x : i === k ? '?' : '')), cursor: true, cls: 'res' },
    ], k),
  };
}

export function mulTask(a, m) {
  const da = digitsR(a);
  const steps = [], res = [], carries = [];
  let c = 0;
  for (let i = 0; i < da.length; i++) {
    const p = da[i] * m + c;
    steps.push({
      q: `<b>${da[i]} × ${m}${c ? ' + ' + c : ''}</b>. Jaką cyfrę piszesz?`,
      a: String(p % 10), input: 'keypad',
      hint: `${da[i]} × ${m} = ${da[i] * m}${c ? `, plus przeniesione ${c} = ${p}` : ''}. Piszesz <b>${p % 10}</b>${p >= 10 ? `, przenosisz <b>${Math.floor(p / 10)}</b>` : ''}.`,
    });
    res.push(p % 10); c = Math.floor(p / 10); carries.push(c);
  }
  if (c) { steps.push({ q: 'Zostało przeniesienie. Co dopisujesz na początku?', a: String(c), input: 'keypad', hint: `Przeniesione <b>${c}</b> wpisujemy na początek wyniku.` }); res.push(c); }
  const W = Math.max(res.length, 2);
  return {
    steps, title: `${a} × ${m}`,
    visual: k => grid(W, [
      { cells: carries.map((x, i) => (i < k && x ? String(x) : '')).map((x, i, arr) => arr[i - 1] || ''), cls: 'carry' },
      { cells: da }, { cells: [m], sign: '×', cls: 'line' },
      { cells: res.map((x, i) => (i < k ? x : i === k ? '?' : '')), cursor: true, cls: 'res' },
    ], k),
  };
}

export function divTask(a, d) {
  const ds = String(a).split('').map(Number);
  const steps = [], qd = [], notes = [];
  let cur = 0, started = false;
  ds.forEach((x, i) => {
    cur = cur * 10 + x;
    if (!started && cur < d) return;
    started = true;
    const q = Math.floor(cur / d), rest = cur - q * d;
    steps.push({
      q: `Ile razy <b>${d}</b> mieści się w <b>${cur}</b>?`,
      a: String(q), input: 'keypad', pos: i,
      hint: `${d} × ${q} = ${d * q}${q < 9 ? `, a ${d} × ${q + 1} = ${d * (q + 1)} to już za dużo` : ''}. Wpisujesz <b>${q}</b>, zostaje reszta ${rest}.`,
    });
    notes.push({ cur, q, rest, pos: i });
    qd.push({ q, pos: i });
    cur = rest;
  });
  const n = ds.length, R = a % d, Q = Math.floor(a / d);
  if (R) steps.push({ q: `Cyfry się skończyły. Ile wynosi <b>reszta</b>?`, a: String(R), input: 'keypad',
    hint: `Zostało ${R}, a ${R} < ${d}, więc dalej już nie dzielimy. Wynik: ${Q} reszty <b>${R}</b>. Sprawdzenie: ${d} · ${Q} + ${R} = ${a}.` });
  const QN = qd.length;
  return {
    steps, title: `${a} : ${d}`,
    visual: k => {
      const top = Array(n).fill('');
      qd.forEach((x, j) => { if (j < k) top[x.pos] = x.q; else if (j === k) top[x.pos] = '?'; });
      const nt = notes[Math.min(k, notes.length - 1)];
      const info = k < QN
        ? `<div class="divnote">Bierzemy <b>${nt.cur}</b>${k > 0 ? ` (reszta ${notes[k - 1].rest} i kolejna cyfra)` : ''}</div>`
        : k === QN && R ? `<div class="divnote">Została reszta: <b>?</b></div>`
        : `<div class="divnote">Wynik: <b>${Q}${R ? ` r. ${R}` : ''}</b></div>`;
      const curPos = k < qd.length ? qd[k].pos : -1;
      return `<div class="divw"><div class="dq">${top.map((x, i) => `<span class="cc ${i === curPos ? 'cur' : ''}">${x}</span>`).join('')}<span class="cc"></span><span class="cc"></span></div>
        <div class="dd">${ds.map(x => `<span class="cc">${x}</span>`).join('')}<span class="cc">:</span><span class="cc">${d}</span></div>${info}</div>`;
    },
  };
}

// ---- generatory wg poziomu trudności (scale: 0.6 łatwy, 1 normalny, 1.6 trudny) ----
const len = (base, scale) => Math.max(2, base + (scale < 1 ? -1 : scale > 1 ? 1 : 0));
const numLen = l => rnd(10 ** (l - 1), 10 ** l - 1);

export function genAdd(scale = 1) {
  const l = len(3, scale);
  return addTask(numLen(l), numLen(rnd(l - 1, l)));
}
export function genSub(scale = 1) {
  const l = len(3, scale);
  for (;;) {
    const a = numLen(l), b = numLen(rnd(l - 1, l));
    if (b < a && String(a - b).length === l) {
      // wymuś choć jedną pożyczkę
      const da = digitsR(a), db = digitsR(b);
      if (da.some((x, i) => x < (db[i] || 0))) return subTask(a, b);
    }
  }
}
export function genMul(scale = 1) {
  return mulTask(numLen(len(3, scale)), rnd(scale < 1 ? 2 : 3, 9));
}
export function genDiv(scale = 1) {
  const d = rnd(scale < 1 ? 2 : 3, scale > 1 ? 9 : 7);
  const ql = len(3, scale);
  const q = numLen(ql);
  // na poziomie trudnym czasem z resztą
  const r = scale > 1 && Math.random() < 0.5 ? rnd(1, d - 1) : 0;
  return divTask(q * d + r, d);
}
