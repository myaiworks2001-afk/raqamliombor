/* «Yuklab olish»: nusxalash tugmalari va telefon uchun QR kod (faqat sayt oʻz manzilida ochilganda, chunki kod oʻsha manzilga olib boradi). */
{
  const D = document, t = (uz, ru) => (D.documentElement.lang === 'ru' ? ru : uz);
  D.querySelectorAll('[data-host]').forEach((x) => { if (location.host === x.dataset.host) x.hidden = false; });
  D.addEventListener('click', async (e) => {
    const y = e.target.closest('.yuk-t[aria-disabled=true]');
    if (y) { e.preventDefault(); const i = D.getElementById('yoq-' + y.dataset.yuklash); i.classList.remove('urdi'); void i.offsetWidth; i.classList.add('urdi'); return; }
    const b = e.target.closest('[data-nusxa]'); if (!b) return;
    const k = b.dataset.nusxa, ok = await window.QONusxa(k === 'sahifa' ? location.href.split('#')[0] : D.getElementById(k).textContent.trim());
    b.dataset.asl = b.dataset.asl || b.textContent; b.textContent = ok ? t('Nusxalandi', 'Скопировано') : t('Nusxalab boʻlmadi', 'Не удалось скопировать');
    setTimeout(() => { b.textContent = b.dataset.asl; }, 2200);
  });
}
