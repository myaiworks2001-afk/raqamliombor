/* «Yuklab olish»: nusxalash tugmalari, telefon uchun QR kod (faqat sayt oʻz manzilida ochilganda, chunki kod oʻsha manzilga olib boradi) va boʻlaklarda turgan faylni yuklab olish. */
{
  const D = document, t = (uz, ru) => (D.documentElement.lang === 'ru' ? ru : uz);
  D.querySelectorAll('[data-host]').forEach((x) => { if (location.host === x.dataset.host) x.hidden = false; });

  // ---- Boʻlaklarda turgan faylni yuklab olish. GitHub bitta faylni 100 MiB gacha oladi, oʻrnatuvchi undan katta boʻlsa yuklash/ papkasida
  // boʻlaklarda turadi (sozlama.json › yuklash.<tur>.qismlar: ["nom|hajm|sha256", …]). Boʻlaklar ketma-ket olinadi, har biri hajmi va barmoq izi
  // bilan tekshiriladi, soʻng brauzer ularni bitta fayl qilib saqlaydi. Uzilsa, olingan boʻlaklar turadi va «Davom ettirish» qolganini oladi.
  const ISH = {}; // tur → { bolak: [Blob], yuryapti, nazorat, url }
  const kut = (ms) => new Promise((r) => setTimeout(r, ms));
  const mb = (n) => Math.round(n / 1e6);
  const oniks = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  function chiz(tur, foiz, matn, tugma, xato) {
    const H = D.getElementById('holat-' + tur); if (!H) return;
    if (!H.firstChild) H.innerHTML = '<span class="yuk-chiziq"><i></i></span><span class="yuk-matn"></span> <button type="button" data-yuk-ish hidden></button><span class="kozdan" role="status"></span>';
    const [chiziq, yozuv, tg, ovoz] = H.children; H.hidden = false; H.classList.toggle('xato', !!xato);
    chiziq.firstChild.style.width = foiz + '%'; yozuv.textContent = matn;
    tg.hidden = !tugma; if (tugma) { tg.textContent = tugma[1]; tg.dataset.yukIsh = tugma[0]; tg.dataset.tur = tur; }
    const chorak = xato || tugma && tugma[0] === 'saqla' ? matn : t('Yuklandi: ', 'Загружено: ') + Math.floor(foiz / 25) * 25 + '%'; if (ovoz.textContent !== chorak) ovoz.textContent = chorak; // ekran oʻquvchisiga har chorakda bir marta
  }
  function saqla(tur, nom) { const a = D.createElement('a'); a.href = ISH[tur].url; a.download = nom; D.body.append(a); a.click(); a.remove(); }
  async function yigib(tur) {
    const S = await window.QOSozlama, f = S && S.yuklash && S.yuklash[tur], Q = f && Array.isArray(f.qismlar) ? f.qismlar.map((q) => { const [nom, hajm, iz] = String(q).split('|'); return [nom, Number(hajm), iz]; }) : [];
    if (!Q.length || Q.some(([nom, hajm, iz]) => !/^[\w.-]+$/.test(nom) || !(hajm > 0) || !/^[0-9a-f]{64}$/.test(iz))) return;
    const st = ISH[tur] = ISH[tur] || { bolak: [] }; if (st.yuryapti) return;
    if (st.url) { saqla(tur, f.nom); return; }
    const asos = String(S.manzil).replace(/\/+$/, '') + '/yuklash/', jami = Q.reduce((a, q) => a + q[1], 0), bor = () => st.bolak.reduce((a, b) => a + b.size, 0);
    const holat = (n) => chiz(tur, Math.min(99, Math.floor(n / jami * 100)), t(`Yuklanmoqda: ${Math.floor(n / jami * 100)}% (${mb(n)} / ${mb(jami)} MB). Sahifani yopmang.`, `Загрузка: ${Math.floor(n / jami * 100)}% (${mb(n)} из ${mb(jami)} МБ). Не закрывайте страницу.`), ['bekor', t('Bekor qilish', 'Отменить')]);
    st.yuryapti = true; st.nazorat = new AbortController(); holat(bor());
    try {
      for (let i = st.bolak.length; i < Q.length; i++) {
        const [nom, hajm, iz] = Q[i];
        for (let urinish = 1; ; urinish++) {
          try {
            const r = await fetch(asos + nom, { signal: st.nazorat.signal }); if (!r.ok) throw Error('HTTP ' + r.status);
            const oqi = r.body.getReader(), B = [], avval = bor(); let n = 0, chizildi = 0;
            for (;;) { const { done, value } = await oqi.read(); if (done) break; B.push(value); n += value.length; if (Date.now() - chizildi > 200) { chizildi = Date.now(); holat(avval + n); } }
            const b = new Blob(B); if (b.size !== hajm) throw Error('hajm ' + b.size);
            if (window.crypto && crypto.subtle && oniks(await crypto.subtle.digest('SHA-256', await b.arrayBuffer())) !== iz) throw Error('barmoq izi');
            st.bolak.push(b); holat(bor()); break;
          } catch (x) { if (st.nazorat.signal.aborted || urinish >= 3) throw x; await kut(1500 * urinish); }
        }
      }
      st.url = URL.createObjectURL(new Blob(st.bolak, { type: 'application/octet-stream' })); st.bolak = [];
      saqla(tur, f.nom);
      chiz(tur, 100, t(`Tayyor. ${f.nom} brauzerning yuklanmalar papkasiga saqlandi.`, `Готово. ${f.nom} сохранён в папку загрузок браузера.`), ['saqla', t('Yana saqlash', 'Сохранить ещё раз')]);
    } catch (x) {
      const n = bor(), foiz = Math.floor(n / jami * 100);
      if (st.nazorat.signal.aborted) chiz(tur, foiz, t(`Toʻxtatildi: ${foiz}% olingan.`, `Остановлено: загружено ${foiz}%.`), ['davom', t('Davom ettirish', 'Продолжить')]);
      else chiz(tur, foiz, t('Yuklash uzildi. Internetni tekshirib, davom ettiring: olingan qismi saqlanib turibdi.', 'Загрузка прервалась. Проверьте интернет и продолжите: загруженная часть сохранена.'), ['davom', t('Davom ettirish', 'Продолжить')], true);
    } finally { st.yuryapti = false; }
  }
  window.addEventListener('beforeunload', (e) => { if (Object.values(ISH).some((s) => s.yuryapti)) { e.preventDefault(); e.returnValue = ''; } });

  D.addEventListener('click', async (e) => {
    const y = e.target.closest('.yuk-t[aria-disabled=true]');
    if (y) { e.preventDefault(); const i = D.getElementById('yoq-' + y.dataset.yuklash); i.classList.remove('urdi'); void i.offsetWidth; i.classList.add('urdi'); return; }
    const q = e.target.closest('.yuk-t[data-qism]'); if (q) { e.preventDefault(); yigib(q.dataset.yuklash); return; }
    const ish = e.target.closest('[data-yuk-ish]');
    if (ish) { const st = ISH[ish.dataset.tur]; if (ish.dataset.yukIsh === 'bekor') { if (st && st.nazorat) st.nazorat.abort(); } else yigib(ish.dataset.tur); return; }
    const b = e.target.closest('[data-nusxa]'); if (!b) return;
    const k = b.dataset.nusxa, ok = await window.QONusxa(k === 'sahifa' ? location.href.split('#')[0] : D.getElementById(k).textContent.trim());
    b.dataset.asl = b.dataset.asl || b.textContent; b.textContent = ok ? t('Nusxalandi', 'Скопировано') : t('Nusxalab boʻlmadi', 'Не удалось скопировать');
    setTimeout(() => { b.textContent = b.dataset.asl; }, 2200);
  });
}
