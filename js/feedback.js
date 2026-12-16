// „Zgłoś problem”: mała ikona na każdym ekranie, krótki formularz, wysyłka e-mailem przez FormSubmit.
// Maile trafiają na adres z dopiskiem +zgloszenia, a filtr w Gmailu przenosi je do etykiety „Lisia Matma – zgłoszenia”.
import { S, foxName, levelOf, diffKey } from './state.js';
import { toast } from './ui.js';

export const VERSION = '2026-12-16';
const TO = 'projektlisianora+zgloszenia@gmail.com';
const ENDPOINT = `https://formsubmit.co/ajax/${TO}`;
const KEY = 'lisiamatma.lastReport';

const txt = sel => {
  const n = document.querySelector(sel);
  if (!n) return '';
  const c = n.cloneNode(true);
  c.querySelectorAll('svg').forEach(x => x.remove());
  c.querySelectorAll('sup').forEach(x => { x.textContent = '^' + x.textContent; });
  return (c.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 300);
};

function context() {
  let step = '';
  try { const s = window.__lmStep && window.__lmStep(); if (s) step = `${s.q.replace(/<[^>]+>/g, '')} | poprawna odpowiedź: ${s.a}`; } catch (e) { /* brak walki */ }
  return {
    ekran: location.hash || '#mapa',
    tytul: txt('.mhead b') || txt('#view h1') || txt('.lhead h1') || txt('#view h2'),
    zadanie: txt('#ex') || txt('.expr'),
    krok: step,
    gracz: `${S.nick || '?'} · lis: ${foxName()} · poziom ${levelOf(S.xp)} · trudność: ${diffKey()}`,
    wersja: VERSION,
    urzadzenie: `${navigator.userAgent.slice(0, 120)} · ekran ${innerWidth}×${innerHeight}`,
  };
}

function close() { document.getElementById('fb')?.remove(); }

function open() {
  close();
  const ctx = context();
  const el = document.createElement('div');
  el.id = 'fb';
  el.className = 'fbwrap';
  el.innerHTML = `<form class="fbsheet" id="fbf" role="dialog" aria-modal="true" aria-labelledby="fbt">
    <h2 id="fbt">Zgłoś problem</h2>
    <p class="mute" style="margin:0">Napisz krótko, co działa nie tak. Zgłoszenie trafi prosto do twórcy gry.</p>
    <textarea id="fbm" maxlength="600" required placeholder="Np. zła odpowiedź w zadaniu, literówka, coś się nie wyświetla…" aria-label="Opis problemu"></textarea>
    <label class="fbck"><input type="checkbox" id="fbc" checked> Dołącz informacje o tym ekranie i zadaniu</label>
    <div class="fbctx mute" id="fbx">${[ctx.ekran, ctx.tytul, ctx.zadanie].filter(Boolean).join(' · ').replace(/[<>&]/g, '')}</div>
    <input type="email" id="fbe" maxlength="80" placeholder="Twój e-mail (opcjonalnie, jeśli chcesz odpowiedź)" aria-label="Twój e-mail">
    <input type="text" id="fbh" name="_honey" tabindex="-1" autocomplete="off" style="display:none">
    <div class="row" style="flex-wrap:nowrap"><button type="button" class="btn alt" id="fbn">Anuluj</button><button class="btn wide" id="fbs">Wyślij</button></div>
    <div id="fbo"></div></form>`;
  document.body.appendChild(el);
  const $ = id => el.querySelector('#' + id);
  $('fbm').focus();
  $('fbn').onclick = close;
  el.addEventListener('click', e => { if (e.target === el) close(); });
  $('fbc').onchange = () => { $('fbx').style.display = $('fbc').checked ? '' : 'none'; };
  $('fbf').onsubmit = async e => {
    e.preventDefault();
    if ($('fbh').value) return close();
    const msg = $('fbm').value.trim();
    if (!msg) return;
    let last = 0;
    try { last = +localStorage.getItem(KEY) || 0; } catch (er) { /* brak pamięci */ }
    if (Date.now() - last < 30000) { $('fbo').innerHTML = '<p class="mute">Poczekaj chwilę przed kolejnym zgłoszeniem.</p>'; return; }
    const data = {
      _subject: `[Lisia Matma] Zgłoszenie: ${msg.slice(0, 50)}`,
      _template: 'table', _captcha: 'false',
      opis: msg,
      ...(($('fbe').value.trim()) ? { email: $('fbe').value.trim(), _replyto: $('fbe').value.trim() } : {}),
      ...($('fbc').checked ? context() : { wersja: VERSION }),
    };
    $('fbs').disabled = true; $('fbs').textContent = 'Wysyłam…';
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      try { localStorage.setItem(KEY, String(Date.now())); } catch (er) { /* ignoruj */ }
      close();
      toast('Dzięki! Zgłoszenie wysłane.');
    } catch (err) {
      // np. w podglądzie w Claude zewnętrzne połączenia są zablokowane
      const plain = Object.entries(data).filter(([k]) => !k.startsWith('_')).map(([k, v]) => `${k}: ${v}`).join('\n');
      $('fbs').disabled = false; $('fbs').textContent = 'Wyślij';
      $('fbo').innerHTML = `<div class="card stack" style="margin-top:10px"><b>Nie udało się wysłać.</b>
        <span class="mute">Sprawdź internet. W podglądzie w aplikacji Claude wysyłanie jest zablokowane, działa na stronie gry. Możesz też skopiować treść i wysłać ją na adres <b>${TO}</b>.</span>
        <button type="button" class="btn alt" id="fbcp">Kopiuj treść zgłoszenia</button></div>`;
      $('fbcp').onclick = async () => { try { await navigator.clipboard.writeText(plain); toast('Skopiowano'); } catch (e2) { toast('Nie udało się skopiować'); } };
    }
  };
  document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
}

export function mountFeedback() {
  if (document.getElementById('fbbtn')) return;
  const b = document.createElement('button');
  b.id = 'fbbtn';
  b.className = 'snd fbbtn';
  b.setAttribute('aria-label', 'Zgłoś problem');
  b.title = 'Zgłoś problem';
  b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/><path d="M12 8.5v3"/><circle cx="12" cy="14" r=".6" fill="currentColor"/></svg>';
  b.onclick = open;
  const snd = document.getElementById('snd');
  if (snd) snd.before(b); else document.body.appendChild(b);
}
