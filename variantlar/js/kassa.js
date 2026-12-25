/* Kichik jonli kassa: yozilgan yoki aytilgan gap savatga aylanadi. Ajratuvchi va 200 ta mahsulotli katalog dasturning oʻzidan (qo-ovoz.js, katalog.js), faqat kerak boʻlganda yuklanadi. */
{
  const D = document, Q = D.querySelector('[data-ks]');
  if (Q) {
    const $ = (s) => Q.querySelector(s), il = D.documentElement.dataset.ildiz || '', jim = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const f = $('.ks-f'), inp = $('input'), royxat = $('.ks-l'), jami = $('.ks-j b'), odam = $('.ks-o'), izoh = $('.ks-z'), mik = $('.ks-m');
    const son = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'), miq = (q) => String(Math.round(q * 1000) / 1000).replace('.', ',');
    const el = (t, m, s) => { const x = D.createElement(t); if (m != null) x.textContent = m; if (s) x.className = s; return x; };
    let S = null, H = null, BY = {}, tayyor = null, tegdi = false;
    const skript = (u) => new Promise((ha, yoq) => { const s = D.createElement('script'); s.src = u; s.onload = ha; s.onerror = yoq; D.head.append(s); });
    const yukla = () => tayyor || (tayyor = Promise.all([skript(il + 'js/katalog.js'), skript(il + 'js/qo-ovoz.js')]).then(() => {
      const K = window.QO_KATALOG; K.pr.forEach((r) => { BY[r[0]] = { nom: r[1], birlik: r[3], narx: r[4] }; });
      const E = QOV.build(K.pr.map((r) => ({ id: r[0], name: r[1], cat: r[2], unit: r[3], price: r[4], d: r[5] })), K.cu, { cats: K.ca });
      S = QOV.newState(); H = QOV.session(E, (id) => BY[id].narx);
    }));
    const narx = (x) => (x.price || BY[x.pid].narx) * x.qty;
    function chiz(yangi) {
      const l = S.lists.find((x) => x.id === S.cur) || S.lists[0], I = l ? l.items : [];
      odam.textContent = l ? l.name : '1-xaridor';
      royxat.replaceChildren(...I.slice(-6).map((x) => {
        const li = el('li', null, yangi.has(x.n) ? 'yangi' : ''); if (!x.pid) { li.append(el('span', 'Katalogda topilmadi: «' + x.raw + '»')); return li; }
        li.append(el('span', BY[x.pid].nom), el('i', miq(x.qty) + ' ' + BY[x.pid].birlik), el('b', son(narx(x)))); return li;
      }));
      if (!I.length) royxat.append(el('li', 'Savat boʻsh', 'bosh-q'));
      jami.textContent = son(I.reduce((a, x) => a + (x.pid ? narx(x) : 0), 0)) + ' soʻm';
    }
    async function ayt(gap) {
      const g = gap.trim(); if (!g) return;
      try { await yukla(); } catch (e) { izoh.textContent = 'Ajratuvchi yuklanmadi. Internetni tekshirib, qayta bosing.'; return; }
      const old = new Map(); S.lists.forEach((l) => l.items.forEach((x) => old.set(x.n, x.pid + '/' + x.qty))); const soni = old.size;
      H.say(S, [{ t: g }]);
      const Y = new Set(); let n = 0; S.lists.forEach((l) => l.items.forEach((x) => { n++; if (old.get(x.n) !== x.pid + '/' + x.qty) Y.add(x.n); }));
      chiz(Y); izoh.textContent = Y.size ? Y.size + ' ta qator yozildi. Tekshirib, sotasiz.' : n < soni ? 'Olib tashlandi.' : 'Tushunmadim. Masalan: «ikkita rozetka» deb koʻring.';
    }
    f.addEventListener('submit', (e) => { e.preventDefault(); tegdi = true; ayt(inp.value || inp.placeholder); inp.value = ''; });
    $('.ks-g').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; tegdi = true; inp.value = ''; ayt(b.textContent); });
    $('.ks-t').addEventListener('click', async () => { tegdi = true; try { await yukla(); } catch (e) { return; } S = QOV.newState(); H.reset(); chiz(new Set()); izoh.textContent = 'Yangi xaridor. Nima kerak?'; });
    inp.addEventListener('focus', () => { tegdi = true; yukla().catch(() => {}); }, { once: true });
    // birinchi marta koʻringanda bitta gapni oʻzi yozib koʻrsatadi
    if (!jim && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((L) => {
        if (!L[0].isIntersecting) return; io.disconnect();
        yukla().then(() => { if (tegdi) return; const g = inp.placeholder; let i = 0; const yoz = () => { if (tegdi) { if (D.activeElement !== inp) inp.value = ''; return; } inp.value = g.slice(0, ++i); setTimeout(i < g.length ? yoz : () => { if (!tegdi) { inp.value = ''; ayt(g); } }, i < g.length ? 45 : 420); }; setTimeout(yoz, 500); }).catch(() => {});
      }, { threshold: .6 });
      io.observe(f);
    }
    // mikrofon: Chrome va Edge da ovozni brauzer matnga aylantiradi
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      mik.hidden = false; let r = null, m = '';
      mik.addEventListener('click', () => {
        tegdi = true; if (r) { r.stop(); return; }
        r = new SR(); r.lang = 'uz-UZ'; r.interimResults = true; m = '';
        r.onstart = () => { mik.classList.add('eshit'); izoh.textContent = 'Eshityapman…'; };
        r.onresult = (e) => { m = [...e.results].map((x) => x[0].transcript).join(' ').trim(); inp.value = m; };
        r.onerror = (e) => { if (e.error !== 'no-speech' && e.error !== 'aborted') izoh.textContent = e.error === 'language-not-supported' ? 'Bu brauzer oʻzbekcha eshitmaydi. Yozib koʻring yoki Chrome da oching.' : 'Mikrofonga ruxsat yoʻq. Yozib koʻring, xuddi shunday ishlaydi.'; };
        r.onend = () => { r = null; mik.classList.remove('eshit'); if (m) { inp.value = ''; ayt(m); } };
        try { r.start(); } catch (e) { r = null; izoh.textContent = 'Mikrofon ochilmadi. Yozib koʻring.'; }
      });
    }
  }
}
