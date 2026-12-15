/* Mnarani Preparatory JSS — interactivity */
(function () {
  "use strict";

  /* Mobile nav */
  var burger = document.getElementById("hamburger");
  var nav = document.getElementById("navLinks");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.textContent = open ? "✕" : "☰";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        burger.textContent = "☰";
      }
    });
  }

  /* Pillar tabs (each tab group controls the panels right below it) */
  document.querySelectorAll(".pillar-tabs").forEach(function (tabBar) {
    var tabs = Array.prototype.slice.call(tabBar.querySelectorAll(".pillar-tab"));
    var panelsWrap = tabBar.nextElementSibling;
    if (!panelsWrap || !panelsWrap.classList.contains("pillar-panels")) return;
    var panels = Array.prototype.slice.call(panelsWrap.querySelectorAll(".pillar-panel"));
    function activate(i) {
      tabs.forEach(function (t, k) {
        t.classList.toggle("active", k === i);
        t.setAttribute("aria-selected", k === i ? "true" : "false");
      });
      panels.forEach(function (p, k) { p.classList.toggle("active", k === i); });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { activate(i); });
    });
  });

  /* Accordions */
  document.querySelectorAll(".acc").forEach(function (acc) {
    var btn = acc.querySelector("button");
    var body = acc.querySelector(".acc-body");
    if (!btn || !body) return;
    function set(open) {
      acc.classList.toggle("open", open);
      body.style.maxHeight = open ? body.scrollHeight + "px" : "0px";
    }
    if (acc.classList.contains("open")) {
      requestAnimationFrame(function () { set(true); });
    }
    btn.addEventListener("click", function () { set(!acc.classList.contains("open")); });
    window.addEventListener("resize", function () {
      if (acc.classList.contains("open")) body.style.maxHeight = body.scrollHeight + "px";
    });
  });

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* Animated counters */
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        cio.unobserve(el);
        var target = parseInt(el.getAttribute("data-count"), 10);
        if (isNaN(target)) return;
        var suffix = el.textContent.replace(/[0-9]/g, "");
        var start = null, dur = 1200;
        function tick(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* Forms: open the visitor's email app addressed to admissions */
  function wireMailForm(formId, msgId, subject) {
    var form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var lines = [];
      data.forEach(function (v, k) { if (String(v).trim()) lines.push(k + ": " + v); });
      var href = "mailto:info@mnaranipreparatory.sc.ke?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      window.location.href = href;
      var msg = document.getElementById(msgId);
      if (msg) msg.textContent = "Thank you! Your email app should now open with your message addressed to our admissions office. We respond within one school day — or call +254 708 075056.";
      form.reset();
    });
  }
  wireMailForm("enquiryForm", "enquiryMsg", "Admission Enquiry — Mnarani JSS Website");
  wireMailForm("tourForm", "tourMsg", "Campus Tour Booking — Mnarani JSS Website");

  /* Min date = today for tour booking */
  var tdate = document.getElementById("tdate");
  if (tdate) {
    var d = new Date();
    var iso = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    tdate.min = iso;
  }
})();
