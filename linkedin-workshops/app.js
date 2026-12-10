// אינטראקציות העמוד: המלצות, חלונית שאלות, טופס ומדידה
(function () {
  var reviews = [{"name":"גל זילברמן ניסים","role":"ייעוץ תקשורת אסטרטגית, קשרי משקיעים וגיוס הון","quote":"קובי מומחה בליווי עסקים, ייעוץ ואימון עסקי לצד המומחיות בלינקדאין שמקדמת את העשייה העסקית לתוצאות אפקטיביות בזמן קצר. קובי הדריך אותי בסדנת לינקדאין מתקדמת וגם בליווי אישי שאפשר לי להגדיל את הקשרים שלי עם קהל היעד ולבנות לעסק את הפונקציה הבאה שנדרשת עבורו לצמיחה ולהתפתחות. ממליצה בחום לכל מי שרוצה להגדיל הכנסות ולקוחות להתייעץ איתו.","initials":"גז"},{"name":"נועה כהן אורלוב","role":"מומחית מחשבים וסמארטפונים","quote":"השתתפתי כבר בשתי סדנאות של קובי: לינקדאין למתחילים ולינקדאין למתקדמים. האיש מדבר לינקדאית שוטפת ורהוטה. מיישם את מה שהוא מלמד ורואים את זה בפרופיל שלו ובתפוצת הפוסטים שלו. הסדנאות משלבות את הידע הרחב והעדכני שלו בלינקדאין, עם ההבנה שלו כיועץ ומאמן עסקי ועם הרצון לחלוק את הידע שלו. שילוב מצוין ונדרש. מומלץ בחום.","initials":"נכ"},{"name":"שרית קורץ דידי","role":"מלווה מנהלים לבניית נוכחות וכריזמה","quote":"סדנת הלינקדאין של קובי הנגישה לי את הנושא בצורה ברורה וקלה. התחלתי ליישם עוד בזמן הסדנה והתובנות מלוות אותי בעשייה. אלו שעתיים מרתקות בהן הוא פורש ברחוב לב את השימוש ברשת החברתית ואת המשנה שלו. ממליצה ליישום נכון, יעיל ואפקטיבי.","initials":"שק"},{"name":"ידין ארץ","role":"טכנאי סמארטפונים, מחשבים וטאבלטים · הנדסאי אלקטרוניקה","quote":"השתתפתי בסדנת לינקדאין בסיסית של קובי. הסדנה ניתנה על ציפיותיי ומעבר. קובי העביר מניסיונו ונתן המלצות כיצד לפעול בלינקדאין. קובי ענה בהרחבה על השאלות שהיו לי. קובי מתמצא היטב בלינקדאין על גרסאותיו השונות. סדנה מומלצת מאוד.","initials":"יא"},{"name":"סוזאנה ז׳וקוב, עו״ד","role":"עורכת דין מקרקעין, צוואות וייפוי כוח מתמשך","quote":"עברתי אצל קובי סדנת לינקדאין למתקדמים. אין ספק שלקובי ידע עשיר בתחום, אותו חלק איתנו בלב מלא. יצאתי עם המון שיעורי בית וחומר חדש ללמוד ולהעמיק. קובי שולט במטריה והוא האדם הנכון להתייעץ איתו בכל הנושא של לינקדאין, מפרטים טכניים ועד אסטרטגיות שיווק מורכבות ומתוחכמות. תודה רבה קובי על כל מה שחלקת עמנו את הידע והניסיון שלך בתחום.","initials":"סז"},{"name":"מיטל דהרי","role":"מתווכת נדל״ן","quote":"יומיים של סדנת לינקדאין מעשירה ופורייה עם כלים פרקטיים. עבורי כבעלת עסק — סדנה מקצועית ומקיפה עם מחשבה מחוץ לקופסה, מתובלת בהרבה טיפים ועם ניסיון מהשטח. ישר כוח קובי, תודה ומומלץ בחום רב!","initials":"מד"},{"name":"דודי נאמן","role":"מאמן לפרודוקטיביות, עובדים ומנהלים","quote":"עברתי אצל קובי סדנת לינקדאין. הסדנה הייתה סופר מקיפה, מהפרטים הקטנים ועד אסטרטגיות למציאת קהל היעד שלי בלינקדאין. קובי מקצוען ברמות הגבוהות ביותר ומעביר את האינפורמציה איתה הייתה לו נעימה מאוד ובגובה העיניים. ממליץ.","initials":"דנ"}];
  var answers = [{"question":"מהם המועדים הקרובים?","answer":"שני מפגשים אונליין בזום: 15.12.2026 ו־22.12.2026, בשעות 09:30–12:30 בכל מפגש. ההשתתפות אונליין בזום, מהמחשב שלכם."},{"question":"כמה עולה הסדנה?","answer":"550 ₪ בתוספת מע״מ לשני המפגשים, 6 שעות מלאות ותמיכה בקבוצת ווטסאפ. לאחר התשלום תקבלו במייל חשבונית מס / קבלה. חשוב למלא נכון את הפרטים."},{"question":"מה כוללת הסדנה?","answer":"למידה אישית ומשוב בשני מפגשים, שבוע יישום בקבוצת ווטסאפ ותמיכה עד למענה לשאלה האחרונה. עובדים באופן מעשי על הפרופיל והמסר, רשת קשרים אסטרטגית, תוכן שבונה סמכות, פנייה עסקית, חיפוש הזדמנויות ושיטת עבודה שאפשר ליישם מיד."},{"question":"למי הסדנה מתאימה?","answer":"לבעלי עסקים, נותני שירות, מנהלים וצוותים שרוצים להפוך את לינקדאין לכלי שמייצר סמכות, קשרים והזדמנויות עסקיות."},{"question":"מהי מדיניות הביטול?","answer":"ביטול עד 36 שעות לפני הסדנה מזכה בהחזר מלא. בביטול פחות מ־36 שעות לפני הסדנה ייגבו דמי ביטול בסך 100 ₪."},{"question":"יש סדנה מותאמת לארגונים?","answer":"כן. הסדנה הארגונית מותאמת להנהלה, שיווק, מכירות, משאבי אנוש ופיתוח עסקי. התוכן והתרגול נבנים לפי מטרות הארגון, מספר המשתתפים והיקף המפגש."},{"question":"איך נרשמים?","answer":"אפשר להירשם ישירות בכפתורי ההרשמה שליד כל מועד, או להשאיר פרטים בטופס. בהרשמה לסדנה פתוחה תועברו לאחר שמירת הפרטים לעמוד התשלום המאובטח."},{"question":"מה צריך להביא לסדנה?","answer":"מומלץ להתחבר ממחשב עם פרופיל LinkedIn פעיל, חיבור אינטרנט יציב ומיקרופון כדי לעבוד בזמן אמת על הפרופיל, המסרים וקהל היעד שלכם."}];
  var PAY = "https://secure.cardcom.solutions/EA/EA5/gB4xAu5n0S7bGCjXQaSeQ/PaymentSP";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function track(event, details) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: event }, details || {}));
  }
  function el(tag, props, text) {
    var n = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) { n.setAttribute(k, props[k]); });
    if (text) n.textContent = text;
    return n;
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-track]');
    if (t) track(t.dataset.track || 'cta_clicked', { label: t.textContent.trim() });
  });

  var box = $('.linkedinCarousel');
  if (box) {
    var active = 0, paused = false, timer, dots = all('.carouselDots button', box), arrows = all('.carouselControls > button', box);
    var show = function (i) {
      active = (i + reviews.length) % reviews.length;
      var r = reviews[active];
      $('blockquote', box).textContent = r.quote;
      $('.reviewerAvatar', box).textContent = r.initials;
      $('.reviewer strong', box).textContent = r.name;
      $('.reviewer small', box).textContent = r.role;
      $('.carouselCount b', box).textContent = ('0' + (active + 1)).slice(-2);
      dots.forEach(function (d, n) { d.className = n === active ? 'active' : ''; d.setAttribute('aria-selected', n === active); });
    };
    var run = function () { clearInterval(timer); if (!paused) timer = setInterval(function () { show(active + 1); }, 7000); };
    arrows[0].onclick = function () { show(active - 1); run(); };
    arrows[1].onclick = function () { show(active + 1); run(); };
    dots.forEach(function (d, n) { d.onclick = function () { show(n); run(); }; });
    box.onmouseenter = function () { paused = true; run(); };
    box.onmouseleave = function () { paused = false; run(); };
    run();
  }

  var launcher = $('.aiLauncher');
  if (launcher) {
    var chat = null;
    var close = function () { if (chat) chat.remove(); chat = null; launcher.setAttribute('aria-expanded', 'false'); };
    var open = function () {
      chat = el('section', { 'class': 'aiChat faqAssistant', role: 'dialog', 'aria-label': 'שאלות ותשובות על הסדנאות', dir: 'rtl' });
      chat.innerHTML = '<header class="aiChatHeader"><span class="aiAvatar">?</span><div><strong>מידע על הסדנאות</strong><small>תשובות מהירות ומדויקות</small></div><button type="button" aria-label="סגירת החלונית">×</button></header><div class="regularAnswers"><p class="answersIntro">על מה תרצו לקבל מידע?</p><div class="answerButtons"></div></div><div class="aiActions"><button type="button">לא מצאתם תשובה? השאירו פרטים</button></div><small class="aiNotice">המידע בחלונית מעודכן בהתאם לפרטים המופיעים בעמוד.</small>';
      var list = $('.answerButtons', chat), card = null;
      answers.forEach(function (a) {
        var b = el('button', { type: 'button' }, a.question);
        b.appendChild(el('span', {}, '⌄'));
        b.onclick = function () {
          all('button', list).forEach(function (x) { x.className = x === b ? 'active' : ''; });
          if (card) card.remove();
          card = el('div', { 'class': 'answerCard', 'aria-live': 'polite' });
          card.appendChild(el('strong', {}, a.question));
          card.appendChild(el('p', {}, a.answer));
          $('.regularAnswers', chat).appendChild(card);
        };
        list.appendChild(b);
      });
      $('.aiChatHeader button', chat).onclick = close;
      $('.aiActions button', chat).onclick = function () { close(); $('#contact').scrollIntoView({ behavior: 'smooth' }); };
      launcher.parentNode.insertBefore(chat, launcher);
      launcher.setAttribute('aria-expanded', 'true');
    };
    launcher.onclick = function () { if (chat) close(); else open(); };
  }

  var form = $('.contactForm');
  if (form) {
    var select = $('select', form), next = $('input[name="_next"]', form), button = $('button[type="submit"]', form), note = $('.formNote', form);
    var thanks = next.value;
    var policy = ' הפרטים לא יועברו לצד שלישי. ביטול הרשמה לסדנה פתוחה עד 36 שעות מראש מזכה בהחזר מלא; לאחר מכן ייגבו 100 ₪ דמי ביטול.';
    var sync = function () {
      var open = select.value === 'zoom';
      next.value = open ? PAY : thanks;
      button.textContent = open ? 'שמירת הפרטים ומעבר לתשלום ←' : 'שליחת הפרטים וקבלת שיחה מקובי ←';
      note.textContent = (open ? 'לאחר שליחת הפרטים תועברו לעמוד התשלום המאובטח.' : 'הפרטים יישלחו לקובי לצורך חזרה ותיאום בלבד.') + policy;
    };
    select.addEventListener('change', function () { sync(); track('workshop_selected', { workshop_type: select.value }); });
    form.addEventListener('focusin', function () { track('form_started'); });
    form.addEventListener('submit', function () { track('form_submitted', { workshop_type: select.value }); if (window.gtag) gtag('event', 'generate_lead', { page_path: location.pathname }); });
    window.addEventListener('pageshow', sync);
    sync();
  }
})();
