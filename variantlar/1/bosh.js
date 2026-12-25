/* 1-variant bosh sahifasi: toʻrt slayd, xonalar yonishi, ekranlar koʻchasi */
{
  const D = document, S = D.querySelector('.bosh'), jim = matchMedia('(prefers-reduced-motion: reduce)').matches; let hozir = 0;
  D.documentElement.classList.add('jonli');
  const yukla = (x) => { if (x.dataset.src) { x.src = x.dataset.src; delete x.dataset.src; } };
  addEventListener('load', () => setTimeout(() => S.querySelectorAll('img[data-src]').forEach(yukla), 900));
  function tanla(i) {
    hozir = (i + 4) % 4;
    S.querySelectorAll('.soz').forEach((x, k) => { x.classList.toggle('bor', k === hozir); if (k === hozir) x.removeAttribute('aria-hidden'); else x.setAttribute('aria-hidden', 'true'); });
    S.querySelectorAll('[data-sl]').forEach((b, k) => b.setAttribute('aria-pressed', String(k === hozir)));
    S.querySelectorAll('.ek,.jihoz .tl>.q').forEach((q) => [...q.children].forEach((x, k) => { if (k === hozir) yukla(x); x.classList.toggle('bor', k === hozir); x.alt = k === hozir ? x.dataset.alt : ''; }));
    S.querySelector('.hz').textContent = '0' + (hozir + 1); S.querySelector('.suruv u').style.marginLeft = hozir * 25 + '%';
  }
  S.addEventListener('click', (e) => { const b = e.target.closest('[data-sl],[data-yon]'); if (b) tanla(b.dataset.sl ? +b.dataset.sl : hozir + +b.dataset.yon); });
  // binoning kesimi: oʻqilayotgan qavatning xonasi yonadi, telefonda kamera unga yaqinlashadi
  const K = D.querySelector('.kesim'), Q = [...D.querySelectorAll('.qavat')], MARKAZ = { kassa: [690, 470], ombor: [330, 460], taminot: [1010, 470], idora: [690, 270], telefon: [1210, 300] };
  function yoq(k) {
    Q.forEach((q) => q.classList.toggle('yoniq', q.dataset.qavat === k)); K.querySelectorAll('.xona').forEach((x) => x.classList.toggle('yoniq', x.dataset.x === k));
    if (innerWidth <= 860) { const w = K.clientWidth, s = w / 1400, z = 1.750, [x, y] = MARKAZ[k], c = (v, a) => Math.max(a, Math.min(0, v)); K.style.transform = `translate(${c(w / 2 - x * s * z, w - w * z)}px,${c(w * .229 - y * s * z, w * .457 * (1 - z))}px) scale(${z})`; } else K.style.transform = '';
  }
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver((L) => L.forEach((x) => x.isIntersecting && yoq(x.target.dataset.qavat)), { rootMargin: '-52% 0px -46% 0px' }); Q.forEach((q) => io.observe(q)); yoq('kassa'); addEventListener('resize', () => { const q = Q.find((x) => x.classList.contains('yoniq')); if (q) yoq(q.dataset.qavat); }); }
  // koʻcha
  const R = D.querySelector('.qator');
  D.querySelectorAll('[data-kocha]').forEach((b) => b.addEventListener('click', () => R.scrollBy({ left: b.dataset.kocha * innerWidth * .6, behavior: jim ? 'auto' : 'smooth' })));
}
