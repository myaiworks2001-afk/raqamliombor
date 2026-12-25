/* «Narxlar»: «Daftar ham tekin emas» hisobi. Hammasi brauzerda, hech narsa yuborilmaydi. */
{
  const D = document, RU = D.documentElement.lang === 'ru', t = (uz, ru) => (RU ? ru : uz), $ = (id) => D.getElementById(id);
  const son = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'), kasr = (x) => (x >= 10 ? String(Math.round(x)) : x.toFixed(1).replace('.', ',').replace(',0', ''));
  const n = $('d-n'), s = $('d-s'); let oylik = Number($('daftar').querySelector('[data-soz="narx.oylik"]').textContent.replace(/\D/g, ''));
  function hisob() {
    for (const x of [n, s]) x.style.setProperty('--p', (x.value - x.min) / (x.max - x.min) * 100 + '%');
    const j = Math.round(n.value * s.value * 52 / 12 / 1000) * 1000, k = j / oylik;
    $('d-n-o').textContent = n.value; $('d-s-o').textContent = son(s.value); $('d-j').textContent = son(j);
    $('d-x').textContent = !j ? t('Hammasi yozilyapti ekan, barakalla! Daftaringiz yaxshi ishlayapti.', 'Всё записано, отлично! Ваша тетрадь справляется.')
      : k < 1 ? t('Bu dastur narxidan kam. Hozircha daftar ham yetadi.', 'Это меньше цены программы. Пока хватит и тетради.')
      : k < 1.1 ? t('Dastur narxi bilan deyarli teng.', 'Почти столько же, сколько стоит программа.')
      : t('Yoʻqotish dastur narxidan ' + kasr(k) + ' baravar koʻp.', 'Потери в ' + kasr(k) + ' раза больше цены программы.').replace(/(\d+) раза/, (m, a) => (/,/.test(kasr(k)) || /[234]$/.test(a) && !/1[234]$/.test(a) ? a + ' раза' : a + ' раз'));
  }
  n.addEventListener('input', hisob); s.addEventListener('input', hisob); hisob();
  window.QOSozlama.then((S) => { if (S && S.narx && S.narx.oylik) { oylik = S.narx.oylik; $('kuniga').textContent = son(oylik / 30); hisob(); } });
}
