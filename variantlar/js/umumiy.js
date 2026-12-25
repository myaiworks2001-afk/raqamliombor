/* Hamma variantga umumiy: menyu, almashtirgich, koʻringanda jonlanish, nusxa olish */
{
  const D = document, jim = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // almashtirgich: yashirilsa, shu tashrifda qaytib chiqmaydi
  const A = D.querySelector('.almash'); let yopiq = false; try { yopiq = sessionStorage.getItem('almash') === 'yoq'; } catch (e) { yopiq = false; }
  if (A) { if (yopiq) A.hidden = true; A.querySelector('[data-yop]').addEventListener('click', () => { A.hidden = true; try { sessionStorage.setItem('almash', 'yoq'); } catch (e) { return; } }); }
  // menyu
  const O = D.querySelector('[data-menyu]'), M = O && D.getElementById(O.getAttribute('aria-controls'));
  if (O) {
    const qoy = (h) => { O.setAttribute('aria-expanded', String(h)); M.hidden = !h; D.body.classList.toggle('menyu-ochiq', h); };
    O.addEventListener('click', () => qoy(O.getAttribute('aria-expanded') !== 'true'));
    M.addEventListener('click', (e) => { if (e.target.closest('a')) qoy(false); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && O.getAttribute('aria-expanded') === 'true') { qoy(false); O.focus(); } });
  }
  // til oynachasi tashqariga bosilganda yopiladi
  D.addEventListener('click', (e) => D.querySelectorAll('details.til[open]').forEach((d) => { if (!d.contains(e.target)) d.open = false; }));
  // tepa menyu foni
  const T = D.querySelector('[data-tepa]');
  if (T) { const f = () => T.classList.toggle('pastda', scrollY > 40); addEventListener('scroll', f, { passive: true }); f(); }
  // koʻringanda jonlanadiganlar: skript ishlamasa ham hammasi koʻrinib turadi
  const K = [...D.querySelectorAll('[data-kel]')];
  if (K.length && !jim && 'IntersectionObserver' in window) {
    D.documentElement.classList.add('jonli');
    const io = new IntersectionObserver((L) => L.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('keldi'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    K.forEach((x) => io.observe(x));
  } else K.forEach((x) => x.classList.add('keldi'));
  // nusxa
  D.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-nusxa]'); if (!b) return; const x = D.getElementById(b.dataset.nusxa); if (!x) return;
    let ok = false; try { await navigator.clipboard.writeText(x.textContent.trim()); ok = true; } catch (z) { const r = D.createRange(); r.selectNodeContents(x); const s = getSelection(); s.removeAllRanges(); s.addRange(r); try { ok = D.execCommand('copy'); } catch (q) { ok = false; } }
    const eski = b.textContent; b.textContent = ok ? 'Nusxalandi' : 'Belgilandi'; setTimeout(() => { b.textContent = eski; }, 1600);
  });
  // yuklash tugmasi: havola hali yoʻq boʻlsa, izohga olib boradi
  D.addEventListener('click', (e) => { const a = e.target.closest('a[aria-disabled="true"]'); if (!a) return; const z = D.querySelector(a.getAttribute('href')); if (z) { e.preventDefault(); z.scrollIntoView({ block: 'center', behavior: jim ? 'auto' : 'smooth' }); z.classList.add('korsat'); setTimeout(() => z.classList.remove('korsat'), 1600); } });
}
