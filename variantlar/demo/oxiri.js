/* Saytdagi jonli namuna: dasturdan KEYIN ishlaydi. Manzil oxiridagi #sahifa boʻyicha ochadi, tayyor boʻlganini aytadi. */
(function (W, D) {
  'use strict';
  const tur = D.querySelector('script[data-tur]').getAttribute('data-tur');
  let n = 0;
  const t = setInterval(() => {
    const b = D.getElementById('qo-base') || D.getElementById('qo-root') || D.body;
    if ((!W.qoGo || !b.innerText || b.innerText.length < 40) && n++ < 200) return;
    clearInterval(t);
    if (!W.qoGo) return;
    const h = decodeURIComponent((W.location.hash || '').slice(1));
    try { W.qoGo(/^QO-[A-Za-z-]+$/.test(h) ? h : tur === 'tel' ? 'QO-M-Bosh' : 'QO-Bosh'); } catch (e) { /* bosh sahifa qoladi */ }
    W.QONamuna = tur;
    try { if (W.parent !== W) W.parent.postMessage({ qoNamuna: tur }, '*'); } catch (e) { /* alohida oyna */ }
  }, 50);
})(window, document);
