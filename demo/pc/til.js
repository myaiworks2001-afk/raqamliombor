/*qo-til:begin v1 — ilova tili: oʻzbekcha (asli), ruscha, inglizcha.
  Baza, server, sinxron va hamma mantiq oʻzbekcha qoladi. Shu qatlam faqat ekranga chiqqan yozuvni lugʻat (til-ru.js, til-en.js) boʻyicha almashtiradi:
  sahifalar, oynalar (Shadow DOM ham), maydon ichidagi namuna, yorliqlar. Til almashsa, sahifa qayta ochilmaydi. Oʻzbekchada hech narsa qilmaydi (kuzatuvchi ham yoqilmaydi).
  Hamma skriptdan OLDIN yuklanadi (index.html). Lugʻat va qoidalar: til/OQING.md.
    QOTil.til()          'uz' | 'ru' | 'en'
    QOTil.qoy(til)       tilni almashtiradi va shu qurilmada eslab qoladi; Promise
    QOTil.t(matn)        matnning tarjimasi (nusxa, fayl, xabar uchun); topilmasa, oʻzi
    QOTil.matn(matn)     koʻp qatorli matn (chek, xabar): har qatori alohida tarjima qilinadi
    QOTil.hujjat(doc)    boshqa hujjat (chop etiladigan chek) ichini tarjima qiladi
    QOTil.tk(joy, matn)  shu joyga xos tarjima (lugʻatda «joy|matn»), boʻlmasa oddiysi: namuna jadvaldagi «sut» — «молоко», doʻkondagi «Sut» nomi esa oʻzgarmaydi
    QOTil.nom(matn)      odam nomi turadigan joy uchun: faqat ilovaning oʻz soʻzi («Mijozsiz», «Egasi») tarjima qilinadi
    QOTil.asl(el, aj?)   elementning asl (oʻzbekcha) matni; QOTil.aslA(el, 'aria-label') — asl yorligʻi
    QOTil.mos(q, s)      qidiruv: s yoki uning tarjimasida q bormi
    QOTil.top(h, q, n)   mahsulot qidirish: h (nomi, artikuli, belgilari, kichik harfda) da q bormi, boʻlmasa boshqa tilda (qo-gap-til.js, topil). n — nomi
    QOTil.odam(h, q)     odam ismini qidirish: alifbosi boshqa boʻlsa ham
    QOTil.hozir(el)      el ichini shu zahoti tarjima qiladi (aks holda kuzatuvchi sahifa ish tugagach qiladi): oʻlcham yoki aylantirilgan joy kerak boʻlganda
    QOTil.tanla(til)     odam tanlaganda: qoy() + hodisa 'qo-til-tanla' (qo-shaxsiy.js uni shu odamning oʻziga ham yozadi)
    QOTil.tanlov(sahifa, tun)  sahifadagi til tugmalari uchun qiymatlar: {L: [{k, nom, on, bg, fg, sh, go}]}
  Hodisa: window 'qo-til' {detail: til}. Asl yorliq data-uz-aria-label, data-uz-title, data-uz-placeholder da turadi (selektorlar uchun, ulash/til.py).*/
(function (W) {
  'use strict';
  const D = W.document;
  if (!D || W.QOTil) return;
  const KEY = 'qo-til-v1', TILLAR = ['uz', 'ru', 'en'], ATR = ['title', 'placeholder', 'aria-label', 'alt', 'data-s'], OQILMAS = /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT|TEMPLATE)$/;
  const ASOS = (() => { const s = D.currentScript && D.currentScript.src; return s ? s.replace(/[^/]*$/, '') : ''; })();
  const oqi = () => { try { const v = W.localStorage.getItem(KEY); return TILLAR.indexOf(v) > 0 ? v : 'uz'; } catch (e) { return 'uz'; } };
  let til = oqi();

  // ---------------------------------------------------------------- lugʻat
  const LUGAT = {};          // til → {X: aniq satrlar, IND: soʻz → qoliplar, DOIM: soʻzsiz qoliplar, J: ekrandagi joyiga qarab boshqacha aytiladiganlari}
  // lugʻatda «tugma|Band», «menyu|Tasdiqlash», «sarlavha|Tasdiqlash»: bitta oʻzbekcha soʻz tugmada feʼl, menyuda ot boʻlib tarjima qilinadi.
  // «iz|Bekor qilish» — qilingan ishni qaytarish (xabar satridagi tagi chizilgan tugma), «tanla|Rasm» — koʻrinish tanlagichdagi band
  const JOY = { tugma: 'button,[role=button]', menyu: 'nav', sarlavha: 'h1', iz: '[role=status] button,.hv,button[style*="underline"]', tanla: '[role=radio]' };
  const TUTUQ = /[ʻʼ‘’'`´]/g, BOSH = /[\s\u00a0\u202f]+/g, SOZ = /[A-Za-zА-Яа-яЁёЎўҚқҒғҲҳʼ]+/g, HARF = /[A-Za-zА-Яа-яЁёЎўҚқҒғҲҳʼ]/;
  const norm = (s) => String(s).replace(TUTUQ, 'ʼ').replace(BOSH, ' ').trim();
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const RAQ = '(?:[~≈] ?|[+−–-])?\\d[\\d\\s\\u00a0.,:–−-]*';
  // lugʻat yigʻishda (ulash/til.py) tayyorlanadi: x — aniq satrlar {oʻzbekcha: tarjima}, q — qoliplar [[oʻzbekcha, tarjima], …]; oʻzbekchasi norm() dan oʻtgan
  // b — ichida teg bor gaplar: «savdoning ⟨⟩ i» ⟨⟩ — oradagi element (<b>27%</b>). Tarjimasi ham shuncha boʻlakka ajraladi, soʻz tartibi toʻgʻri chiqadi
  function yasa(x, qoliplar, b) {
    const X = new Map(Object.entries(x)), IND = new Map(), DOIM = [], Q = [], son = new Map(), B = new Map(), BQ = [], J = new Map();
    X.forEach((v, k) => { const m = /^(tugma|menyu|sarlavha|iz|tanla)\|(.+)$/.exec(k); if (m) J.set(m[2], (J.get(m[2]) || []).concat([[JOY[m[1]], v]])); });
    b.forEach(([n, v]) => { if (/\{\d+\}/.test(n)) BQ.push({ ps: n.split(/\{(\d+)\}/), v, re: null, re2: null }); else B.set(n, v); });
    qoliplar.forEach(([n, v]) => {
      // qolip: {0} oʻrnidagi qiymat ajratib olinadi. Tarjimada {0:…|…} boʻlsa, u son
      const ps = n.split(/\{(\d+)\}/), lit = ps.filter((_, i) => !(i % 2)), W1 = [];
      lit.forEach((l, i) => { let m; SOZ.lastIndex = 0; while ((m = SOZ.exec(l))) { if (m[0].length < 2) continue; if (m.index === 0 && i > 0) continue; if (m.index + m[0].length === l.length && i < lit.length - 1) continue; W1.push(m[0].toLowerCase()); } });
      const q = { ps, v, w: lit.join('').replace(/\s+/g, '').length, n: lit.length - 1, W1, re: null, re2: null };
      Q.push(q); new Set(W1).forEach((w) => son.set(w, (son.get(w) || 0) + 1));
    });
    Q.forEach((q) => { q.w1 = q.W1.length; if (!q.W1.length) { DOIM.push(q); return; } const w = q.W1.reduce((a, b) => (son.get(b) < son.get(a) ? b : a)); if (!IND.has(w)) IND.set(w, []); IND.get(w).push(q); delete q.W1; });
    return { X, IND, DOIM, B, BQ, J };
  }
  const SONDAN = /^(?: ?%| (?:ta(?:si|sini|sining|sidan|sida|dan|gacha|ga|da|ni|cha)?|kun(?:da|dan|ga|gacha|ni|lik|ning)?|soat|daqiqa|marta|xonali)(?![A-Za-zʼ]))/;
  function qolipRe(q) {          // birinchi urinishda sonli teshik faqat sonni oladi
    const bor = {}, faqat = {}; q.v.replace(/\{(\d+):/g, (_, i) => { bor[i] = 1; return ''; });
    // «{0} ta», «{0}%», «{0} kun»: teshikda faqat son turadi, koʻplik shakli soʻralmasa ham. Aks holda «Bu yerda 100% … 2 ta» ni «{0} ta» yutib yuboradi
    for (let i = 1; i < q.ps.length; i += 2) if (SONDAN.test(q.ps[i + 1])) bor[q.ps[i]] = faqat[q.ps[i]] = 1;
    // «bu yerda {0} {1}», «Qoldiq {0} {1}»: son va birligi. Birlikka gapning davomi tushmasin: «bu yerda 0 dona · boshqa filialda 20»
    const birl = {};
    for (let i = 1; i < q.ps.length - 2; i += 2) if (q.ps[i + 1] === ' ' && /[A-Za-zʼ] $/.test(q.ps[i - 1]) && !SONDAN.test(q.ps[i + 3]) && !/^[A-Za-zʼ%-]/.test(q.ps[i + 3])) { bor[q.ps[i]] = faqat[q.ps[i]] = 1; if (q.ps[i + 3] || i + 3 === q.ps.length - 1) birl[q.ps[i + 2]] = 1; }
    const y = (s) => '^' + q.ps.map((p, i) => (i % 2 ? (bor[p] ? (s || faqat[p] ? '(' + RAQ + ')' : '((?:[~≈+−–-]?\\d|[^\\d])[^\\d]*?|[~≈+−–-]?\\d[\\s\\S]*?)') : birl[p] ? '([^·\\d][^·]*?)' : '([\\s\\S]*?)') : esc(p))).join('') + '$';
    const o = q.ps.length - 1; q.ox = !q.ps[o] && !/[:—–·] $/.test(q.ps[o - 2]) && !q.ps.some((p, i) => !(i % 2) && p.indexOf('· ') >= 0) ? q.ps[o - 1] : '';          // «bu yerda {0}»: oxirgi teshik. «Rol: {0}» da esa qiymatda « · » boʻlishi tabiiy
    q.nom = !q.ps[0] && /^(?:da|ga|dan|ni|ning|dagi|niki)(?![A-Za-zʼ])/.test(q.ps[2] || '') ? q.ps[1] : '';          // «{0}da …»: teshikda faqat nom turadi
    q.sn = Object.keys(bor); q.re = new RegExp(y(1)); q.re2 = q.sn.length ? new RegExp(y(0)) : null;
  }

  // ---------------------------------------------------------------- birliklar, sonlar, sanalar
  const BIR = {
    ru: { dona: 'шт.', ta: '', Vt: 'Вт', kg: 'кг', g: 'г', gramm: 'г', t: 'т', tonna: 'т', qop: 'мешок|мешка|мешков', m: 'м', metr: 'м', 'm²': 'м²', 'm³': 'м³', mm: 'мм', 'mm²': 'мм²', sm: 'см', km: 'км', litr: 'л', l: 'л', ml: 'мл', list: 'лист|листа|листов', rulon: 'рулон|рулона|рулонов', quti: 'коробка|коробки|коробок', paket: 'упаковка|упаковки|упаковок', pachka: 'пачка|пачки|пачек', juft: 'пара|пары|пар', komplekt: 'комплект|комплекта|комплектов', 'toʼplam': 'набор|набора|наборов', baraban: 'барабан|барабана|барабанов',
      kun: 'день|дня|дней', soat: 'ч', daqiqa: 'мин', daq: 'мин', soniya: 'с', hafta: 'неделя|недели|недель', oy: 'месяц|месяца|месяцев', yil: 'год|года|лет', marta: 'раз|раза|раз', chek: 'чек|чека|чеков', mijoz: 'клиент|клиента|клиентов', xaridor: 'покупатель|покупателя|покупателей', mahsulot: 'товар|товара|товаров', tovar: 'товар|товара|товаров', pozitsiya: 'позиция|позиции|позиций', buyurtma: 'заказ|заказа|заказов', filial: 'филиал|филиала|филиалов', xodim: 'сотрудник|сотрудника|сотрудников', kishi: 'человек|человека|человек', savdo: 'продажа|продажи|продаж', 'roʼyxat': 'список|списка|списков', qurilma: 'устройство|устройства|устройств', ball: 'балл|балла|баллов',
      mln: 'млн', mlrd: 'млрд', ming: 'тыс.', 'soʼm': 'сум', som: 'сум', KB: 'КБ', MB: 'МБ', GB: 'ГБ', dyuym: 'дюйм|дюйма|дюймов', bar: 'бар', kVt: 'кВт', mkm: 'мкм', atm: 'атм' },
    en: { dona: 'pc|pcs', ta: '', Vt: 'W', kg: 'kg', g: 'g', gramm: 'g', t: 't', tonna: 't', qop: 'bag|bags', m: 'm', metr: 'm', 'm²': 'm²', 'm³': 'm³', mm: 'mm', 'mm²': 'mm²', sm: 'cm', km: 'km', litr: 'L', l: 'L', ml: 'ml', list: 'sheet|sheets', rulon: 'roll|rolls', quti: 'box|boxes', paket: 'pack|packs', pachka: 'pack|packs', juft: 'pair|pairs', komplekt: 'set|sets', 'toʼplam': 'set|sets', baraban: 'drum|drums',
      kun: 'day|days', soat: 'h', daqiqa: 'min', daq: 'min', soniya: 's', hafta: 'week|weeks', oy: 'month|months', yil: 'year|years', marta: 'time|times', chek: 'receipt|receipts', mijoz: 'customer|customers', xaridor: 'customer|customers', mahsulot: 'product|products', tovar: 'product|products', pozitsiya: 'item|items', buyurtma: 'order|orders', filial: 'branch|branches', xodim: 'employee|employees', kishi: 'person|people', savdo: 'sale|sales', 'roʼyxat': 'list|lists', qurilma: 'device|devices', ball: 'point|points',
      mln: 'mln', mlrd: 'bln', ming: 'thousand', 'soʼm': 'UZS', som: 'UZS', KB: 'KB', MB: 'MB', GB: 'GB', dyuym: 'in', bar: 'bar', kVt: 'kW', mkm: 'µm', atm: 'atm' }
  };
  // bitta harfli birlik faqat son yonida: «12 W» → «12 Вт». Yolgʻiz «V» odam ismining bosh harfi boʻlishi mumkin
  const BIRS = { ru: { W: 'Вт', A: 'А', V: 'В', K: 'К', mA: 'мА', Lm: 'лм' }, en: {} };
  const OY = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'], OYQ = ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avg', 'sen', 'okt', 'noy', 'dek'];
  const OYT = { ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
  const OYB = { ru: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'], en: OYT.en };
  const OYQT = { ru: ['янв.', 'фев.', 'мар.', 'апр.', 'мая', 'июн.', 'июл.', 'авг.', 'сен.', 'окт.', 'ноя.', 'дек.'], en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
  const QOSH = { gacha: ['до ', 'until '], dan: ['с ', 'from '], dagi: ['от ', 'of '] };
  const SANA = new RegExp('^(\\d{1,2})(?:[–-](\\d{1,2}))?-(' + OY.concat(OYQ).join('|') + ')(gacha|dagi|dan|da|ga)?(?: (\\d{4}))?$', 'i');
  const SON = new RegExp('^(' + RAQ + ')(%?)$'), SONB = new RegExp('^(' + RAQ + ') ?(\\S.*)$');
  const soni = (s) => { const m = String(s).replace(/[\s\u00a0]/g, '').replace(/[−]/g, '-').match(/\d+(?:[.,]\d+)?(?!.*\d)/); return m ? parseFloat(m[0].replace(',', '.')) : NaN; };
  const shakl = (f, x) => {          // koʻplik shakli: ruschada 3 ta, inglizchada 2 ta
    const F = f.split('|'); if (F.length < 2) return f;
    if (til === 'en') return F[x === 1 ? 0 : 1];
    if (isNaN(x)) return F[2]; if (x % 1) return F[1];
    const a = x % 100, b = x % 10; return a > 10 && a < 20 ? F[2] : b === 1 ? F[0] : b > 1 && b < 5 ? F[1] : F[2];
  };
  const raqam = (s) => (til === 'en' ? s.replace(/(\d),(\d)/g, '$1.$2').replace(/(\d) %/g, '$1%') : s);          // 12,5 % → 12.5%
  const KUN = ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'], KUNT = { ru: ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] }, KUNQ = { ru: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] };
  const tor = () => W.innerWidth < 600;          // telefon: «Четверг, 24 декабря · владелец» sarlavhaga sigʻmaydi
  const birlik = (u, x) => { const f = BIR[til][u]; return f === undefined ? null : shakl(f, x); }, birlikS = (u, x) => (BIRS[til][u] || birlik(u, x));
  // sonsiz turgan oʻlchov birligi: «Ehtiyot zaxira, qop» → «…, мешков», «qop erkin» → «мешков свободно»; narxda («52 000 / qop») esa birlikda
  const OLCHOV = /^(?:dona|qop|list|rulon|quti|paket|pachka|juft|komplekt|toʼplam|baraban|kun|hafta|oy|yil|marta)$/, kop = (u) => (OLCHOV.test(u) ? birlik(u, NaN) : null);
  function qoida(n) {
    let m = SANA.exec(n);
    if (m) {
      const u = m[3].toLowerCase(), i = OY.indexOf(u) >= 0 ? OY.indexOf(u) : OYQ.indexOf(u), uzun = OY.indexOf(u) >= 0 && !(u === 'may'), o = (uzun || u === 'may' ? OYT : OYQT)[til][i], k = m[1] + (m[2] ? '–' + m[2] : ''), q = QOSH[(m[4] || '').toLowerCase()];
      const d = til === 'en' ? o + ' ' + k + (m[5] ? ', ' + m[5] : '') : k + ' ' + o + (m[5] ? ' ' + m[5] : '');
      return (q ? q[til === 'en' ? 1 : 0] : '') + d;
    }
    m = /^([A-Za-z]+), (\d{1,2}-[a-z]+)$/.exec(n);          // Payshanba, 24-dekabr
    if (m && KUN.indexOf(m[1].toLowerCase()) >= 0) { const s = qoida(m[2]); if (s) return (tor() ? KUNQ : KUNT)[til][KUN.indexOf(m[1].toLowerCase())] + ', ' + s; }
    m = /^(\d{1,2}-[a-z]+), ([a-z]+)$/.exec(n);          // 29-dekabr, seshanba
    if (m && KUN.indexOf(m[2]) >= 0) { const s = qoida(m[1]), k = KUNT[til][KUN.indexOf(m[2])]; if (s) return til === 'en' ? k + ', ' + s : s + ', ' + k.toLowerCase(); }
    m = /^(\d{1,2}-[a-z]+)[–-](\d{1,2}-[a-z]+)$/.exec(n);          // 28-dekabr–3-yanvar
    if (m) { const a = qoida(m[1]), b = qoida(m[2]); if (a && b) return a + ' – ' + b; }
    m = /^([A-Za-z]+) (\d{4})$/.exec(n);
    if (m && OY.indexOf(m[1].toLowerCase()) >= 0) return OYB[til][OY.indexOf(m[1].toLowerCase())] + ' ' + m[2];
    m = /^((?:\d+ )?\d+\/\d+) ?(?:dyuym|")$/.exec(n); if (m) return m[1] + (til === 'en' ? ' in' : ' дюйма');          // 1/2 dyuym
    m = SONB.exec(n);
    if (m && !/[-–−.,:]\s*$/.test(m[1])) {          // 5 qop, 1,2 mln soʻm, 3 kun
      const U = m[2].split(' '), x = soni(m[1]); if (U[0] === 'ta') U.shift(); if (!U.length) return raqam(m[1].trim()); if (U.length > 3) return null;          // «5 ta mahsulot» → «5 товаров», «5 ta» → «5»
      const R = U.map((u, i) => (i ? birlik(u, NaN) : birlikS(u, x))); if (R.some((r) => r === null)) return null;
      return raqam(m[1].trim()) + ' ' + R.join(' ');
    }
    const b = BIR[til][n]; return b === undefined || n === 'ta' ? null : b.split('|')[0];          // yolgʻiz birlik: 52 000 «/ qop»
  }

  // ---------------------------------------------------------------- odam kiritgan nomlar (mahsulot, mijoz, xodim …) tarjima qilinmaydi
  let NOM = new Set(), NOMB = new Map(), NOMA = new Map(), nomEski = 1;          // NOMA: norm() dan oʻtgan nom → bazadagi yozilishi (tutuq belgisi oʻzgarmasin)
  // ilovaning oʻzi qoʻyadigan standart nomlar bazada tursa ham tarjima qilinadi
  const STANDART = new Set(['Asosiy doʼkon', 'Doʼkonim', 'Doʼkon', 'Ombor', 'Egasi', 'Mijozsiz', 'Asosiy ombor', 'Taʼminotchi tanlanmagan'].map(norm));
  const IJARA_ST = new Set(['Lesa', 'oʻzi', 'taxtasi bilan', 'Kichik asbob', 'Oʻrtacha asbob'].map(norm));          // ijara boʻlimidagi namuna nomlar
  function nomlar() {
    if (!nomEski) return; nomEski = 0;
    const S = new Set(), QISQA = new Set(), AS = new Map(), q = (x) => { if (x && typeof x === 'string') { const n = norm(x); if (n.length > 1 && !STANDART.has(n)) { S.add(n); if (n !== x) AS.set(n, x.trim()); } } };
    try {
      const B = W.qoDB, db = B && B.load && (W.__qoDB || !W.QO_HAQ || 1) ? B.load() : null;
      if (db) {
        Object.keys(db.p || {}).forEach((k) => { const p = db.p[k]; q(p.name); q(p.brand); q(p.pack); }); Object.keys(db.cu || {}).forEach((k) => q(db.cu[k].name)); Object.keys(db.staff || {}).forEach((k) => { const n = String(db.staff[k].name || ''), i = n.split(' ')[0]; q(n); if (i.length > 2 && i !== n && !(L && L.X.has(norm(i)))) q(i); });
        (db.br || []).forEach((b) => { q(b.addr); if (STANDART.has(norm(b.name || ''))) return; q(b.name); q(b.short); const n = String(b.name || '').split(' ')[0]; if (n.length > 3) { q(n); QISQA.add(norm(n).slice(0, 3)); } }); q(db.me); if (db.dk) { q(db.dk.nom); q(db.dk.egasi); q(db.dk.manzil); }
        Object.keys(db.cfg || {}).forEach((k) => { const c = db.cfg[k]; if (c && /^(?:sup|kom):/.test(k)) q(c.nom); else if (c && /^sor:/.test(k)) { q(c.n); q(c.m); } });
        const qi = (x) => { if (x && !IJARA_ST.has(norm(x))) q(x); };          // ijara: buyumlar, narx guruhlari, olganlar
        Object.keys(db.cfg || {}).forEach((k) => { const c = db.cfg[k]; if (c && /^ij[bt]:/.test(k)) { qi(c.nom); (c.V || []).forEach((v) => qi(v[0])); } }); Object.keys(db.ij || {}).forEach((k) => { const r = db.ij[k]; if (!r) return; q(r.ism); q(r.izoh); q(r.gar && r.gar.buy); (r.L || []).forEach((l) => { qi(l.nom); qi(l.tn); }); });
      }
      if (W.QKatalog && L) W.QKatalog.hammasi().forEach((m) => q(m.nom));          // umumiy katalog nomi shundoq ham ilova tilida keladi
      QISQA.forEach((x) => S.add(x));          // «Bar», «Yun»: grafikdagi qisqa nomi
      const h = W.QSync && W.QSync.holat && W.QSync.holat(); if (h && h.dokon) q(h.dokon.nom); if (h && h.hisob) q(h.hisob.ism);
    } catch (e) { /* baza hali tayyor emas */ }
    let bir = S.size === NOM.size; if (bir) S.forEach((x) => { if (!NOM.has(x)) bir = false; });
    if (bir) return;
    NOMA = AS; NOM = S; NOMB = new Map(); const X = L && L.X;
    S.forEach((x) => { if (x.length < 3 || (X && X.has(x))) return; const b = x.split(' ')[0]; if (!NOMB.has(b)) NOMB.set(b, []); NOMB.get(b).push(x); });
    NOMB.forEach((l) => l.sort((a, b) => b.length - a.length));
    KESH.clear();
  }
  const QOSHIMCHA = /^(?:ning|ni|gacha|ga|ka|qa|dagi|dan|da|niki|lar)?(?![A-Za-zА-Яа-яЁёʼ])/;
  function niqob(n) {          // matn ichidagi nomlar \uE000… belgilariga almashadi
    if (!NOMB.size) return null;
    let out = '', i = 0, N = null;
    while (i < n.length) {
      const old = i ? n[i - 1] : ' ';
      if (!/[A-Za-zА-Яа-яЁёʼ0-9]/.test(old) && n[i] !== ' ') {
        const b = /^[^\s]+/.exec(n.slice(i))[0]; let topildi = '';
        for (let u = b.length; u > 1 && !topildi; u--) { const l = NOMB.get(b.slice(0, u)); if (l) topildi = l.find((x) => n.startsWith(x, i) && QOSHIMCHA.test(n.slice(i + x.length))) || ''; }
        if (topildi) { N = N || []; out += String.fromCharCode(0xE000 + N.length); N.push(NOMA.get(topildi) || topildi); i += topildi.length; if (N.length > 200) return null; continue; }
      }
      out += n[i++];
    }
    return N ? { n: out, N } : null;
  }

  // ---------------------------------------------------------------- tarjima
  let L = null, yoqM = null; const KESH = new Map();
  const NIQ = /[\uE000-\uE0FF]/, NIQG = /[\uE000-\uE0FF]/g;
  const bk = (s) => s.charAt(0).toUpperCase() + s.slice(1), kk = (s) => s.charAt(0).toLowerCase() + s.slice(1);
  function aniq(n) {
    let x = L.X.get(n); if (x !== undefined) return x;
    const a = n.charAt(0); if (a >= 'a' && a <= 'z') { x = L.X.get(bk(n)); if (x !== undefined) return kk(x); } else if (a >= 'A' && a <= 'Z') { x = L.X.get(kk(n)); if (x !== undefined) return bk(x); }
    return undefined;
  }
  const QAVS = { '«': '“', '»': '”' }, chet = (s) => (til === 'en' ? s.replace(/[«»]/g, (c) => QAVS[c]) : s);
  function toldir(q, V, H) {          // V: qiymatlarning tarjimasi, H: asli
    let oxir = -1, oxirI = '';
    return q.v.replace(/\{(\d+)(?::([^{}]*))?\}/g, (z, i, f, joy) => {
      const h = H[i] === undefined ? '' : H[i];
      if (f !== undefined) return shakl(f, soni(h));
      let v = V[i] === undefined ? '' : V[i];
      if (kop(h) !== null && ((!joy && !q.ps[0] && i === q.ps[1]) || /(?:^| )(?:сколько|how many) $/i.test(q.v.slice(0, joy)) || (joy + z.length === q.v.length && /, $/.test(q.v.slice(0, joy)) && !Object.keys(H).some((x) => /\d/.test(H[x]))))) v = kop(h);
      if (oxirI !== '' && BIR[til][h] !== undefined && /^[\s\u00a0]*$/.test(q.v.slice(oxir, joy)) && SON.test(H[oxirI] || '')) v = birlik(h, soni(H[oxirI]));          // {0} {1}: 5 qop → 5 мешков
      oxir = joy + z.length; oxirI = i;
      return v;
    });
  }
  const GAPLI = /[,;:.!?] | [·—–|›→] /;          // sonli teshikka gap tushmasin: «Olim, qarzi 500 soʻm, 30 kun qoldi» — «{0} kun qoldi» emas
  // «…, 30 kun qoldi» → «…, осталось 30 дней»: teshikdan boshlangan qolipning tarjimasi gap ichida kichik harfdan yoziladi
  const KATTA = /^(?!Telegram|Excel|Drive|Windows|Android|Google|Elmurod|Raqamli|SMS|Wi-Fi)[A-ZА-ЯЁ][a-zа-яё]/, ICHI = /(^|[^.!?›|→])\s*$/;
  const uzunlik = (s) => (s.match(/[A-Za-zʼ]/g) || []).length;
  function qolip(n, d, ich) {
    const C = L.DOIM.slice(), kor = new Set(); let m; SOZ.lastIndex = 0; const S = n.match(SOZ) || [];
    S.forEach((s) => { const w = s.toLowerCase(); if (kor.has(w)) return; kor.add(w); const l = L.IND.get(w); if (l) l.forEach((q) => C.push(q)); });
    C.sort((a, b) => b.w - a.w);
    let eng = null, zaif = null, sinov = 0;
    for (const q of C) {
      if (!q.re) qolipRe(q);
      m = q.re.exec(n) || (q.re2 && q.re2.exec(n)); if (!m) continue;
      if (++sinov > 24) break;
      if (q.nom) { const h = m[1].trim(); if (!NIQ.test(h) && !NOM.has(h) && !STANDART.has(h) && !/[\d»”)…]$/.test(h) && !SANA.test(h) && !/(?:^| )(?:filial|doʼkon|ombor|telefon|kompyuter|planshet|qurilma|[a-z]*shanba|juma)$/i.test(h)) continue; }
      const V = {}, H = {}; let ok = true, bad = 0, j = 1;
      for (let i = 1; i < q.ps.length; i += 2) { const h = m[j++]; H[q.ps[i]] = h; if (q.sn.indexOf(q.ps[i]) >= 0 && GAPLI.test(h)) { ok = null; break; } if (!h.trim()) { V[q.ps[i]] = h; continue; } const r = tr(h, d + 1, q.ps[i - 1] ? ICHI.test(q.ps[i - 1]) : ich); V[q.ps[i]] = r.s; if (!r.ok) { ok = false; bad += uzunlik(h); } }
      if (ok === null) continue;
      let s = toldir(q, V, H); if (ich && !q.ps[0] && KATTA.test(q.v)) s = kk(s);
      s = s.replace(/ {2,}/g, ' ').replace(/([^.])\.\.(?!\.)/g, '$1.').trim();          // «5 шт..» → «5 шт.»
      // «{0} qoldi» ga butun roʻyxat, «bu yerda {0}» ga «0 dona · boshqa filialda 20» tushib qoldi: avval boʻlaklab koʻriladi
      // «{0} ta {1}» juda umumiy: «7 ta · Baraka» yoki «3 ta bor, 1 tasi ijarada» unga tushmasin, avval boʻlaklanadi
      if (ok && ((q.ps[2] === ' ta ' && !q.ps[0] && !q.ps[4] && /^\s*[·|—–(]|[,;:.!?] | [·—–|›→] /.test(H[q.ps[3]] || '')) || (!q.ps[0] && q.w1 < 3 && GAPLI.test(H[q.ps[1]])) || (q.ox && H[q.ox].indexOf(' · ') >= 0))) { zaif = zaif || { s, ok: true, zaif: 1 }; continue; }
      if (ok) return { s, ok: true };
      if (q.w1 && (!eng || bad < eng.bad)) eng = { s, ok: false, bad };          // soʻzsiz, juda umumiy qolip («{0}dan {1}») yarim tarjimaga yaramaydi
    }
    return zaif || eng;
  }
  const AJRAT = [/( · )/, /( \| )/, /(; )/, /( [—–] )/, /( › )/, /([.!?…] )(?=[A-ZОʼ«\d+−~≈\uE000-\uE0FF])/, /( → )/, /(: )/, /( \()(?=[^()]*\)[.,]?$)/, /(, )/, /( × )/, /( = )/, /( \+ )/, /( \/ |\/(?=[a-z]))/, /( va )/];
  const VA = { ru: ' и ', en: ' and ' };
  const HAVOLA = /^\S*(?:https?:\/\/|RO\d:)\S+$/, FAYL = /^\S+\.(?:csv|xlsx|json|qop|exe|apk|png|jpg)$/;          // havola, taklif kodi va fayl nomi oʻzgarmaydi
  function tr(s, d, ich) {          // ich — gapning ichidagi boʻlak
    if (!HARF.test(s) && !NIQ.test(s)) return { s: raqam(s), ok: true };
    const bosh = /^\s*/.exec(s)[0], oxir = /\s*$/.exec(s)[0], n = norm(s), y = (x, ok) => ({ s: bosh + x + oxir, ok });
    if (HAVOLA.test(n) || FAYL.test(n)) return { s, ok: true };
    if (NIQ.test(n) && !HARF.test(n.replace(NIQG, ''))) return { s: raqam(s), ok: true };
    if (NOM.has(n) && (/[\s\d]/.test(n) || !L.X.has(n))) return { s, ok: true };
    let x = aniq(n); if (x !== undefined) return y(x, true);
    x = qoida(n); if (x !== null) return y(x, true);
    // chetdagi belgilar: «Jami:», «· bugun», «(kassir)»
    const c = /^([·•—–\-+→←✓✕×,.;:(«"“/\s]*)([\s\S]*?)([\s·•—–:;,.!?…)»"”→%]*)$/.exec(n);
    if (c && c[2] && (c[1] || c[3])) { x = aniq(c[2]); if (x === undefined) x = qoida(c[2]); if (x !== undefined && x !== null) return y(chet(c[1]) + x + chet(c[3]), true); if (NOM.has(c[2])) return y(chet(c[1]) + (NOMA.get(c[2]) || c[2]) + chet(c[3]), true); }
    if (!/[a-zʼ]/.test(n)) return y(raqam(n), true);          // QR-0001, F4, BA: kod, tugma, bosh harflar
    if (d > 7) return { s, ok: false };
    if (/\n/.test(s.trim())) { let ok = true; const r = s.split('\n').map((q) => { const z = tr(q, d + 1); if (!z.ok) ok = false; return z.s; }).join('\n'); return { s: r, ok }; }
    let N = null, k = n; if (!NIQ.test(n)) { const q = niqob(n); if (q) { N = q.N; k = q.n; if (!HARF.test(k.replace(NIQG, ''))) return y(q.N.reduce((a, b, i) => a.split(String.fromCharCode(0xE000 + i)).join(b), raqam(k)), true); } }
    const ech = (z) => (N ? z.replace(NIQG, (b) => { const a = N[b.charCodeAt(0) - 0xE000]; return a === undefined ? b : a; }) : z);
    if (N) { x = aniq(k); if (x !== undefined) return y(ech(x), true); }
    let eng = qolip(k, d, ich); const zaif = eng && eng.zaif ? eng : null; if (zaif) eng = null; else if (eng && eng.ok) return y(ech(eng.s), true);
    let m = /^(\D{1,40}?) ((?:[~≈] ?|[+−–-])?\d.*)$/.exec(k);          // «Naqd 65%», «Baraka 4,4 mln»
    if (m) { const a = NIQ.test(m[1]) ? tr(m[1], d + 1) : { s: aniq(m[1]), ok: aniq(m[1]) !== undefined }, b = qoida(m[2]) || (SON.test(m[2]) ? raqam(m[2]) : null); if (a.ok && b !== null) return y(ech(a.s + ' ' + b), true); }
    if (c && c[2] && (c[1] || c[3])) { m = tr(c[2], d + 1, ich); if (m.ok) return y(chet(c[1]) + m.s + chet(c[3]), true); }
    // boʻlaklab: har boʻlak alohida tarjima qilinadi
    for (const a of AJRAT) {
      const P = k.split(a); if (P.length < 3) continue; if (/^[.!?…] $/.test(P[1])) for (let i = 1; i < P.length; i += 2) { P[i - 1] += P[i][0]; P[i] = ' '; }          // nuqta oʻz gapida qoladi
      let ok = true, bad = 0; const R = P.map((p, i) => { if (i % 2) return p === ' va ' ? VA[til] : p; if (!p) return p; if (i && i === P.length - 1 && P[i - 1] === ', ' && kop(p) !== null && !/\d/.test(k)) return kop(p); const r = tr(p, d + 1, i ? ICHI.test(P[i - 1] === ' ' ? P[i - 2] : P[i - 1]) : ich); if (!r.ok) { ok = false; bad += uzunlik(p); } return r.s; }).join('');
      if (ok) return y(ech(R), true);
      if (bad < uzunlik(k) && (!eng || bad < eng.bad)) eng = { s: R, bad };
    }
    if (zaif) return y(ech(zaif.s), true);
    if (eng && eng.bad < uzunlik(k)) return y(ech(eng.s), false);
    if (yoqM && !d) yoqM.set(n, (yoqM.get(n) || 0) + 1);
    return { s, ok: false };
  }
  function t(s) {
    if (!L || s === null || s === undefined || s === '') return s;
    s = String(s); nomlar();
    const k = KESH.get(s); if (k !== undefined) return k;
    let r = s;
    try { const x = tr(s, 0); r = x.s; if (yoqM && !x.ok) yoqM.set(norm(s), (yoqM.get(norm(s)) || 0) + 1); } catch (e) { try { W.console.error('[til]', e); } catch (z) { /* yoʻq */ } }
    if (s.indexOf('\u00a0') >= 0) r = r.replace(/(\d) (?=(?:\d{3}(?!\d)|(?:сум|UZS)(?![A-Za-zА-Яа-яЁё])))/g, '$1\u00a0');          // asl matnda boʻlinmaydigan qilib yozilgan summa tarjimada ham ikki qatorga boʻlinmaydi
    if (KESH.size > 8000) KESH.clear();
    KESH.set(s, r);
    return r;
  }

  const tk = (k, s) => { const x = L && L.X.get(norm(k + '|' + s)); return x === undefined || x === null ? t(s) : x; };

  // ---------------------------------------------------------------- ekran
  const maxsus = (el) => { for (let e = el; e && e.nodeType === 1; e = e.parentElement) if (OQILMAS.test(e.tagName) || e.isContentEditable || e.getAttribute('data-til') === 'yoq') return true; return false; };
  // sahifa chizuvchisining (runtime) tugunida asl matn __x da turadi; boshqalarida shu yerda eslab qolinadi
  const TEG = '⟨⟩', aslN = (n) => (n.__x !== undefined ? n.__x : n.__uz !== undefined && n.nodeValue === n.__tr ? n.__uz : n.nodeValue), yoz = (n, r) => { n.__tr = r; if (r !== n.nodeValue) n.nodeValue = r; };
  // gap ichida teg boʻlsa: butun gap bir boʻlib tarjima qilinadi, har matn tuguni oʻz boʻlagini oladi
  function birga(p) {
    const G = [[]]; let k = '';
    for (let c = p.firstChild; c; c = c.nextSibling) { if (c.nodeType === 3) { G[G.length - 1].push(c); k += aslN(c); } else if (c.nodeType === 1) { G.push([]); k += TEG; } if (G.length > 12) return false; }
    if (G.length < 2) return false;
    const n = norm(k), kk = TEG + n; let v = KESH.get(kk);
    if (v === undefined) {
      v = L.B.get(n); if (v === undefined) v = null;
      if (v === null) for (const q of L.BQ) { if (!q.re) qolipRe(q); const m = q.re.exec(n) || (q.re2 && q.re2.exec(n)); if (!m) continue; const V = {}, H = {}; let j = 1; for (let i = 1; i < q.ps.length; i += 2) { H[q.ps[i]] = m[j]; V[q.ps[i]] = m[j].indexOf(TEG) >= 0 ? null : tr(m[j], 1).s; j++; } if (Object.keys(V).some((i) => V[i] === null)) continue; v = toldir(q, V, H); break; }
      KESH.set(kk, v);
    }
    if (v === null) return false;
    const P = v.split(TEG); if (P.length !== G.length) return false;
    G.forEach((g, i) => g.forEach((c, j) => { if (c.__x === undefined) c.__uz = aslN(c); yoz(c, j ? '' : P[i]); }));
    return true;
  }
  function oldSon(n) {          // «<b>2</b> <span>tovar</span>»: son oldingi elementda boʻlsa, birlik shunga moslanadi
    for (let e = n, d = 0; e && d < 3; e = e.parentNode, d++) {
      let o = e.previousSibling; while (o && !/\S/.test(o.textContent || '')) o = o.previousSibling;
      if (!o) continue;
      while (o.lastChild) { o = o.lastChild; while (o.previousSibling && !/\S/.test(o.textContent || '')) o = o.previousSibling; }
      const s = o.nodeType === 3 ? aslN(o).trim() : ''; return SON.test(s) && !/%$/.test(s) ? soni(s) : null;
    }
    return null;
  }
  function matn(n) {
    const v = n.nodeValue; if (!v) return;
    if (n.__x === undefined ? n.__tr !== undefined && v === n.__tr : v !== n.__x) return;          // oʻzimiz yozgan tarjima
    const p = n.parentNode;
    if (p && p.childNodes.length > 1 && birga(p)) return;
    if (n.__x === undefined) n.__uz = v;
    const J = p && L.J.size && L.J.get(norm(v)); if (J) for (const j of J) if (p.closest(j[0])) { yoz(n, /^\s*/.exec(v)[0] + j[1] + /\s*$/.exec(v)[0]); return; }
    const B1 = BIR[til][norm(v)]; if (B1 && B1.indexOf('|') > 0) { const x = oldSon(n); if (x !== null) { yoz(n, /^\s*/.exec(v)[0] + shakl(B1, x) + /\s*$/.exec(v)[0]); return; } }
    if (p && p.tagName === 'OPTION' && (!p.hasAttribute('value') || p.__qiy)) { p.__qiy = 1; p.setAttribute('value', v.replace(BOSH, ' ').trim()); }          // <option> qiymati asl matn boʻlib qoladi
    yoz(n, t(v));
  }
  function atr(el, a) {
    const v = el.getAttribute(a); if (!v) return;
    const S = el.__uzA || (el.__uzA = {}), s = S[a]; if (s && s[1] === v) return;
    const r = a === 'data-s' ? tk('qisqa', v) : t(v); S[a] = [v, r];          // data-s: tor yon menyu tugmasi ostidagi qisqa nom (CSS attr)
    el.setAttribute('data-uz-' + a, v); if (r !== v) el.setAttribute(a, r);
  }
  /* Ilova oʻzi qoʻygan soʻz turadigan kiritish joyi (data-til-v): «Xaridor 1», «Ogʻirligi», «Elektrik usta». Ekranda tarjimasi turadi, .value esa asl soʻzni beradi, bazaga tarjima tushmaydi.
     Odam oʻzgartirgan boʻlsa — uning yozgani. Qidiruv va erkin matn joylariga qoʻyilmaydi: odam yozayotgan soʻz almashib qolardi. data-til-v="birlik" — oʻlchov birligi */
  const PV = W.HTMLInputElement && Object.getOwnPropertyDescriptor(W.HTMLInputElement.prototype, 'value');
  function qiymat(el, v) {
    let r = v; if (L && v) { const n = norm(v), b = el.getAttribute('data-til-v') === 'birlik' && (BIRS[til][n] || BIR[til][n]), x = b ? null : tr(v, 0); r = b ? b.split('|')[0] : x.ok ? x.s : v; }
    el.__vt = r !== v ? [v, r] : null; if (PV.get.call(el) !== r) PV.set.call(el, r);
  }
  function kirit(el) {
    if (!PV) return;
    if (!el.__kt) { el.__kt = 1; Object.defineProperty(el, 'value', { configurable: true, get() { const v = PV.get.call(el); return el.__vt && el.__vt[1] === v ? el.__vt[0] : v; }, set(v) { qiymat(el, v === null || v === undefined ? '' : String(v)); } }); }
    qiymat(el, el.value);
  }
  function yur(ild) {
    if (ild.nodeType === 3) { if (!maxsus(ild.parentNode)) matn(ild); return; }
    if (ild.nodeType === 1 && maxsus(ild)) { if (ild.tagName === 'TEXTAREA') ATR.forEach((a) => { if (ild.hasAttribute(a)) atr(ild, a); }); return; }
    if (ild.nodeType !== 1 && ild.nodeType !== 9 && ild.nodeType !== 11) return;
    const T = (ild.ownerDocument || ild).createTreeWalker(ild, 5, { acceptNode: (x) => (x.nodeType === 1 && (/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(x.tagName) || x.getAttribute('data-til') === 'yoq') ? 2 : 1) });
    let n = T.currentNode; const M = [];
    do { if (n.nodeType === 3) { const p = n.parentNode; if (!(p && (p.tagName === 'TEXTAREA' || p.isContentEditable))) M.push(n); } else if (n.nodeType === 1 && n.hasAttributes()) { for (const a of ATR) if (n.hasAttribute(a)) atr(n, a); if (n.tagName === 'INPUT' && n.hasAttribute('data-til-v')) kirit(n); } } while ((n = T.nextNode()));
    M.forEach(matn);
  }
  const SOZL = { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATR };
  let yon = false; const ILD = [];          // Shadow DOM ildizlari
  const ildizlar = () => { for (let i = ILD.length - 1; i >= 0; i--) if (!ILD[i].deref()) ILD.splice(i, 1); return ILD.map((r) => r.deref()).filter(Boolean); };
  function hodisa(R) { for (const r of R) { try { if (r.type === 'childList') r.addedNodes.forEach((n) => { if (n.isConnected) yur(n); }); else if (r.type === 'characterData') { if (!maxsus(r.target.parentNode)) matn(r.target); } else atr(r.target, r.attributeName); } catch (e) { try { W.console.error('[til]', e); } catch (z) { /* yoʻq */ } } } }
  const kuz = new W.MutationObserver(hodisa);          // bir marta, eng birinchi yaratiladi: boshqa kuzatuvchilar (qo-anim) tarjima qilingan matnni koʻradi
  function yoq() {          // ekrandagi hamma tarjima asliga qaytadi
    const q = (ild) => { const T = D.createTreeWalker(ild, 5); let n = T.currentNode; do { if (n.nodeType === 3) { if (n.__x !== undefined) { if (n.__tr !== undefined && n.nodeValue !== n.__x) n.nodeValue = n.__x; } else if (n.__uz !== undefined && n.nodeValue === n.__tr) n.nodeValue = n.__uz; delete n.__tr; delete n.__uz; } else if (n.nodeType === 1 && n.__vt) { if (PV.get.call(n) === n.__vt[1]) PV.set.call(n, n.__vt[0]); n.__vt = null; } if (n.nodeType === 1 && n.__uzA) { for (const a in n.__uzA) { if (n.getAttribute(a) === n.__uzA[a][1]) n.setAttribute(a, n.__uzA[a][0]); n.removeAttribute('data-uz-' + a); } delete n.__uzA; } } while ((n = T.nextNode())); };
    if (yon) { kuz.disconnect(); yon = false; q(D); ildizlar().forEach(q); }
  }
  function yoqish() {
    if (!L || yon) return;
    yon = true; kuz.observe(D, SOZL); yur(D);
    ildizlar().forEach((r) => { kuz.observe(r, SOZL); yur(r); });
  }
  const AS = W.Element.prototype.attachShadow;
  if (AS) W.Element.prototype.attachShadow = function (o) { const r = AS.call(this, o); ILD.push(typeof W.WeakRef === 'function' ? new W.WeakRef(r) : { deref: () => r }); if (yon) kuz.observe(r, SOZL); return r; };

  // ---------------------------------------------------------------- tilni yuklash va almashtirish
  let soniq = '';          // oxirgi tanlangani: ketma-ket ikki marta bosilsa, sekin yuklangan birinchisi keyingisini bosib ketmaydi
  function qosh(k, x, q, b) { LUGAT[k] = yasa(x, q, b || []); }          // til-ru.js, til-en.js shuni chaqiradi
  const yukla = (k) => (LUGAT[k] || k === 'uz' ? Promise.resolve(true) : new Promise((ok) => { const s = D.createElement('script'); s.src = ASOS + 'til-' + k + '.js'; s.onload = () => ok(!!LUGAT[k]); s.onerror = () => ok(false); (D.head || D.documentElement).appendChild(s); }));
  function tatbiq(k) { yoq(); til = k; L = LUGAT[k] || null; KESH.clear(); NOM = new Set(); nomEski = 1; try { D.documentElement.lang = k; } catch (e) { /* yoʻq */ } yoqish(); }
  async function qoy(k, o) {
    if (TILLAR.indexOf(k) < 0) return false;
    soniq = k; if (!(await yukla(k)) || soniq !== k) return false;
    if (!(o && o.eslama)) { try { if (k === 'uz') W.localStorage.removeItem(KEY); else W.localStorage.setItem(KEY, k); } catch (e) { /* joy yoʻq */ } }
    if (k !== til) tatbiq(k);
    dastur(k); xabar('qo-til', k);
    return true;
  }
  const dastur = (k) => { try { if (W.qoHost && W.qoHost.til) W.qoHost.til(k); if (W.QOApp && W.QOApp.til) W.QOApp.til(k); } catch (e) { /* eski dastur */ } };          // Windows menyusi, Android xabarlari
  const xabar = (n, d) => { try { W.dispatchEvent(new W.CustomEvent(n, { detail: d })); } catch (e) { /* yoʻq */ } };
  const tanla = (k) => qoy(k).then((ok) => { if (ok) xabar('qo-til-tanla', k); return ok; });
  const NOMI = { uz: 'Oʻzbekcha', ru: 'Русский', en: 'English' };
  const tanlov = (self, tun) => ({ L: TILLAR.map((k) => { const on = k === til; return { k, nom: NOMI[k], on: String(on), bg: on ? (tun ? '#3A414A' : '#FFFFFF') : 'transparent', fg: on ? (tun ? '#ECEFF3' : '#141A2E') : (tun ? '#C5CCD5' : '#4A5463'), sh: on ? '0 1px 2px rgba(24, 32, 44, 0.12)' : 'none', go: () => tanla(k).then(() => self.setState({ _til: k })) }; }) });
  function asl(el, aj) {          // aj: '\n' boʻlsa, har yozuv alohida qatorda (innerText kabi). Koʻrinmaydigan yozuv olinmaydi
    if (!el) return ''; if (!yon) return el.innerText === undefined ? el.textContent : el.innerText;
    const T = D.createTreeWalker(el, 4), L = []; let n;
    while ((n = T.nextNode())) { const p = n.parentElement; if (p && p.checkVisibility && !p.checkVisibility()) continue; const s = aslN(n).replace(BOSH, ' ').trim(); if (s) L.push(s); }
    return L.join(aj || ' ');
  }
  const aslA = (el, a) => { const s = el && el.__uzA && el.__uzA[a]; return s && s[1] === el.getAttribute(a) ? s[0] : el ? el.getAttribute(a) : null; };
  function hujjat(d) { if (L && d) { try { d.documentElement.lang = til; } catch (e) { /* yoʻq */ } yur(d); } }
  const sodda = (s) => String(s || '').toLowerCase().replace(TUTUQ, '').replace(/ё/g, 'е');
  W.QOTil = { v: 1, TILLAR, NOMI, til: () => til, qoy, tanla, tanlov, t, matn: (s) => (L && s ? String(s).split('\n').map(t).join('\n') : s), hujjat, tk, nom: (s) => (L && STANDART.has(norm(s)) ? t(s) : s), asl, aslA, qosh, hozir: (el) => { if (yon && L && el) yur(el); }, yangila: () => { nomEski = 1; }, top: (h, q, n) => !q || h.indexOf(q) >= 0 || !!(W.QOGapTil && W.QOGapTil.topil(h, q, n)), odam: (h, q) => !q || h.indexOf(q) >= 0 || !!(W.QOGapTil && W.QOGapTil.odam(h, q)), mos: (q, s) => { const a = sodda(q); return !a || sodda(s).indexOf(a) >= 0 || (!!L && sodda(t(s)).indexOf(a) >= 0); },
    sinov: (on) => { yoqM = on ? new Map() : null; KESH.clear(); return yoqM; }, _tr: (s) => { nomlar(); return L ? tr(String(s), 0) : { s, ok: true }; } };
  try { W.addEventListener('qo-db', () => { nomEski = 1; }); W.addEventListener('storage', (e) => { if (!e.key || /^qo-db-/.test(e.key)) nomEski = 1; }); } catch (e) { /* yoʻq */ }

  dastur(til);
  // sahifa ochilishida: lugʻat boshqa skriptlardan oldin yuklanadi, shuning uchun oʻzbekchasi bir lahza ham koʻrinmaydi
  if (til !== 'uz') {
    try { D.documentElement.lang = til; } catch (e) { /* yoʻq */ }
    if (D.readyState === 'loading' && D.currentScript) D.write('<script src="' + ASOS + 'til-' + til + '.js"><\/script><script>window.QOTil._boshla()<\/script>');
    else yukla(til).then((ok) => { if (ok) { L = LUGAT[til]; yoqish(); } });
  }
  W.QOTil._boshla = () => { if (!LUGAT[til]) { til = 'uz'; try { D.documentElement.lang = 'uz'; } catch (e) { /* yoʻq */ } return; } L = LUGAT[til]; yoqish(); };
})(window);
/*qo-til:end*/
