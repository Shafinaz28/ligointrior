/* =========================================================
   LIGO INTERIORS — CUSTOM CURSOR (all pages)
   Small four-point star with live coordinates. Turns and grows slightly
   on anything clickable. Mouse only: touch and pen keep their normal behaviour,
   and text fields keep the normal text cursor.
   ========================================================= */
(function(){
  const style = document.createElement('style');
  style.textContent = `
  html.cur-on, html.cur-on *{cursor:none !important}
  .lcur{position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;opacity:0;color:#2a2926}
  html.cur-on .lcur{opacity:1}
  .lcur svg{position:absolute;left:-32px;top:-32px;width:64px;height:64px;overflow:visible}
  .lcur .star{fill:#b8902f;stroke:#faf7f1;stroke-width:1.5;paint-order:stroke;transform-origin:32px 32px;transition:transform .25s ease, fill .25s}
  .lcur.hot .star{fill:#d9a640;transform:rotate(45deg) scale(1.25)}
  .lcur.down .star{transform:scale(.7)}
  .lcur .xy{position:absolute;left:11px;top:9px;padding:1px 5px;border-radius:3px;background:rgba(250,247,241,.92);border:1px solid #d9d2c3;
    font:400 8.5px/1.5 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.1em;white-space:nowrap;color:#55524c}
  .lcur.flip .xy{left:auto;right:11px}
  .lcur.up .xy{top:auto;bottom:9px}
  .lcur.hot .xy{background:#2a2926;border-color:#2a2926;color:#efe1bd}`;
  document.head.appendChild(style);

  const cur = document.createElement('div');
  cur.className = 'lcur';
  cur.setAttribute('aria-hidden', 'true');
  cur.innerHTML = `<svg viewBox="0 0 64 64" stroke-linejoin="round">
    <path class="star" d="M32 23Q33.2 30.8 41 32Q33.2 33.2 32 41Q30.8 33.2 23 32Q30.8 30.8 32 23Z"/></svg><span class="xy"></span>`;
  document.body.appendChild(cur);

  const root = document.documentElement, xy = cur.querySelector('.xy');
  const NATIVE = 'iframe, textarea, select, input:not([type=radio]):not([type=checkbox]):not([type=range]):not([type=submit]):not([type=button])';
  const pad = v => String(Math.max(0, Math.round(v))).padStart(4, '0');
  let last = null;
  const off = () => { last = null; root.classList.remove('cur-on'); };

  function draw(){
    if (!last) return;
    const {x, y} = last, over = document.elementFromPoint(x, y);
    if (!over || over.closest(NATIVE)){ root.classList.remove('cur-on'); return; }
    const building = over.closest('g.b:not([data-empty])');
    const word = over.closest('input[type=range], .pin') ? 'Drag'
               : over.closest('#gal figure') ? 'View'
               : over.closest('a') ? 'Open' : '';
    cur.style.transform = `translate(${x}px,${y}px)`;
    cur.classList.toggle('hot', !!(word || building || over.closest('button, label, summary')));
    cur.classList.toggle('flip', x > innerWidth - 150);
    cur.classList.toggle('up', y > innerHeight - 50);
    xy.textContent = word || pad(x) + ' · ' + pad(y + scrollY);
    root.classList.add('cur-on');
  }
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return off(); last = {x:e.clientX, y:e.clientY}; draw(); }, {passive:true});
  addEventListener('pointerover', e => { if (e.target.tagName === 'IFRAME') off(); });
  root.addEventListener('pointerleave', off);
  addEventListener('blur', off);
  addEventListener('pointerdown', () => cur.classList.add('down'));
  ['pointerup','pointercancel'].forEach(t => addEventListener(t, () => cur.classList.remove('down')));
  addEventListener('scroll', draw, {passive:true});
})();
