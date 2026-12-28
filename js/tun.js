/* «Tungi ombor» uslubi: tepa menyu holati, telefon menyusi, kassa pardasi va darvozalar. Mazmun va hisob-kitobga tegmaydi (ular umumiy.js, bosh.js va boshqalarda). */
{
  const D = document, K = D.documentElement, tepa = D.querySelector('.tepa');
  K.classList.add('jonli');
  // tepa: plakat ustida shaffof, pastga tushganda toʻq va laym chiziqli
  const holat = () => tepa.classList.toggle('pastda', scrollY > 40);
  addEventListener('scroll', holat, { passive: true }); holat();

  // telefon menyusi butun ekranni oladi: ochiq turganda sahifa aylanmaydi (ochish-yopishni umumiy.js qiladi)
  const och = D.getElementById('ochgich'), yon = D.getElementById('yon');
  const menyu = () => K.classList.toggle('menyu-ochiq', !yon.hidden);
  och.addEventListener('click', menyu); yon.addEventListener('click', () => setTimeout(menyu));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !yon.hidden) { yon.hidden = true; och.setAttribute('aria-expanded', 'false'); menyu(); och.focus(); } });
  addEventListener('resize', () => { if (innerWidth > 1120 && !yon.hidden) { yon.hidden = true; och.setAttribute('aria-expanded', 'false'); menyu(); } });

  // kassa pardasi va darvozalar: koʻringanda koʻtariladi. Harakat oʻchirilgan boʻlsa yoki brauzer eski boʻlsa, hammasi ochiq turadi.
  const L = [...D.querySelectorAll('.darvoza')], dokon = D.querySelector('.dokon');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    K.classList.add('pardali');
    const io = new IntersectionObserver((X) => X.forEach((x) => { if (!x.isIntersecting) return; io.unobserve(x.target); setTimeout(() => x.target.classList.add('ochiq'), innerWidth > 900 ? (L.indexOf(x.target) % 3) * 260 : 120); }), { threshold: .45 });
    L.forEach((x) => io.observe(x));
    if (dokon) { const d = new IntersectionObserver((X) => { if (X.some((x) => x.isIntersecting)) { d.disconnect(); setTimeout(() => dokon.classList.add('ochiq'), 200); } }, { rootMargin: '0px 0px -28% 0px' }); d.observe(dokon); }
  }
}
