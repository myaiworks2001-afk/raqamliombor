/* 3-variant bosh sahifasi: darvoza koʻringanda pardasi koʻtariladi */
{
  const D = document, L = [...D.querySelectorAll('.darvoza')];
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    D.documentElement.classList.add('jonli');
    const io = new IntersectionObserver((X) => X.forEach((x) => { if (!x.isIntersecting) return; io.unobserve(x.target); setTimeout(() => x.target.classList.add('ochiq'), innerWidth > 900 ? (L.indexOf(x.target) % 3) * 260 : 120); }), { threshold: .45 });
    L.forEach((x) => io.observe(x));
  }
}
