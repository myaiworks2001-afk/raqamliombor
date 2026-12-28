/* Raqamli ombor — kompyuter versiyasi uchun runtime.
   Kanvasdagi veb ekranlar (.dc.html: andoza + DCLogic klassi) shu yerda chiziladi: {{teshik}}, <sc-if>, <sc-for>, on* hodisalar, <dc-import>,
   <a href="QO-*.dc.html"> orqali ekranlar orasida oʻtish; kartochka va boshqa oynalar asosiy ekran ustida suzuvchi oyna boʻlib ochiladi. */
(function () {
  'use strict';
  var PAGES = window.QO_PAGES || {};
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var LINK = /(?:^|\/)(QO-(?!M-)[A-Za-z]+)\.dc\.html$/;
  var DIALOGS = ['QO-Mahsulot', 'QO-Kategoriya', 'QO-TezRoyxat', 'QO-Upgrade', 'QO-Nusxa', 'QO-Filial'];
  var LOGIN = 'QO-Kirish';
  var START = 'QO-Bosh';
  var K_LAST = 'qo-pc-last', K_NIGHT = 'qo-pc-night';
  var MAX_HIST = 20;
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
    if (tag === 'template' && (n.hasAttribute('data-sc-for') || n.hasAttribute('data-sc-if'))) {
      // <sc-for>/<sc-if> jadval ichida ham buzilmasligi uchun <template> boʻlib oʻqiladi
      var src = n.content || n;
      if (n.hasAttribute('data-sc-if')) return { t: 'if', p: pathOf(n.getAttribute('value')), k: compileKids(src), id: ++uid };
      return { t: 'for', p: pathOf(n.getAttribute('list')), as: n.getAttribute('as') || 'item', k: compileKids(src), id: ++uid };
    }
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
  // mantiqiy atributlar: "false" / boʻsh qiymat — atribut umuman qoʻyilmaydi (aks holda disabled="false" ham tugmani oʻchiradi)
  var BOOL = { disabled: 1, checked: 1, selected: 1, readonly: 1, hidden: 1, required: 1, multiple: 1, open: 1, autofocus: 1, novalidate: 1 };
  function off(x) { return x === 'false' || x === '' || x === 'null' || x === 'undefined' || x === '0'; }
  function attrs(el, v) {
    var old = el.__a, nw = v.a, k;
    var field = el.localName === 'input' || el.localName === 'textarea';
    for (k in nw) {
      if (old[k] === nw[k]) continue;
      if (field && k === 'value') { if (el.value !== nw[k]) el.value = nw[k]; }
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
    tpl.innerHTML = String(P.html).replace(/<sc-(for|if)\b/g, '<template data-sc-$1').replace(/<\/sc-(?:for|if)>/g, '</template>');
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

  // ------------------------------------------------------------------ ekranlar va oynalar (kompyuter versiyasi)
  // Asosiy ekran (Bosh, Ombor, Sotuv …) pastda turadi; kartochka, kategoriyalar, F7, Upgrade, nusxa, filial — ustida suzuvchi oyna boʻlib ochiladi.
  var baseEl, ovEl, cssBase, cssOv, cur = null, ov = null, hist = [];
  function barsSoon() {}
  function isNight(name) { return /Tun$/.test(name); }
  function base(name) { return name.replace(/Tun$/, ''); }
  function twin(name, night) { return base(name) + (night ? 'Tun' : ''); }
  function isDialog(name) { return DIALOGS.indexOf(base(name)) >= 0; }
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
    inst.el.setAttribute('data-page', name);
    return inst;
  }
  function carry(from, to) {
    var s = Object.assign({}, (to.comp && to.comp.state) || {}, (from.comp && from.comp.state) || {});
    s.toast = ''; s._toast = '';
    to.comp.state = s;
  }
  function detach(inst) { if (inst && inst.el && inst.el.parentNode) inst.el.parentNode.removeChild(inst.el); }
  function setNight(night) {
    document.documentElement.classList.toggle('qo-night', night);
    store(K_NIGHT, night ? '1' : '0');
    try { if (window.qoHost && window.qoHost.night) window.qoHost.night(night); } catch (e) {}
    if (window.qoEkran) window.qoEkran.tun(night);
  }
  function showBase(inst) {
    if (cur) { unmount(cur); detach(cur); }
    cur = inst;
    window.__qoPage = inst.name;
    cssBase.textContent = cssFor(inst.name);
    setNight(isNight(inst.name));
    store(K_LAST, inst.name);
    baseEl.appendChild(inst.el);
    window.scrollTo(0, 0);
    mount(inst);
  }
  function showOv(inst) {
    if (ov) { unmount(ov); detach(ov); }
    ov = inst;
    cssOv.textContent = cssFor(inst.name);
    ovEl.appendChild(inst.el);
    ovEl.classList.add('on');
    document.documentElement.classList.add('qo-ovon');
    ovEl.scrollTop = 0;
    mount(inst);
  }
  function closeOv() {
    if (!ov) return false;
    unmount(ov); detach(ov); ov = null;
    cssOv.textContent = '';
    ovEl.classList.remove('on');
    document.documentElement.classList.remove('qo-ovon');
    if (cur) cur.schedule();
    return true;
  }
  // kim ishlayotganini va huquqini bilish uchun (qo-xodim)
  function staff() { try { return window.__qoX ? window.__qoX() : null; } catch (e) { report(e, 'xodim'); return null; } }
  function allowed(name) { var X = staff(); return !X || base(name) === LOGIN || (!X.locked() && X.page(base(name))); }
  // huquq oʻzgarsa yoki ekran qulflansa: ochiq sahifa yopiladi, kirish ekrani yoki ruxsat bor birinchi sahifa ochiladi
  function guard() {
    var X = staff();
    if (!X || !cur) return;
    var night = isNight(cur.name);
    if (X.locked() || !X.meId(X.get())) { if (base(cur.name) !== LOGIN) go(twin(LOGIN, night), { noHist: true }); return; }
    if (ov && !X.page(base(ov.name))) closeOv();
    if (base(cur.name) !== LOGIN && !X.page(base(cur.name))) { hist = []; go(twin(firstPage(X), night), { noHist: true }); }
  }
  function firstPage(X) { var L = [START, 'QO-Sotuv', 'QO-Ombor', 'QO-Xarid', 'QO-Royxat']; for (var i = 0; i < L.length; i++) if (X.page(L[i])) return L[i]; return LOGIN; }
  var tipBox = null, tipT = 0;
  function tip(t) {
    if (!tipBox) { tipBox = document.createElement('div'); tipBox.className = 'qo-tip'; tipBox.setAttribute('role', 'status'); document.body.appendChild(tipBox); }
    tipBox.textContent = t; tipBox.classList.add('on'); clearTimeout(tipT); tipT = setTimeout(function () { tipBox.classList.remove('on'); }, 3200);
  }
  function go(name, opts) {
    if (!PAGES[name]) return;
    if (window.QOPc && window.QOPc.yol && window.QOPc.yol(name, ov ? ov.name : '')) return;
    if (!allowed(name)) {
      var X0 = staff();
      if (X0.locked() || !X0.meId(X0.get())) name = twin(LOGIN, isNight(name));
      else { if (cur) { tip('Bu boʻlim sizga ochilmagan. Kerak boʻlsa, egasidan huquq soʻrang.'); return; } name = twin(firstPage(X0), isNight(name)); }
    }
    if (isDialog(name)) {
      if (ov && ov.name === name) return;
      var inst = newPage(name);
      if (!inst) return;
      if (ov && base(ov.name) === base(name)) {
        // kunduzgi <-> tungi: oyna ham, ostidagi ekran ham almashadi
        carry(ov, inst);
        if (cur && isNight(cur.name) !== isNight(name)) {
          var t = newPage(twin(cur.name, isNight(name)));
          if (t) { carry(cur, t); showBase(t); }
        }
      }
      if (!cur) { var b0 = newPage(twin('QO-Ombor', isNight(name))); if (b0) showBase(b0); }
      showOv(inst);
      return;
    }
    var hadOv = closeOv();
    if (cur && cur.name === name) return;
    var inst2 = newPage(name);
    if (!inst2) return;
    if (cur && base(cur.name) === base(name)) carry(cur, inst2);
    else if (cur && !(opts && opts.noHist)) { hist.push(cur.name); if (hist.length > MAX_HIST) hist.shift(); }
    showBase(inst2);
    return hadOv;
  }
  function back() {
    if (closeOv()) return true;
    var prev = hist.pop();
    if (!prev) return false;
    var night = cur ? isNight(cur.name) : false;
    go(twin(prev, night), { noHist: true });
    return true;
  }
  function toggleNight() {
    var night = !(cur && isNight(cur.name));
    if (ov) { go(twin(ov.name, night)); return; }
    if (cur) go(twin(cur.name, night));
  }
  window.qoGo = go;

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.hasAttribute('download')) return;
    var href = a.getAttribute('href') || '';
    if (/^(blob|data|mailto|tel):/i.test(href)) return;
    if (/^(https?|sms|tg):/i.test(href)) {
      if (window.qoEkran) return;                    // planshet: havolani Android oʻz ilovasida ochadi
      e.preventDefault(); try { if (window.qoHost && window.qoHost.open) window.qoHost.open(href); } catch (er) {} return;
    }
    var m = LINK.exec(href);
    e.preventDefault();
    if (!m) return;
    // oyna ichidagi «yopish» havolasi: oynani yopadi, ostidagi ekran oʻzgarmaydi
    if (ov && ov.el.contains(a) && a.hasAttribute('data-qo-close') && !isDialog(m[1])) { closeOv(); return; }
    go(m[1]);
  });

  // klaviatura: Esc — oynani yopadi, F7 — roʻyxatga tez qoʻshish, Ctrl+S — saqlash, Alt+← — orqaga
  document.addEventListener('keydown', function (e) {
    if (e.key === 'F7') { if (cur && base(cur.name) === LOGIN) return; if (!ov && cur && base(cur.name) === 'QO-Sotuv') return; e.preventDefault(); var night = cur && isNight(cur.name); go(night ? 'QO-TezRoyxatTun' : 'QO-TezRoyxat'); return; }
    if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S' || e.key === 'ы' || e.key === 'Ы')) {
      var host = ov ? ov.el : (cur && cur.el);
      var b = host && host.querySelector('[data-qo-save]');
      if (b) { e.preventDefault(); b.click(); }
      return;
    }
    if (e.altKey && e.key === 'ArrowLeft') { e.preventDefault(); back(); return; }
    if (e.key === 'Escape' && yop()) e.preventDefault();
  });
  // ustidagi oyna, menyu yoki izohni yopadi (Esc va planshetdagi «Orqaga»); yopadigan narsa boʻlmasa — false
  function yop() {
    var inst = ov || cur;
    if (!inst) return false;
    var c = inst.comp, s = (c && c.state) || {}, shut = null, i, L, b;
    if (s._dd) shut = { _dd: null };
    else if (s.det) shut = { det: null };
    else if (s.ks) shut = { ks: null };
    else if (s.ksw) shut = { ksw: null };
    else if (s.modal) shut = { modal: null };
    else if (s.confirmClose) shut = { confirmClose: false };
    if (shut) { c.setState(shut); flush(); return true; }
    // yuqori paneldagi menyu, smena oynasi va sahifaning oʻz oynasi (xodim qoʻshish, F7 …)
    for (i in inst.kids) { b = inst.kids[i].comp; if (b && b.state && (b.state.menu || b.state._dd)) { b.setState({ menu: null, _dd: null }); flush(); return true; } }
    L = inst.el.querySelectorAll('[role="dialog"]');
    if (!ov) for (i = L.length - 1; i >= 0; i--) { b = L[i].querySelector('button:is([aria-label*="opish"],[data-uz-aria-label*="opish"]),a:is([aria-label*="opish"],[data-uz-aria-label*="opish"])'); if (b) { b.click(); return true; } }
    if (!ov) return false;
    var close = ov.el.querySelector('[data-qo-close]');
    var dirty = ov.el.querySelector('button:is([aria-label="Oynani yopish"],[data-uz-aria-label="Oynani yopish"])');
    if (dirty && !close) { dirty.click(); return true; }
    if (c && c.isDirty && c.isDirty()) { c.setState({ confirmClose: true }); flush(); return true; }
    closeOv();
    return true;
  }
  // planshet: «Orqaga» tugmasi va ekran burilishi (ekran.js)
  window.qoBack = function () { return yop() || back(); };
  window.qoHolat = function () { return { page: cur ? cur.name : '', band: window.qoDirty() }; };
  window.addEventListener('qo-db', function () { setTimeout(guard, 0); });
  window.addEventListener('storage', function () { setTimeout(guard, 0); });
  window.addEventListener('mouseup', function (e) { if (e.button === 3) { e.preventDefault(); back(); } });

  // menyu buyruqlari (kompyuter ilovasining yuqori menyusidan)
  window.qoCmd = function (cmd, arg) {
    if (cmd === 'night') { toggleNight(); return; }
    if (cmd === 'touch') { if (window.qoSensor) window.qoSensor.set(window.qoSensor.on() ? 'off' : 'on'); return; }
    if (cmd === 'back') { back(); return; }
    if (cmd === 'go' && arg) { var night = cur && isNight(cur.name); go(twin(arg, night)); return; }
    if (cmd === 'reload') { if (cur) { var n = cur.name; cur = null; baseEl.innerHTML = ''; closeOv(); go(n, { noHist: true }); } return; }
  };

  // ilova yopilayotganda: saqlanmagan oʻzgarish bormi (kartochka va boshqa oynalar)
  window.qoDirty = function () {
    var arr = [ov, cur];
    for (var i = 0; i < arr.length; i++) {
      try { var c = arr[i] && arr[i].comp; if (c && c.isDirty && c.isDirty()) return true; } catch (e) {}
    }
    return false;
  };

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
  function boot() {
    baseEl = document.getElementById('qo-base');
    ovEl = document.getElementById('qo-ov');
    cssBase = document.getElementById('qo-css-base');
    cssOv = document.getElementById('qo-css-ov');
    if (window.qoEkran) window.qoEkran.boshla();      // telefon koʻrinishida boshlangan xaridor roʻyxati shu yerda davom etadi
    var h = (location.hash || '').replace(/^#/, '');
    var last = store(K_LAST);
    var night = store(K_NIGHT) === '1';
    if (last && base(last) === LOGIN) last = null;
    var start = (h && PAGES[h]) ? h : (last && PAGES[last] && !isDialog(last) ? last : twin(START, night));
    if (isDialog(start)) { go(twin('QO-Ombor', isNight(start))); go(start); } else go(start);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
