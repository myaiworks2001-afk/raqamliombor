/* sozlash.html: aloqa, narx va sahifalarda oʻzgartirilgan yozuvlarni bitta faylga (tahrir.json) yigʻadi. Oʻzi hech narsa saqlamaydi:
   saqlanmagan oʻzgarishlar shu brauzerda turadi (localStorage, js/umumiy.js dagi QOTahrir), egasi tayyor matnni GitHub dagi tahrir.json ga qoʻyadi.
   Sahifa jonli faylni oʻzi tekshirib turadi: oʻzgarishlar unda koʻringach «Saqlandi» deb yozadi. */
{
  const D = document, $ = (id) => D.getElementById(id), Q = window.QOTahrir, TA = Q.TA;
  const Y = { 'z-tg': 'aloqa.telegram', 'z-tel': 'aloqa.telefon', 'z-email': 'aloqa.email', 'z-oylik': 'narx.oylik', 'z-kun': 'narx.sinovKun', 'z-tax': 'narx.taxminiy' };
  const NOM = { 'aloqa.telegram': 'Telegram', 'aloqa.telefon': 'Telefon', 'aloqa.email': 'Email', 'narx.oylik': 'Oylik narx, soʻm', 'narx.sinovKun': 'Bepul sinov, kun', 'narx.taxminiy': '«Taxminiy» belgisi' };
  const SAHIFA = { '*': 'Menyu va sahifa osti', index: 'Bosh sahifa', organish: 'Oʻrganish', yuklash: 'Yuklab olish', narxlar: 'Narxlar', savollar: 'Savollar', investorlarga: 'Investorga', 404: '«Sahifa yoʻq» sahifasi' };
  const holat = $('z-holat'), xato = $('z-xato'), royxat = $('z-royxat'), nusxa = $('z-nusxa');
  const el = (teg, matn) => { const x = D.createElement(teg); if (matn !== undefined) x.textContent = matn; return x; };
  const xotira = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { /* yopiq rejim */ } return null; };
  const ol = (f) => fetch(f + '?_=' + Date.now(), { cache: 'no-store' }).then((r) => (r.ok ? r.text() : '')).catch(() => null);
  const qiymat = (v) => (v === true ? 'ha' : v === false ? 'yoʻq' : v === '' || v === undefined ? 'boʻsh' : typeof v === 'number' ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(v));
  let S = null, T = null, xom = null, buzuq = false, saqlandi = false, X = [], yozildi = '';

  const asos = () => TA.sozAsos(S, T);
  const jonliQ = (A0, k) => { const q = k.split('.'), j = A0[q[0]][q[1]]; return TA.SOZ[k] === 'b' ? !!j : TA.SOZ[k] === 's' ? j || '' : j; };
  const matn = () => TA.matn(TA.qosh(T, Q.kutmoqda(), asos(), new Date().toISOString()));

  function qator(joy, eski, yangi, tugma, ish) {
    const li = el('li'), q = el('div'), b = el('button', tugma); b.type = 'button'; b.addEventListener('click', ish);
    q.append(el('small', joy), el('del', eski), ' ', el('ins', yangi)); li.append(q, b); royxat.append(li);
  }
  // hamma narsani qayta chizadi; saqlanmagan oʻzgarishlar sonini qaytaradi
  function chiz(maydonlarga) {
    if (!S) return 0;
    const A0 = asos(); let K = Q.kutmoqda(); const oldin = TA.soni(K);
    K = TA.toza(T, K, A0); if (TA.soni(K) !== oldin) Q.saqla(K);   // jonli faylga tushgani endi «saqlanmagan» emas
    const n = TA.soni(K), jonli = new Map(((T && T.almashtirish) || []).map((e) => [TA.toliq(e), e])), kut = new Set(K.oz.map(TA.toliq));
    if (maydonlarga) for (const id in Y) { const e = $(id), k = Y[id], v = k in K.soz ? K.soz[k] : jonliQ(A0, k); if (e === D.activeElement) continue; if (e.type === 'checkbox') e.checked = !!v; else e.value = v === undefined ? '' : v; }
    royxat.replaceChildren();
    const joy = (e) => (SAHIFA[e.sahifa] || e.sahifa) + ', ' + (e.til === 'ru' ? 'ruscha' : 'oʻzbekcha');
    const bekor = (ish) => () => { const K2 = Q.kutmoqda(); ish(K2); Q.saqla(K2); saqlandi = false; chiz(true); };
    for (const e of K.oz) { const j = jonli.get(TA.toliq(e)); qator(joy(e) + ' · saqlanmagan', j ? j.yangi : e.eski, e.eski === e.yangi ? e.eski + ' (asl yozuv qaytadi)' : e.yangi, 'Bekor qilish', bekor((K2) => { K2.oz = K2.oz.filter((x) => TA.toliq(x) !== TA.toliq(e)); })); }
    for (const k in K.soz) qator(NOM[k] + ' · saqlanmagan', qiymat(jonliQ(A0, k)), qiymat(K.soz[k]), 'Bekor qilish', bekor((K2) => { delete K2.soz[k]; }));
    for (const e of (T && T.almashtirish) || []) if (!kut.has(TA.toliq(e))) qator(joy(e) + ' · saytda', e.eski, e.yangi, 'Olib tashlash', bekor((K2) => { K2.oz.push({ til: e.til, sahifa: e.sahifa, eski: e.eski, yangi: e.eski }); }));
    $('z-matn').textContent = matn();
    holat.className = buzuq ? 'xato' : !n && saqlandi ? 'yaxshi' : '';
    holat.textContent = (buzuq ? 'GitHub dagi tahrir.json fayli buzilgan: oʻqib boʻlmadi. Pastdagi uch qadamni qaytadan bajaring, fayl tuzaladi.'
      : n ? `Saqlanmagan: ${n} ta oʻzgarish. Pastdagi uch qadam bilan saqlang.` : saqlandi ? 'Saqlandi. Oʻzgarishlar saytda.' : 'Saqlanmagan oʻzgarish yoʻq. Sayt shu holatda.')
      + (T && T.tiklandi && !buzuq ? ' Fayl ichida ortiqcha yozuv qolgan, lekin oʻqildi: keyingi safar eski yozuvni toʻliq oʻchirib, keyin qoʻying.' : '');
    xato.textContent = X.length ? X.join(' ') : yozildi; xato.className = X.length ? 'xato' : '';
    nusxa.disabled = X.length > 0;
    return n;
  }
  // forma oʻzgardi: jonli fayldan farq qiladigan maydonlar «saqlanmagan» ga yoziladi
  function maydon() {
    const A0 = asos(), K = Q.kutmoqda(); X = []; yozildi = ''; saqlandi = false;
    for (const id in Y) {
      const e = $(id), k = Y[id]; let v;
      if (e.type === 'checkbox') v = e.checked;
      else if (e.type === 'number') { if (e.value.trim() === '' || !(Number(e.value) >= 0)) { X.push(NOM[k] + ': raqam yozing.'); continue; } v = Math.round(Number(e.value)); }
      else v = e.value.trim();
      if (id === 'z-tg') { v = v.replace(/^https?:\/\/t\.me\/|^@/, ''); if (v && !/^[A-Za-z]\w{3,31}$/.test(v)) X.push('Telegram nomida faqat lotin harfi, raqam va pastki chiziq boʻladi.'); }
      if (id === 'z-tel' && v && v.replace(/\D/g, '').length < 9) X.push('Telefon raqami toʻliq emas.');
      if (id === 'z-email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) X.push('Email manzili notoʻgʻri yozilgan.');
      if (v === jonliQ(A0, k)) delete K.soz[k]; else K.soz[k] = v;
    }
    Q.saqla(K); chiz(false);
  }
  // jonli fayl matnini qabul qiladi; saqlanmagan oʻzgarishlar unda koʻrinsa, «Saqlandi»
  function qabul(t) {
    xom = t; const oldin = TA.soni(Q.kutmoqda()), P = TA.oqi(t); buzuq = !P && !!t.trim();
    if (P) { T = P; xotira('qo-tahrir-zaxira', TA.matn(P)); }
    else T = buzuq ? TA.oqi(xotira('qo-tahrir-zaxira') || '') : null;   // buzilgan boʻlsa, shu brauzerdagi oxirgi yaxshi nusxa asos boʻladi
    let n = chiz(true); if (oldin && !n && !buzuq) { saqlandi = true; yozildi = ''; n = chiz(true); }
    return n;
  }
  // jonli faylni qayta oʻqiydi (oʻzgargan boʻlsa qabul qiladi). false: tarmoq javob bermadi
  async function yangila() { const t = await ol('tahrir.json'); if (t === null || !S) return false; if (t !== xom) qabul(t); return true; }
  let kuzat = 0, kuzatOxir = 0;
  function kuzatBoshla() {
    kuzatOxir = Date.now() + 20 * 60e3; if (kuzat) return;
    kuzat = setInterval(() => { if (Date.now() > kuzatOxir || (!TA.soni(Q.kutmoqda()) && !buzuq)) { clearInterval(kuzat); kuzat = 0; } else if (D.visibilityState === 'visible') yangila(); }, 12000);
  }

  Promise.all([ol('sozlama.json'), ol('tahrir.json')]).then(([s, t]) => {
    try { S = s ? JSON.parse(s) : null; } catch (e) { S = null; }
    if (!S) { holat.className = 'xato'; holat.textContent = 'sozlama.json oʻqilmadi. Sahifani yangilang.'; return; }
    if (qabul(t || '') || buzuq) kuzatBoshla();
  });
  $('soz').addEventListener('input', maydon); $('soz').addEventListener('submit', (e) => e.preventDefault());
  nusxa.addEventListener('click', async () => {
    const m = matn(); $('z-matn').textContent = m; const ok = await window.QONusxa(m);
    yozildi = ok ? 'Nusxalandi. Endi «GitHub da ochish» ni bosing.' : 'Nusxalab boʻlmadi: pastdagi «Tayyor matnni koʻrish» ni ochib, matnni belgilab nusxalang.';
    if (!ok) D.querySelector('.soz-matn').open = true; xato.textContent = yozildi; xato.className = ''; kuzatBoshla();
  });
  if ($('z-git')) $('z-git').addEventListener('click', () => { if (!X.length) { yozildi = 'GitHub da matnni qoʻyib, «Commit changes» ni bosgach bir-ikki daqiqa kuting: bu sahifa oʻzi tekshirib turadi.'; xato.textContent = yozildi; xato.className = ''; } kuzatBoshla(); });
  D.addEventListener('visibilitychange', () => { if (D.visibilityState === 'visible') yangila(); });
  addEventListener('pageshow', (e) => { if (e.persisted) yangila(); });
  addEventListener('storage', () => chiz(true));
}
