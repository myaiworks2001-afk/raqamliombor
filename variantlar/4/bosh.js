/* 4-variant bosh sahifasi: qaysi olam ustida turganini bilish, yoʻldagi furgon, tasdiqlash kartasi */
{
  const D = document, B = D.body, O = [...D.querySelectorAll('[data-olam]')], R = [...D.querySelectorAll('.rang a')];
  let hozir = '', kutmoqda = false;
  const qara = () => {
    kutmoqda = false; let x = O[0];
    for (const o of O) if (o.getBoundingClientRect().top <= 44) x = o;
    const k = x.dataset.olam; if (k === hozir) return; hozir = k; B.dataset.hozir = k;
    if (k !== 'oddiy') R.forEach((a) => (a.hash === '#' + k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };
  const sura = () => { if (!kutmoqda) { kutmoqda = true; requestAnimationFrame(qara); } };
  addEventListener('scroll', sura, { passive: true }); addEventListener('resize', sura); qara();

  // furgon ikki filial orasida yuradi: faqat koʻrinib turganda
  const yol = D.querySelector('.yolak>path'), f = D.querySelector('.yolak>g');
  if (yol && f) {
    const L = yol.getTotalLength(), qoy = (t) => { const p = yol.getPointAtLength(L * t); f.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`); };
    qoy(.42);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
      let yur = false, t0 = 0, t = .42 * 9000;
      const qadam = (v) => { if (!yur) return; if (t0) t += Math.min(60, v - t0); t0 = v; const u = (t / 9000) % 2, s = u > 1 ? 2 - u : u; qoy(s * s * (3 - 2 * s)); requestAnimationFrame(qadam); };
      new IntersectionObserver((X) => { const k = X[0].isIntersecting; if (k && !yur) { yur = true; t0 = 0; requestAnimationFrame(qadam); } else if (!k) yur = false; }, { threshold: .05 }).observe(yol.closest('section'));
    }
  }

  // tasdiqlash kartasi: ilovadagidek ikki tugma, bosilsa javobi chiqadi
  const S = D.querySelector('[data-soro]');
  if (S) {
    const j = S.querySelector('.so-j'), n = S.querySelector('.so-n'), a = S.closest('.arka');
    j.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return; const ha = b.dataset.q === 'ha';
      n.textContent = (ha ? 'Tasdiqlandi.' : 'Rad etildi.') + ' Xodimning ilovasida darhol koʻrinadi.';
      const q = D.createElement('button'); q.type = 'button'; q.textContent = 'Qaytarish'; q.addEventListener('click', () => { n.hidden = true; j.hidden = false; a.classList.remove('tasdiq'); j.querySelector('button').focus(); }); n.append(q);
      j.hidden = true; n.hidden = false; a.classList.toggle('tasdiq', ha); q.focus();
    });
  }
}
