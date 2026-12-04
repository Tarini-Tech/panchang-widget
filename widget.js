/*! Tarini panchang widget loader.
 *
 *   <div data-tarini-panchang>
 *     <a href="https://tarini.app/aaj-ka-panchang">Today's panchang by Tarini</a>
 *   </div>
 *   <script src="https://tarini.app/widget.js" async></script>
 *
 * Puts the widget (an iframe of https://tarini.app/widget/panchang) at the top of each
 * [data-tarini-panchang] element and leaves the element's own content, the link, in place below
 * it. With no data-city it shows the city on the visitor's own timezone (a New York visitor sees
 * New York). data-city="New York" (any listed name, alias or slug,
 * https://tarini.app/widget/cities.json) fixes it; data-lang "en" or "hi"; data-theme "light" or
 * "dark" (default: follow the visitor's system). No cookies, no
 * tracking, nothing else loaded. Never add a sandbox that drops allow-popups: the credit link
 * opens tarini.app in a new tab.
 */
(function () {
  var ORIGIN = "https://tarini.app";
  var frames = [];
  window.addEventListener("message", function (e) {
    var d = e.data;
    if (e.origin !== ORIGIN || !d || d.type !== "tarini:resize" || typeof d.height !== "number") return;
    for (var i = 0; i < frames.length; i++) {
      if (frames[i].contentWindow === e.source && d.height > 0) frames[i].style.height = Math.ceil(d.height) + "px";
    }
  });
  function mount(el) {
    if (el.getAttribute("data-tarini-mounted")) return;
    el.setAttribute("data-tarini-mounted", "1");
    var city = (el.getAttribute("data-city") || "").trim().slice(0, 60);
    var lang = el.getAttribute("data-lang") === "hi" ? "hi" : "en";
    var theme = el.getAttribute("data-theme");
    var src = ORIGIN + "/widget/panchang?lang=" + lang;
    if (city) src += "&city=" + encodeURIComponent(city);
    if (theme === "light" || theme === "dark") src += "&theme=" + theme;
    var f = document.createElement("iframe");
    f.src = src;
    f.title = el.textContent.replace(/\s+/g, " ").trim() || "Panchang";
    f.loading = "lazy";
    f.style.cssText = "width:100%;max-width:420px;height:330px;border:0;display:block;color-scheme:normal";
    el.insertBefore(f, el.firstChild);
    frames.push(f);
  }
  var nodes = document.querySelectorAll("[data-tarini-panchang]");
  for (var i = 0; i < nodes.length; i++) mount(nodes[i]);
  window.TariniPanchang = { mount: mount };
})();
