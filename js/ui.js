// Wspólne elementy interfejsu.
import { SHOW } from './engine/expr.js';
import { foxSVG } from './art.js';
import { foxLook } from './state.js';
import { fmt } from './visuals.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Wyrażenie jako HTML. opts: { clickable, sel:[i], newAt:i, hint:[i] }
export function exprHTML(tokens, o = {}) {
  return `<div class="expr">${tokens.map((tk, i) => {
    const cls = [o.sel?.includes(i) ? 'sel' : '', o.newAt === i ? 'new' : '', o.hint?.includes(i) ? 'hint' : ''].join(' ');
    if (tk.t === 'n') return `<span class="tk num ${cls}">${tk.v}</span>`;
    if (tk.t === 'o') return o.clickable
      ? `<button class="tk op ${cls}" data-i="${i}" aria-label="działanie ${SHOW[tk.v]}">${SHOW[tk.v]}</button>`
      : `<span class="tk op static ${cls}">${SHOW[tk.v]}</span>`;
    return `<span class="tk par ${cls}">${tk.t}</span>`;
  }).join('')}</div>`;
}

export function bitSay(text, kind = '', mood = 'ok') {
  return `<div class="bit">${foxSVG(52, mood, foxLook())}<div class="bubble ${kind}">${fmt(text)}</div></div>`;
}

export function starsHTML(n, max = 3) {
  return `<span class="stars" aria-label="${n} z ${max} gwiazdek">${'★'.repeat(n)}<span class="e">${'★'.repeat(max - n)}</span></span>`;
}

export function toast(text) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = text;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200);
}
