/* «Investorga»: obuna hisobi. Doʻkonlar soni surgichda, narx sozlama.json dan. */
{
  const D = document, RU = D.documentElement.lang === 'ru', t = (uz, ru) => (RU ? ru : uz), $ = (id) => D.getElementById(id);
  const N = [20, 100, 300, 500, 1000, 2000, 3000, 5000, 10000], KORXONA = 92434, s = $('o-n'); let oylik = 99000;
  const son = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'), v = (x, k) => x.toFixed(k).replace('.', ',').replace(/,0+$/, '');
  function hisob() {
    const n = N[s.value], j = n * oylik * 12, f = n / KORXONA * 100;
    s.style.setProperty('--p', s.value / (N.length - 1) * 100 + '%'); s.setAttribute('aria-valuetext', son(n));
    $('o-n-o').textContent = son(n); $('o-j').textContent = j >= 1e9 ? v(j / 1e9, j >= 1e10 ? 1 : 2) + t(' mlrd', ' млрд') : v(j / 1e6, 0) + t(' mln', ' млн');
    const u = v(f, f < 1 ? 2 : 1); $('o-u').textContent = t('Chakana savdo korxonalarining ' + u + '% i', u + '% предприятий розничной торговли');
  }
  s.addEventListener('input', hisob); hisob();
  window.QOSozlama.then((S) => { if (S && S.narx && S.narx.oylik) { oylik = S.narx.oylik; hisob(); } });
}
