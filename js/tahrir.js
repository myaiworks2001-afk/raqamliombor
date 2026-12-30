/* Tahrir rejimi (faqat sayt egasi uchun; js/umumiy.js yuklaydi): sahifadagi yozuvni bosib oʻzgartirish.
   Oʻzgarishlar shu brauzerda turadi (localStorage), saqlash sozlash.html da: tayyor matn GitHub dagi tahrir.json ga qoʻyiladi.
   Faqat sahifaning oʻz (statik) yozuvlari oʻzgaradi: js/umumiy.js dagi TUGUN roʻyxati. Skript chizgan yozuvlar va dastur namunasi kirmaydi. */
{
  const Q = window.QOTahrir, TA = Q.TA, D = document, K = D.documentElement;
  const el = (teg, sinf, matn) => { const x = D.createElement(teg); if (sinf) x.className = sinf; if (matn) x.textContent = matn; return x; };
  const tugma = (sinf, matn, ish) => { const b = el('button', sinf, matn); b.type = 'button'; b.addEventListener('click', ish); return b; };
  const sozlashga = (belgi) => { location.href = Q.ildiz + 'sozlash.html' + (belgi || ''); };

  D.head.append(el('style', '', `
.qt,.qt *{box-sizing:border-box;font:500 15px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:0;text-transform:none;text-shadow:none;margin:0}
.qt button{border:0;border-radius:10px;min-height:44px;padding:9px 14px;font-weight:700;cursor:pointer;text-align:center;color:#fff;background:#ffffff26}
.qt button:focus-visible,.qt textarea:focus-visible,.qt input:focus-visible{outline:3px solid #7fb2ff;outline-offset:1px}
.qt-panel{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;display:flex;gap:8px;align-items:center;padding:8px max(10px,env(safe-area-inset-left)) calc(8px + env(safe-area-inset-bottom));background:#0b1720;color:#fff;box-shadow:0 -2px 14px #0009}
.qt-rejim{display:flex;gap:3px;background:#ffffff1f;border-radius:12px;padding:3px}
.qt .qt-rejim button{background:none;min-height:40px;padding:8px 12px;font-weight:600}
.qt .qt-rejim button[aria-pressed=true]{background:#c6e25a;color:#0b1720;font-weight:700}
.qt-ayt{flex:1;min-width:0;font-size:13px;color:#d5e2ea;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.qt .qt-asosiy{background:#c6e25a;color:#0b1720}
.qt .qt-asosiy:disabled{opacity:.5}
.qt-chiq b{font-weight:700}
.qt-oyna{position:fixed;left:0;right:0;top:0;z-index:2147483001;background:#fff;color:#0b1720;padding:12px max(12px,env(safe-area-inset-left)) 14px;box-shadow:0 4px 22px #000a;max-height:72vh;overflow:auto}
.qt-oyna>div{max-width:720px;margin:0 auto;display:grid;gap:10px}
.qt-bosh{display:flex;justify-content:space-between;align-items:center;gap:10px}
.qt-bosh b{font-weight:800;font-size:16px}
.qt .qt-x{background:#0b17201a;color:#0b1720;min-width:44px;padding:9px 10px}
.qt-oyna textarea,.qt-oyna input{width:100%;border:2px solid #0b1720;border-radius:10px;padding:10px 12px;font-size:17px;font-weight:500;line-height:1.4;color:#0b1720;background:#fff;resize:vertical}
.qt-izoh{font-size:13.5px;color:#3d4d57;overflow-wrap:anywhere}
.qt-izoh.qt-xato{color:#a32a14;font-weight:700}
.qt-tugma{display:flex;flex-wrap:wrap;gap:8px}
.qt-tugma button{flex:1 1 130px}
.qt .qt-och{background:#0b17201a;color:#0b1720}
.qt-xabar{position:fixed;left:10px;right:10px;bottom:calc(72px + env(safe-area-inset-bottom));z-index:2147483001;display:flex;justify-content:center;pointer-events:none}
.qt-xabar span{max-width:560px;background:#0b1720;color:#fff;border-radius:12px;padding:11px 15px;box-shadow:0 0 0 2px #c6e25a,0 6px 18px #0009;font-size:14.5px}
.qt-belgi{position:absolute;z-index:2147482999;pointer-events:none;border-radius:4px;box-shadow:0 0 0 2px #c6e25a,0 0 0 4px #0b1720b3}
.qt-belgi.qt-ustida{box-shadow:0 0 0 1.5px #c6e25a,0 0 0 3px #0b172080}
html.qo-tr body{padding-bottom:calc(64px + env(safe-area-inset-bottom))!important}
html.qo-t,html.qo-t a,html.qo-t button,html.qo-t summary,html.qo-t label{cursor:pointer}
html.qo-t iframe,html.qo-t input,html.qo-t select,html.qo-t textarea,html.qo-t button:disabled{pointer-events:none}
html.qo-t .qt input,html.qo-t .qt textarea{pointer-events:auto}
@media(max-width:599px){.qt-ayt{display:none}.qt-panel{justify-content:space-between}.qt-chiq i{display:none}}
@media(min-width:600px){.qt-chiq b{display:none}}`));

  // --- pastki panel ---
  const panel = el('div', 'qt qt-panel'), rejimQ = el('div', 'qt-rejim'), ayt = el('span', 'qt-ayt');
  const bT = tugma('', 'Tahrir', () => rejim('t')), bK = tugma('', 'Koʻrish', () => rejim('k'));
  const bS = tugma('qt-asosiy', 'Saqlash', () => sozlashga('#saqlash'));
  const bC = tugma('qt-chiq', '', () => chiqish());
  bC.append(el('b', '', '✕'), el('i', '', 'Chiqish')); bC.setAttribute('aria-label', 'Tahrirdan chiqish'); bC.lastChild.style.fontStyle = 'normal';
  rejimQ.setAttribute('role', 'group'); rejimQ.setAttribute('aria-label', 'Rejim'); rejimQ.append(bT, bK);
  panel.setAttribute('role', 'region'); panel.setAttribute('aria-label', 'Saytni tahrirlash'); panel.append(rejimQ, ayt, bS, bC);
  const xabarQ = el('div', 'qt qt-xabar'); xabarQ.setAttribute('role', 'status');
  D.body.append(panel, xabarQ); K.classList.add('qo-tr');
  let xabarV = 0;
  const xabar = (m) => { clearTimeout(xabarV); xabarQ.replaceChildren(el('span', '', m)); xabarV = setTimeout(() => xabarQ.replaceChildren(), 4200); };
  const sanoq = () => { const n = TA.soni(Q.kutmoqda()); bS.textContent = n ? 'Saqlash (' + n + ')' : 'Saqlash'; return n; };

  // --- belgilash (bosilgan yozuv atrofidagi ramka) ---
  let belgilar = [];
  const belgiOch = () => { for (const b of belgilar) b.remove(); belgilar = []; };
  const tortlar = (n) => { const r = D.createRange(); r.selectNodeContents(n); return Array.from(r.getClientRects()).filter((q) => q.width > 0 && q.height > 0); };
  function belgila(R, sinf) {
    belgiOch();
    for (const x of R) for (const q of tortlar(x[0])) {
      const b = el('div', 'qt-belgi' + (sinf ? ' ' + sinf : '')); b.style.cssText = `left:${q.left + scrollX - 3}px;top:${q.top + scrollY - 2}px;width:${q.width + 6}px;height:${q.height + 4}px`;
      D.body.append(b); belgilar.push(b);
    }
  }

  // --- oynacha (tepada: telefon klaviaturasi pastni yopadi) ---
  let oyna = null, yopilganda = null, joy = 0;
  // Sahifa boshidagi yozuv oynacha ostida qolmasligi uchun: oynacha ochiq turganda sahifa uning boʻyicha pastga suriladi (koʻrinish joyidan qimirlamaydi)
  const joyOch = () => { joy = Math.ceil(oyna.getBoundingClientRect().height); K.style.marginTop = joy + 'px'; scrollBy({ top: joy, behavior: 'instant' }); };
  const joyYop = () => { if (!joy) return; K.style.marginTop = ''; scrollBy({ top: -joy, behavior: 'instant' }); joy = 0; };
  function yop(saqlandi) { if (!oyna) return; oyna.remove(); oyna = null; belgiOch(); joyYop(); const y = yopilganda; yopilganda = null; if (y && !saqlandi) y(); }
  function och(sarlavha, qismlar, bekor) {
    yop(); clearTimeout(xabarV); xabarQ.replaceChildren(); oyna = el('div', 'qt qt-oyna'); oyna.setAttribute('role', 'dialog'); oyna.setAttribute('aria-label', sarlavha);
    const ich = el('div'), bosh = el('div', 'qt-bosh'), x = tugma('qt-x', '✕', () => yop()); x.setAttribute('aria-label', 'Yopish');
    bosh.append(el('b', '', sarlavha), x); ich.append(bosh, ...qismlar); oyna.append(ich); D.body.append(oyna); yopilganda = bekor || null;
    oyna.addEventListener('keydown', (e) => { if (e.key === 'Escape') yop(); });
    return oyna;
  }
  const tugmalar = (...T) => { const q = el('div', 'qt-tugma'); q.append(...T); return q; };

  // --- yozuvni oʻzgartirish ---
  const birxil = (x) => Q.TUGUN.filter((r) => r[1] === x[1] && r[2] === x[2]);   // birga oʻzgaradigan tugunlar
  function yozuvOyna(x) {
    const asl = x[1], doira = x[2] ? '*' : Q.sahifa, K1 = { til: Q.til, sahifa: doira, eski: asl }, k = TA.toliq(K1);
    const jonliY = TA.jadval(Q.jonli(), Q.til).get(TA.kalit(doira, asl)), saytda = jonliY === undefined ? asl : jonliY, R = birxil(x), boshida = x[3];
    const maydon = el('textarea'), izoh = el('p', 'qt-izoh'), xato = el('p', 'qt-izoh qt-xato');
    maydon.value = boshida; maydon.rows = Math.min(6, Math.max(2, Math.ceil(boshida.length / 34))); maydon.setAttribute('aria-label', 'Yozuv'); maydon.maxLength = TA.UZUN;
    const I = [];
    if (x[2]) I.push('Bu menyu yoki sahifa ostidagi yozuv: hamma sahifada birga oʻzgaradi.'); else if (R.length > 1) I.push(`Bu yozuv shu sahifada ${R.length} joyda bor: hammasi birga oʻzgaradi.`);
    if (boshida !== asl) I.push('Asl yozuv: «' + (asl.length > 220 ? asl.slice(0, 220) + '…' : asl) + '»');
    I.push(Q.til === 'ru' ? 'Faqat ruscha sahifa oʻzgaradi.' : 'Faqat oʻzbekcha sahifa oʻzgaradi (ruschasi alohida: tepadagi «Ру»).');
    izoh.textContent = I.join(' ');
    const kor = (v) => { for (const r of R) { const n = r[0]; if (TA.tekis(n.data) !== r[3]) continue; n.data = /^[ \t\n\r\f]*/.exec(n.data)[0] + v + /[ \t\n\r\f]*$/.exec(n.data)[0]; r[3] = v; } belgila(R); };
    const yoz = (v) => {
      v = TA.tekis(v); if (!v) { xato.textContent = 'Yozuv boʻsh boʻlmasin.'; return; }
      const Kt = Q.kutmoqda(), oz = Kt.oz.filter((e) => TA.toliq(e) !== k);
      if (v !== saytda) oz.push({ til: Q.til, sahifa: doira, eski: asl, yangi: v });   // v === asl boʻlsa: «saytdagi oʻzgarish olib tashlansin»
      Q.saqla({ oz, soz: Kt.soz }); yop(true); Q.korsat(); const n = sanoq();
      xabar(v === saytda ? (n ? 'Bu yozuv saytdagidek qoldi.' : 'Oʻzgarish yoʻq.') : 'Oʻzgardi. Tugatgach «Saqlash» ni bosing: shungacha buni faqat siz koʻrasiz.');
    };
    maydon.addEventListener('input', () => { xato.textContent = ''; const v = TA.tekis(maydon.value); if (v) kor(v); });
    maydon.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) yoz(maydon.value); });
    const T = [tugma('qt-asosiy', 'Tayyor', () => yoz(maydon.value))];
    if (boshida !== asl) T.push(tugma('qt-och', 'Asliga qaytar', () => yoz(asl)));
    och('Yozuvni oʻzgartirish', [maydon, xato, izoh, tugmalar(...T)], () => Q.korsat());
    joyOch();
    // bosilgan yozuv oynacha ostida koʻrinib tursin
    const q = tortlar(x[0])[0], b = oyna.getBoundingClientRect().bottom;
    if (q && (q.top < b + 10 || q.bottom > innerHeight * 0.6)) scrollBy({ top: q.top - b - 14, behavior: 'instant' });
    belgila(R);
    maydon.focus({ preventScroll: true }); try { maydon.setSelectionRange(maydon.value.length, maydon.value.length); } catch (e) { /* ayrim brauzerlarda yoʻq */ }
  }

  // --- narx va sinov kunlari (sahifada data-soz bilan turgan raqamlar) ---
  const SONLI = { 'narx.oylik': 'Oylik narx, soʻm', 'narx.sinovKun': 'Bepul sinov, kun' };
  function sozOyna(kalit) {
    if (!SONLI[kalit]) { xabar('Bu avtomatik yoziladi: yangi versiya chiqqanda oʻzi almashadi.'); return; }
    const q = kalit.split('.'), asos = TA.sozAsos(Q.sozlama(), Q.jonli()), saytda = asos[q[0]][q[1]], Kt = Q.kutmoqda();
    const maydon = el('input'), xato = el('p', 'qt-izoh qt-xato'), izoh = el('p', 'qt-izoh', 'Bu raqam saytning hamma joyida va ikkala tilda birga oʻzgaradi.');
    maydon.type = 'number'; maydon.min = '0'; maydon.inputMode = 'numeric'; maydon.setAttribute('aria-label', SONLI[kalit]); maydon.value = kalit in Kt.soz ? Kt.soz[kalit] : saytda === undefined ? '' : saytda;
    const yoz = () => {
      const v = Number(maydon.value); if (maydon.value.trim() === '' || !isFinite(v) || v < 0) { xato.textContent = 'Raqam yozing.'; return; }
      const K2 = Q.kutmoqda(); if (Math.round(v) === saytda) delete K2.soz[kalit]; else K2.soz[kalit] = Math.round(v);
      Q.saqla(K2); location.reload();   // narxdan hisoblanadigan joylar ham yangilansin
    };
    maydon.addEventListener('keydown', (e) => { if (e.key === 'Enter') yoz(); });
    och(SONLI[kalit], [maydon, xato, izoh, tugmalar(tugma('qt-asosiy', 'Tayyor', yoz))]);
    maydon.focus({ preventScroll: true });
  }
  function aloqaOyna() {
    och('Aloqa', [el('p', 'qt-izoh', 'Telegram, telefon va email sozlash sahifasida yoziladi.'), tugmalar(tugma('qt-asosiy', 'Sozlash sahifasini ochish', () => sozlashga()))]);
  }

  // --- bosilgan joydagi yozuv ---
  const ichida = (n, x, y, kenglik) => tortlar(n).some((q) => x >= q.left - kenglik && x <= q.right + kenglik && y >= q.top - kenglik && y <= q.bottom + kenglik);
  function topish(nishon, x, y) {   // qaytaradi: TUGUN yozuvi, 'yoq' (skript chizgan yozuv) yoki null
    const yozuvi = (n) => Q.TUGUN.find((r) => r[0] === n);
    for (const n of nishon.childNodes) if (n.nodeType === 3 && n.data.trim() && ichida(n, x, y, 5)) return yozuvi(n) || 'yoq';
    const ichki = Q.TUGUN.filter((r) => r[0].isConnected && nishon.contains(r[0]));
    if (ichki.length <= 400) { const r = ichki.find((q) => ichida(q[0], x, y, 5)); if (r) return r; }
    if (ichki.length === 1 && nishon !== D.body && nishon.getBoundingClientRect().height < 160) return ichki[0];   // tugma yoki havolaning chetiga bosilgan
    return null;
  }
  function bosildi(e) {
    if (holat !== 't' || e.target.closest('.qt')) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    const t = e.target, soz = t.closest('[data-soz]'), x = e.clientX, y = e.clientY;
    if (soz) { sozOyna(soz.dataset.soz); return; }
    if (t.closest('[data-aloqa]')) { aloqaOyna(); return; }
    const r = topish(t, x, y);
    if (r && r !== 'yoq') { yozuvOyna(r); return; }
    yop();
    if (D.elementsFromPoint(x, y).some((q) => q.tagName === 'IFRAME')) xabar('Dastur namunasi ichidagi yozuvlar bu yerda oʻzgarmaydi.');
    else if (r === 'yoq' || t.closest(TA.YOPIQ)) xabar('Bu yozuvni dastur oʻzi chizadi: bu yerda oʻzgarmaydi. Kerak boʻlsa, Claude ga yozing.');
    else xabar('Oʻzgartirmoqchi boʻlgan yozuvning ustiga bosing.');
  }
  addEventListener('click', bosildi, true);
  addEventListener('submit', (e) => { if (holat === 't' && !e.target.closest('.qt')) e.preventDefault(); }, true);
  // sichqoncha bilan: ustida turgan yozuv ramkada koʻrinadi
  let kadr = 0;
  if (matchMedia('(hover:hover)').matches) addEventListener('mousemove', (e) => {
    if (holat !== 't' || oyna || kadr) return;
    kadr = requestAnimationFrame(() => { kadr = 0; if (oyna || holat !== 't') return; const t = e.target, r = t && t.closest && !t.closest('.qt') ? topish(t, e.clientX, e.clientY) : null; if (r && r !== 'yoq') belgila([r], 'qt-ustida'); else belgiOch(); });
  }, true);
  addEventListener('resize', () => { if (!oyna) belgiOch(); });

  // --- rejim: «Tahrir» (bosilgan yozuv oʻzgaradi) va «Koʻrish» (sayt odatdagidek ishlaydi: boshqa sahifa, til, menyu) ---
  let holat = 'k';
  function rejim(r, jim) {
    holat = r; try { sessionStorage.setItem('qo-tahrir-rejim', r); } catch (e) { /* yopiq rejim */ }
    K.classList.toggle('qo-t', r === 't'); bT.setAttribute('aria-pressed', String(r === 't')); bK.setAttribute('aria-pressed', String(r === 'k'));
    ayt.textContent = r === 't' ? 'Oʻzgartirmoqchi boʻlgan yozuvni bosing' : 'Sayt odatdagidek ishlaydi: boshqa sahifa yoki tilga oʻting';
    if (r === 't') D.querySelectorAll('details:not([open])').forEach((d) => { d.open = true; });   // yopiq javoblar ham tahrirlansin
    else { yop(); belgiOch(); }
    if (!jim) xabar(r === 't' ? 'Oʻzgartirmoqchi boʻlgan yozuvni bosing.' : 'Sayt odatdagidek ishlaydi: boshqa sahifa yoki tilga oʻtishingiz mumkin.');
  }
  function chiqish() {
    const n = TA.soni(Q.kutmoqda()), ket = () => { Q.chiq(); history.replaceState(null, '', location.pathname + location.search); location.reload(); };
    if (!n) { ket(); return; }
    och('Chiqish', [el('p', 'qt-izoh', `Saqlanmagan ${n} ta oʻzgarish bor. Ular shu brauzerda turadi, lekin saytga hali chiqmagan.`), tugmalar(tugma('qt-asosiy', 'Saqlashga oʻtish', () => sozlashga('#saqlash')), tugma('qt-och', 'Shunchaki chiqish', ket))]);
  }

  let boshi = 't'; try { boshi = sessionStorage.getItem('qo-tahrir-rejim') === 'k' ? 'k' : 't'; } catch (e) { boshi = 't'; }
  rejim(boshi, true); sanoq();
  Q.tayyor.then(() => { sanoq(); xabar(holat === 't' ? 'Tahrir rejimi: bu panel faqat sizga koʻrinadi. Oʻzgartirmoqchi boʻlgan yozuvni bosing.' : 'Koʻrish rejimi. Yozuvni oʻzgartirish uchun «Tahrir» ni bosing.'); });
}
