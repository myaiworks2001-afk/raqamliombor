/* 2-variant bosh sahifasi: aylanma telefonlar, rollar, yoyiladigan suratlar */
{
  const D = document; D.documentElement.classList.add('jonli');
  const A = D.querySelector('[data-aylana]'), T = [...A.querySelectorAll('.tl')], M = [...D.querySelectorAll('.aylana-m>div')], n = T.length; let o = 2;
  const qoy = (i) => { o = (i + n) % n; T.forEach((t, k) => { let d = k - o; if (d > n / 2) d -= n; if (d < -n / 2) d += n; t.dataset.o = d; }); M.forEach((m, k) => { m.hidden = k !== o; }); };
  A.addEventListener('click', (e) => { const b = e.target.closest('[data-ay]'), t = e.target.closest('.tl'); if (b) qoy(o + +b.dataset.ay); else if (t) qoy(T.indexOf(t)); });
  let x0 = null; A.addEventListener('pointerdown', (e) => { x0 = e.clientX; }); A.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) qoy(o + (e.clientX < x0 ? 1 : -1)); x0 = null; }); A.style.touchAction = 'pan-y';
  // rollar
  const R = [...D.querySelectorAll('.tabb [role=tab]')], tanla = (i, f) => { i = (i + R.length) % R.length; R.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; D.getElementById('rp-' + k).hidden = k !== i; }); if (f) R[i].focus(); };
  R.forEach((b, i) => { b.addEventListener('click', () => tanla(i)); b.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') tanla(i + 1, 1); if (e.key === 'ArrowLeft') tanla(i - 1, 1); }); });
  // yoyma
  const Y = D.querySelector('[data-yoyma]'); Y.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) [...Y.children].forEach((x) => x.setAttribute('aria-expanded', String(x === b))); });
}
