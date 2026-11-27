(function () {
  "use strict";
  var doc = document;
  var root = doc.documentElement;
  var BREAKPOINT = 768;

  function ready(fn) {
    if (doc.readyState !== "loading") { fn(); } else { doc.addEventListener("DOMContentLoaded", fn); }
  }

  ready(function () {
    var drawer = doc.getElementById("mob-drawer");
    var overlay = doc.getElementById("mob-overlay");
    var toggle = doc.getElementById("nav-toggle");
    var closeBtn = doc.getElementById("mob-close");

    function openDrawer() {
      if (!drawer) { return; }
      drawer.classList.add("open");
      overlay.classList.add("open");
      toggle.setAttribute("aria-expanded", "true");
      drawer.setAttribute("aria-hidden", "false");
      root.style.overflow = "hidden";
      if (closeBtn) { closeBtn.focus(); }
    }
    function closeDrawer() {
      if (!drawer) { return; }
      drawer.classList.remove("open");
      overlay.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      drawer.setAttribute("aria-hidden", "true");
      root.style.overflow = "";
    }
    if (toggle) { toggle.addEventListener("click", openDrawer); }
    if (closeBtn) { closeBtn.addEventListener("click", closeDrawer); }
    if (overlay) { overlay.addEventListener("click", closeDrawer); }
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeDrawer(); }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > BREAKPOINT) { closeDrawer(); }
    });
    if (drawer) {
      var links = drawer.querySelectorAll("a");
      for (var i = 0; i < links.length; i++) {
        links[i].addEventListener("click", closeDrawer);
      }
    }

    var items = doc.querySelectorAll(".faq-item");
    Array.prototype.forEach.call(items, function (item) {
      var btn = item.querySelector(".faq-q");
      var panel = item.querySelector(".faq-a");
      if (!btn || !panel) { return; }
      btn.addEventListener("click", function () {
        var open = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        panel.style.maxHeight = open ? panel.scrollHeight + "px" : "0px";
      });
    });
  });
})();
