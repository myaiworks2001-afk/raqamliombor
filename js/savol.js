/* «Savollar»: yozilgan soʻzga mos savollarni qoldiradi, havoladan (#pilot) kelganda birinchi savolni ochadi. */
{
  const D = document, t = (uz, ru) => (D.documentElement.lang === 'ru' ? ru : uz);
  const inp = D.getElementById('s-izla'), son = D.getElementById('s-n'), G = [...D.querySelectorAll('.savol-guruh')], bob = D.getElementById('boblar');
  const norm = (s) => s.toLowerCase().replace(/[ʻʼ'‘’`]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const mos = (s, m) => (' ' + m).includes(' ' + s) || (s.length > 3 && m.includes(s));
  inp.addEventListener('input', () => {
    const S = norm(inp.value).split(' ').filter((s) => s.length > 1); let n = 0, bir = null, soz = null;
    G.forEach((g) => {
      let bor = 0, bosh = 0;
      g.querySelectorAll('details').forEach((d) => {
        const h = S.every((s) => mos(s, d.dataset.q)), y = h && S.length > 0 && S.every((s) => mos(s, norm(d.querySelector('summary').textContent)));
        d.hidden = !h; d.open = false; d.style.order = y ? -1 : 0;
        if (h) { bor++; bir = bir || d; } if (y) { bosh = 1; soz = soz || d; }
      });
      g.hidden = !bor; g.style.order = bosh ? -1 : 0; n += bor;
    });
    if (S.length && (soz || bir)) (soz || bir).open = true;
    bob.hidden = !!S.length;
    son.textContent = !S.length ? '' : n ? t(n + ' ta javob', 'найдено: ' + n) : t('Topilmadi. Boshqa soʻz bilan yozib koʻring.', 'Не нашлось. Попробуйте другое слово.');
  });
  const och = () => { const g = location.hash.length > 1 && D.getElementById(location.hash.slice(1)); if (g && g.matches('.savol-guruh')) g.querySelector('details').open = true; };
  addEventListener('hashchange', och); och();
}
