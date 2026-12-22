(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Smooth path to the access form */
  var access = document.getElementById("access");
  var emailInput = document.getElementById("f-email");
  Array.prototype.forEach.call(document.querySelectorAll(".js-access"), function (link) {
    link.addEventListener("click", function (event) {
      if (!access) return;
      event.preventDefault();
      access.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      window.setTimeout(function () {
        var done = document.getElementById("access-done");
        if (done && !done.hidden) { done.focus({ preventScroll: true }); return; }
        if (emailInput) emailInput.focus({ preventScroll: true });
      }, reduceMotion ? 0 : 520);
      if (history.replaceState) history.replaceState(null, "", "#access");
    });
  });

  /* The live session exhibit */
  var exhibit = document.getElementById("exhibit");
  var typing = document.getElementById("typing");
  var replay = document.getElementById("replay");
  var timers = [];
  var played = false;

  function clearTimers() {
    timers.forEach(function (t) { window.clearTimeout(t); });
    timers = [];
  }

  function stagedItems() {
    return Array.prototype.slice.call(exhibit.querySelectorAll("[data-at]"));
  }

  function play() {
    if (!exhibit) return;
    clearTimers();
    exhibit.classList.add("is-staged");
    stagedItems().forEach(function (el) { el.classList.remove("is-in"); });
    if (typing) typing.classList.remove("is-on");

    var schedule = [
      { at: 0, t: 300 },
      { at: 1, t: 1100 },
      { typing: true, t: 1900 },
      { at: 3, t: 2900 },
      { at: 4, t: 3700 },
      { typing: true, t: 4400 },
      { at: 6, t: 5300 },
      { at: 7, t: 6000 },
      { at: 8, t: 6800 },
      { at: 9, t: 7400 },
      { at: 10, t: 8000 },
      { at: 11, t: 8600 }
    ];

    schedule.forEach(function (step) {
      timers.push(window.setTimeout(function () {
        if (step.typing) {
          if (typing) typing.classList.add("is-on");
          return;
        }
        if (typing) typing.classList.remove("is-on");
        stagedItems().forEach(function (el) {
          if (Number(el.getAttribute("data-at")) <= step.at) el.classList.add("is-in");
        });
      }, step.t));
    });

    timers.push(window.setTimeout(function () {
      exhibit.classList.remove("is-staged");
      stagedItems().forEach(function (el) { el.classList.remove("is-in"); });
    }, 9400));
  }

  if (exhibit && !reduceMotion) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !played) {
            played = true;
            play();
            io.disconnect();
          }
        });
      }, { threshold: 0.25 });
      io.observe(exhibit);
    }
  }
  if (replay) {
    replay.addEventListener("click", function () {
      if (reduceMotion) return;
      played = true;
      play();
    });
  }

  /* ROAS model */
  var BOOK_RATE = 0.20;
  var CLOSE_RATE = 0.20;
  var USAGE_PER_LEAD = 1.20;
  var LEADS_PER_SETTER = 1000;
  var SETTER_COST = 4500;
  var SHOW_CEILING = 85;

  var inLeads = document.getElementById("in-leads");
  var inDeal = document.getElementById("in-deal");
  var inShow = document.getElementById("in-show");

  var usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  var num = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

  function pct(value) {
    var rounded = Math.round(value * 10) / 10;
    return (rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(1)) + "%";
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function fill(input) {
    var min = Number(input.min), max = Number(input.max), val = Number(input.value);
    input.style.setProperty("--p", ((val - min) / (max - min)) * 100 + "%");
  }

  function model() {
    if (!inLeads || !inDeal || !inShow) return;
    var leads = Number(inLeads.value);
    var deal = Number(inDeal.value);
    var show = Number(inShow.value);

    var booked = leads * BOOK_RATE;
    var showWith = show + (SHOW_CEILING - show) * 0.5;
    var extraHeld = booked * (showWith - show) / 100;
    var revenue = extraHeld * CLOSE_RATE * deal;
    var usage = leads * USAGE_PER_LEAD;
    var payroll = Math.ceil(leads / LEADS_PER_SETTER) * SETTER_COST;
    var roas = usage > 0 ? revenue / usage : 0;

    setText("out-leads", num.format(leads));
    setText("out-deal", usd.format(deal));
    setText("out-show", show + "%");

    setText("o-booked", num.format(booked));
    setText("o-s0", pct(show));
    setText("o-s1", pct(showWith));
    setText("o-extra", "+" + num.format(Math.round(extraHeld)));
    setText("o-rev", usd.format(Math.round(revenue)));
    setText("o-usage", usd.format(Math.round(usage)));
    setText("o-payroll", usd.format(payroll));
    setText("o-roas", (roas >= 100 ? Math.round(roas).toString() : roas.toFixed(1)) + "x");

    [inLeads, inDeal, inShow].forEach(fill);
  }

  [inLeads, inDeal, inShow].forEach(function (input) {
    if (input) input.addEventListener("input", model);
  });
  model();

  /* Early access request */
  var form = document.getElementById("access-form");
  var done = document.getElementById("access-done");
  var errorBox = document.getElementById("f-error");
  var submit = document.getElementById("f-submit");
  var ENDPOINT = "https://formsubmit.co/ajax/ceo@isellforyou.com";

  function showError(html) {
    if (!errorBox) return;
    errorBox.innerHTML = html;
    errorBox.hidden = false;
  }

  function mailtoHref(data) {
    var body = "Work email: " + data.email + "\nCompany: " + data.company + "\nMonthly lead volume: " + data.volume + "\n";
    return "mailto:ceo@isellforyou.com?subject=" + encodeURIComponent("PhoneSetting early access request") + "&body=" + encodeURIComponent(body);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (errorBox) errorBox.hidden = true;

      var email = form.elements.email;
      var company = form.elements.company;
      var volume = form.elements.volume;
      var honey = form.elements._honey;
      var fields = [email, company, volume];
      var firstInvalid = null;

      fields.forEach(function (field) {
        var valid = field.checkValidity() && String(field.value).trim() !== "";
        field.setAttribute("aria-invalid", valid ? "false" : "true");
        if (!valid && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        showError(firstInvalid === email ? "Please enter a valid work email." : firstInvalid === company ? "Please add your company name." : "Please choose your monthly lead volume.");
        firstInvalid.focus();
        return;
      }
      if (honey && honey.value) return;

      var data = {
        email: email.value.trim(),
        company: company.value.trim(),
        volume: volume.value,
        source: "phonesetting.com",
        _subject: "PhoneSetting early access: " + company.value.trim(),
        _template: "table",
        _captcha: "false"
      };

      submit.disabled = true;
      var label = submit.querySelector(".btn__text");
      var original = label ? label.textContent : "";
      if (label) label.textContent = "Sending";

      fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
      }).then(function (response) {
        return response.json().catch(function () { return {}; }).then(function (json) {
          if (!response.ok || json.success === false || json.success === "false") {
            throw new Error((json && json.message) || "Request failed");
          }
          return json;
        });
      }).then(function () {
        var companyOut = document.getElementById("done-company");
        var emailOut = document.getElementById("done-email");
        if (companyOut) companyOut.textContent = ", " + data.company;
        if (emailOut) emailOut.textContent = data.email;
        form.hidden = true;
        if (done) { done.hidden = false; done.focus(); }
      }).catch(function () {
        submit.disabled = false;
        if (label) label.textContent = original;
        showError("We could not send that from here. <a href=\"" + escapeHtml(mailtoHref(data)) + "\">Email ceo@isellforyou.com</a> and your request goes straight to our team.");
      });
    });

    Array.prototype.forEach.call(form.querySelectorAll(".field__input"), function (field) {
      field.addEventListener("input", function () {
        if (field.getAttribute("aria-invalid") === "true" && field.checkValidity()) field.setAttribute("aria-invalid", "false");
      });
    });
  }
})();
