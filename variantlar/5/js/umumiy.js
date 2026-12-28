/* Hamma sahifada: menyu, tepadagi soat va sozlama.json dagi oʻzgaruvchan maʼlumot (aloqa, narx, versiya, yuklash havolalari). */
{
  const D = document, K = D.documentElement, RU = K.lang === 'ru', ildiz = K.dataset.ildiz || '';
  const och = D.getElementById('ochgich'), yon = D.getElementById('yon');
  och.addEventListener('click', () => { yon.hidden = !yon.hidden; och.setAttribute('aria-expanded', String(!yon.hidden)); });
  yon.addEventListener('click', (e) => { if (e.target.closest('a')) { yon.hidden = true; och.setAttribute('aria-expanded', 'false'); } });

  const soat = D.getElementById('soat');
  if (soat && 'IntersectionObserver' in window) {
    const kuzat = new IntersectionObserver((L) => { for (const x of L) if (x.isIntersecting) soat.textContent = x.target.dataset.soat; }, { rootMargin: '-40% 0px -55%' });
    D.querySelectorAll('[data-soat]').forEach((x) => kuzat.observe(x));
  }

  const el = (tag, matn, href) => { const x = D.createElement(tag); if (matn) x.textContent = matn; if (href) x.href = href; return x; };
  function aloqa(A) {
    const q = [];
    if (A.telegram) q.push(['Telegram: @' + A.telegram, 'https://t.me/' + encodeURIComponent(A.telegram)]);
    if (A.telefon) q.push([A.telefon, 'tel:' + A.telefon.replace(/[^\d+]/g, '')]);
    if (A.email) q.push([A.email, 'mailto:' + A.email]);
    if (!q.length) return;
    D.querySelectorAll('[data-aloqa]').forEach((j) => { j.replaceChildren(...q.map(([m, h]) => { const p = el('p'); p.append(el('a', m, h)); return p; })); });
  }
  const son = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  const top = (o, y) => y.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  function qoy(S) {
    const toza = (v) => String(v || '').trim().replace(/^@|^https?:\/\/t\.me\//, '');
    S.aloqa = S.aloqa || {}; S.aloqa.telegram = toza(S.aloqa.telegram);
    aloqa(S.aloqa);
    D.querySelectorAll('[data-soz]').forEach((x) => { const v = top(S, x.dataset.soz); if (v !== undefined && v !== '') x.textContent = typeof v === 'number' ? son(v) : v; });
    D.querySelectorAll('[data-yuklash]').forEach((x) => {
      const f = top(S, 'yuklash.' + x.dataset.yuklash) || {}, bitta = /^https:\/\//.test(f.havola || ''), qism = !bitta && Array.isArray(f.qismlar) && f.qismlar.length > 0;
      if (!bitta && !qism) return;
      const asl = String(S.manzil || '').replace(/\/+$/, '');
      if (bitta) { x.href = f.havola; delete x.dataset.qism; }
      // boʻlaklar faqat saytning oʻz manzilida yigʻiladi (js/yuklash.js); boshqa joydagi nusxada tugma asl saytga olib boradi
      else if (asl && new URL(asl + '/').origin === location.origin) x.dataset.qism = '1';
      else if (asl) { x.href = asl + '/yuklash.html#' + (x.dataset.yuklash === 'exe' ? 'kompyuter' : 'telefon'); x.target = '_blank'; x.rel = 'noopener'; delete x.dataset.qism; }
      else return;
      x.removeAttribute('aria-disabled'); const y = D.getElementById('yoq-' + x.dataset.yuklash); if (y) y.hidden = true;
    });
    return S;
  }
  window.QOSozlama = fetch(ildiz + 'sozlama.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).then((S) => (S ? qoy(S) : null)).catch(() => null);

  // matnni nusxalash: brauzer rad etsa, false
  window.QONusxa = async (matn) => {
    try { await navigator.clipboard.writeText(matn); return true; } catch (e) {
      const x = D.createElement('textarea'); x.value = matn; x.style.cssText = 'position:fixed;opacity:0'; D.body.append(x); x.select();
      let ok = false; try { ok = D.execCommand('copy'); } catch (z) { ok = false; } x.remove(); return ok;
    }
  };
}
