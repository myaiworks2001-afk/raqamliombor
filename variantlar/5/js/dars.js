/* «Oʻrganish» sahifasi: dasturni sahifa ichida ochadi, darsdagi tugmaning joyini dasturning oʻzi koʻrsatadi (QOIzla.korsat). */
{
  const D = document, K = D.documentElement, RU = K.lang === 'ru', ildiz = K.dataset.ildiz || '', t = (uz, ru) => (RU ? ru : uz);
  const maydon = D.getElementById('dars'), dast = D.getElementById('dastgoh'), izoh = D.getElementById('dastgoh-izoh'), nomi = D.getElementById('dastgoh-nom'), asl = izoh.textContent;
  const F = {}, kut = (ms) => new Promise((r) => setTimeout(r, ms));
  const ekran = (tur) => dast.querySelector('.ekran.' + tur), tor = () => innerWidth < 900;
  let navbat = 0, qaytish = null;

  // ---------------- oʻlcham: dastur oʻz oʻlchamida chiziladi, ekranga sigʻdirib kichraytiriladi
  function olcha() {
    const kat = dast.classList.contains('katta');
    for (const tur in F) {
      const e = ekran(tur), o = e.querySelector('.oyna'), f = F[tur].f, s = getComputedStyle(e), q = e.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight), b = e.clientHeight;
      if (!(q > 0)) continue;
      let w, h, k;
      if (tur === 'pc') {
        if (!kat) { w = 1200; h = 800; k = q / w; } else if (q >= 1100) { w = q; h = b; k = 1; } else { w = 1200; k = Math.max(q / w, 0.62); h = Math.max(760, b / k); }
      } else if (!kat) { w = 390; h = 844; k = q / w; } else if (q < 700) { w = 390; k = q / w; h = b / k; } else { w = 390; h = 844; k = Math.min(1, b / h); }
      f.style.width = w + 'px'; f.style.height = h + 'px'; f.style.transform = 'scale(' + k + ')';
      o.style.width = w * k + 'px'; o.style.height = h * k + 'px'; F[tur].k = k;
    }
  }
  if ('ResizeObserver' in window) { const r = new ResizeObserver(olcha); r.observe(ekran('pc')); r.observe(ekran('tel')); }
  addEventListener('resize', olcha);

  // ---------------- dasturni ochish
  function och(tur) {
    if (F[tur]) return F[tur].tayyor;
    const e = ekran(tur), o = e.querySelector('.oyna'), f = D.createElement('iframe');
    f.src = ildiz + '../demo/' + tur + '/index.html' + (RU ? '?til=ru' : ''); f.title = tur === 'pc' ? t('Raqamli ombor, kompyuter uchun, namuna', 'Raqamli ombor для компьютера, пример') : t('Raqamli ombor, telefon uchun, namuna', 'Raqamli ombor для телефона, пример');
    const x = F[tur] = { f, k: 1 };
    x.tayyor = new Promise((ha, yoq) => {
      const t0 = Date.now();
      const id = setInterval(() => {
        let w = null; try { w = f.contentWindow.QONamuna ? f.contentWindow : null; } catch (z) { w = null; }
        if (w) { clearInterval(id); e.classList.add('ochiq'); izoh.textContent = asl; ha(w); } else if (Date.now() - t0 > 60000) { clearInterval(id); yoq(new Error('ochilmadi')); }
      }, 120);
    });
    e.classList.add('yuklanmoqda'); izoh.textContent = t('Dastur ochilmoqda…', 'Программа открывается…');
    x.tayyor.catch(() => { izoh.textContent = t('Dastur ochilmadi. Internetni tekshirib, qayta bosing.', 'Программа не открылась. Проверьте интернет и нажмите ещё раз.'); f.remove(); delete F[tur]; e.classList.remove('yuklanmoqda'); });
    o.append(f); olcha();
    return x.tayyor;
  }

  // ---------------- kompyuter / telefon
  function tanla(tur) {
    maydon.dataset.tur = tur;
    maydon.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === tur)));
    maydon.querySelectorAll('[data-royxat]').forEach((l) => { l.hidden = l.dataset.royxat !== tur; });
    maydon.querySelectorAll('[data-ekran]').forEach((x) => { x.hidden = x.dataset.ekran !== tur; });
    olcha();
  }
  function katta(ha, tugma) {
    if (ha === dast.classList.contains('katta')) return;
    if (ha) qaytish = tugma || D.activeElement;
    dast.classList.toggle('katta', ha); D.body.classList.toggle('qulf', ha); olcha();
    if (ha) { dast.setAttribute('role', 'dialog'); dast.setAttribute('aria-modal', 'true'); dast.setAttribute('aria-labelledby', 'dastgoh-nom'); D.getElementById('dastgoh-yop').focus({ preventScroll: true }); }
    else { ['role', 'aria-modal', 'aria-labelledby'].forEach((a) => dast.removeAttribute(a)); if (qaytish && qaytish.isConnected) qaytish.focus({ preventScroll: true }); }
  }
  D.getElementById('dastgoh-yop').addEventListener('click', () => katta(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && dast.classList.contains('katta')) katta(false); });

  // ekran sigʻmay qolgan boʻlsa (telefonda kompyuter koʻrinishi), koʻrsatilgan tugma oʻrtaga keltiriladi
  function ortaga(tur, el) {
    const e = ekran(tur), k = F[tur].k; if (!el || (e.scrollWidth <= e.clientWidth && e.scrollHeight <= e.clientHeight)) return;
    const r = el.getBoundingClientRect(); e.scrollTo({ left: (r.left + r.width / 2) * k - e.clientWidth / 2, top: (r.top + r.height / 2) * k - e.clientHeight / 2, behavior: 'smooth' });
  }

  // dastur ruscha yoki inglizcha ochilgan boʻlsa ham, tugma asl (oʻzbekcha) nomi boʻyicha topiladi
  const asli = (w, el, atr) => { const T = w.QOTil && w.QOTil.til() !== 'uz' ? w.QOTil : null; return (atr ? (T ? T.aslA(el, atr) : el.getAttribute(atr)) : T ? T.asl(el) : el.textContent) || ''; };

  // 3-dars: xaridor aytgan gapni dasturning haqiqiy qatoriga yozib beradi
  async function yozib(w, men) {
    w.qoGo('QO-Sotuv'); await kut(650);
    const d = w.document, i = [...d.querySelectorAll('input')].find((x) => /^Ayting/.test(asli(w, x, 'placeholder'))); if (!i || men !== navbat) return !!i;
    const qoy = Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value').set, gap = t('3 qop sement, 20 metr kabel 3x2,5 va 5 ta rozetka', '3 мешка цемента, 20 метров кабеля 3x2,5 и 5 розеток');
    const eski = i.parentElement.style.boxShadow; i.parentElement.style.borderRadius = '16px'; i.parentElement.style.boxShadow = '0 0 0 4px #FFD43A';
    ortaga('pc', i);
    for (let n = 1; n <= gap.length; n++) { if (men !== navbat) break; qoy.call(i, gap.slice(0, n)); i.dispatchEvent(new w.Event('input', { bubbles: true })); await kut(gap[n - 1] === ' ' ? 60 : 34); }
    if (men === navbat) { await kut(350); const q = [...d.querySelectorAll('button')].find((x) => asli(w, x).trim() === 'Qoʻshish'); if (q) q.click(); await kut(900); }
    i.parentElement.style.boxShadow = eski;
    return true;
  }

  // Telefonda oldingi dars ochgan Sozlamalar oynasi yopilgach ham bosh sahifada izi qoladi va keyingi dars baʼzan topilmaydi
  // («Telefonni ulash» dan keyin «Harflar» 6 urinishdan 3 tasida). Bosh sahifa boshqa sahifa orqali qayta ochilsa, 6 tadan 6 tasi topiladi.
  async function yopib(w, tur) { if (tur === 'tel') { w.qoGo('QO-M-Mijozlar'); await kut(250); } }

  async function korsat(b) {
    const tur = b.dataset.tur, id = b.dataset.kor, men = ++navbat, li = b.closest('.dars-i'), royxatdan = !li;
    delete dast.dataset.natija;
    tanla(tur);
    if (royxatdan || tor()) katta(true, b);
    const n = (li && li.querySelector('h3')) || (b.closest('li') || b).querySelector('b'); nomi.textContent = n ? n.textContent : '';
    maydon.querySelectorAll('.dars-i.hozir').forEach((x) => x.classList.remove('hozir')); if (li) li.classList.add('hozir');
    let w; try { w = await och(tur); } catch (e) { return; }
    if (men !== navbat) return;
    let ok = false;
    try {
      if (w.QOIzla) w.QOIzla.yop();
      await yopib(w, tur); if (men !== navbat) return;
      if (id === 'yoz') ok = await yozib(w, men);
      else {
        w.qoGo(tur === 'tel' ? 'QO-M-Bosh' : 'QO-Bosh'); await kut(380); if (men !== navbat) return;
        ok = await w.QOIzla.korsat(id); if (men !== navbat) return;
        if (ok) ortaga(tur, w.QOIzla.nishon());
      }
    } catch (e) { ok = false; }
    if (men !== navbat) return;
    izoh.textContent = ok ? asl : t('Bu ish namuna doʻkonda koʻrinmadi. Oʻz doʻkoningizda chiqadi.', 'В примере это место не показалось. В вашем магазине оно будет.');
    dast.dataset.natija = tur + ':' + id + ':' + (ok ? 1 : 0);          // sinov shu belgini kutadi (asbob/dars-sinov.js)
    if (ok && li) { li.classList.add('korildi'); hisob(); }
  }
  function hisob() {
    maydon.querySelectorAll('[data-tab]').forEach((b) => {
      const H = maydon.querySelectorAll('[data-royxat="' + b.dataset.tab + '"] .dars-i'), n = [...H].filter((x) => x.classList.contains('korildi')).length;
      if (n) b.querySelector('small').textContent = t(H.length + ' tadan ' + n + ' tasi koʻrildi', 'просмотрено ' + n + ' из ' + H.length);
    });
  }

  D.addEventListener('click', (e) => {
    const b = e.target.closest('[data-kor],[data-tab],[data-och]'); if (!b) return;
    if (b.dataset.kor) korsat(b);
    else if (b.dataset.tab) tanla(b.dataset.tab);
    else { nomi.textContent = t('Namuna doʻkon', 'Пример магазина'); if (tor()) katta(true, b); och(b.dataset.och).catch(() => {}); }
  });
  tanla(/^#tel-/.test(location.hash) || (tor() && !/^#pc-/.test(location.hash)) ? 'tel' : 'pc');

  // ---------------- hamma ishlar roʻyxatidan izlash
  const inp = D.getElementById('izla'), son = D.getElementById('izla-n'), G = [...D.querySelectorAll('.guruh')], norm = (s) => s.toLowerCase().replace(/[ʻʼ'‘’`]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  let eskiOch = null;
  inp.addEventListener('input', () => {
    const S = norm(inp.value).split(' ').filter(Boolean); let n = 0;
    if (S.length && !eskiOch) eskiOch = G.map((g) => g.open);
    G.forEach((g, j) => {
      let bor = 0; g.querySelectorAll('li').forEach((l) => { const q = ' ' + l.dataset.q, h = S.every((s) => q.includes(' ' + s) || (s.length > 3 && q.includes(s))); l.hidden = !h; if (h) bor++; });
      const c = g.querySelector('summary span'); c.dataset.n = c.dataset.n || c.textContent; c.textContent = S.length ? bor : c.dataset.n;
      g.hidden = !bor; n += bor; g.open = S.length ? bor > 0 : eskiOch ? eskiOch[j] : g.open;
    });
    if (!S.length) eskiOch = null;
    son.textContent = !S.length ? '' : n ? t(n + ' ta ish topildi', 'найдено: ' + n) : t('Topilmadi. Boshqacha yozib koʻring.', 'Не нашлось. Попробуйте другое слово.');
  });
}
