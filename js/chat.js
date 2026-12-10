// חלון הצ'אט של האתר. כתובת השרת נקבעת ב-data-api על תגית הסקריפט.
(function () {
  var API = (document.currentScript && document.currentScript.dataset.api) || "https://kobycoach-chat.vercel.app/api/chat";
  var history = [], busy = false;
  var STORE = "kc-chat-v1"; // השיחה נשמרת רק בדפדפן של המבקר
  try { history = JSON.parse(localStorage.getItem(STORE)) || []; } catch (e) {}
  function save() { try { localStorage.setItem(STORE, JSON.stringify(history)); } catch (e) {} }
  var FACE = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">'
    + '<circle cx="32" cy="32" r="32" fill="#cfe3f7"/>'
    + '<path d="M10 64c2-11 11-15 22-15s20 4 22 15z" fill="#8a5a2b"/><path d="M26 50l6 8 6-8-6-2z" fill="#fff"/>'
    + '<circle cx="14" cy="33" r="5" fill="#f2c29b"/><circle cx="50" cy="33" r="5" fill="#f2c29b"/>'
    + '<ellipse cx="32" cy="32" rx="18" ry="20" fill="#f7cfa8"/>'
    + '<path d="M13 31c-3-14 6-24 19-24s22 10 19 24c-3-1-3-7-5-10-4 3-9-1-14-1s-10 4-14 1c-2 3-2 9-5 10z" fill="#f4f6f8"/>'
    + '<path d="M19 25q5-4 10-1M35 24q5-3 10 1" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/>'
    + '<circle cx="24" cy="32" r="6.2" fill="#fff" fill-opacity=".55" stroke="#0d2a4d" stroke-width="1.7"/><circle cx="40" cy="32" r="6.2" fill="#fff" fill-opacity=".55" stroke="#0d2a4d" stroke-width="1.7"/><path d="M30.2 31.5q1.8-1.6 3.6 0" stroke="#0d2a4d" stroke-width="1.7" fill="none"/>'
    + '<path d="M21.6 33q2.4-3 4.8 0M37.6 33q2.4-3 4.8 0" stroke="#0d2a4d" stroke-width="1.8" fill="none" stroke-linecap="round"/>'
    + '<circle cx="19" cy="40" r="3.4" fill="#f09a8a" opacity=".65"/><circle cx="45" cy="40" r="3.4" fill="#f09a8a" opacity=".65"/>'
    + '<path d="M23 44q9 12 18 0z" fill="#7a2e2a"/><path d="M25.5 45h13q-2 2.6-6.500 2.600T25.500 45z" fill="#fff"/>'
    + '<path d="M32 40c-3 4-10 5-14 2 3 7 11 6 14 2 3 4 11 5 14-2-4 3-11 2-14-2z" fill="#f4f6f8" stroke="#c9d3df" stroke-width=".8"/>'
    + '<ellipse cx="32" cy="38.500" rx="3.600" ry="3" fill="#eeb48c"/></svg>';
  var TITLE = "לשיחה עם העוזר המלאכותי של קובי";
  var css = "#kc-btn{position:fixed;left:14px;bottom:calc(86px + env(safe-area-inset-bottom,0px));z-index:56;display:flex;align-items:center;gap:8px;direction:ltr;border:0;background:none;padding:0;cursor:pointer;font:700 .88rem/1.3 Rubik,Heebo,sans-serif}"
    + "#kc-btn.kc-up{bottom:calc(166px + env(safe-area-inset-bottom,0px))}#kc-btn[aria-expanded=true]{display:none}"
    + "#kc-btn svg{width:66px;height:66px;flex:none;border-radius:50%;border:3px solid #f3a21c;box-shadow:0 6px 18px rgba(0,0,0,.28);transition:transform .2s}#kc-btn:hover svg{transform:scale(1.07)}"
    + "#kc-btn span{direction:rtl;max-width:170px;text-align:right;background:#0d2a4d;color:#fff;padding:7px 12px;border-radius:14px;box-shadow:0 4px 14px rgba(0,0,0,.22)}#kc-btn span small{display:block;font-size:.74em;font-weight:400;opacity:.85}#kc-btn:focus-visible{outline:3px solid #f3a21c;outline-offset:3px;border-radius:30px}"
    + "#kc-box{position:fixed;left:16px;bottom:16px;z-index:10000;width:370px;max-width:calc(100vw - 32px);height:min(560px,calc(100vh - 32px));display:flex;flex-direction:column;background:#fff;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.28);overflow:hidden;direction:rtl;text-align:right;font:400 .95rem/1.5 Heebo,Assistant,sans-serif;color:#0d2a4d}"
    + "#kc-box[hidden]{display:none}#kc-head{display:flex;align-items:center;gap:10px;padding:10px 12px;background:#0d2a4d;color:#fff;font-weight:700;line-height:1.35}#kc-head svg{width:46px;height:46px;flex:none;border-radius:50%;border:2px solid #f3a21c}#kc-head span{flex:1}#kc-head small{display:block;font-weight:400;font-size:.75rem;opacity:.85}"
    + "#kc-x{background:none;border:0;color:#fff;font-size:1.5rem;cursor:pointer;padding:4px 8px}#kc-log{flex:1;overflow-y:auto;padding:12px;background:#eef4fb}"
    + ".kc-m{max-width:85%;margin:0 0 8px;margin-left:auto;padding:8px 12px;border-radius:12px;white-space:pre-wrap;overflow-wrap:anywhere;background:#fff}.kc-u{background:#f3a21c;margin-left:0;margin-right:auto}.kc-m a{color:#14508c}"
    + "#kc-form{display:flex;gap:6px;padding:8px;margin:0;border-top:1px solid #dde6f0}#kc-in{resize:none;flex:1;min-width:0;border:1px solid #c5d3e3;border-radius:8px;padding:9px 10px;font:inherit;font-size:16px}#kc-send{border:0;border-radius:8px;background:#f3a21c;color:#0d2a4d;font:700 .95rem Rubik,sans-serif;padding:0 14px;cursor:pointer}"
    + "#kc-copy,#kc-clear{background:none;border:1px solid rgba(255,255,255,.45);border-radius:6px;color:#fff;font:inherit;font-size:.72rem;font-weight:400;cursor:pointer;padding:3px 7px}"
    + ".kc-chip{align-self:flex-start;background:#fff;border:1px solid #0d2a4d;color:#0d2a4d;border-radius:999px;font:inherit;font-weight:700;padding:8px 16px;margin-top:8px;cursor:pointer}"
    + "#kc-note{padding:0 10px 8px;font-size:.7rem;color:#5b6b80;text-align:center}"
    + "@media (max-width:600px){#kc-btn.kc-mini span{display:none}#kc-box{left:8px;right:8px;width:auto;max-width:none;bottom:8px;height:calc(100vh - 16px);height:calc(100dvh - 16px)}#kc-btn svg{width:58px;height:58px}#kc-btn span{max-width:140px;font-size:.76rem}}"
    + "@media (prefers-reduced-motion:reduce){#kc-btn svg{transition:none}}@media print{#kc-btn,#kc-box{display:none}}";
  var style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);
  var btn = document.createElement("button");
  btn.id = "kc-btn"; btn.type = "button"; btn.innerHTML = FACE + "<span>לשיחה עם סבא ג'פטו<small>העוזר המלאכותי של קובי</small></span>"; btn.setAttribute("aria-label", "לשיחה עם סבא ג'פטו, העוזר המלאכותי של קובי");
  // בנייד הכיתוב מוצג בכניסה ומתקפל בגלילה הראשונה, כדי לא להסתיר תוכן
  window.addEventListener("scroll", function () { btn.classList.add("kc-mini"); }, { once: true, passive: true }); btn.setAttribute("aria-expanded", "false");
  var box = document.createElement("div");
  box.id = "kc-box"; box.hidden = true; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", TITLE);
  box.innerHTML = '<div id="kc-head">' + FACE + '<span>' + TITLE + '<small>סבא ג\'פטו, בינה מלאכותית</small></span><button id="kc-copy" type="button">העתקה</button><button id="kc-clear" type="button">מחיקה</button><button id="kc-x" type="button" aria-label="סגירה">×</button></div>'
    + '<div id="kc-log" aria-live="polite"></div><form id="kc-form"><textarea id="kc-in" rows="2" maxlength="2000" autocomplete="off" aria-label="ההודעה שלכם" placeholder="כתבו כאן…"></textarea><button id="kc-send">שליחה</button></form>'
    + '<div id="kc-note">קובי לא רואה את השיחה. זה אימון ולא טיפול, ו-AI עלול לטעות. <a href="https://kobycoach.co.il/privacy.html">פרטיות</a></div>';
  document.body.appendChild(box); document.body.appendChild(btn);
  // כשכפתור הווטסאפ מוגבה בעמוד, גם כפתור הצ'אט עולה מעליו
  if (document.querySelector(".kc-wa.kc-up")) btn.className = "kc-up";
  var log = box.querySelector("#kc-log"), input = box.querySelector("#kc-in");

  // קישורים נבנים כאלמנטים (בלי innerHTML), ורק לכתובות המוכרות
  function render(el, text) {
    el.textContent = "";
    text.split(/(https:\/\/(?:kobycoach\.co\.il|calendly\.com\/hayonkoby|wa\.me\/972524443503|bizlive\.co\.il\/event)(?:[\w\-\/.#?=]*[\w\-\/#=])?)/).forEach(function (part, i) {
      if (i % 2) {
        var url = part.replace(/[.]+$/, ""), a = document.createElement("a");
        a.href = url; a.dir = "ltr"; a.textContent = url.replace("https://", ""); a.target = "_blank"; a.rel = "noopener";
        el.appendChild(a); el.appendChild(document.createTextNode(part.slice(url.length)));
      } else el.appendChild(document.createTextNode(part.replace(/\*\*/g, "")));
    });
  }
  function add(text, mine) {
    var el = document.createElement("div"); el.className = "kc-m" + (mine ? " kc-u" : ""); render(el, text);
    log.appendChild(el); log.scrollTop = log.scrollHeight; return el;
  }
  function greet() {
    add("שלום, אני סבא ג'פטו, העוזר המלאכותי של קובי חיון. קובי לימד אותי לחשוב כמוהו.\n\nכל מה שתכתבו לי דיסקרטי: קובי לא רואה את זה.\n\nאפשר לקבל ממני הכוונה: להבין איזה שירות, סדנה או הרצאה מתאימים לכם, ולמצוא מידע באתר, כמו מועדים, מחירים ודרכי יצירת קשר.\n\nואפשר גם לקבל טעימה מאימון אישי או עסקי בשיטה של קובי. פשוט כתבו לי \"אני רוצה טעימה מאימון\", או ספרו מה מעסיק אתכם.\n\nאז במה אוכל לעזור?");
    history.forEach(function (m) { add(m.content, m.role === "user"); });
    if (!history.length) {
      var chip = document.createElement("button");
      chip.type = "button"; chip.className = "kc-chip"; chip.textContent = "עזרו לי לבחור סדנה";
      chip.onclick = function () { if (busy) return; chip.remove(); input.value = "עזרו לי לבחור סדנה"; box.querySelector("#kc-send").click(); };
      log.appendChild(chip); log.scrollTop = 0;
    }
  }
  function toggle(open) {
    box.hidden = !open; btn.setAttribute("aria-expanded", String(open));
    if (open) { if (!log.children.length) greet(); input.focus(); } else btn.focus();
  }
  btn.addEventListener("click", function () { toggle(box.hidden); });
  box.querySelector("#kc-x").addEventListener("click", function () { toggle(false); });
  box.addEventListener("keydown", function (e) { if (e.key === "Escape") toggle(false); });
  input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); box.querySelector("#kc-send").click(); } });
  box.querySelector("#kc-copy").addEventListener("click", function () {
    var b = this, text = history.map(function (m) { return (m.role === "user" ? "אני: " : "סבא ג'פטו: ") + m.content; }).join("\n\n");
    if (!text) return;
    navigator.clipboard.writeText(text).then(function () { b.textContent = "הועתק"; setTimeout(function () { b.textContent = "העתקה"; }, 2000); });
  });
  box.querySelector("#kc-clear").addEventListener("click", function () {
    if (busy || !window.confirm("למחוק את כל השיחה מהמכשיר הזה?")) return;
    history = []; save(); log.textContent = ""; greet();
  });
  box.querySelector("#kc-form").addEventListener("submit", async function (e) {
    e.preventDefault();
    var q = input.value.trim(); if (!q || busy) return;
    busy = true; input.value = ""; add(q, true); history.push({ role: "user", content: q });
    var el = add("כותב…"), answer = "";
    try {
      var r = await fetch(API, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: history.slice(-159) }) });
      if (!r.ok || !r.body) throw new Error(r.status);
      var reader = r.body.getReader(), dec = new TextDecoder();
      for (;;) { var c = await reader.read(); if (c.done) break; answer += dec.decode(c.value, { stream: true }); render(el, answer); log.scrollTop = log.scrollHeight; }
      if (!answer) throw new Error("empty");
      history.push({ role: "assistant", content: answer }); save();
    } catch (err) {
      history.pop();
      render(el, "לא הצלחתי לענות כרגע. אפשר לפנות לקובי בוואטסאפ: https://wa.me/972524443503");
    }
    busy = false;
  });
})();
