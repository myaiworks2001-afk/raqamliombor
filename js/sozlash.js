/* sozlash.html: sozlama.json ni oʻqib, forma orqali oʻzgartirilgan matnini tayyorlaydi. */
{
  const $ = (id) => document.getElementById(id), xato = $('z-xato'); let S = null;
  const Y = { 'z-tg': 'aloqa.telegram', 'z-tel': 'aloqa.telefon', 'z-email': 'aloqa.email', 'z-oylik': 'narx.oylik', 'z-kun': 'narx.sinovKun', 'z-tax': 'narx.taxminiy', 'z-exe': 'yuklash.exe.havola', 'z-apk': 'yuklash.apk.havola' };
  const top = (o, y, v) => { const q = y.split('.'), k = q.pop(), t = q.reduce((a, x) => a[x], o); if (v !== undefined) t[k] = v; return t[k]; };
  function chiz() {
    if (!S) return; const X = [];
    for (const id in Y) {
      const e = $(id); let v = e.type === 'checkbox' ? e.checked : e.type === 'number' ? Math.max(0, Number(e.value) || 0) : e.value.trim();
      if (id === 'z-tg') { v = v.replace(/^https?:\/\/t\.me\/|^@/, ''); if (v && !/^[A-Za-z]\w{3,31}$/.test(v)) X.push('Telegram nomida faqat lotin harfi, raqam va pastki chiziq boʻladi.'); }
      if (id === 'z-tel' && v && v.replace(/\D/g, '').length < 9) X.push('Telefon raqami toʻliq emas.');
      if (/havola$/.test(Y[id]) && v && !/^https:\/\//.test(v)) X.push('Yuklash havolasi https:// bilan boshlanishi kerak.');
      top(S, Y[id], v);
    }
    S.yangilangan = new Date(Date.now() + 5 * 36e5).toISOString().slice(0, 10);
    $('z-matn').textContent = JSON.stringify(S, null, 2) + '\n'; xato.textContent = X.join(' '); xato.className = X.length ? 'xato' : ''; $('z-nusxa').disabled = X.length > 0;
  }
  fetch('sozlama.json', { cache: 'no-store' }).then((r) => r.json()).then((s) => {
    S = s; for (const id in Y) { const e = $(id), v = top(S, Y[id]); if (e.type === 'checkbox') e.checked = !!v; else e.value = v; } chiz();
  }).catch(() => { xato.className = 'xato'; xato.textContent = 'sozlama.json oʻqilmadi. Sahifani yangilang.'; });
  $('soz').addEventListener('input', chiz); $('soz').addEventListener('submit', (e) => e.preventDefault());
  $('z-nusxa').addEventListener('click', async () => { const ok = await window.QONusxa($('z-matn').textContent); xato.textContent = ok ? 'Nusxalandi. Endi GitHub da ochib, qoʻying.' : 'Nusxalab boʻlmadi: matnni belgilab, Ctrl+C ni bosing.'; });
}
