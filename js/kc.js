/* קוד משותף לכל עמודי האתר: מדידה, תפריט נגישות וכפתור ווטסאפ צף */
(function () {
  // מדידה: מזהה Google Analytics. אם מוחקים אותו, לא נטען שום דבר.
  var GA_ID = 'G-G3H8T77PK9';

  var me = document.currentScript;
  var mode = (me && me.getAttribute('data-wa')) || '';

  if (GA_ID) {
    var g = document.createElement('script');
    g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA_ID);
    // אירועי פנייה. בעמודים שטוענים את js/track.js הוא כבר שולח אותם
    if (!document.querySelector('script[src*="track.js"]')) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      var h = a.href, name = /wa\.me|whatsapp\.com/.test(h) ? 'click_whatsapp' : /^tel:/.test(h) ? 'click_phone' : /^mailto:/.test(h) ? 'click_email' : /cardcom/.test(h) ? 'click_payment_link' : /calendly\.com/.test(h) ? 'click_calendar' : '';
      if (name) gtag('event', name, { page_path: location.pathname, link_text: (a.textContent || '').trim().slice(0, 80) });
    }, true);
    document.addEventListener('submit', function () { gtag('event', 'generate_lead', { page_path: location.pathname }); }, true);
    }
  }

  // תפריט נגישות (js/a11y.js), בכל עמוד
  var acc = document.createElement('script');
  acc.src = '/js/a11y.js';
  acc.setAttribute('data-wa', mode);
  document.head.appendChild(acc);

  // כפתור ווטסאפ צף. data-wa="off" מבטל, "up" מרים מעל כפתור קיים בתחתית, "desktop" מציג רק במסך רחב (כשיש כבר פס תחתון בנייד)
  if (mode === 'off') return;
  function add() {
    var title = document.title.split(/\s[–|]\s|\s-\sקובי/)[0].trim();
    var home = location.pathname === '/' || location.pathname === '/index.html';
    var msg = home ? 'היי קובי, הגעתי מהאתר ואשמח לפרטים' : 'היי קובי, הגעתי מהעמוד "' + title + '" ואשמח לפרטים';
    var style = document.createElement('style');
    style.textContent = '.kc-wa{position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:55;width:56px;height:56px;border-radius:50%;background:#128C4A;display:grid;place-items:center;box-shadow:0 4px 16px rgba(0,0,0,.28)}.kc-wa:hover{background:#0F7A40}.kc-wa:focus-visible{outline:3px solid #F2A31B;outline-offset:3px}.kc-wa.kc-up{bottom:calc(96px + env(safe-area-inset-bottom,0px))}.kc-wa svg{width:30px;height:30px;fill:#fff}@media (max-width:900px){.kc-wa.kc-desktop{display:none}}@media print{.kc-wa{display:none}}';
    document.head.appendChild(style);
    var a = document.createElement('a');
    a.className = 'kc-wa' + (mode === 'desktop' ? ' kc-desktop' : '') + (mode === 'up' ? ' kc-up' : '');
    a.href = 'https://wa.me/972524443503?text=' + encodeURIComponent(msg);
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'שליחת הודעה לקובי בווטסאפ');
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.7 0 0 1-3.300-2.900c-.3-.4.3-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.300-.2.3-.9.900-.900 2.1s.9 2.4 1 2.600c.100.2 1.8 2.8 4.4 3.900 1.600.7 2.3.8 3.100.6.500-.100 1.500-.600 1.700-1.200.2-.6.2-1.100.2-1.200-.100-.100-.3-.200-.500-.300Z"/></svg>';
    document.body.appendChild(a);
  }
  if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
})();

/* צ'אט עם העוזר המלאכותי: נטען בכל עמוד שטוען את הקובץ הזה */
(function () {
  var s = document.createElement('script');
  s.src = '/js/chat.js';
  s.defer = true;
  document.body.appendChild(s);
})();
