/* Bosh sahifa: jonli kassa va uning izi (buyurtma, kechki hisobot), skaner, nasiya, tungi shahar, ariza.
   Gapni roʻyxatga aylantiradigan qism dasturning oʻzidan olingan (qo-ovoz.js), katalog — 200 ta namuna mahsulot. */
{
  const D = document, $ = (s) => D.querySelector(s), $$ = (s, r) => [...(r || D).querySelectorAll(s)];
  const RU = D.documentElement.lang === 'ru', t = (uz, ru) => (RU ? ru : uz);
  const jim = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const son = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  const miq = (q) => String(Math.round(q * 1000) / 1000).replace('.', ',');
  const el = (tag, sinf, matn) => { const x = D.createElement(tag); if (sinf) x.className = sinf; if (matn != null) x.textContent = matn; return x; };
  const tug = (sinf, matn, ish, yorliq) => { const b = el('button', sinf, matn); b.type = 'button'; if (yorliq) b.setAttribute('aria-label', yorliq); b.addEventListener('click', ish); return b; };

  // ------------------------------------------------ katalog va gap ajratuvchi
  const K = window.QO_KATALOG, BY = {};
  K.pr.forEach((r) => { BY[r[0]] = { id: r[0], uz: r[1], cat: r[2], unit: r[3], price: r[4], d: r[5], ru: r[6] }; });
  const nom = (id) => (RU ? BY[id].ru : BY[id].uz), birlik = (id) => (RU ? K.bu[BY[id].unit] || BY[id].unit : BY[id].unit);
  const E = QOV.build(K.pr.map((r) => ({ id: r[0], name: r[1], cat: r[2], unit: r[3], price: r[4], d: r[5] })), K.cu, { cats: K.ca });
  let S = QOV.newState(), H = QOV.session(E, (id) => BY[id].price);

  // Ruscha gap: ajratuvchi oʻzbekcha soʻzlarni yaxshiroq biladi, eng koʻp uchraydiganlari almashtiriladi
  const SONLAR = { один: 1, одна: 1, одну: 1, одно: 1, два: 2, две: 2, три: 3, четыре: 4, пять: 5, шесть: 6, семь: 7, восемь: 8, девять: 9, десять: 10, пятнадцать: 15, двадцать: 20, тридцать: 30, сорок: 40, пятьдесят: 50, сто: 100 };
  const RUS = [
    [/(перв|втор|трет|четв[её]рт)\S*\s+(покупател|клиент)\S*/g, (m, a) => ({ перв: 'birinchi', втор: 'ikkinchi', трет: 'uchinchi' }[a] || 'toʻrtinchi') + ' xaridorga'],
    [/(^|[\s,])втором[уе](?=[\s,])/g, '$1ikkinchi xaridorga'], [/(^|[\s,])треть(ему|ей)(?=[\s,])/g, '$1uchinchi xaridorga'],
    [/акмал\S*/g, 'akmal akaga'], [/бекзод\S*/g, 'bekzodga'], [/жасур\S*/g, 'jasurga'], [/дил?шод\S*/g, 'dilshod akaga'],
    [/двойн\S*\s+розет\S*/g, '2 oʻrinli rozetka'], [/розет\S*/g, 'rozetka'], [/удлинител\S*/g, 'uzaytirgich'], [/выключател\S*/g, 'viklyuchatel'],
    [/меш(ок|ка|ков|ке|кам)(?=[\s,]|$)/g, 'qop'], [/цемент\S*/g, 'sement'], [/перчат\S*/g, 'qoʻlqop'], [/молот\S*/g, 'bolgʻa'], [/рулет\S*/g, 'ruletka'], [/изолент\S*/g, 'izolenta'],
    [/силикон\S*|герметик\S*/g, 'silikon'], [/эмал\S*/g, 'emal'], [/краск\S*/g, 'boʻyoq'], [/смесител\S*/g, 'smesitel'], [/шаров\S*\s+кран\S*|кран\S*/g, 'sharli kran'], [/саморез\S*/g, 'samorez'],
    [/(^|\s)ещ[её]\s/g, '$1yana '], [/(убер\S*|удал\S*|убрать)\s+(\S+)/g, '$2 olib tashla'], [/пар[аы]?(?=\s+qoʻlqop)/g, ''], [/штук[аи]?|шт\.?(?=\s)/g, ''],
  ];
  function tayyorla(g) {
    if (!/[а-яё]/i.test(g)) return g;
    let s = ' ' + g.toLowerCase() + ' ';
    s = s.replace(/[а-яё]+/g, (w) => (SONLAR[w] ? String(SONLAR[w]) : w));
    RUS.forEach(([a, b]) => { s = s.replace(a, b); });
    s = s.replace(/(\S+)\s+(?:пусть\s+)?(?:будет|станет)\s+(\d+)/g, '$1 $2 ta boʻlsin');
    return s.trim();
  }

  // ------------------------------------------------ javon va kun hisobi
  const JAV = {};                                                                    // id → {q, m, b, yorliq, svg}
  const BOSH = window.QO_JAVON;
  BOSH.forEach((m) => { const b = $('.mol[data-id="' + m.id + '"]'); JAV[m.id] = Object.assign({ tugma: b, yorliq: b.querySelector('.yorliq'), son: b.querySelector('small'), sotildi: 0, siz: 0 }, m); });
  const kun = { savdo: 0, chek: 0, naqd: 0, karta: 0, nasiya: 0 };
  let tolov = 'naqd', tegdi = false, namoyish = 0;

  const savatda = (id) => S.lists.reduce((a, l) => a + l.items.reduce((c, x) => c + (x.pid === id ? x.qty : 0), 0), 0);
  function javon(ur) {
    for (const m of BOSH) {
      const j = JAV[m.id], q = Math.max(0, j.q - j.sotildi - savatda(m.id)), matn = miq(q) + ' ' + (m.u ? birlik(m.id) : t('ta', 'шт.'));
      if (j.son.textContent !== matn) { j.son.textContent = matn; if (ur) { j.son.classList.remove('urdi'); void j.son.offsetWidth; j.son.classList.add('urdi'); } }
      j.yorliq.classList.toggle('kam', q < j.m);
    }
  }

  // ------------------------------------------------ chek
  const chekQ = $('#qatorlar'), izoh = $('#izoh'), maydon = $('#gap');
  const hozir = () => S.lists.find((l) => l.id === S.cur) || S.lists[0];
  const jami = (l) => (l ? l.items.reduce((a, x) => a + (x.pid ? x.qty * (x.price || BY[x.pid].price) : 0), 0) : 0);
  const odam = (l) => (RU ? l.name.replace(/^(\d+)-xaridor$/, 'Покупатель $1').replace(/^Akmal xon$/, 'Акмал') : l.name.replace(/^Akmal xon$/, 'Akmal aka'));
  let ochiq = null, yangilar = new Set();

  function chiz() {
    const l = hozir();
    $('#odamlar').replaceChildren(...(S.lists.length ? S.lists : [{ id: 0, name: '1-xaridor', items: [] }]).map((x) => {
      const b = tug('', odam(x) + (x.items.length && x !== l ? ' · ' + x.items.length : ''), () => { S.cur = x.id; ochiq = null; chiz(); }); b.setAttribute('aria-pressed', String(!l || x.id === l.id)); return b;
    }));
    const Q = (l ? l.items : []).slice(-6);
    if (!Q.length) chekQ.replaceChildren(el('p', 'hech', t('Chek boʻsh. Gap yozing yoki javondagi molni bosing.', 'Чек пуст. Напишите фразу или нажмите на товар.')));
    else {
      chekQ.replaceChildren(...Q.map((x) => {
        const q = el('div', 'qator' + (yangilar.has(x.n) ? ' yangi' : '')); q.dataset.n = x.n; q.dataset.p = x.pid || '';
        if (!x.pid) {
          q.append(el('span', 'nom', t('Katalogda topilmadi: ', 'Нет в каталоге: ') + '«' + x.raw + '»'), tug('', t('Olib tashlash', 'Убрать'), () => { l.items.splice(l.items.indexOf(x), 1); chiz(); }));
          return q;
        }
        const s = el('span', 'son'), b = el('b', '', miq(x.qty)), n = nom(x.pid);
        const oz = (d) => { x.qty = Math.max(0, Math.round((x.qty + d) * 1000) / 1000); if (!x.qty) l.items.splice(l.items.indexOf(x), 1); yangilar.clear(); chiz(); };
        s.append(tug('', '−', () => oz(-1), n + ': ' + t('kamaytirish', 'меньше')), b, tug('', '+', () => oz(1), n + ': ' + t('koʻpaytirish', 'больше')), el('span', '', birlik(x.pid) + ' × ' + son(x.price || BY[x.pid].price)));
        q.append(el('span', 'nom', n), el('span', 'jam', son(x.qty * (x.price || BY[x.pid].price))), s);
        const alt = (x.alts || []).filter((i) => i !== x.pid && BY[i]).slice(0, 3);
        if (alt.length && (yangilar.has(x.n) || ochiq === x.n) && Q.length < 5) {
          const c = el('div', 'boshqa', t('Boshqasi kerakmidi?', 'Нужен другой?'));
          alt.slice(0, 2).forEach((i) => c.append(tug('', nom(i), () => { const eski = x.pid; x.pid = i; x.price = BY[i].price; x.alts = [eski].concat(x.alts.filter((z) => z !== i)); ochiq = x.n; yangilar.clear(); chiz(); })));
          q.append(c);
        }
        return q;
      }));
      if (l.items.length > 6) chekQ.prepend(el('p', 'son', t('Yana ', 'Ещё ') + (l.items.length - 6) + t(' ta mahsulot yuqorida', ' товаров выше')));
    }
    $('#jami').textContent = son(jami(l));
    $('#sot').disabled = !jami(l); $('#bekor').disabled = !S.undo || !S.undo.length;
    javon(true);
  }

  function uch(id, n) {                                                              // mol javondan chekka uchadi
    const j = JAV[id], q = chekQ.querySelector('[data-n="' + n + '"]'); if (jim || !j || !q) return;
    const a = j.tugma.querySelector('svg').getBoundingClientRect(), b = q.getBoundingClientRect(); if (a.bottom < 0 || a.top > innerHeight) return;
    const c = j.tugma.querySelector('svg').cloneNode(true); c.setAttribute('class', 'uchgan'); D.body.append(c);
    const x0 = a.left + a.width / 2 - 40, y0 = a.top + a.height / 2 - 40, x1 = b.left + 10, y1 = Math.min(b.top, innerHeight - 60) - 20;
    c.animate([{ transform: `translate(${x0}px,${y0}px)` }, { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 70}px) rotate(14deg)`, offset: .5 }, { transform: `translate(${x1}px,${y1}px) scale(.35)`, opacity: .3 }], { duration: 560, easing: 'cubic-bezier(.4,0,.5,1)' }).onfinish = () => c.remove();
  }

  const belgila = () => { S.undo = S.undo || []; S.undo.push(JSON.stringify({ lists: S.lists, cur: S.cur, seq: S.seq, n: S.n })); };
  function ayt(gap) {
    const matn = gap.trim(); if (!matn) return false;
    const oldin = new Map(); S.lists.forEach((l) => l.items.forEach((x) => oldin.set(x.n, x.pid + '/' + x.qty)));
    H.say(S, [{ t: tayyorla(matn) }]);
    yangilar = new Set(); const uchadi = [];
    S.lists.forEach((l) => l.items.forEach((x) => { if (oldin.get(x.n) !== x.pid + '/' + x.qty) { yangilar.add(x.n); if (x.pid) uchadi.push([x.pid, x.n]); } }));
    ochiq = null; chiz();
    const kochdi = oldin.size !== S.lists.reduce((a, l) => a + l.items.length, 0);
    izoh.classList.toggle('xato', !yangilar.size && !kochdi);
    if (!yangilar.size && !kochdi) izoh.textContent = t('Tushunmadim. Masalan, «ikkita lampa» deb koʻring.', 'Не понял. Попробуйте, например, «две лампочки».');
    else {
      const kam = uchadi.map(([p]) => JAV[p]).find((j) => j && j.sotildi + savatda(j.id) > j.q);
      izoh.textContent = kam ? t(`${kam.uz}: javonda ${kam.q - kam.sotildi} ta bor, qolgani buyurtmaga yoziladi.`, `${kam.ru}: на полке ${kam.q - kam.sotildi}, остальное попадёт в заказ.`) : t('Yozildi. Yana nima?', 'Записано. Что ещё?');
    }
    uchadi.slice(0, 4).forEach(([p, n], i) => setTimeout(() => uch(p, n), i * 90));
    return true;
  }

  $('#ayt').addEventListener('submit', (e) => { e.preventDefault(); toxta(); if (ayt(maydon.value)) maydon.value = ''; });
  $('#gaplar').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; toxta(); ayt(b.textContent.replace(/[«»]/g, '')); maydon.value = ''; });
  $('#javon').addEventListener('click', (e) => {
    const b = e.target.closest('.mol'); if (!b) return; toxta(); maydon.value = '';
    const id = b.dataset.id; let l = hozir(); belgila();
    if (!l) { S = QOV.newState(); S.undo = S.undo || []; l = hozir(); }
    if (!l) { ayt(BY[id].uz + ' 1 ' + BY[id].unit); return; }
    let x = l.items.find((z) => z.pid === id);
    if (x) x.qty += 1; else { S.n = (S.n || 0) + 1; x = { pid: id, name: '', qty: 1, price: BY[id].price, conf: 'ok', raw: '', alts: [], n: S.n }; l.items.push(x); }
    yangilar = new Set([x.n]); chiz(); uch(id, x.n);
  });
  $('#tolov').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; tolov = b.dataset.t; $$('button', $('#tolov')).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); });
  $('#bekor').addEventListener('click', () => { toxta(); if (QOV.undo(S)) { yangilar.clear(); chiz(); izoh.classList.remove('xato'); izoh.textContent = t('Oxirgi amal qaytarildi.', 'Последнее действие отменено.'); } });
  $('#sot').addEventListener('click', () => {
    toxta(); const l = hozir(), j = jami(l); if (!j) return;
    l.items.forEach((x) => { if (JAV[x.pid]) { JAV[x.pid].sotildi += x.qty; JAV[x.pid].siz += x.qty; } });
    kun.savdo += j; kun.chek += 1; kun[tolov] += j;
    S.lists.splice(S.lists.indexOf(l), 1);
    if (S.lists.length) S.cur = S.lists[0].id; else S = QOV.newState();
    S.undo = []; H.reset(); yangilar.clear();
    const m = $('#muhr'); m.classList.remove('ur'); void m.offsetWidth; m.classList.add('ur');
    izoh.classList.remove('xato'); izoh.textContent = t('Sotildi: ', 'Продано: ') + son(j) + t(' soʻm. Bu savdo kechki hisobotda koʻrinadi.', ' сум. Эта продажа появится в вечернем отчёте.');
    chiz(); $('#tablo').textContent = son(kun.savdo); buyurtma(); hisobot();
  });

  // ------------------------------------------------ 17:50 buyurtma: chegaradan tushgan mollar oʻzi yoziladi
  function buyurtma() {
    const L = BOSH.map((m) => JAV[m.id]).filter((j) => j.q - j.sotildi < j.m).sort((a, b) => b.siz - a.siz).slice(0, 5);
    const rasm = (g) => { const s = D.createElementNS('http://www.w3.org/2000/svg', 'svg'), u = D.createElementNS('http://www.w3.org/2000/svg', 'use'); s.setAttribute('viewBox', '0 0 120 120'); s.setAttribute('aria-hidden', 'true'); u.setAttribute('href', '#g-' + g); s.append(u); return s; };
    const Q = L.map((j) => ({ g: j.g, n: RU ? j.ru : j.uz, q: Math.max(0, j.q - j.sotildi), u: j.u ? birlik(j.id) : t('ta', 'шт.'), b: j.b + Math.max(0, j.sotildi - j.q), siz: j.siz, to: nom(j.id), bu: birlik(j.id) }));
    Q.push({ g: 'quti', n: t('Montaj koʻpigi', 'Монтажная пена'), q: 3, u: t('ta', 'шт.'), b: 24, siz: 0, to: t('Montaj koʻpigi', 'Пена монтажная'), bu: t('dona', 'шт.') });
    $('#buy').replaceChildren(...Q.map((x) => {
      const li = el('li'), s = el('span', '', t(`${miq(x.q)} ${x.u} qoldi`, `осталось ${miq(x.q)} ${x.u}`) + (x.siz ? ' ' : ''));
      if (x.siz) s.append(el('mark', '', t('siz sotdingiz', 'вы продали')));
      li.append(rasm(x.g), el('strong', '', x.n), s, el('b', '', '+' + miq(x.b))); return li;
    }));
    $('#buy-matn').textContent = t('Assalomu alaykum. Ertaga kerak:', 'Здравствуйте. Нужно на завтра:') + Q.map((x) => '\n' + x.to + ', ' + miq(x.b) + ' ' + x.bu).join('');
  }

  // ------------------------------------------------ 20:30 hisobot
  const A = { ustun: $$('#ustunlar i'), jami: 5470000, chek: 38, naqd: 3120000, nasiya: 900000, foyda: 1030000 };
  const SOAT = [180, 410, 620, 540, 890, 610, 380, 470, 560, 430, 260, 120];
  function hisobot() {
    const v = kun.savdo / 1000, eng = Math.max(1100, 180 + v);
    A.ustun.forEach((i, k) => { const u = i.lastElementChild; u.style.height = (SOAT[k] / eng * 100).toFixed(1) + '%'; if (!k) i.firstElementChild.style.height = (v / eng * 100).toFixed(1) + '%'; });
    $('#h-jami').textContent = son(A.jami + kun.savdo); $('#h-chek').textContent = A.chek + kun.chek; $('#h-naqd').textContent = son(A.naqd + kun.naqd);
    $('#h-nasiya').textContent = son(A.nasiya + kun.nasiya); $('#h-foyda').textContent = son(A.foyda + kun.savdo * .18);
    const z = $('#h-izoh'); z.replaceChildren(el('i'), t('Sariq ustun sizniki: ', 'Жёлтый столбик ваш: чеков ') + kun.chek + t(' ta chek, ', ', на ') + son(kun.savdo) + t(' soʻm. Qolgani namuna raqamlar.', ' сум. Остальные цифры учебные.'));
  }

  // ------------------------------------------------ namoyish: birinchi marta oʻzi bitta gap aytib koʻrsatadi
  function toxta() { tegdi = true; clearTimeout(namoyish); }
  function namoyishQil() {
    const g = t('ikkinchi xaridorga uch qop sement', 'второму покупателю три мешка цемента'); let i = 0;
    maydon.value = '';
    const yoz = () => { if (tegdi) return; maydon.value = g.slice(0, ++i); namoyish = setTimeout(i < g.length ? yoz : () => { if (tegdi) return; ayt(g); namoyish = setTimeout(() => { if (!tegdi) { maydon.value = ''; izoh.textContent = t('Endi siz ayting: xaridorga nima kerak?', 'Теперь вы: что нужно покупателю?'); } }, 1500); }, i < g.length ? 38 : 350); };
    yoz();
  }
  maydon.addEventListener('focus', () => { if (!tegdi) { toxta(); maydon.value = ''; } });
  maydon.addEventListener('input', () => {
    if (!tegdi) toxta();
    let P = new Set(); try { if (maydon.value.trim().length > 2) H.peek(S, tayyorla(maydon.value)).ops.forEach((o) => { if (o.pid) P.add(o.pid); }); } catch (e) { P = new Set(); }
    BOSH.forEach((m) => JAV[m.id].tugma.classList.toggle('yoniq', P.has(m.id)));
  });

  // sahifa ochilganda chekda turgan uchta qator haqiqiy holatga oʻtadi
  H.say(S, [{ t: 'uchta rozetka, ikkita lampa, besh metr kabel' }]); S.undo = S.undo || [];
  chiz(); buyurtma();
  if (!jim) namoyish = setTimeout(namoyishQil, 2600);

  D.addEventListener('click', (e) => { const b = e.target.closest('[data-gap]'); if (!b) return; toxta(); $('#kassa').scrollIntoView({ behavior: jim ? 'auto' : 'smooth' }); maydon.value = b.dataset.gap; setTimeout(() => { S = QOV.newState(); S.undo = []; H.reset(); ayt(b.dataset.gap); }, jim ? 0 : 900); });

  // ------------------------------------------------ mikrofon (Chrome va Edge; ovozni brauzer matnga aylantiradi)
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition, mik = $('#mik');
  if (SR) {
    mik.hidden = false; let r = null, oraliq = '';
    const XATO = { 'not-allowed': t('Mikrofonga ruxsat berilmadi. Yozib koʻring, xuddi shunday ishlaydi.', 'Нет доступа к микрофону. Напишите текстом, работает так же.'), 'language-not-supported': t('Bu brauzer oʻzbekcha eshitmaydi. Yozib koʻring yoki Chrome da oching.', 'Этот браузер не распознаёт речь. Напишите текстом или откройте в Chrome.'), network: t('Ovoz uchun internet kerak. Yozib koʻring.', 'Для голоса нужен интернет. Напишите текстом.') };
    XATO['service-not-allowed'] = XATO['audio-capture'] = XATO['not-allowed'];
    mik.addEventListener('click', () => {
      toxta(); if (r) { r.stop(); return; }
      r = new SR(); r.lang = t('uz-UZ', 'ru-RU'); r.interimResults = true; oraliq = ''; maydon.value = '';
      r.onstart = () => { mik.classList.add('eshit'); izoh.classList.remove('xato'); izoh.textContent = t('Eshityapman… Masalan: «beshta qoʻlqop, bitta bolgʻa»', 'Слушаю… Например: «пять пар перчаток, один молоток»'); };
      r.onresult = (e) => { oraliq = [...e.results].map((x) => x[0].transcript).join(' ').trim(); maydon.value = oraliq; };
      r.onerror = (e) => { if (e.error === 'no-speech' || e.error === 'aborted') return; izoh.classList.add('xato'); izoh.textContent = XATO[e.error] || XATO['not-allowed']; };
      r.onend = () => { r = null; mik.classList.remove('eshit'); if (oraliq) { ayt(oraliq); maydon.value = ''; } };
      try { r.start(); } catch (e) { r = null; izoh.textContent = XATO['not-allowed']; }
    });
  }

  // ------------------------------------------------ 10:15 skaner
  $('#skan-mol').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; const id = b.dataset.id, j = JAV[id], v = $('#skan-varaq'), q = Math.max(0, j.q - j.sotildi);
    $$('button', $('#skan-mol')).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $('#skan-rasm use').setAttribute('href', '#g-' + j.g);
    v.querySelector('[data-k=nom]').textContent = nom(id); v.querySelector('[data-k=narx]').textContent = son(j.n) + ' ' + t('soʻm', 'сум');
    v.querySelector('[data-k=qol]').textContent = miq(q) + ' ' + birlik(id); v.querySelector('[data-k=olch]').style.width = Math.min(100, q / (j.m * 4) * 100) + '%';
    v.classList.remove('kel'); void v.offsetWidth; v.classList.add('kel');
  });

  // ------------------------------------------------ 15:10 yuz ifodasi
  const YUZ = {
    vaqtida: ['#D5F0E1', '#167F55', 'M46 88Q74 118 102 88', t('Vaqtida toʻlaydi', 'Платит вовремя'), '#0F5E3E', '1 060 000', '940 000', t('14 kun', '14 дней')],
    kech: ['#FEF0B8', '#A34A06', 'M46 96Q74 96 102 96', t('Kechikib toʻlagan', 'Платил с опозданием'), '#7A3804', '1 640 000', '360 000', t('2 kun qoldi', 'ещё 2 дня')],
    qarz: ['#FFD9D2', '#CF2F17', 'M46 106Q74 80 102 106', t('Muddati oʻtgan qarzi bor', 'Есть просроченный долг'), '#9A1D0A', '2 180 000', '0', t('21 kun oʻtdi', 'просрочен 21 день')],
    yangi: ['#F4F8F5', '#7D9388', '', t('Hali baholanmagan', 'Пока без оценки'), '#47625A', '0', t('belgilanmagan', 'не задан'), t('nasiya yoʻq', 'долга нет')],
  };
  $('#yuz-tanlov').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; const y = YUZ[b.dataset.h], s = $('#yuz'), m = $('#yuz-matn');
    $$('button', $('#yuz-tanlov')).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const f = s.querySelector('.fon'), o = s.querySelector('.ogiz'); f.setAttribute('fill', y[0]); f.setAttribute('stroke', y[1]); f.setAttribute('stroke-dasharray', y[2] ? '' : '14 12'); s.querySelector('.koz').setAttribute('fill', y[1]);
    s.querySelector('.koz').style.display = y[2] ? '' : 'none'; o.setAttribute('stroke', y[1]); o.setAttribute('d', y[2] || 'M74 74h0');
    m.textContent = y[3]; m.style.background = y[0]; m.style.color = y[4]; $('#n-qarz').textContent = y[5]; $('#n-limit').textContent = y[6]; $('#n-muddat').textContent = y[7];
  });

  // ------------------------------------------------ tungi shahar
  $('#tun-chek').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; const Y = b.dataset.b.split(' ');
    $$('button', $('#tun-chek')).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $$('figure', $('#shahar')).forEach((f) => f.classList.toggle('yon', Y.includes(f.dataset.k)));
  });

  // ------------------------------------------------ ariza: xabar matni tayyorlanadi, hech narsa saqlanmaydi
  const F = $('#ariza'), tg = $('#a-tg'); let telegram = '';
  const matn = () => {
    const v = (id) => $('#' + id).value.trim(), inv = F.dataset.kim === 'investor';
    return [t('Assalomu alaykum. Raqamli ombor saytidan yozyapman.', 'Здравствуйте. Пишу с сайта Raqamli ombor.'), inv ? t('Men investor yoki hamkorman.', 'Я инвестор или партнёр.') : t('Pilotda qatnashmoqchiman.', 'Хочу участвовать в пилоте.'), v('a-ism') && t('Ism: ', 'Имя: ') + v('a-ism'), v('a-tel') && t('Aloqa: ', 'Связь: ') + v('a-tel'), v('a-shahar') && t('Shahar: ', 'Город: ') + v('a-shahar'), !inv && v('a-soni') && t('Mahsulot turlari: ', 'Видов товара: ') + v('a-soni'), inv && v('a-nima') && t('Qiziqishim: ', 'Интерес: ') + v('a-nima'), v('a-izoh')].filter(Boolean).join('\n');
  };
  const yangila = () => { F.dataset.kim = F.elements.kim.value; if (telegram) tg.href = 'https://t.me/' + encodeURIComponent(telegram) + '?text=' + encodeURIComponent(matn()); };
  F.addEventListener('input', yangila); F.addEventListener('change', yangila);
  const kimdan = () => { if (location.hash === '#investor') { $('#kim-i').checked = true; yangila(); } }; addEventListener('hashchange', kimdan); kimdan();   // investorlar sahifasidagi «Yozish»
  F.addEventListener('submit', async (e) => {
    e.preventDefault(); const ok = await window.QONusxa(matn()), n = $('#a-natija');
    n.textContent = ok ? (telegram ? t('Matn nusxalandi. Telegramda oching va yuboring.', 'Текст скопирован. Откройте Telegram и отправьте.') : t('Matn nusxalandi. Telegram manzilimiz chiqishi bilan shu yerdan yuborsa boʻladi.', 'Текст скопирован. Как только появится наш Telegram, его можно будет отправить отсюда.')) : matn();
  });
  window.QOSozlama.then((s) => { if (s && s.aloqa.telegram) { telegram = s.aloqa.telegram; tg.hidden = false; $('#a-nusxa').className = 't hoshiya'; yangila(); } });
}
