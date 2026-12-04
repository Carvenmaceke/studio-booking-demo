/* Demo copy: shows a notice, and stops links that would contact the real studio
   (WhatsApp, phone, email), so testing never reaches the business or its clients. */
(function () {
  var css = document.createElement("style");
  css.textContent =
    ".demo-bar{position:fixed;left:12px;bottom:12px;z-index:2147482000;max-width:calc(100vw - 120px);background:rgba(29,29,31,.94);color:#f2efea;font:400 12px/1.45 Lato,Arial,sans-serif;padding:8px 14px;border-radius:14px;box-shadow:0 6px 20px rgba(0,0,0,.25)}" +
    ".demo-bar b{color:#cfae7a;font-weight:700}" +
    ".demo-toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:2147483000;max-width:min(92vw,460px);background:#1d1d1f;color:#fff;" +
    "font:400 14px/1.5 Lato,Arial,sans-serif;padding:12px 16px;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.3);border-left:4px solid #cfae7a}";
  document.head.appendChild(css);

  if (!/admin\.html$/.test(location.pathname)) {
    var bar = document.createElement("div");
    bar.className = "demo-bar"; bar.setAttribute("role", "note");
    bar.innerHTML = "<b>Demo copy</b> &middot; made-up test data &middot; contact links off";
    document.body.appendChild(bar);
  }

  var timer;
  function toast(msg) {
    var t = document.querySelector(".demo-toast");
    if (!t) { t = document.createElement("div"); t.className = "demo-toast"; t.setAttribute("role", "status"); (document.querySelector("dialog[open]") || document.body).appendChild(t); }
    t.textContent = msg; clearTimeout(timer); timer = setTimeout(function () { t.remove(); }, 5000);
  }
  var KIND = [[/^https:\/\/(wa\.me|api\.whatsapp\.com)\//, "WhatsApp"], [/^tel:/, "a phone call"], [/^mailto:/, "an email"]];
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
    for (var i = 0; i < KIND.length; i++) {
      if (KIND[i][0].test(a.href)) {
        e.preventDefault(); e.stopPropagation();
        toast("Demo: on the live site this opens " + KIND[i][1] + " with the message already filled in. It is switched off here so tests never reach the studio or its clients.");
        return;
      }
    }
  }, true);
  // Same for code that opens WhatsApp directly
  var open = window.open;
  window.open = function (u) { if (KIND.some(function (k) { return k[0].test(String(u)); })) { toast("Demo: WhatsApp is switched off in this copy."); return null; } return open.apply(window, arguments); };
})();
