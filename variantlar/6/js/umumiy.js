/* Sayt egasining tahriri (tahrir.json): brauzer va yigʻish kodi uchun BITTA umumiy qism.
   Brauzerda js/umumiy.js ning boshiga qoʻshiladi (yigish.js), Node da require qilinadi: ikkalasi aynan bir xil qoida bilan ishlaydi.
   QOIDA. Har yozuv { til, sahifa, eski, yangi }: `eski` generator yozgan (manba) matn, `yangi` egasi yozgani.
   `sahifa` '*' boʻlsa, hamma sahifada bir xil turadigan qism (tepa menyu, sahifa osti), aks holda shu sahifaning asosiy qismi.
   Shu doiradagi bir xil yozuvlarning hammasi birga almashadi. Yozuv olib tashlansa, manba matn qaytadi. */
(function (ildiz, yasa) { if (typeof module === 'object' && module.exports) module.exports = yasa(); else ildiz.QOTahrirAsos = yasa(); })(typeof self !== 'undefined' ? self : this, function () {
  const TUR = 'qo-tahrir', UZUN = 2000;
  const IZOH = 'Bu faylni saytning sozlash sahifasi (sozlash.html) tayyorlaydi. Qoʻlda oʻzgartirmang: sahifadagi «Matnni nusxalash» matnini toʻliq qoʻying.';
  // Tahrirlanmaydigan joylar va hamma sahifada bir xil qism: brauzer (closest) va yigʻish (lib/tahrir-html.js) shu roʻyxatdan foydalanadi
  const YOPIQ_TEG = ['script', 'style', 'noscript', 'iframe', 'textarea', 'pre'], YOPIQ_ATR = ['data-soz', 'data-aloqa', 'data-tahrir-yoq'];
  const UMUMIY_TEG = [['header', 'tepa'], ['footer', 'parda-pastki'], ['a', 'ot']];   // [teg, sinf]
  const YOPIQ = YOPIQ_TEG.concat(YOPIQ_ATR.map((a) => '[' + a + ']')).join(','), UMUMIY = UMUMIY_TEG.map(([t, s]) => t + '.' + s).join(',');
  const SOZ = { 'aloqa.telegram': 's', 'aloqa.telefon': 's', 'aloqa.email': 's', 'narx.oylik': 'n', 'narx.sinovKun': 'n', 'narx.taxminiy': 'b' };

  const tekis = (s) => String(s).replace(/[ \t\n\r\f]+/g, ' ').trim();   // qator va ketma-ket boʻshliq bitta boʻshliq; uzilmas boʻshliq (NBSP) saqlanadi
  const kalit = (sahifa, eski) => sahifa + '\n' + eski, toliq = (e) => e.til + '\n' + kalit(e.sahifa, e.eski);
  const satr = (v) => (typeof v === 'string' ? v.trim().slice(0, 200) : '');
  const son = (v) => (typeof v === 'number' && isFinite(v) && v >= 0 ? Math.round(v) : undefined);

  // sahifaga pishirilgan yozuv oldidagi belgi (HTML izohi): manba matn shunda turadi. Izoh ichida «--» boʻlmasligi uchun chiziqcha ham kodlanadi
  const belgi = (asl) => 'qo:' + encodeURIComponent(asl).replace(/-/g, '%2D');
  const belgidan = (d) => { if (typeof d !== 'string' || d.slice(0, 3) !== 'qo:') return null; try { return decodeURIComponent(d.slice(3)); } catch (e) { return null; } };

  function yozuv(e) {
    if (!e || (e.til !== 'uz' && e.til !== 'ru') || typeof e.sahifa !== 'string' || !/^(\*|[a-z0-9]{1,30})$/.test(e.sahifa) || typeof e.eski !== 'string' || typeof e.yangi !== 'string') return null;
    const eski = tekis(e.eski), yangi = tekis(e.yangi);
    return eski && yangi && eski.length <= UZUN && yangi.length <= UZUN ? { til: e.til, sahifa: e.sahifa, eski, yangi } : null;
  }
  function sozShakl(o) {
    const q = {};
    if (o && o.aloqa && typeof o.aloqa === 'object') q.aloqa = { telegram: satr(o.aloqa.telegram), telefon: satr(o.aloqa.telefon), email: satr(o.aloqa.email) };
    if (o && o.narx && typeof o.narx === 'object') { const n = o.narx, y = {}; if (son(n.oylik) !== undefined) y.oylik = son(n.oylik); if (son(n.sinovKun) !== undefined) y.sinovKun = son(n.sinovKun); if (typeof n.taxminiy === 'boolean') y.taxminiy = n.taxminiy; q.narx = y; }
    return q;
  }
  function shakl(o) {
    if (!o || typeof o !== 'object' || Array.isArray(o) || o.tur !== TUR) return null;
    const T = Object.assign({ tur: TUR, vaqt: typeof o.vaqt === 'string' ? o.vaqt.slice(0, 40) : '' }, sozShakl(o)), M = new Map();
    for (const x of Array.isArray(o.almashtirish) ? o.almashtirish : []) { const e = yozuv(x); if (e && e.eski !== e.yangi) M.set(toliq(e), e); }
    T.almashtirish = Array.from(M.values());
    return T;
  }
  function yop(s, i) {   // i dagi «{» ning juftini topadi (satr ichidagi qavslar hisobga olinmaydi)
    let d = 0, ichida = false;
    for (let j = i; j < s.length; j++) {
      const c = s[j];
      if (ichida) { if (c === '\\') j++; else if (c === '"') ichida = false; }
      else if (c === '"') ichida = true;
      else if (c === '{') d++;
      else if (c === '}' && --d === 0) return j;
    }
    return -1;
  }
  // Faylni oʻqiydi. Buzilgan boʻlsa (masalan eskisi oʻchirilmasdan ustiga yoki ichiga qoʻyilgan), ichidagi butun nusxalardan eng yangisini oladi: sayt buzilmasin.
  function oqi(matn) {
    if (typeof matn !== 'string') return null;
    matn = matn.replace(/^\ufeff/, ''); if (!matn.trim()) return null;
    try { const T = shakl(JSON.parse(matn)); if (T) return T; } catch (e) { /* quyida ichidan qidiriladi */ }
    let eng = null; const re = /\{\s*"tur"\s*:\s*"qo-tahrir"/g;
    for (let m; (m = re.exec(matn));) {
      const j = yop(matn, m.index); if (j < 0) continue;
      try { const T = shakl(JSON.parse(matn.slice(m.index, j + 1))); if (T && (!eng || T.vaqt >= eng.vaqt)) eng = T; } catch (e) { /* buzuq boʻlak */ }
    }
    if (eng) eng.tiklandi = true;
    return eng;
  }
  // shu tildagi yozuvlar jadvali: kalit(sahifa, eski) → yangi
  function jadval(T, til) { const J = new Map(); for (const e of (T && T.almashtirish) || []) if (e.til === til) J.set(kalit(e.sahifa, e.eski), e.yangi); return J; }

  // Brauzerda saqlanmagan oʻzgarishlar: { oz: [yozuv…], soz: { 'narx.oylik': 120000 … } }. oz da eski === yangi «jonli fayldagi shu yozuv olib tashlansin» degani.
  function kutish(x) {
    const K = { oz: [], soz: {} }, M = new Map();
    if (!x || typeof x !== 'object') return K;
    for (const y of Array.isArray(x.oz) ? x.oz : []) { const e = yozuv(y); if (e) M.set(toliq(e), e); }
    K.oz = Array.from(M.values());
    for (const k in SOZ) if (x.soz && Object.prototype.hasOwnProperty.call(x.soz, k)) { const v = x.soz[k], t = SOZ[k]; if (t === 's' && typeof v === 'string') K.soz[k] = satr(v); else if (t === 'n' && son(v) !== undefined) K.soz[k] = son(v); else if (t === 'b' && typeof v === 'boolean') K.soz[k] = v; }
    return K;
  }
  // amaldagi aloqa va narx: sozlama.json (boshlangʻich qiymat) ustiga tahrir.json
  function sozAsos(S, T) {
    const a = Object.assign({ telegram: '', telefon: '', email: '' }, sozShakl(S).aloqa, T && T.aloqa), n = Object.assign({}, sozShakl(S).narx, T && T.narx);
    return { aloqa: a, narx: n };
  }
  // jonli fayl + saqlanmagan oʻzgarishlar = GitHub ga qoʻyiladigan fayl
  function qosh(T, K, asos, vaqt) {
    const M = new Map(), a = Object.assign({}, asos && asos.aloqa), n = Object.assign({}, asos && asos.narx);
    for (const e of (T && T.almashtirish) || []) M.set(toliq(e), e);
    for (const e of (K && K.oz) || []) if (e.eski === e.yangi) M.delete(toliq(e)); else M.set(toliq(e), e);
    for (const k in (K && K.soz) || {}) { const q = k.split('.'); (q[0] === 'aloqa' ? a : n)[q[1]] = K.soz[k]; }
    return { tur: TUR, izoh: IZOH, vaqt: vaqt || '', aloqa: a, narx: n, almashtirish: Array.from(M.values()) };
  }
  const matn = (T) => JSON.stringify({ tur: TUR, izoh: IZOH, vaqt: T.vaqt || '', aloqa: T.aloqa, narx: T.narx, almashtirish: T.almashtirish.map((e) => ({ til: e.til, sahifa: e.sahifa, eski: e.eski, yangi: e.yangi })) }, null, 2) + '\n';
  // saqlanmagan oʻzgarishlardan jonli faylga allaqachon tushganlari olib tashlanadi (qolgani hali saqlanmagan)
  function toza(T, K, asos) {
    const M = new Map(), Y = { oz: [], soz: {} };
    for (const e of (T && T.almashtirish) || []) M.set(toliq(e), e.yangi);
    for (const e of K.oz) { const j = M.get(toliq(e)); if (e.eski === e.yangi ? j !== undefined : j !== e.yangi) Y.oz.push(e); }
    for (const k in K.soz) { const q = k.split('.'), j = asos && asos[q[0]] ? asos[q[0]][q[1]] : undefined; if ((SOZ[k] === 'b' ? !!j : j) !== K.soz[k]) Y.soz[k] = K.soz[k]; }
    return Y;
  }
  const soni = (K) => K.oz.length + Object.keys(K.soz).length;

  return { TUR, IZOH, UZUN, YOPIQ_TEG, YOPIQ_ATR, UMUMIY_TEG, YOPIQ, UMUMIY, SOZ, tekis, kalit, toliq, belgi, belgidan, yozuv, shakl, oqi, jadval, kutish, sozAsos, qosh, matn, toza, soni };
});

/* Hamma sahifada: menyu, tepadagi soat, sozlama.json dagi oʻzgaruvchan maʼlumot (versiya, yuklash havolalari)
   va sayt egasining tahriri (tahrir.json: aloqa, narx, oʻzi oʻzgartirgan yozuvlar). Yigʻishda bu fayl boshiga lib/tahrir-asos.js qoʻshiladi. */
{
  const D = document, K = D.documentElement, RU = K.lang === 'ru', ildiz = K.dataset.ildiz || '';
  const och = D.getElementById('ochgich'), yon = D.getElementById('yon');
  och.addEventListener('click', () => { yon.hidden = !yon.hidden; och.setAttribute('aria-expanded', String(!yon.hidden)); });
  yon.addEventListener('click', (e) => { if (e.target.closest('a')) { yon.hidden = true; och.setAttribute('aria-expanded', 'false'); } });

  // --- Egasining tahriri: yozuvlar ---
  // Sahifaning oʻz (statik) yozuvlari SHU PAYTDA, boshqa skriptlar ishlamasidan oldin roʻyxatga olinadi: [tugun, manba matni, umumiy qismdami, hozirgi matni].
  // Skriptlar keyin chizgan yozuvlar roʻyxatga kirmaydi va almashtirilmaydi. Manba matni: pishirilgan yozuv oldidagi <!--qo:…--> belgisidan, boʻlmasa tugunning oʻzi.
  const TA = window.QOTahrirAsos, sahifa = K.dataset.sahifa || '', til = RU ? 'ru' : 'uz', TUGUN = [], BOR = !!(TA && sahifa);
  if (BOR) {
    const yur = D.createTreeWalker(D.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = yur.nextNode());) {
      const hozir = TA.tekis(n.data), p = n.parentElement; if (!hozir || !p || p.closest(TA.YOPIQ)) continue;
      const o = n.previousSibling, asl = o && o.nodeType === 8 ? TA.belgidan(o.data) : null;
      TUGUN.push([n, asl === null ? hozir : asl, !!p.closest(TA.UMUMIY), hozir]);
    }
  }
  // J: kalit(sahifa, manba matn) → yangi matn. qaytar: jadvalda yoʻq yozuv manba matniga qaytsinmi (faqat jonli fayl aniq oʻqilganda:
  // tarmoq uzilsa yoki fayl buzilsa, sahifaga pishirilgan yozuvlar joyida qoladi).
  function yozuvQoy(J, qaytar) {
    for (const x of TUGUN) {
      const n = x[0], y = J.get((x[2] ? '*' : sahifa) + '\n' + x[1]), kerak = y === undefined ? (qaytar ? x[1] : x[3]) : y;
      if (kerak === x[3] || TA.tekis(n.data) !== x[3]) continue;   // oʻzgarmagan, yoki bu tugunni boshqa skript oʻzi oʻzgartirgan
      n.data = /^[ \t\n\r\f]*/.exec(n.data)[0] + kerak + /[ \t\n\r\f]*$/.exec(n.data)[0]; x[3] = kerak;
    }
  }
  const xotira = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* yopiq rejim: xotirasiz ishlaydi */ } return null; };
  // Tahrir rejimi (faqat egasi ochadi: sozlash.html dagi tugma yoki manzil oxirida #tahrir). Unda saqlanmagan oʻzgarishlar ham koʻrsatiladi.
  let tahrirda = false;
  try { if (location.hash === '#tahrir') sessionStorage.setItem('qo-tahrir', '1'); tahrirda = sessionStorage.getItem('qo-tahrir') === '1'; } catch (e) { tahrirda = location.hash === '#tahrir'; }
  if (!BOR || sahifa === 'sozlash') tahrirda = false;
  const kutmoqda = () => { let x = null; try { x = JSON.parse(xotira('qo-tahrir-v1') || 'null'); } catch (e) { x = null; } return TA.kutish(x); };
  let JONLI = null, SOZ = null;   // tahrir.json va sozlama.json (oʻqilgani)
  // oxirgi koʻrilgan fayl xotirasi fayl yoʻli bilan: variantlar papkasidagi nusxalarning oʻz tahrir.json i bor, ular aralashmasin
  let OMBOR = 'qo-tahrir-jonli'; try { OMBOR += ':' + new URL(ildiz + 'tahrir.json', D.baseURI).pathname; } catch (e) { /* manzil oʻqilmasa, umumiy kalit */ }
  const hozirgi = () => (tahrirda ? TA.qosh(JONLI, kutmoqda(), TA.sozAsos(SOZ, JONLI)) : JONLI);
  const korsat = () => yozuvQoy(TA.jadval(hozirgi(), til), !!JONLI || tahrirda);
  // oxirgi koʻrilgan tahrir.json shu brauzerda turadi: qayta kelganda yozuvlar yuklanishni kutmasdan darhol toʻgʻri chiqadi
  if (BOR) { JONLI = TA.oqi(xotira(OMBOR) || ''); if (JONLI || tahrirda) korsat(); }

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
  // Ikkala fayl birga olinadi. tahrir.json: javob kelmasa (tarmoq yoʻq) oxirgi koʻrilgani qoladi; fayl yoʻq yoki oʻqib boʻlmasa, sahifa qanday yigʻilgan boʻlsa shunday turadi.
  const ol = (f) => fetch(ildiz + f, { cache: 'no-cache' }).then((r) => (r.ok ? r.text() : '')).catch(() => null);
  window.QOSozlama = Promise.all([ol('sozlama.json'), BOR ? ol('tahrir.json') : null]).then(([s, t]) => {
    try { SOZ = s ? JSON.parse(s) : null; } catch (e) { SOZ = null; }
    if (BOR && t !== null) { JONLI = TA.oqi(t); xotira(OMBOR, JONLI ? t : null); }
    if (BOR) korsat();
    if (!SOZ) return null;
    const S = JSON.parse(JSON.stringify(SOZ));
    if (BOR) { const E = tahrirda ? hozirgi() : TA.sozAsos(SOZ, JONLI); S.aloqa = Object.assign({}, S.aloqa, E.aloqa); S.narx = Object.assign({}, S.narx, E.narx); }   // aloqa va narx: egasining fayli ustun
    return qoy(S);
  }).catch(() => null);

  // matnni nusxalash: brauzer rad etsa, false
  window.QONusxa = async (matn) => {
    try { await navigator.clipboard.writeText(matn); return true; } catch (e) {
      const x = D.createElement('textarea'); x.value = matn; x.style.cssText = 'position:fixed;opacity:0'; D.body.append(x); x.select();
      let ok = false; try { ok = D.execCommand('copy'); } catch (z) { ok = false; } x.remove(); return ok;
    }
  };

  // Tahrir rejimi va sozlash sahifasi uchun
  if (BOR) {
    window.QOTahrir = { TA, TUGUN, sahifa, til, ildiz, tahrirda, jonli: () => JONLI, sozlama: () => SOZ, kutmoqda, korsat, tayyor: window.QOSozlama,
      saqla: (Q) => xotira('qo-tahrir-v1', TA.soni(Q) ? JSON.stringify(Q) : null),
      chiq: () => { try { sessionStorage.removeItem('qo-tahrir'); sessionStorage.removeItem('qo-tahrir-rejim'); } catch (e) { /* yopiq rejim */ } } };
    if (tahrirda) { const s = D.createElement('script'); s.src = ildiz + 'js/tahrir.js'; D.body.append(s); }
    else if (sahifa !== 'sozlash') addEventListener('hashchange', () => { if (location.hash === '#tahrir') location.reload(); });   // manzil oxiriga #tahrir qoʻlda yozilsa
  }
}
