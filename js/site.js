// Delandtech website: mobile menu, plan buttons, and the contact form (mailto only, no server).
(function () {
  // Change the sales address here and in the HTML (search for data-email).
  var SALES_EMAIL = "sales@delandtech.com";

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Header border once the page scrolls.
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Fade sections in as they scroll into view.
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Overview video: show a local poster; load the YouTube player (privacy-enhanced mode) only on play.
  document.querySelectorAll(".video[data-youtube]").forEach(function (box) {
    var btn = box.querySelector(".video-play");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(box.getAttribute("data-youtube")) + "?autoplay=1&rel=0";
      f.title = box.getAttribute("data-title") || "Video";
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      f.referrerPolicy = "strict-origin-when-cross-origin";
      f.allowFullscreen = true;
      box.replaceChild(f, btn);
      f.focus();
    });
  });

  var form = document.getElementById("contact-form");
  if (!form) return;

  // A plan's "Ask for a quote" button preselects it in the form.
  document.querySelectorAll("[data-plan]").forEach(function (a) {
    a.addEventListener("click", function () {
      form.elements.plan.value = a.getAttribute("data-plan");
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements;
    var missing = ["name", "company", "email"].filter(function (n) { return !f[n].value.trim(); });
    if (missing.length || !f.email.checkValidity()) {
      (f[missing[0]] || f.email).focus();
      form.reportValidity && form.reportValidity();
      return;
    }
    var subject = "ERP Master Data Migration Assistant: " + f.plan.value + " (" + f.company.value.trim() + ")";
    var body = [
      "Name: " + f.name.value.trim(),
      "Company: " + f.company.value.trim(),
      "Email: " + f.email.value.trim(),
      "Interested in: " + f.plan.value,
      "",
      f.message.value.trim()
    ].join("\r\n");
    window.location.href = "mailto:" + SALES_EMAIL +
      "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
})();
