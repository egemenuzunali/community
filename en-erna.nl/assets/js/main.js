/* En Erna — site behaviour: mobile nav, quote carousel, contact form. */
(function () {
  "use strict";

  /* ---- Mobile navigation ---------------------------------------------- */
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");

  if (toggle && nav) {
    var mobileQuery = window.matchMedia("(max-width: 820px)");

    var syncNav = function () {
      if (mobileQuery.matches) {
        nav.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      } else {
        nav.hidden = false;
      }
    };

    syncNav();
    mobileQuery.addEventListener("change", syncNav);

    toggle.addEventListener("click", function () {
      var open = nav.hidden;
      nav.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a") && mobileQuery.matches) {
        nav.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileQuery.matches && !nav.hidden) {
        nav.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---- Quote carousel -------------------------------------------------- */
  var track = document.querySelector("[data-quotes]");

  if (track) {
    var step = function () {
      var card = track.querySelector(".quote");
      if (!card) return track.clientWidth;
      var gap = parseFloat(getComputedStyle(track).columnGap || "16");
      return card.getBoundingClientRect().width + gap;
    };

    document.querySelectorAll("[data-quotes-prev]").forEach(function (button) {
      button.addEventListener("click", function () {
        track.scrollBy({ left: -step(), behavior: "smooth" });
      });
    });

    document.querySelectorAll("[data-quotes-next]").forEach(function (button) {
      button.addEventListener("click", function () {
        track.scrollBy({ left: step(), behavior: "smooth" });
      });
    });
  }

  /* ---- Contact form ----------------------------------------------------
     No backend is wired up yet. Until one is, the form hands the message to
     the visitor's own mail client so nothing a visitor writes is lost.
     Replace this block (and the <form> action) when a form endpoint exists. */
  var form = document.querySelector("[data-contact-form]");

  if (form) {
    var status = form.querySelector("[data-form-status]");
    var mailbox = form.getAttribute("data-mailto");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.reportValidity()) return;

      var data = new FormData(form);
      var name = (data.get("naam") || "").toString().trim();
      var email = (data.get("email") || "").toString().trim();
      var subject = (data.get("onderwerp") || "Bericht via de website").toString().trim();
      var message = (data.get("bericht") || "").toString().trim();

      var body = [
        "Naam: " + name,
        "E-mail: " + email,
        "",
        message
      ].join("\n");

      window.location.href =
        "mailto:" + mailbox +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      if (status) {
        status.hidden = false;
        status.textContent =
          "Je mailprogramma opent met dit bericht. Verstuur de mail om je vraag te versturen.";
      }
    });
  }

  /* ---- Footer year ----------------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });
})();
