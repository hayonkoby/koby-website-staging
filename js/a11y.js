/* תפריט נגישות לכל עמודי האתר. קוד עצמי, בלי שירות חיצוני. נטען מתוך kc.js. */
(function () {
  if (window.kcA11y) return;
  window.kcA11y = true;

  var me = document.currentScript;
  var mode = (me && me.getAttribute('data-wa')) || '';
  var KEY = 'kcA11y';
  var OPTIONS = [
    ['hc', 'ניגודיות גבוהה'],
    ['gray', 'גווני אפור'],
    ['links', 'הדגשת קישורים'],
    ['font', 'גופן קריא'],
    ['motion', 'עצירת תנועה והבהובים'],
    ['focus', 'הדגשת מיקום המקלדת']
  ];
  var state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  var pausedBar = false;

  // כל מה שמחוץ לתפריט ולכפתור הווטסאפ
  var ALL = ' body *:not(.kc-a11y):not(.kc-a11y *):not(.kc-wa):not(.kc-wa *)';
  var css = [
    '.kc-a11y{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:1000;direction:rtl;text-align:right;font:400 16px/1.4 Arial,sans-serif}',
    '.kc-a11y.kc-up{bottom:calc(96px + env(safe-area-inset-bottom,0px))}',
    '@media (max-width:900px){.kc-a11y.kc-desktop{bottom:calc(96px + env(safe-area-inset-bottom,0px))}}',
    '.kc-a11y button{box-sizing:border-box;margin:0;letter-spacing:0;text-transform:none;cursor:pointer;font:700 15px/1.3 Arial,sans-serif;box-shadow:none;width:auto;min-width:0;max-width:none}',
    '.kc-a11y .kc-open{width:52px;height:52px;padding:0;border:2px solid #fff;border-radius:50%;background:#14539A;display:grid;place-items:center;box-shadow:0 4px 16px rgba(0,0,0,.28)}',
    '.kc-a11y .kc-open svg{width:30px;height:30px;fill:#fff}',
    '.kc-a11y .kc-panel{position:absolute;right:0;bottom:62px;box-sizing:border-box;width:min(290px,calc(100vw - 32px));max-height:calc(100vh - 190px);overflow:auto;padding:14px;border:2px solid #14539A;border-radius:12px;background:#fff;color:#111;box-shadow:0 10px 36px rgba(0,0,0,.3)}',
    '.kc-a11y .kc-panel[hidden]{display:none}',
    '.kc-a11y .kc-title{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 10px;font-weight:700;font-size:17px;color:#111}',
    '.kc-a11y .kc-panel button{min-height:40px;padding:6px 12px;border:1px solid #6B7785;border-radius:8px;background:#fff;color:#111}',
    '.kc-a11y .kc-panel button:hover{background:#EEF3F9}',
    '.kc-a11y .kc-panel button[aria-pressed="true"]{background:#14539A;border-color:#14539A;color:#fff}',
    '.kc-a11y .kc-panel button:disabled{opacity:.4;cursor:default}',
    '.kc-a11y .kc-size{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;color:#111}',
    '.kc-a11y .kc-size button{width:44px;font-size:18px}',
    '.kc-a11y .kc-opt{display:block;width:100%;margin-bottom:8px;text-align:right}',
    '.kc-a11y .kc-panel .kc-opt,.kc-a11y .kc-panel .kc-reset{width:100%}',
    '.kc-a11y a{display:block;margin-top:10px;text-align:center;color:#14539A;text-decoration:underline;font-size:14px}',
    '.kc-a11y button:focus-visible,.kc-a11y a:focus-visible{outline:3px solid #F2A31B;outline-offset:2px}',
    'html.kc-t1 body,html.kc-t2 body,html.kc-t3 body{overflow-wrap:break-word}',
    'html:is(.kc-t1,.kc-t2,.kc-t3) body :is(a,button,span):not(.kc-a11y *){white-space:normal!important;min-width:0}',
    '@media (max-width:900px){html:is(.kc-t1,.kc-t2,.kc-t3) body :is(summary,.topbar .wrap,.header-inner,.hdr .wrap){flex-wrap:wrap}}',
    'html.kc-hc,html.kc-hc body{background:#000!important}',
    'html.kc-hc' + ALL + '{background-color:#000!important;background-image:none!important;color:#fff!important;border-color:#fff!important;text-shadow:none!important;box-shadow:none!important}',
    'html.kc-hc' + ALL + '::before,html.kc-hc' + ALL + '::after{background-image:none!important;background-color:transparent!important;color:#fff!important}',
    'html.kc-hc body a:not(.kc-wa):not(.kc-a11y a),html.kc-hc body a:not(.kc-wa):not(.kc-a11y a) *{color:#FFE000!important}',
    'html.kc-gray{filter:grayscale(1)}',
    'html.kc-links body a:not(.kc-wa):not(.kc-a11y a){text-decoration:underline!important;text-decoration-thickness:2px!important;text-underline-offset:3px;outline:1px dashed currentColor;outline-offset:2px}',
    'html.kc-font' + ALL + '{font-family:Arial,sans-serif!important;letter-spacing:.02em!important}',
    'html.kc-motion *,html.kc-motion *::before,html.kc-motion *::after{animation-duration:.001s!important;animation-delay:0s!important;animation-iteration-count:1!important;transition:none!important;scroll-behavior:auto!important}',
    'html.kc-focus body *:focus{outline:4px solid #E0007A!important;outline-offset:3px!important}',
    '@media print{.kc-a11y{display:none}}'
  ].join('\n');

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    return n;
  }

  // הגדלת טקסט בלבד (בלי להרחיב את העמוד). כותרות גדולות מוגדלות פחות כדי שלא יישברו בנייד
  var SCALE = [1, 1.15, 1.3, 1.5];
  var sized = [];
  function resize(t) {
    sized.forEach(function (s) { s[0].style.fontSize = s[1]; });
    sized = [];
    if (!t) return;
    var list = [];
    document.querySelectorAll('body *:not(script):not(style):not(svg):not(svg *):not(.kc-a11y):not(.kc-a11y *)').forEach(function (n) {
      var text = /^(A|BUTTON|INPUT|SELECT|TEXTAREA|LI|P)$/.test(n.tagName);
      for (var c = n.firstChild; c && !text; c = c.nextSibling) text = c.nodeType === 3 && c.nodeValue.trim() !== '';
      if (text) list.push([n, parseFloat(getComputedStyle(n).fontSize)]);
    });
    list.forEach(function (x) {
      var f = x[1] > 26 ? 1 + (SCALE[t] - 1) * 0.35 : SCALE[t];
      sized.push([x[0], x[0].style.fontSize]);
      x[0].style.fontSize = (x[1] * f).toFixed(1) + 'px';
    });
  }

  function init() {
    document.head.appendChild(el('style', {}, css));

    var box = el('div', { 'class': 'kc-a11y' + (mode === 'up' ? ' kc-up' : '') + (mode === 'desktop' ? ' kc-desktop' : '') });
    var open = el('button', { type: 'button', 'class': 'kc-open', 'aria-label': 'תפריט נגישות', 'aria-expanded': 'false', 'aria-controls': 'kc-panel', title: 'נגישות' });
    open.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="4" r="2.2"/><path d="M3.5 7.2 4 5.4c2.6.7 5.3 1.1 8 1.1s5.4-.4 8-1.1l.5 1.8c-2 .6-4 1-6 1.2v4.1l1.9 8.9-1.9.4-1.9-8h-1.2l-1.900 8-1.9-.4 1.9-8.900V8.400c-2-.2-4-.6-6-1.200Z"/></svg>';

    var panel = el('div', { 'class': 'kc-panel', id: 'kc-panel', role: 'dialog', 'aria-labelledby': 'kc-title' });
    panel.hidden = true;
    var title = el('div', { 'class': 'kc-title' });
    title.appendChild(el('span', { id: 'kc-title' }, 'התאמות נגישות'));
    var close = el('button', { type: 'button', 'aria-label': 'סגירת תפריט הנגישות' }, '✕');
    title.appendChild(close);
    panel.appendChild(title);

    var size = el('div', { 'class': 'kc-size', role: 'group', 'aria-label': 'גודל טקסט' });
    var minus = el('button', { type: 'button', 'aria-label': 'הקטנת הטקסט' }, '−');
    var plus = el('button', { type: 'button', 'aria-label': 'הגדלת הטקסט' }, '+');
    var level = el('span', { 'aria-live': 'polite' });
    size.appendChild(plus);
    size.appendChild(level);
    size.appendChild(minus);
    panel.appendChild(size);

    var toggles = {};
    OPTIONS.forEach(function (o) {
      var b = el('button', { type: 'button', 'class': 'kc-opt' }, o[1]);
      b.addEventListener('click', function () { state[o[0]] = !state[o[0]]; apply(); });
      toggles[o[0]] = b;
      panel.appendChild(b);
    });
    var reset = el('button', { type: 'button', 'class': 'kc-reset' }, 'איפוס ההגדרות');
    panel.appendChild(reset);
    panel.appendChild(el('a', { href: '/accessibility.html' }, 'הצהרת הנגישות ופנייה בנושא'));

    box.appendChild(open);
    box.appendChild(panel);
    var skip = document.querySelector('body > .skip, body > .skip-link');
    document.body.insertBefore(box, skip ? skip.nextSibling : document.body.firstChild);

    function apply() {
      var root = document.documentElement.classList;
      var t = state.t || 0;
      for (var i = 1; i <= 3; i++) root.toggle('kc-t' + i, t === i);
      resize(t);
      level.textContent = 'גודל טקסט: ' + Math.round(SCALE[t] * 100) + '%';
      minus.disabled = t === 0;
      plus.disabled = t === 3;
      OPTIONS.forEach(function (o) {
        root.toggle('kc-' + o[0], !!state[o[0]]);
        toggles[o[0]].setAttribute('aria-pressed', state[o[0]] ? 'true' : 'false');
      });
      // פס האירועים בדף הבית ווידאו שמתנגן
      var play = document.getElementById('ev-play');
      if (state.motion) {
        if (play && play.getAttribute('aria-label') === 'עצירת ההחלפה') { play.click(); pausedBar = true; }
        document.querySelectorAll('video[autoplay]').forEach(function (v) { v.pause(); });
      } else if (pausedBar) {
        if (play && play.getAttribute('aria-label') === 'הפעלת ההחלפה') play.click();
        pausedBar = false;
      }
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    }

    function show(on, back) {
      panel.hidden = !on;
      open.setAttribute('aria-expanded', on ? 'true' : 'false');
      if (on) close.focus();
      else if (back) open.focus();
    }

    open.addEventListener('click', function () { show(panel.hidden, true); });
    close.addEventListener('click', function () { show(false, true); });
    plus.addEventListener('click', function () { state.t = Math.min(3, (state.t || 0) + 1); apply(); });
    minus.addEventListener('click', function () { state.t = Math.max(0, (state.t || 0) - 1); apply(); });
    reset.addEventListener('click', function () { state = {}; apply(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) show(false, true); });
    document.addEventListener('click', function (e) { if (!panel.hidden && !box.contains(e.target)) show(false, false); });
    // כשיש פס הרשמה צמוד לתחתית המסך, הכפתור עולה מעליו
    function place() {
      var top = innerHeight;
      document.querySelectorAll('.sticky,.mobileEnroll').forEach(function (n) {
        var cs = getComputedStyle(n), r = n.getBoundingClientRect();
        if (cs.position === 'fixed' && cs.visibility !== 'hidden' && r.height && r.top < innerHeight && r.bottom > innerHeight - 40) top = Math.min(top, r.top);
      });
      box.style.bottom = top < innerHeight ? (innerHeight - top + 12) + 'px' : '';
    }
    var wait = null;
    function later() { if (!wait) wait = setTimeout(function () { wait = null; place(); }, 450); }
    addEventListener('scroll', later, { passive: true });
    addEventListener('resize', later);
    place();
    later();

    var lastWidth = innerWidth;
    addEventListener('resize', function () { if (innerWidth !== lastWidth) { lastWidth = innerWidth; resize(state.t || 0); } });
    apply();
  }

  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
