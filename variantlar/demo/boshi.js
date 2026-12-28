/* Saytdagi jonli namuna: dasturdan OLDIN ishlaydi.
   Dastur oʻzgartirilmagan. Bu yerda faqat atrofi soxta: xotira shu oynaning oʻzida (yopilsa yoʻqoladi), internet butunlay yopiq,
   doʻkon toʻqima (holat.js), soat esa har doim shu kunning 14:12 si: ertalabki savdolar bugungi boʻlib koʻrinsin. */
(function (W, D) {
  'use strict';
  const tur = D.currentScript.getAttribute('data-tur'), H = W.QO_HOLAT || { kun: 0, soat: 852, ls: {} };
  const SU = 5 * 36e5, KUN = 864e5, HAQ = W.Date, t0 = HAQ.now(), bugun = Math.floor((t0 + SU) / KUN);
  const farq = bugun * KUN - SU + H.soat * 6e4 - t0, sur = (bugun - H.kun) * KUN;
  function Soat(...a) { return new.target ? Reflect.construct(HAQ, a.length ? a : [HAQ.now() + farq], new.target) : new Soat().toString(); }
  Soat.prototype = HAQ.prototype; Soat.now = () => HAQ.now() + farq; Soat.UTC = HAQ.UTC; Soat.parse = HAQ.parse;
  W.Date = Soat;

  // yozuvlar vaqti necha kun oʻtgan boʻlsa, shuncha kunga suriladi
  const m = new Map(Object.entries(H.ls).map(([k, v]) => [k, sur ? v.replace(/([:[,])(1[789]\d{11})(?=[,\]}])/g, (x, a, n) => a + (+n + sur)) : v]));
  const xotira = {
    getItem: (k) => (m.has(String(k)) ? m.get(String(k)) : null),
    setItem: (k, v) => { m.set(String(k), String(v)); },
    removeItem: (k) => { m.delete(String(k)); },
    clear: () => m.clear(),
    key: (i) => [...m.keys()][i] ?? null,
    get length() { return m.size; }
  };
  // brauzerdagi kabi: Object.keys(localStorage) saqlangan kalitlarni beradi
  const X = new Proxy(xotira, { ownKeys: () => [...m.keys()], getOwnPropertyDescriptor: (t, k) => (m.has(k) ? { value: m.get(k), enumerable: true, configurable: true } : undefined) });
  try { Object.defineProperty(W, 'localStorage', { value: X, configurable: true }); } catch (e) { /* eski brauzer: namuna boʻsh doʻkon bilan ochiladi */ }
  // ruscha sahifadan ochilsa, dastur ham ruscha ochiladi (?til=ru): ilova tilni shu kalitdan oʻqiydi. Tilni dastur ichida istagan payt almashtirsa boʻladi
  const til = (/[?&]til=(ru|en)\b/.exec(W.location.search) || [])[1];
  if (til) m.set('qo-til-v1', til);
  if (tur === 'tel') {
    W.QOApp = { widthDp: () => W.innerWidth, bars() {} };
    m.set('qo-m-suz-v1', JSON.stringify({ v: 1, seq: 0, chk: 0, cur: '', tip: 0, pos: [320, 548], lists: [], hist: [] }));          // «Roʻyxatlar shu tugmada» maslahati bir marta chiqadi, darslarni toʻsmasin
  }

  // namunadan hech narsa tashqariga chiqmaydi
  const yopiq = () => Promise.reject(new TypeError('namuna: internet yopiq'));
  // baʼzi muhitda (masalan, sayt boshqa oyna ichida ochilsa) bu nomlar qulflangan boʻladi: bittasi oʻzgarmasa ham qolganlari ishlasin
  const qoy = (o, nom, q) => { try { o[nom] = q; } catch (e) { /* qulflangan */ } };
  qoy(W, 'fetch', yopiq);
  qoy(W, 'XMLHttpRequest', function () { throw new TypeError('namuna: internet yopiq'); });
  for (const n of ['WebSocket', 'EventSource', 'RTCPeerConnection']) qoy(W, n, undefined);
  qoy(navigator, 'sendBeacon', () => false);
  qoy(W, 'open', () => null);
  qoy(W, 'print', () => {});
  W.addEventListener('click', (ev) => {
    const a = ev.target && ev.target.closest && ev.target.closest('a[href]');
    if (a && /^(https?:|tel:|mailto:|sms:|tg:|intent:)/i.test(a.getAttribute('href'))) ev.preventDefault();
  }, true);
})(window, document);
