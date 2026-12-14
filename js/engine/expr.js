// Silnik wyrażeń arytmetycznych do nauki kolejności wykonywania działań.
// Token: {t:'n', v:number} | {t:'o', v:'+'|'-'|'×'|':'} | {t:'('} | {t:')'}

export const PREC = { '+': 1, '-': 1, '×': 2, ':': 2 };
export const SHOW = { '+': '+', '-': '−', '×': '×', ':': ':' };

export function calc(a, op, b) {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '×': return a * b;
    case ':': return b === 0 ? NaN : a / b;
  }
  return NaN;
}

// Dla każdego tokenu: id grupy (nawiasu), w której leży. 0 = poziom główny.
function groupsOf(tokens) {
  const g = [], stack = [0];
  let next = 1;
  for (const tk of tokens) {
    if (tk.t === '(') { g.push(stack[stack.length - 1]); stack.push(next++); }
    else if (tk.t === ')') { stack.pop(); g.push(stack[stack.length - 1]); }
    else g.push(stack[stack.length - 1]);
  }
  return g;
}

// Indeksy działań, które wolno teraz wykonać (zgodnie z regułami szkolnymi).
export function validOps(tokens) {
  const g = groupsOf(tokens);
  const byGroup = {};
  tokens.forEach((tk, i) => { if (tk.t === 'o') (byGroup[g[i]] ||= []).push(i); });
  const ok = [];
  for (const ops of Object.values(byGroup)) {
    const hasHigh = ops.some(i => PREC[tokens[i].v] === 2);
    ops.forEach((i, k) => {
      const l = tokens[i - 1], r = tokens[i + 1];
      if (l?.t !== 'n' || r?.t !== 'n') return;
      const p = PREC[tokens[i].v];
      if (p === 2) {
        const prev = k > 0 ? ops[k - 1] : null;
        if (prev === null || PREC[tokens[prev].v] === 1) ok.push(i);
      } else if (!hasHigh && k === 0) ok.push(i);
    });
  }
  return ok.sort((a, b) => a - b);
}

// Dlaczego ruch jest błędny — krótka podpowiedź.
export function whyWrong(tokens, i) {
  const g = groupsOf(tokens);
  const tk = tokens[i];
  if (tk?.t !== 'o') return 'Wybierz znak działania.';
  const l = tokens[i - 1], r = tokens[i + 1];
  if (l?.t === ')' || r?.t === '(') return 'Najpierw policz to, co jest w nawiasie!';
  const ops = tokens.map((t, j) => j).filter(j => tokens[j].t === 'o' && g[j] === g[i]);
  const hasHigh = ops.some(j => PREC[tokens[j].v] === 2);
  if (PREC[tk.v] === 1 && hasHigh) return 'Mnożenie i dzielenie mają pierwszeństwo przed dodawaniem i odejmowaniem.';
  return 'Działania tej samej rangi wykonujemy od lewej do prawej.';
}

export function applyOp(tokens, i) {
  const a = tokens[i - 1].v, b = tokens[i + 1].v;
  const v = calc(a, tokens[i].v, b);
  const out = [...tokens.slice(0, i - 1), { t: 'n', v }, ...tokens.slice(i + 2)];
  return simplify(out);
}

// Usuwa nawiasy wokół pojedynczej liczby: ( 7 ) -> 7
export function simplify(tokens) {
  let t = tokens, changed = true;
  while (changed) {
    changed = false;
    for (let i = 0; i + 2 < t.length; i++) {
      if (t[i].t === '(' && t[i + 1].t === 'n' && t[i + 2].t === ')') {
        t = [...t.slice(0, i), t[i + 1], ...t.slice(i + 3)];
        changed = true; break;
      }
    }
  }
  return t;
}

export function isDone(tokens) { return tokens.length === 1 && tokens[0].t === 'n'; }

export function toText(tokens) {
  return tokens.map(tk => tk.t === 'n' ? String(tk.v) : tk.t === 'o' ? SHOW[tk.v] : tk.t).join(' ')
    .replace(/\( /g, '(').replace(/ \)/g, ')');
}

export function parse(str) {
  const out = [];
  const re = /\d+|[+\-−×*:/()]/g;
  let m;
  while ((m = re.exec(str))) {
    const s = m[0];
    if (/\d/.test(s)) out.push({ t: 'n', v: +s });
    else if (s === '(' || s === ')') out.push({ t: s });
    else out.push({ t: 'o', v: s === '−' ? '-' : s === '*' ? '×' : s === '/' ? ':' : s });
  }
  return out;
}

// ---------- Generator ----------
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

function tree(n, o) {
  if (n === 0) return { n: rnd(o.min, o.max) };
  const left = rnd(0, n - 1);
  return { op: pick(o.ops), l: tree(left, o), r: tree(n - 1 - left, o) };
}

function needParens(child, parent, right) {
  if (child.n !== undefined) return false;
  const pc = PREC[child.op], pp = PREC[parent.op];
  if (pc < pp) return true;
  if (pc > pp) return false;
  return right && (parent.op === '-' || parent.op === ':');
}

function tokensOf(node, out = []) {
  if (node.n !== undefined) { out.push({ t: 'n', v: node.n }); return out; }
  const side = (c, right) => {
    const p = needParens(c, node, right);
    if (p) out.push({ t: '(' });
    tokensOf(c, out);
    if (p) out.push({ t: ')' });
  };
  side(node.l, false);
  out.push({ t: 'o', v: node.op });
  side(node.r, true);
  return out;
}

// Sprawdza wszystkie dozwolone ścieżki: wyniki całkowite, nieujemne, w limicie.
function allPathsOk(tokens, limit, depth = 0) {
  if (isDone(tokens)) return true;
  const ops = validOps(tokens);
  if (!ops.length) return false;
  for (const i of ops) {
    const v = calc(tokens[i - 1].v, tokens[i].v, tokens[i + 1].v);
    if (!Number.isInteger(v) || v < 0 || v > limit) return false;
    if (!allPathsOk(applyOp(tokens, i), limit, depth + 1)) return false;
  }
  return true;
}

export function stepCount(tokens) { return tokens.filter(t => t.t === 'o').length; }

// Poziomy trudności.
export const LEVELS = {
  // mnożenie/dzielenie przed dodawaniem/odejmowaniem (pułapka: najpierw stoi + lub −)
  first: { ops: ['+', '-', '×', ':'], n: 2, min: 1, max: 10, limit: 100,
    test: t => !t.some(x => x.t === '(') && PREC[t[1].v] === 1 && PREC[t[3].v] === 2 },
  // od lewej do prawej: łańcuchy tej samej rangi z − lub :
  left: { ops: ['+', '-', '×', ':'], n: 3, min: 1, max: 12, limit: 120,
    test: t => {
      if (t.some(x => x.t === '(')) return false;
      const ops = t.filter(x => x.t === 'o').map(x => x.v);
      for (let k = 0; k + 1 < ops.length; k++)
        if (PREC[ops[k]] === PREC[ops[k + 1]] && (ops[k] === '-' || ops[k] === ':')) return true;
      return false;
    } },
  // nawiasy
  parens: { ops: ['+', '-', '×', ':'], n: 3, min: 1, max: 10, limit: 150,
    test: t => t.some(x => x.t === '(') },
  // boss: dłuższe wyrażenia z nawiasami
  boss: { ops: ['+', '-', '×', ':'], n: 4, min: 1, max: 12, limit: 200,
    test: t => t.some(x => x.t === '(') && new Set(t.filter(x => x.t === 'o').map(x => PREC[x.v])).size === 2 },
};

export function generate(levelKey, scale = 1) {
  const L = LEVELS[levelKey];
  const o = { ...L, max: Math.max(5, Math.round(L.max * scale)), limit: Math.round(L.limit * Math.max(1, scale * scale)) };
  for (let tries = 0; tries < 5000; tries++) {
    const n = levelKey === 'boss' ? rnd(4, 5) : o.n;
    const t = tokensOf(tree(n, o));
    if (!o.test(t)) continue;
    if (!allPathsOk(t, o.limit)) continue;
    // unikaj nudnych: mnożenie/dzielenie przez 1, dzielenie x:x
    let boring = false;
    for (let i = 1; i < t.length - 1; i++) {
      if (t[i].t !== 'o') continue;
      const l = t[i - 1], r = t[i + 1], op = t[i].v;
      const hi = op === '×' || op === ':';
      if (hi && ((r.t === 'n' && r.v === 1) || (l.t === 'n' && l.v === 1))) boring = true;
      if ((op === '-' || op === ':') && l.t === 'n' && r.t === 'n' && l.v === r.v) boring = true;
    }
    if (boring) continue;
    return t;
  }
  return parse('2 + 3 × 4');
}

// Odpowiedzi do wyboru dla kroku: poprawna + kuszące błędne.
export function choices(tokens, i) {
  const a = tokens[i - 1].v, op = tokens[i].v, b = tokens[i + 1].v;
  const right = calc(a, op, b);
  const set = new Set([right]);
  const cands = [];
  const other = { '+': '×', '-': '+', '×': '+', ':': '-' };
  cands.push(calc(a, other[op], b));
  if (op === '-') cands.push(b - a, a + b);
  if (op === ':') cands.push(a * b, Math.floor(a / b) + 1);
  if (op === '×') cands.push(right + a, right - b);
  cands.push(right + 1, right - 1, right + 10, right - 10, right + 2);
  for (const c of cands) {
    if (set.size >= 4) break;
    if (Number.isInteger(c) && c >= 0 && c !== right) set.add(c);
  }
  let k = 3;
  while (set.size < 4) set.add(right + k++);
  return [...set].sort(() => Math.random() - 0.5);
}
