/* Raqamli ombor — mobil prototipni telefonda ishlatish uchun kichik runtime.
   Kanvasdagi .dc.html ekranlarini (andoza + DCLogic klassi) oddiy brauzerda yoki Android WebView ichida chizadi:
   {{teshik}}, <sc-if>, <sc-for>, onClick / onChange / onPointer*, <dc-import>, <a href="QO-M-*.dc.html"> orqali ekranlar orasida oʻtish.
   Hammasi telefonda ishlaydi, internet kerak emas; holat localStorage da (kanvasdagi bilan bir xil kalitlar). */
(function () {
  'use strict';
  var PAGES = window.QO_PAGES || {};
  var ROLES = window.QO_ROLES || [];
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var LINK = /(?:^|\/)(QO-M-[A-Za-z]+)\.dc\.html$/;
  var K_LAST = 'qo-app-last', K_NIGHT = 'qo-app-night';
  var MAX_HIST = 12;
  var uid = 0;

  function store(k, v) { try { if (v === undefined) return window.localStorage.getItem(k); window.localStorage.setItem(k, v); } catch (e) {} return null; }

  // ------------------------------------------------------------------ andozani yigʻish
  function parts(s) {
    if (s.indexOf('{{') < 0) return null;
    var out = [], last = 0, m;
    HOLE.lastIndex = 0;
    while ((m = HOLE.exec(s))) {
      if (m.index > last) out.push(s.slice(last, m.index));
      out.push({ p: m[1].trim().split('.') });
      last = HOLE.lastIndex;
    }
    if (last < s.length) out.push(s.slice(last));
    return out;
  }
  function pathOf(s) { var m = /\{\{\s*([^}]+?)\s*\}\}/.exec(s || ''); return m ? m[1].trim().split('.') : ['__none__']; }

  function compileKids(node) {
    var out = [];
    for (var c = node.firstChild; c; c = c.nextSibling) {
      var t = compile(c);
      if (t) out.push(t);
    }
    return out;
  }
  function compile(n) {
    if (n.nodeType === 3) {
      var ps = parts(n.nodeValue);
      return ps ? { t: 'tx', ps: ps, id: ++uid } : { t: 'tx', s: n.nodeValue, id: ++uid };
    }
    if (n.nodeType !== 1) return null;
    var tag = n.localName;
    if (tag === 'sc-if') return { t: 'if', p: pathOf(n.getAttribute('value')), k: compileKids(n), id: ++uid };
    if (tag === 'sc-for') return { t: 'for', p: pathOf(n.getAttribute('list')), as: n.getAttribute('as') || 'item', k: compileKids(n), id: ++uid };
    if (tag === 'dc-import') {
      var pr = [];
      for (var i = 0; i < n.attributes.length; i++) {
        var a = n.attributes[i];
        if (a.name === 'name' || a.name.indexOf('hint-') === 0) continue;
        pr.push([a.name, parts(a.value) || a.value]);
      }
      return { t: 'imp', name: n.getAttribute('name'), pr: pr, id: ++uid };
    }
    var el = { t: 'el', tag: tag, svg: n.namespaceURI === SVG_NS, a: [], ev: [], k: null, id: ++uid };
    var field = tag === 'input' || tag === 'textarea';
    for (var j = 0; j < n.attributes.length; j++) {
      var at = n.attributes[j], nm = at.name;
      if (nm.indexOf('hint-') === 0) continue;
      if (nm.length > 2 && nm.slice(0, 2) === 'on') {
        var type = nm.slice(2).toLowerCase();
        if (type === 'change' && field) type = 'input';   // React kabi: har bir harfda
        el.ev.push([type, pathOf(at.value)]);
        continue;
      }
      el.a.push([nm, parts(at.value) || at.value]);
    }
    el.k = compileKids(n);
    return el;
  }

  // ------------------------------------------------------------------ qiymatlar va virtual daraxt
  function lookup(scope, p) {
    var v, i = 0, s = scope;
    while (s.up) { if (s.as === p[0]) { v = s.v; i = 1; break; } s = s.up; }
    if (!i) v = s.root;
    for (; i < p.length; i++) { if (v === null || v === undefined) return undefined; v = v[p[i]]; }
    return v;
  }
  function str(ps, scope) {
    if (typeof ps === 'string') return ps;
    var o = '';
    for (var i = 0; i < ps.length; i++) {
      var x = ps[i];
      if (typeof x === 'string') { o += x; continue; }
      var v = lookup(scope, x.p);
      if (v !== undefined && v !== null && typeof v !== 'function') o += String(v);
    }
    return o;
  }
  function truthy(v) { return !!v && v !== 'false' && !(Array.isArray(v) && !v.length); }

  function build(list, scope, fk, out, inst) {
    for (var i = 0; i < list.length; i++) {
      var n = list[i];
      if (n.t === 'tx') out.push({ x: n.s !== undefined ? n.s : str(n.ps, scope), key: n.id + fk });
      else if (n.t === 'if') { if (truthy(lookup(scope, n.p))) build(n.k, scope, fk, out, inst); }
      else if (n.t === 'for') {
        var arr = lookup(scope, n.p);
        if (arr && arr.length) for (var j = 0; j < arr.length; j++) build(n.k, { as: n.as, v: arr[j], up: scope }, fk + '.' + j, out, inst);
      } else if (n.t === 'imp') buildImport(n, scope, fk, out, inst);
      else {
        var vn = { tag: n.tag, svg: n.svg, key: n.id + fk, a: {}, ev: {}, k: [] };
        for (var a = 0; a < n.a.length; a++) vn.a[n.a[a][0]] = str(n.a[a][1], scope);
        for (var e = 0; e < n.ev.length; e++) vn.ev[n.ev[e][0]] = lookup(scope, n.ev[e][1]);
        build(n.k, scope, fk, vn.k, inst);
        out.push(vn);
      }
    }
  }
  function buildImport(n, scope, fk, out, inst) {
    var key = n.id + fk;
    var props = {};
    for (var i = 0; i < n.pr.length; i++) props[n.pr[i][0]] = str(n.pr[i][1], scope);
    var ch = inst.kids[key];
    if (!ch) {
      ch = makeInstance(n.name, props, inst);
      if (!ch) return;
      inst.kids[key] = ch;
    } else ch.comp.props = Object.assign({}, ch.defaults, props);
    var vals;
    try { vals = ch.comp.renderVals ? ch.comp.renderVals() : {}; } catch (er) { report(er, n.name); vals = {}; }
    var sub = [];
    build(ch.tpl, { root: vals || {} }, ':' + key, sub, ch);
    for (var k = 0; k < sub.length; k++) out.push(sub[k]);
  }

  // ------------------------------------------------------------------ DOM bilan solishtirish (kalit boʻyicha)
  function create(v) {
    if (v.x !== undefined) { var t = document.createTextNode(v.x); t.__k = v.key; t.__x = v.x; return t; }
    var el = v.svg ? document.createElementNS(SVG_NS, v.tag) : document.createElement(v.tag);
    el.__k = v.key; el.__a = {}; el.__h = {}; el.__l = {};
    attrs(el, v);
    events(el, v);
    for (var i = 0; i < v.k.length; i++) el.appendChild(create(v.k[i]));
    return el;
  }
  // mantiqiy atributlar: "false" / "" qiymati atributni olib tashlaydi (aks holda disabled="false" ham oʻchirib qoʻyadi)
  var BOOL = { disabled: 1, checked: 1, selected: 1, readonly: 1, hidden: 1, required: 1, multiple: 1, open: 1, autofocus: 1, novalidate: 1 };
  function off(x) { return x === 'false' || x === '' || x === 'null' || x === 'undefined' || x === '0'; }
  function attrs(el, v) {
    var old = el.__a, nw = v.a, k;
    var field = el.localName === 'input' || el.localName === 'textarea';
    for (k in nw) {
      if (old[k] === nw[k]) continue;
      if (field && k === 'value') { if (el.type !== 'file' && el.value !== nw[k]) el.value = nw[k]; }
      else if (BOOL[k]) {
        if (off(String(nw[k]).trim())) el.removeAttribute(k); else el.setAttribute(k, '');
        if (k === 'checked' && field) el.checked = !off(String(nw[k]).trim());
      }
      else el.setAttribute(k, nw[k]);
    }
    for (k in old) if (!(k in nw)) el.removeAttribute(k);
    el.__a = nw;
  }
  function fire(e) {
    var h = this.__h && this.__h[e.type];
    if (typeof h !== 'function') return;
    try { h(e); } catch (er) { report(er, 'hodisa ' + e.type); }
    flush();
  }
  function events(el, v) {
    for (var t in v.ev) if (!el.__l[t]) { el.__l[t] = 1; el.addEventListener(t, fire); }
    el.__h = v.ev;
  }
  function same(n, v) {
    if (v.x !== undefined) return n.nodeType === 3;
    return n.nodeType === 1 && n.localName === v.tag;
  }
  function update(n, v, force) {
    if (v.x !== undefined) {
      if (n.__x !== v.x || (force && n.nodeValue !== v.x)) { n.nodeValue = v.x; n.__x = v.x; }
      return;
    }
    attrs(n, v); events(n, v);
    patch(n, v.k, force);
  }
  function patch(parent, vk, force) {
    // tez yoʻl: tartib oʻzgarmagan boʻlsa
    var n = parent.firstChild, i = 0;
    while (i < vk.length && n && n.__k === vk[i].key && same(n, vk[i])) {
      update(n, vk[i], force);
      n = n.nextSibling; i++;
    }
    if (i === vk.length) {
      while (n) { var nx = n.nextSibling; parent.removeChild(n); n = nx; }
      return;
    }
    // qolganini kalit boʻyicha
    var map = {}, ref = n, m;
    for (m = n; m; m = m.nextSibling) map[m.__k !== undefined ? m.__k : '~' + (++uid)] = m;
    for (; i < vk.length; i++) {
      var v = vk[i];
      m = map[v.key];
      if (m && !same(m, v)) m = null;
      if (m) {
        delete map[v.key];
        if (m === ref) ref = ref.nextSibling; else parent.insertBefore(m, ref);
        update(m, v, force);
      } else parent.insertBefore(create(v), ref);
    }
    for (var k in map) { m = map[k]; if (m.parentNode === parent) parent.removeChild(m); }
  }

  // ------------------------------------------------------------------ komponentlar
  function DCLogic(props) { this.props = props || {}; }
  DCLogic.prototype.setState = function (p, cb) {
    var n = typeof p === 'function' ? p(this.state || {}, this.props) : p;
    this.state = Object.assign({}, this.state || {}, n || {});
    if (this.__inst) this.__inst.schedule(cb);
  };
  DCLogic.prototype.forceUpdate = function (cb) { if (this.__inst) this.__inst.schedule(cb); };

  var compiled = {};
  function compilePage(name) {
    if (compiled[name]) return compiled[name];
    var P = PAGES[name];
    if (!P) return null;
    var tpl = document.createElement('template');
    tpl.innerHTML = P.html;
    var Comp = null;
    try {
      // har bir ekranning skripti oʻz doirasida: bir xil nomli oʻzgaruvchilar toʻqnashmaydi
      Comp = new Function('DCLogic', P.js + '\n;return typeof Component !== "undefined" ? Component : null;')(DCLogic);
    } catch (er) { report(er, name + ' skripti'); }
    compiled[name] = { tpl: compileKids(tpl.content), Comp: Comp, defaults: P.props || {} };
    return compiled[name];
  }

  var dirty = [], frame = 0, after = [];
  function flush() {
    if (frame) { (window.cancelAnimationFrame || clearTimeout)(frame); frame = 0; }
    var list = dirty; dirty = [];
    for (var i = 0; i < list.length; i++) { list[i].pending = false; render(list[i], false); }
    var cbs = after; after = [];
    for (var j = 0; j < cbs.length; j++) { try { cbs[j](); } catch (er) { report(er, 'setState'); } }
    if (list.length) barsSoon();
  }
  function makeInstance(name, props, parent) {
    var c = compilePage(name);
    if (!c) return null;
    var inst = { name: name, tpl: c.tpl, kids: {}, parent: parent || null, defaults: c.defaults, pending: false, el: null };
    var Comp = c.Comp || function (p) { DCLogic.call(this, p); };
    if (!c.Comp) Comp.prototype = Object.create(DCLogic.prototype);
    var pr = Object.assign({}, c.defaults, props || {});
    try { inst.comp = new Comp(pr); } catch (er) { report(er, name); inst.comp = new DCLogic(pr); }
    inst.comp.props = pr;
    inst.comp.__inst = inst;
    inst.schedule = function (cb) {
      if (typeof cb === 'function') after.push(cb);
      if (inst.parent) { inst.parent.schedule(); return; }
      if (inst.pending) return;
      inst.pending = true;
      dirty.push(inst);
      if (!frame) frame = (window.requestAnimationFrame || setTimeout)(function () { frame = 0; flush(); });
    };
    return inst;
  }
  function render(inst, force) {
    if (!inst.el || !inst.el.parentNode) return;
    var vals;
    try { vals = inst.comp.renderVals ? inst.comp.renderVals() : {}; } catch (er) { report(er, inst.name); return; }
    var out = [];
    build(inst.tpl, { root: vals || {} }, '', out, inst);
    patch(inst.el, out, force);
  }
  function each(inst, fn) { fn(inst); for (var k in inst.kids) each(inst.kids[k], fn); }
  function mount(inst) {
    render(inst, true);
    each(inst, function (i) { try { if (i.comp.componentDidMount) i.comp.componentDidMount(); } catch (er) { report(er, i.name); } });
    flush();
    render(inst, false);
  }
  function unmount(inst) {
    each(inst, function (i) { try { if (i.comp.componentWillUnmount) i.comp.componentWillUnmount(); } catch (er) { report(er, i.name); } });
  }

  // ------------------------------------------------------------------ ekranlar orasida oʻtish
  var stage, styleEl, cur = null, hist = [];
  function isNight(name) { return /Tun$/.test(name); }
  function base(name) { return name.replace(/Tun$/, ''); }
  function twin(name, night) { return base(name) + (night ? 'Tun' : ''); }
  function cssFor(name) {
    var P = PAGES[name], css = (P && P.css) || '';
    var im = (P && P.imports) || [];
    for (var i = 0; i < im.length; i++) if (PAGES[im[i]]) css += '\n' + (PAGES[im[i]].css || '');
    return css;
  }
  function newPage(name) {
    var inst = makeInstance(name, {}, null);
    if (!inst) return null;
    inst.el = document.createElement('div');
    inst.el.className = 'qo-page';
    return inst;
  }
  // kunduzgi <-> tungi almashganda ekran holati (tab, ochiq oyna) saqlanadi; taymerga bogʻliqlari tozalanadi
  function carry(from, to) {
    var s = Object.assign({}, (to.comp && to.comp.state) || {}, (from.comp && from.comp.state) || {});
    s.toast = ''; s.skBusy = false; s.scanning = false;
    if (s.voice === 'listen') s.voice = 'done';
    to.comp.state = s;
  }
  function detach(inst) { if (inst.el && inst.el.parentNode) inst.el.parentNode.removeChild(inst.el); }
  function show(inst) {
    hideStart();
    if (cur) { unmount(cur); detach(cur); }
    cur = inst;
    window.__qoPage = inst.name;
    styleEl.textContent = cssFor(inst.name);
    var night = isNight(inst.name);
    document.documentElement.classList.toggle('qo-night', night);
    store(K_NIGHT, night ? '1' : '0');
    store(K_LAST, inst.name);
    stage.appendChild(inst.el);
    stage.scrollTop = 0;
    mount(inst);
    barsSoon();
    try { window.dispatchEvent(new CustomEvent('qo-sahifa', { detail: { nom: inst.name } })); } catch (e) {}
  }
  // Kim qaysi ekranga kira oladi: xodim oʻz ekranida, egasi hammasida ishlaydi; qulflangan telefonda faqat kirish ekrani
  var EGA_P = { Bosh: 1, Tasdiq: 1, Skaner: 1, Mijozlar: 1, Hisobot: 1, Xodimlar: 1 }, NAMUNA = { Sotuvchi: 1, Omborchi: 1, Filial: 1, Yakka: 1 };
  function qx() { try { return window.__qoX ? window.__qoX() : null; } catch (e) { return null; } }
  // qurilma kimniki: '' — egasining telefoni, aks holda xodimning kodi
  function egasi(X) { var d = X.dev(); return d === X.EGA ? '' : d; }
  function ulangan() { try { return !!(window.QSync && window.QSync.ulangan()); } catch (e) { return false; } }
  function ruxsat(name) {
    var X = qx(), n = base(name).slice(5), t = isNight(name) ? 'Tun' : '';
    if (!X) return name;
    if (X.locked()) return 'QO-M-Kirish' + t;
    if (X.owner()) return n === 'Xodim' || (NAMUNA[n] && haqiqiy()) ? 'QO-M-Bosh' + t : name;
    if (EGA_P[n] && !((n === 'Xodimlar' || (n === 'Hisobot' && window.QOMobIsh && window.QOMobIsh.P.on())) && X.page('QO-' + n))) return 'QO-M-Xodim' + t;
    if (NAMUNA[n]) return 'QO-M-Xodim' + t;
    return name;
  }
  function go(name) {
    if (PAGES[name]) name = ruxsat(name);
    if (!PAGES[name] || (cur && cur.name === name)) return;
    if (window.QOBulut && window.QOBulut.tosiqYol && window.QOBulut.tosiqYol(name, !cur && !startShown())) { if (!cur && !startShown()) showStart(); return; }          // dastur shu sahifada ochilayotgan boʻlsa: jim, boshlangʻich ekran
    if (window.qoEkran && window.qoEkran.tekshir(name)) return;       // yotiq planshet: kompyuter koʻrinishi ochiladi
    var inst = newPage(name);
    if (!inst) return;
    if (cur && base(cur.name) === base(name)) carry(cur, inst);
    else if (cur) { hist.push(cur); if (hist.length > MAX_HIST) hist.shift(); }
    show(inst);
  }
  function back() {
    var prev = hist.pop();
    // kirish ekraniga va endi ruxsat yoʻq ekranga qaytilmaydi
    while (prev && (base(prev.name) === 'QO-M-Kirish' || ruxsat(prev.name) !== prev.name)) prev = hist.pop();
    if (!prev) return false;
    var night = cur ? isNight(cur.name) : isNight(prev.name);
    if (isNight(prev.name) !== night) {
      var t = newPage(twin(prev.name, night));
      if (t) { carry(prev, t); prev = t; }
    }
    show(prev);
    return true;
  }
  // tarix boʻsh (ilova shu ekranda qayta ochilgan yoki planshet burilgan) — avval oʻz bosh ekraniga qaytiladi
  function uyga() {
    var n = cur ? base(cur.name).slice(5) : '', pk = (cur && cur.comp && cur.comp.state && cur.comp.state.pk) || {}, X = qx();
    if (n === 'Bosh' || !(EGA_P[n] || n === 'Katalog') || (n === 'Katalog' && pk.role && pk.role !== 'egasi' && X && X.owner())) return false;
    var inst = newPage(ruxsat(twin('QO-M-Bosh', isNight(cur.name))));
    if (!inst) return false;
    show(inst);
    return true;
  }
  var ozK = 0;                      // doʻkon maʼlumoti keldi, «Ulandi» oynasi yopilishi kutilmoqda
  function oynaBor() { try { return !!window.QSync.oyna.holat(); } catch (e) { return false; } }
  function ozNom(tun) { var X = qx(); return 'QO-M-' + (!X || X.owner() ? 'Bosh' : 'Xodim') + (tun ? 'Tun' : ''); }
  function ozEkran(nom) {
    var n = nom || ozNom(cur ? isNight(cur.name) : store(K_NIGHT) === '1');
    hist = [];
    if (cur && cur.name === n) { cur.schedule(); return; }
    if (cur) { unmount(cur); detach(cur); cur = null; }
    go(n);
  }
  window.qoGo = go;
  // planshet burilganda (ekran.js): hozir qaysi sahifa, qaysi boʻlim, roʻyxat oynasi ochiqmi, saqlanmagan ish bormi
  window.qoHolat = function () {
    var c = cur && cur.comp, s = (c && c.state) || {}, band = false;
    try { band = !!(c && c.isDirty && c.isDirty()); } catch (e) {}
    return { page: cur ? cur.name : '', tab: s.tab || '', roy: !!s.flOpen, band: band };
  };

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var m = LINK.exec(href);
    if (/^(https:|sms:|tel:|tg:)/.test(href)) return;
    e.preventDefault();
    if (m) go(m[1]);
  });

  // Android «Orqaga» tugmasi: avval ochiq oynani yopadi, keyin oldingi ekranga qaytadi, oxiri — rol tanlash
  window.qoBack = function () {
    if (startShown()) return false;
    var c = cur && cur.comp, s = (c && c.state) || {};
    var tab0 = cur && PAGES[cur.name] && PAGES[cur.name].tab0;
    if (c && typeof c.qoBackFirst === 'function' && c.qoBackFirst()) { flush(); return true; }   // ekranning ustidagi toʻliq oynasi (kirim, sanoq, smena)
    var shut = null;
    if (s.sgOpen) shut = s.sgV ? { sgV: '' } : { sgOpen: false };      // Sozlamalar (eng ustida)
    else if (s.flOpen) shut = { flOpen: false };                       // suzuvchi roʻyxat oynasi
    else if (s.ks || s.ksw) shut = { ks: null, ksw: null };            // kartani sozlash oynasi yoki joy almashtirish
    else if (s.det) shut = { det: null };                              // karta izohi
    else if (s.sheet) shut = { sheet: null };                          // pastdan chiquvchi oyna
    else if (tab0 && s.tab && s.tab !== tab0) shut = { tab: tab0 };    // xodim ilovasida — bosh tabga
    if (shut) { c.setState(shut); flush(); return true; }
    if (c && typeof c.qoBackHook === 'function') {                     // ekranning oʻz «Orqaga»si (masalan, kartochka → roʻyxat)
      var h = false;
      try { h = c.qoBackHook(); } catch (e) { h = false; }
      if (h) { flush(); return true; }
    }
    if (back() || uyga()) return true;
    showStart();
    return true;
  };

  // ------------------------------------------------------------------ tizim panellari rangi (Android holat va pastki panel)
  var barsT = 0, barsT2 = 0, barsLast = '';
  function rgba(s) {
    var m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)/.exec(s || '');
    if (!m) return null;
    var a = m[4] === undefined ? 1 : (m[4].slice(-1) === '%' ? parseFloat(m[4]) / 100 : parseFloat(m[4]));
    return [+m[1], +m[2], +m[3], a];
  }
  function colorAt(x, y, last) {
    var els = document.elementsFromPoint ? document.elementsFromPoint(x, y) : [];
    var stack = [];
    for (var i = 0; i < els.length; i++) {
      var cs = getComputedStyle(els[i]);
      if (cs.visibility === 'hidden' || cs.opacity === '0') continue;
      var c = rgba(cs.backgroundColor);
      if ((!c || c[3] === 0) && cs.backgroundImage && cs.backgroundImage.indexOf('gradient') >= 0) {
        var all = cs.backgroundImage.match(/rgba?\([^)]*\)/g);
        if (all && all.length) c = rgba(last ? all[all.length - 1] : all[0]);
      }
      if (c && c[3] > 0) { stack.push(c); if (c[3] >= 0.99) break; }
    }
    var r = [255, 255, 255];
    for (var j = stack.length - 1; j >= 0; j--) {
      var k = stack[j], a = Math.min(1, k[3]);
      r = [k[0] * a + r[0] * (1 - a), k[1] * a + r[1] * (1 - a), k[2] * a + r[2] * (1 - a)];
    }
    return '#' + r.map(function (v) { var h = Math.round(v).toString(16); return h.length < 2 ? '0' + h : h; }).join('');
  }
  function sampleBars() {
    if (!window.QOApp || !window.QOApp.bars) return;
    var w = window.innerWidth, h = window.innerHeight;
    var top = colorAt(w / 2, 1, false), bot = colorAt(w / 2, h - 2, true);
    var key = top + bot;
    if (key === barsLast) return;
    barsLast = key;
    try { window.QOApp.bars(top, bot); } catch (e) {}
  }
  function barsSoon() {
    if (!window.QOApp) return;
    clearTimeout(barsT); clearTimeout(barsT2);
    barsT = setTimeout(sampleBars, 140);
    barsT2 = setTimeout(sampleBars, 460);
  }

  // ------------------------------------------------------------------ boshlangʻich ekran (rol tanlash)
  var startEl = null, resetArm = 0;
  var KIR = '';     // kirish ekrani qaysi qadamdan ochilsin: 'ol' — taklif, 'kim' — PIN
  window.qoKirish = function (v) { if (v) { KIR = v; return v; } var k = KIR; KIR = ''; return k; };
  window.qoBosh = function () { showStart(); };                     // boshlangʻich ekran: boshqa hisob yoki taklif bilan kirish
  var IC = {
    qr: 'M3 11h8V3H3v8zm2-6h4v4H5V5zM3 21h8v-8H3v8zm2-6h4v4H5v-4zM13 3v8h8V3h-8zm6 6h-4V5h4v4zM19 19h2v2h-2zM13 13h2v2h-2zM15 15h2v2h-2zM13 17h2v2h-2zM15 19h2v2h-2zM17 17h2v2h-2zM17 13h2v2h-2zM19 15h2v2h-2z',
    pin: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z',
    ulash: 'M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6zm19 2h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z'
  };
  var LOGO = {"w": 2344, "h": 2225, "belgi": "M820 0H1937A407 407 0 0 1 2344 407V1410A815 815 0 0 1 2002 2074L1602 1542C1831 1438 1993 1321 1993 1002A531 531 0 0 0 1462 471H523V825H1362A194 194 0 0 1 1362 1213H1078C836 1252 613 1343 450 1484C274 1635 142 1862 103 2090A403 403 0 0 1 0 1822V820A820 820 0 0 1 820 0ZM1187 1568C1001 1602 849 1690 741 1818C648 1929 581 2078 563 2225H1529A815 815 0 0 0 1962 2100H1609Z", "rang": "#02372A", "och": "#F1F8F4", "yotiq": "M978 1C961 5 953 27 964 42C978 58 1005 51 1009 30C1012 13 996 -2 978 1ZM0 103L0 193L22 193L45 193L45 166L45 139L61 139L78 139L93 166L108 193L133 193C153 193 158 193 158 192C158 192 126 135 125 132L124 131L127 130C150 118 162 92 157 64C153 37 133 18 106 14C102 13 102 13 51 13L0 13L0 103ZM97 55C106 57 112 63 113 72C115 86 107 96 93 98C91 98 81 98 68 98L45 98L45 76L45 54L70 54C95 54 95 54 97 55ZM891 103L891 193L913 193L936 193L936 103L936 13L914 13L891 13L891 103ZM239 61C220 62 202 68 186 76C184 78 182 79 182 79C182 79 199 101 201 104C201 104 202 104 203 103C215 96 228 92 241 92C258 93 266 101 266 117C267 121 267 121 266 121C252 115 236 113 219 115C190 118 173 136 175 160C178 184 195 196 226 196C244 196 259 192 271 183L272 181L272 187L272 193L292 193L311 193L311 149C311 102 311 103 310 97C304 71 278 58 239 61ZM249 137C256 138 262 140 266 143L267 143L267 152L267 160L265 161C254 171 232 173 224 165C220 161 219 152 222 147C225 140 237 136 249 137ZM558 61C539 62 522 67 505 77C503 78 502 79 502 79C502 79 506 84 511 91C515 98 520 103 520 104C520 104 520 104 523 103C540 92 562 89 575 96C579 98 583 103 584 108C586 112 586 121 586 121C585 121 584 120 582 119C558 111 528 113 512 124C492 137 488 167 505 184C523 201 566 201 589 183L592 182L592 187L592 193L611 193L631 193L630 148C630 97 630 101 629 95C622 70 596 58 558 61ZM572 138C576 138 582 140 585 143L586 143L586 151L586 160L585 161C580 166 571 169 562 170C550 171 542 167 540 158C537 147 545 139 560 137C562 137 569 137 572 138ZM743 61C723 62 709 71 696 91L695 93L695 79L695 64L675 64L654 64L654 128L654 193L677 193L699 193L699 156L699 120L700 118C705 105 713 98 723 98C732 98 736 102 738 113C738 116 738 120 738 154L738 193L761 193L783 193L783 160C783 137 783 126 783 124C783 120 783 119 785 114C790 103 798 98 807 98C815 98 820 102 821 113C822 116 822 120 822 154L822 193L844 193L866 193L866 147C866 100 866 98 865 92C862 71 853 62 833 61C813 59 797 68 784 86C782 89 782 89 781 88C775 67 764 59 743 61ZM384 62C348 66 326 102 332 143C336 161 346 178 361 187C382 200 410 198 428 183L430 182L430 219L430 257L452 257L475 257L475 161L475 64L457 64L439 64L439 73L439 82L437 80C429 70 417 64 402 62C399 61 388 61 384 62ZM410 97C418 99 424 103 429 110L430 112L430 128L430 144L429 147C418 163 393 165 382 149C375 140 374 122 380 111C385 100 397 95 410 97ZM962 128L962 193L984 193L1006 193L1006 128L1006 64L984 64L962 64L962 128ZM1476 103L1476 193L1494 193L1512 193L1512 183L1512 174L1513 176C1522 187 1535 194 1551 196C1594 201 1626 162 1618 114C1615 93 1602 76 1585 67C1565 58 1539 60 1523 73C1522 74 1521 74 1521 74C1521 74 1520 61 1520 44L1520 13L1498 13L1476 13L1476 103ZM1553 98C1567 100 1575 111 1575 129C1575 149 1564 160 1547 160C1535 160 1527 156 1521 146L1520 144L1520 129L1520 113L1522 111C1528 100 1540 95 1553 98ZM1141 61C1099 63 1074 90 1075 130C1075 173 1104 198 1150 197C1195 195 1222 168 1220 126C1219 83 1188 58 1141 61ZM1154 98C1169 100 1178 115 1176 134C1174 148 1166 157 1154 160C1133 164 1118 149 1119 127C1120 106 1134 94 1154 98ZM1703 61C1661 63 1635 88 1635 129C1635 171 1663 197 1708 197C1755 197 1782 170 1781 127C1780 84 1750 58 1703 61ZM1712 97C1727 99 1737 111 1737 129C1737 149 1725 161 1707 160C1690 159 1680 148 1680 128C1680 108 1693 95 1712 97ZM1325 61C1306 63 1293 72 1280 93C1280 93 1280 90 1280 79L1280 64L1260 64L1240 64L1240 129L1240 193L1262 193L1284 193L1284 156L1284 120L1285 118C1290 105 1299 97 1309 98C1317 98 1321 103 1322 113C1323 117 1323 124 1323 158L1323 193L1346 193L1368 193L1368 160C1368 136 1368 127 1368 124C1368 120 1368 119 1370 114C1375 104 1383 98 1392 98C1400 98 1404 102 1406 113C1407 117 1407 124 1407 158L1407 193L1429 193L1452 193L1451 146C1451 103 1451 98 1451 96C1448 73 1439 63 1420 61C1398 59 1381 68 1368 87C1367 89 1366 89 1366 87C1362 68 1347 59 1325 61ZM1888 63C1870 65 1854 75 1842 92L1841 93L1841 79L1841 64L1821 64L1800 64L1800 129L1800 193L1823 193L1845 193L1845 158L1845 123L1846 121C1853 105 1872 99 1895 105C1896 105 1896 105 1896 84L1896 63L1893 63C1891 63 1889 63 1888 63Z", "yw": 1896, "yh": 257, "yasos": 193, "soz": "M3913 2642C3842 2657 3812 2745 3858 2802C3912 2870 4020 2842 4034 2756C4047 2686 3984 2626 3913 2642ZM0 3048L0 3407L89 3407L178 3406L179 3299L179 3191L246 3191L312 3192L373 3299L434 3407L532 3407C611 3407 631 3407 631 3406C630 3404 505 3175 500 3165L497 3160L506 3156C600 3109 648 3004 629 2890C612 2784 534 2709 423 2691C410 2689 410 2689 205 2688L0 2688L0 3048ZM388 2854C424 2864 446 2888 452 2923C460 2980 428 3022 372 3027C366 3028 324 3028 270 3028L179 3028L179 2940L179 2851L279 2851C378 2852 378 2852 388 2854ZM3565 3048L3565 3407L3654 3407L3742 3406L3743 3047L3743 2688L3654 2688L3565 2688L3565 3048ZM954 2879C880 2885 808 2906 744 2942C736 2946 728 2950 728 2951C728 2951 794 3041 803 3052C803 3052 806 3050 810 3048C859 3018 912 3003 963 3005C1030 3008 1063 3039 1066 3105C1066 3119 1066 3119 1064 3119C1010 3097 944 3089 878 3096C762 3107 693 3178 702 3277C711 3373 779 3422 905 3422C977 3421 1038 3403 1082 3367L1089 3362L1089 3384L1090 3406L1167 3407L1244 3407L1244 3232C1244 3044 1244 3046 1239 3024C1216 2921 1111 2867 954 2879ZM998 3185C1022 3188 1050 3197 1064 3207L1067 3209L1067 3242L1067 3276L1061 3281C1014 3320 928 3328 896 3296C879 3279 875 3246 887 3223C901 3195 947 3180 998 3185ZM2232 2879C2156 2885 2087 2906 2021 2942C2013 2947 2006 2951 2006 2951C2006 2951 2022 2973 2042 3000C2062 3027 2079 3049 2080 3050C2081 3052 2081 3052 2090 3046C2160 3004 2248 2993 2298 3019C2317 3028 2332 3047 2338 3068C2343 3083 2346 3120 2342 3119C2341 3118 2334 3116 2326 3113C2232 3081 2112 3088 2048 3130C1967 3184 1954 3303 2022 3370C2092 3441 2265 3440 2358 3369L2367 3362L2367 3384L2367 3407L2444 3407L2522 3407L2522 3227C2521 3026 2522 3041 2514 3015C2488 2918 2383 2867 2232 2879ZM2286 3186C2305 3190 2327 3198 2341 3206L2345 3209L2345 3242L2345 3275L2338 3281C2320 3299 2284 3312 2250 3315C2200 3319 2166 3302 2159 3269C2150 3222 2179 3191 2238 3185C2247 3184 2278 3185 2286 3186ZM2970 2879C2892 2883 2835 2921 2784 3001L2780 3008L2780 2950L2780 2893L2699 2893L2618 2893L2618 3150L2618 3407L2707 3407L2796 3407L2796 3262L2796 3116L2799 3107C2819 3056 2852 3027 2892 3027C2927 3027 2944 3045 2951 3090C2952 3100 2952 3114 2953 3254L2953 3407L3043 3407L3133 3407L3133 3276C3133 3185 3133 3141 3132 3131C3130 3114 3131 3113 3141 3092C3161 3050 3191 3027 3228 3027C3262 3027 3278 3045 3286 3090C3287 3100 3287 3114 3288 3254L3288 3407L3377 3407L3466 3407L3466 3225C3466 3034 3466 3030 3461 3002C3448 2921 3410 2885 3333 2879C3253 2873 3186 2907 3135 2980C3127 2990 3126 2991 3126 2989C3101 2904 3058 2874 2970 2879ZM1536 2882C1393 2901 1302 3043 1330 3206C1343 3282 1385 3347 1445 3384C1527 3435 1641 3428 1712 3369L1720 3363L1720 3513L1720 3664L1810 3664L1899 3664L1899 3278L1899 2893L1827 2893L1756 2894L1755 2930L1754 2966L1748 2957C1715 2918 1668 2892 1610 2883C1595 2881 1551 2881 1536 2882ZM1639 3026C1672 3031 1697 3048 1716 3078L1720 3085L1720 3150L1720 3214L1714 3223C1673 3290 1571 3296 1527 3234C1500 3195 1496 3125 1518 3080C1540 3038 1587 3017 1639 3026ZM3847 3150L3848 3406L3936 3407L4025 3407L4025 3150L4025 2893L3936 2893L3847 2893L3847 3150ZM1977 3992L1977 4351L2048 4351L2119 4351L2119 4314L2119 4276L2124 4282C2162 4328 2212 4354 2274 4362C2448 4384 2577 4228 2545 4036C2531 3954 2481 3882 2412 3848C2333 3810 2226 3820 2163 3871C2159 3875 2155 3878 2154 3878C2154 3878 2154 3823 2154 3755L2154 3632L2066 3632L1977 3632L1977 3992ZM2284 3970C2339 3981 2370 4026 2370 4094C2370 4174 2330 4220 2259 4220C2213 4220 2181 4202 2157 4162L2154 4157L2154 4094L2154 4031L2159 4023C2184 3981 2232 3961 2284 3970ZM634 3823C467 3833 367 3938 370 4102C374 4270 489 4372 673 4367C852 4362 960 4253 954 4084C948 3912 825 3812 634 3823ZM686 3970C747 3981 783 4041 774 4116C768 4171 735 4209 687 4219C605 4234 544 4176 548 4086C553 4004 608 3957 686 3970ZM2884 3823C2716 3831 2614 3933 2614 4094C2614 4263 2723 4366 2904 4366C3090 4367 3200 4262 3197 4086C3193 3916 3072 3814 2884 3823ZM2919 3969C2981 3976 3018 4022 3018 4094C3018 4175 2972 4224 2899 4221C2832 4218 2792 4171 2793 4094C2793 4011 2843 3961 2919 3969ZM1371 3824C1296 3832 1245 3868 1193 3951C1192 3952 1192 3940 1192 3895L1192 3838L1111 3838L1030 3838L1030 4094L1030 4351L1119 4351L1208 4351L1208 4206L1208 4060L1211 4051C1232 3999 1269 3968 1308 3971C1340 3974 1355 3991 1362 4030C1364 4047 1365 4075 1365 4213L1365 4351L1455 4351L1545 4351L1545 4221C1545 4122 1545 4087 1544 4076C1542 4060 1543 4057 1552 4037C1572 3995 1603 3972 1638 3972C1672 3971 1689 3988 1697 4030C1699 4047 1700 4075 1700 4214L1700 4351L1789 4351L1878 4351L1878 4163C1877 3993 1877 3973 1876 3962C1863 3871 1827 3831 1750 3824C1666 3816 1594 3853 1544 3928C1538 3937 1538 3937 1536 3928C1518 3851 1461 3815 1371 3824ZM3622 3832C3553 3839 3490 3880 3441 3947L3436 3953L3436 3896L3436 3838L3355 3838L3274 3838L3274 4094L3274 4351L3362 4351L3451 4351L3451 4211L3451 4071L3455 4062C3485 3999 3559 3975 3654 3999C3656 3999 3656 3999 3656 3915L3656 3831L3643 3831C3636 3831 3627 3832 3622 3832Z"};
  function LG(w, h, vw, vh, d) { return '<svg class="qo-lg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + vw + ' ' + vh + '" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="' + d + '"/></svg>'; }
  function haqiqiy() { return !!(window.qoDB && window.qoDB.HAQ); }          // pilot: namuna rollar va demo tugmasi yoʻq
  function startShown() { return !!(startEl && startEl.parentNode); }
  function hideStart() { if (startShown()) startEl.parentNode.removeChild(startEl); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function showStart() {
    if (cur) { unmount(cur); detach(cur); cur = null; }
    window.__qoPage = '';
    hist = [];
    store(K_LAST, '');
    var night = store(K_NIGHT) === '1';
    document.documentElement.classList.toggle('qo-night', night);
    styleEl.textContent = '';
    if (!startEl) { startEl = document.createElement('div'); startEl.className = 'qo-start'; }
    var haq = haqiqiy(), dn = '';
    try { dn = haq ? window.qoDB.dokon().nom : ''; } catch (e) {}
    var h = '<div class="qo-start-in"><div class="qo-brand">' + LG(52, 49, LOGO.w, LOGO.h, LOGO.belgi) +
      '<div><h1 aria-label="Raqamli ombor">' + LG(184, 25, LOGO.yw, LOGO.yh, LOGO.yotiq) + '</h1><p class="qo-sub">' + esc(dn || 'Savdo va ombor ilovasi') + '</p></div></div>';
    var X = qx(), db = X ? X.get() : null, men = X ? egasi(X) : '', ega = db && db.staff[X.EGA], bor = ulangan();
    var row = function (attr, col, ini, t, d) {
      return '<button type="button" class="qo-role" ' + attr + '><span class="qo-av" style="background:' + esc(col) + '">' + ini + '</span><span class="qo-rt"><b>' + esc(t) + '</b><span>' + esc(d) + '</span></span><span class="qo-chev" aria-hidden="true">›</span></button>';
    };
    var ic = function (d) { return '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="' + d + '"></path></svg>'; };
    var joy = function (id) { return X.places(db, id).map(function (p) { return p.label; }).join(', ') || 'tayinlov yoʻq'; };
    h += '<div class="qo-roles">';
    if (X) {
      var hz = X.meId(db), st = db.staff[men || (hz !== X.EGA ? hz : '')];
      // xodimning telefoni yoki shu telefonda PIN bilan kirgan xodim
      if (st && st.st !== 'off') h += row('data-men="' + esc(st.id) + '"', st.col, esc(st.name[0]), st.name, joy(st.id));
      if (!men) h += row('data-ega="1"', '#0F7C86', esc(((ega && ega.name) || 'E')[0]), ((ega && ega.name) || 'Egasi') + ' · Egasi', X.pinHas(X.EGA) ? 'PIN bilan kiriladi' : 'Hamma filial, xodimlar va huquqlar');
      if (!men && X.pinAny()) h += row('data-go="QO-M-Kirish"', '#9A5430', ic(IC.pin), 'PIN bilan kirish', 'Bu telefonni bir necha kishi ishlatadi');
      if (!men || !st || st.st === 'off') h += row('data-taklif="1"', '#9A5430', ic(IC.qr), 'Taklif bilan kirish', 'Xodimmisiz? Egasi bergan QR kod yoki xabar bilan');
    }
    if (window.QSync) h += row('data-sinx="1"', '#2A5DBF', ic(IC.ulash), bor ? ((window.QSync.holat().dokon || {}).nom || 'Doʻkon') + ' · ulangan' : 'Doʻkonga ulanish', bor ? 'Qurilmalar va sinxron' : 'Telefon, planshet va kompyuter bitta doʻkonda ishlaydi');
    // namuna rollar: faqat namuna maʼlumotli nusxada, egasining telefonida
    if (!haq && (!X || (!men && !bor && X.owner()))) {
      h += '</div><h2>Namuna: boshqa lavozimlar koʻrinishi</h2><div class="qo-roles qo-mini">';
      for (var i = 0; i < ROLES.length; i++) {
        var r = ROLES[i];
        if (X && r.page === 'QO-M-Bosh') continue;
        h += row('data-go="' + esc(r.page) + '"', r.col, esc(r.ini), r.title + ' · ' + r.name, r.desc);
      }
    }
    h += '</div><div class="qo-mode" role="group" aria-label="Koʻrinish"><button type="button" data-mode="0" aria-pressed="' + (!night) + '">Kunduzgi</button>' +
      '<button type="button" data-mode="1" aria-pressed="' + night + '">Tungi</button></div>' +
      '<p class="qo-note">' + (bor ? 'Oʻzgarishlar doʻkonning boshqa qurilmalariga ham boradi. Internet yoʻq paytda ham ishlaysiz, aloqa tiklanganda yuboriladi.' : 'Maʼlumot faqat shu qurilmada saqlanadi, internet kerak emas.') + ' «Orqaga» tugmasi oynani yopadi, keyin oldingi ekranga qaytaradi.</p>' +
      (haq ? '' : '<button type="button" class="qo-reset" data-reset="1">Demo holatini tiklash</button>') +
      '<p class="qo-ver">Versiya ' + esc(window.QO_VERSION || '') + '</p></div>';
    startEl.innerHTML = h;
    stage.appendChild(startEl);
    barsSoon();
  }
  document.addEventListener('click', function (e) {
    if (!startShown() || !startEl.contains(e.target)) return;
    var b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-mode')) { store(K_NIGHT, b.getAttribute('data-mode')); showStart(); return; }
    if (b.hasAttribute('data-reset')) {
      if (window.QSync && window.QSync.ulangan()) { b.textContent = 'Bu qurilma doʻkonga ulangan, demo holatiga qaytarilmaydi'; return; }
      if (!resetArm) {
        resetArm = setTimeout(function () { resetArm = 0; if (startShown()) showStart(); }, 4000);
        b.textContent = 'Roʻyxatlar, sozlamalar va mahsulotlardagi oʻzgarishlar oʻchadi. Tasdiqlash uchun yana bosing';
        b.classList.add('qo-armed');
        return;
      }
      clearTimeout(resetArm); resetArm = 0;
      try {
        var ks = [];
        for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && (k.indexOf('qo-m-') === 0 || k.indexOf('qo-db-') === 0 || k.indexOf('qo-img-') === 0 || k === 'qo-card-v1' || k === 'qo-karta-v1')) ks.push(k); }
        ks.forEach(function (k) { localStorage.removeItem(k); });
        if (window.qoDisk && window.qoDisk.tozala) window.qoDisk.tozala();
        window.__qoDB = null; window.__qoImg = {};
        if (qx()) qx().wipe();
      } catch (er) {}
      showStart();
      var n = startEl.querySelector('.qo-reset');
      if (n) n.textContent = 'Tiklandi: demo boshidan boshlanadi';
      return;
    }
    var X = qx(), tun = store(K_NIGHT) === '1' ? 'Tun' : '';
    if (b.hasAttribute('data-sinx')) { window.QSync.open('qurilmalar'); return; }
    if (b.hasAttribute('data-taklif')) { KIR = 'ol'; go('QO-M-Kirish' + tun); return; }
    if (b.hasAttribute('data-ega')) {
      if (X.pinHas(X.EGA)) { KIR = 'kim'; go('QO-M-Kirish' + tun); return; }
      if (!X.owner()) X.login(X.EGA);
      go('QO-M-Bosh' + tun);
      return;
    }
    if (b.hasAttribute('data-men')) { if (X.meId(X.get()) !== b.getAttribute('data-men')) X.login(b.getAttribute('data-men')); go('QO-M-Xodim' + tun); return; }
    var p = b.getAttribute('data-go');
    if (p) { KIR = ''; go(p + tun); }
  });

  // ------------------------------------------------------------------ xatolar
  var errBox = null;
  function report(er, where) {
    try { console.error('[qo]', where, er); } catch (e) {}
    if (!errBox) {
      errBox = document.createElement('div');
      errBox.className = 'qo-err';
      errBox.setAttribute('role', 'alert');
      errBox.addEventListener('click', function () { errBox.style.display = 'none'; });
      document.body.appendChild(errBox);
    }
    errBox.style.display = 'block';
    errBox.textContent = 'Xatolik (' + where + '): ' + ((er && er.message) || er) + ' · yopish uchun bosing';
  }
  window.addEventListener('error', function (e) { report(e.error || e.message, 'skript'); });

  // ------------------------------------------------------------------ ishga tushirish
  // Maket 390 px kenglikda chizilgan: ekran qanday boʻlishidan qatʼi nazar shu kenglikni telefon eniga moslaymiz
  // va masshtabni qulflaymiz (kiritish maydoniga bosganda ham kattalashib ketmaydi).
  // Planshetda maket kengayadi: kartalar enli boʻladi, yozuv va tugmalar telefondagidan 1,3 barobar yirik turadi.
  var fitDip = 0;
  function fitViewport() {
    var dip = 0;
    try { if (window.QOApp && window.QOApp.widthDp) dip = +window.QOApp.widthDp(); } catch (e) {}
    if (!dip && window.visualViewport) dip = window.visualViewport.width * window.visualViewport.scale;
    if (!dip || Math.abs(dip - fitDip) < 1) return;
    fitDip = dip;
    var eni = dip < 600 ? 390 : Math.round(dip / 1.3), sc = Math.round(dip / eni * 10000) / 10000;
    var m = document.querySelector('meta[name="viewport"]');
    if (m) m.setAttribute('content', 'width=' + eni + ', initial-scale=' + sc + ', minimum-scale=' + sc + ', maximum-scale=' + sc);
  }
  function measure() {
    window.QO_APP_W = stage.clientWidth || 390;
    window.QO_APP_H = stage.clientHeight || 844;
  }
  function boot() {
    stage = document.getElementById('dc-root');
    styleEl = document.getElementById('qo-page-css');
    fitViewport();
    measure();
    var rt = 0;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { fitViewport(); measure(); if (cur) cur.schedule(); barsSoon(); }, 60);
    });
    var roy = !!window.qoEkran && window.qoEkran.boshla();             // yotiq holatda boshlangan roʻyxat shu yerda davom etadi
    window.addEventListener('qo-db', function () { if (!cur) return; if (edi && !ulangan() && base(cur.name) === 'QO-M-Xodim') { chiqK = 1; edi = false; } if (chiqK) return; var r = ruxsat(cur.name); if (r !== cur.name && base(cur.name) !== 'QO-M-Kirish') ozEkran(r); else cur.schedule(); });
    var edi = ulangan(), chiqK = 0;
    window.addEventListener('qo-sinx', function (e) {
      var d = e.detail || {}, t = d.t, u = ulangan();
      if (edi && !u && cur && base(cur.name) === 'QO-M-Xodim') chiqK = 1;          // xodim telefonini oʻzi uzdi (bazaning almashgani, qo-db, bundan oldin keladi): oyna yopilgach boshlangʻich ekran
      if (u) chiqK = 0;
      edi = u;
      if (t === 'chiqdi') { ozK = chiqK = 0; showStart(); return; }
      if (chiqK && !oynaBor()) { chiqK = 0; showStart(); return; }
      if (t === 'olindi' && d.yangi) ozK = 1;
      if (ozK && !oynaBor()) { ozK = 0; if (ulangan()) { ozEkran(); return; } }
      if (startShown() && (t === 'olindi' || t === 'holat')) showStart();
    });
    // pilot: doʻkon ochilgach yoki nusxadan tiklangach, birinchi oynalar ortida egasining bosh sahifasi turadi
    window.addEventListener('qo-boshla', function (e) { var t = (e.detail || {}).t; if (t === 'ochildi' || t === 'tiklandi') ozEkran(); else if (startShown()) showStart(); else if (cur) cur.schedule(); });
    window.addEventListener('qo-qosh', function () { if (cur) cur.schedule(); });
    var last = store(K_LAST);
    if (last && base(last) === 'QO-M-Kirish' && ulangan() && qx() && !qx().locked()) last = ozNom(isNight(last));
    if (last && PAGES[last]) go(last); else showStart();
    if (roy && cur && cur.comp && cur.comp.state) cur.comp.setState({ flOpen: true, flV: 'list' });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
