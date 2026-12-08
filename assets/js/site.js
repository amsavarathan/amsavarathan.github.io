/* =========================================================
   Small enhancements. The site works without this file:
   it adds the header border on scroll, the copy-email
   button, and on case studies the reading bar and the
   contents list (built from the section <h2>s).
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Header border on scroll ---------- */
  var header = document.querySelector(".site-header");
  function onScrollHeader() { if (header) header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScrollHeader, { passive: true }); onScrollHeader();

  /* ---------- Links to the page you are on: scroll to top, don't reload ---------- */
  function norm(path) { return path.replace(/index\.html$/, "").replace(/\/$/, ""); }
  document.querySelectorAll(".site-header a[href]").forEach(function (a) {
    if (a.target === "_blank") return;
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      if (!a.hash && a.origin === location.origin && norm(a.pathname) === norm(location.pathname)) {
        e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });

  /* ---------- Logo: keep the compass state after a click until the pointer moves ---------- */
  var brand = document.querySelector(".brand"), root = document.documentElement;
  if (brand) {
    brand.addEventListener("click", function () { try { sessionStorage.setItem("cmpAHeld", "1"); } catch (e) {} });
    try { sessionStorage.removeItem("cmpAHeld"); } catch (e) {}
    if (root.classList.contains("cmpA-held")) {
      var release = function (e) {
        if (e && e.type === "mousemove" && brand.contains(e.target)) return; // still over the logo: :hover takes over
        root.classList.remove("cmpA-held");
        ["mousemove", "touchstart", "scroll", "keydown"].forEach(function (t) { window.removeEventListener(t, release); });
      };
      brand.addEventListener("mouseleave", release);
      ["mousemove", "touchstart", "scroll", "keydown"].forEach(function (t) { window.addEventListener(t, release, { passive: true }); });
    }
  }

  /* ---------- Popups (e.g. awards on the home page) ---------- */
  document.querySelectorAll("[data-dialog]").forEach(function (b) {
    var d = document.getElementById(b.getAttribute("data-dialog"));
    if (!d || !d.showModal) return;
    b.addEventListener("click", function () { d.showModal(); });
    d.addEventListener("click", function (e) { if (e.target === d || e.target.closest(".modal-close")) d.close(); });
  });

  /* ---------- Copy email ---------- */
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var txt = b.getAttribute("data-copy"), done = function () { var o = b.textContent; b.textContent = "Copied ✓"; b.classList.add("done"); setTimeout(function () { b.textContent = o; b.classList.remove("done"); }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, function () {}); else { window.prompt("Copy:", txt); }
    });
  });

  /* ---------- Case study: reading bar + contents ---------- */
  var body = document.querySelector(".cs-body");
  if (!body) return;

  var bar = document.createElement("div"); bar.className = "progress"; document.body.appendChild(bar);

  var heads = Array.prototype.slice.call(body.querySelectorAll(".cs-section > h2"));
  var toc = null, links = [];
  if (heads.length > 2) {
    toc = document.createElement("nav"); toc.className = "toc hide"; toc.setAttribute("aria-label", "Contents");
    var html = '<span class="label">Contents</span><ol>';
    heads.forEach(function (h, i) {
      if (!h.id) h.id = h.textContent.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      html += '<li><a href="#' + h.id + '">' + (h.getAttribute("data-toc") || h.textContent) + "</a></li>";
    });
    toc.innerHTML = html + "</ol>"; document.body.appendChild(toc);
    links = Array.prototype.slice.call(toc.querySelectorAll("a"));
  }

  function onScroll() {
    var r = body.getBoundingClientRect(), total = r.height - window.innerHeight * 0.6;
    var p = Math.min(1, Math.max(0, -r.top / (total > 0 ? total : 1)));
    bar.style.transform = "scaleX(" + p + ")";
    if (!toc) return;
    toc.classList.toggle("hide", r.top > window.innerHeight * 0.35 || r.bottom < window.innerHeight * 0.6);
    var cur = 0;
    heads.forEach(function (h, i) { if (h.getBoundingClientRect().top < window.innerHeight * 0.35) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle("on", i === cur); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
})();
