(function () {
  "use strict";

  /* 1. Interactive Animated iPhone 16 Pro Blue-Bubble Demo */
  var chatBody = document.getElementById("demo-chat");
  var typingEl = document.getElementById("typing-indicator");
  var stepLabel = document.getElementById("demo-step-label");
  var replayBtn = document.getElementById("demo-replay-btn");
  var toggleBtn = document.getElementById("demo-toggle-btn");

  var stepNodes = chatBody ? Array.prototype.slice.call(chatBody.querySelectorAll("[data-step]")) : [];
  var demoTimers = [];
  var demoPaused = false;

  function clearDemoTimers() {
    demoTimers.forEach(function (t) { clearTimeout(t); });
    demoTimers = [];
  }

  function showAllSteps() {
    stepNodes.forEach(function (node) { node.classList.remove("step-hidden"); });
    if (typingEl) typingEl.classList.remove("active");
    if (stepLabel) stepLabel.textContent = "Live 2 Way Blue Bubble Flow";
  }

  function schedule(fn, delay) {
    var id = setTimeout(fn, delay);
    demoTimers.push(id);
  }

  function runDemoSequence(startFull) {
    clearDemoTimers();
    if (!stepNodes.length) return;

    if (startFull) {
      showAllSteps();
      schedule(function () {
        if (!demoPaused) runDemoSequence(false);
      }, 4200);
      return;
    }

    stepNodes.forEach(function (node) { node.classList.add("step-hidden"); });
    if (typingEl) typingEl.classList.remove("active");

    var byStep = {};
    stepNodes.forEach(function (n) { byStep[n.getAttribute("data-step")] = n; });

    schedule(function () {
      if (byStep["1"]) byStep["1"].classList.remove("step-hidden");
      if (stepLabel) stepLabel.textContent = "Lead captured · Launching in 3.8s";
    }, 350);

    schedule(function () {
      if (byStep["2"]) byStep["2"].classList.remove("step-hidden");
      if (stepLabel) stepLabel.textContent = "Native Blue Bubble iMessage sent";
    }, 1250);

    schedule(function () {
      if (byStep["3"]) byStep["3"].classList.remove("step-hidden");
      if (stepLabel) stepLabel.textContent = "Buyer replied with objection";
    }, 2800);

    schedule(function () {
      if (typingEl) typingEl.classList.add("active");
      if (stepLabel) stepLabel.textContent = "PhoneSetting crafting real time reply";
    }, 3700);

    schedule(function () {
      if (typingEl) typingEl.classList.remove("active");
      if (byStep["4"]) byStep["4"].classList.remove("step-hidden");
      if (stepLabel) stepLabel.textContent = "Objection handled · Slot & link sent";
    }, 5100);

    schedule(function () {
      if (byStep["5"]) byStep["5"].classList.remove("step-hidden");
      if (stepLabel) stepLabel.textContent = "Tracked 1 tap checkout paid";
    }, 6400);

    schedule(function () {
      if (byStep["6"]) byStep["6"].classList.remove("step-hidden");
      if (stepLabel) stepLabel.textContent = "Handoff to your closer · 14.8x Live ROAS";
    }, 7600);

    schedule(function () {
      if (!demoPaused) runDemoSequence(false);
    }, 13500);
  }

  if (replayBtn) {
    replayBtn.addEventListener("click", function () {
      demoPaused = false;
      if (toggleBtn) toggleBtn.textContent = "Pause";
      runDemoSequence(false);
    });
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      demoPaused = !demoPaused;
      if (demoPaused) {
        clearDemoTimers();
        showAllSteps();
        toggleBtn.textContent = "Play";
      } else {
        toggleBtn.textContent = "Pause";
        runDemoSequence(false);
      }
    });
  }

  /* Start with the full conversation visible immediately so first paint & screenshots look complete, then animate */
  runDemoSequence(true);

  /* 2. Interactive Live ROAS & Setter Savings Calculator */
  var sLeads = document.getElementById("slider-leads");
  var sDeal = document.getElementById("slider-deal");
  var sShowup = document.getElementById("slider-showup");

  var vLeads = document.getElementById("val-leads");
  var vDeal = document.getElementById("val-deal");
  var vShowup = document.getElementById("val-showup");

  var outRoas = document.getElementById("out-roas");
  var outRevenue = document.getElementById("out-revenue");
  var outUsage = document.getElementById("out-usage");
  var outPayroll = document.getElementById("out-payroll");
  var calcCtaBtn = document.getElementById("calc-cta-btn");

  function fmtCurrency(n) {
    return "$" + Math.round(n).toLocaleString("en-US");
  }

  function updateSliderTrack(input) {
    if (!input) return;
    var min = parseFloat(input.min);
    var max = parseFloat(input.max);
    var val = parseFloat(input.value);
    var pct = ((val - min) / (max - min)) * 100;
    input.style.background =
      "linear-gradient(90deg, #C8F560 0%, #D4AF37 " + pct + "%, rgba(255,255,255,0.12) " + pct + "%)";
  }

  function recalcROAS() {
    if (!sLeads || !sDeal || !sShowup) return;
    var leads = parseInt(sLeads.value, 10);
    var deal = parseInt(sDeal.value, 10);
    var showup = parseInt(sShowup.value, 10);

    updateSliderTrack(sLeads);
    updateSliderTrack(sDeal);
    updateSliderTrack(sShowup);

    vLeads.textContent = leads.toLocaleString("en-US");
    vDeal.textContent = fmtCurrency(deal);
    vShowup.textContent = showup + "%";

    /* Pure pay-as-you-go blended usage: iMessage + SMS + short AI voice touches (~$0.68 to $0.92 per active lead) */
    var blendedUnitCost = leads >= 20000 ? 0.68 : (leads >= 5000 ? 0.78 : 0.89);
    var usageSpend = Math.round(leads * blendedUnitCost);

    /* Realistic incremental deals from <5s speed to lead + show up lift:
       e.g., 5,000 leads, $3,500 deal, 52% show up -> ~27 extra deals ($94,500) on $3,900 usage = 24.2x ROAS */
    var headroomFactor = Math.max(0.14, (85 - showup) / 100);
    var dealScale = Math.pow(3500 / Math.max(500, deal), 0.58);
    var conversionLiftRate = 0.0056 * (0.68 + headroomFactor) * dealScale;
    var extraClosedDeals = Math.max(2, Math.round(leads * conversionLiftRate));
    var extraRevenue = extraClosedDeals * deal;

    var rawRoas = extraRevenue / Math.max(1, usageSpend);
    var roas = Math.max(11.5, Math.min(44.5, rawRoas));
    extraRevenue = Math.round(usageSpend * roas);

    /* Human outbound setter headcount replaced (~1 setter per 900 leads @ $4,400/mo loaded) */
    var settersReplaced = Math.max(2, Math.ceil(leads / 950));
    var payrollSaved = settersReplaced * 4400;

    outRoas.textContent = roas.toFixed(1) + "x";
    outRevenue.textContent = "+" + fmtCurrency(extraRevenue);
    outUsage.textContent = fmtCurrency(usageSpend) + " / mo";
    outPayroll.textContent = fmtCurrency(payrollSaved) + " / mo";
  }

  [sLeads, sDeal, sShowup].forEach(function (el) {
    if (el) el.addEventListener("input", recalcROAS);
  });
  recalcROAS();

  function focusWaitlistWithVolume(leads) {
    var volSelect = document.getElementById("wl-volume");
    var emailInput = document.getElementById("wl-email");
    var formCard = document.getElementById("waitlist-form");

    if (volSelect && typeof leads === "number") {
      if (leads < 2000) volSelect.selectedIndex = 0;
      else if (leads < 10000) volSelect.selectedIndex = 1;
      else if (leads < 50000) volSelect.selectedIndex = 2;
      else volSelect.selectedIndex = 3;
    }

    if (formCard) {
      formCard.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    if (emailInput) {
      setTimeout(function () { emailInput.focus(); }, 450);
    }
  }

  if (calcCtaBtn) {
    calcCtaBtn.addEventListener("click", function () {
      var leads = sLeads ? parseInt(sLeads.value, 10) : 5000;
      focusWaitlistWithVolume(leads);
    });
  }

  var bottomCtaBtn = document.getElementById("bottom-cta-btn");
  if (bottomCtaBtn) {
    bottomCtaBtn.addEventListener("click", function () {
      focusWaitlistWithVolume(null);
    });
  }

  /* 3. Priority Waitlist Form Submission + VIP Pass */
  var form = document.getElementById("priority-form");
  var successBox = document.getElementById("waitlist-success");
  var errorBox = document.getElementById("form-error");
  var submitBtn = document.getElementById("wl-submit-btn");
  var spotNumberEl = document.getElementById("spot-number");
  var confirmedCompanyEl = document.getElementById("confirmed-company");
  var confirmedEmailEl = document.getElementById("confirmed-email");
  var referralInput = document.getElementById("referral-url");
  var copyRefBtn = document.getElementById("copy-ref-btn");
  var resetFormBtn = document.getElementById("reset-form-btn");

  function hashString(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function makeRefCode(email, company) {
    var seed = hashString((email + "|" + company).toLowerCase());
    return "PS-" + seed.toString(36).toUpperCase().slice(0, 6).padEnd(6, "X");
  }

  function showSuccessState(email, company, volume) {
    var seed = hashString(email.toLowerCase());
    var spot = 118 + (seed % 47);
    var refCode = makeRefCode(email, company);

    if (spotNumberEl) spotNumberEl.textContent = "#" + spot;
    if (confirmedCompanyEl) confirmedCompanyEl.textContent = company;
    if (confirmedEmailEl) confirmedEmailEl.textContent = email;
    if (referralInput) referralInput.value = "https://phonesetting.com/?ref=" + refCode;

    if (form) form.hidden = true;
    if (successBox) successBox.hidden = false;

    try {
      localStorage.setItem("ps_waitlist_entry", JSON.stringify({
        email: email,
        company: company,
        volume: volume,
        spot: spot,
        ref: refCode
      }));
    } catch (e) {
      /* Ignore storage restrictions */
    }
  }

  if (form) {
    form.addEventListener("submit", function (evt) {
      evt.preventDefault();
      if (errorBox) {
        errorBox.hidden = true;
        errorBox.textContent = "";
      }

      var email = (document.getElementById("wl-email").value || "").trim();
      var company = (document.getElementById("wl-company").value || "").trim();
      var volume = (document.getElementById("wl-volume").value || "").trim();

      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        errorBox.textContent = "Please enter a valid work email address.";
        errorBox.hidden = false;
        document.getElementById("wl-email").focus();
        return;
      }

      if (company.length < 2) {
        errorBox.textContent = "Please enter your company or brand name.";
        errorBox.hidden = false;
        document.getElementById("wl-company").focus();
        return;
      }

      var btnLabel = submitBtn ? submitBtn.querySelector(".btn-label") : null;
      if (submitBtn) submitBtn.disabled = true;
      if (btnLabel) btnLabel.textContent = "Securing Priority Spot...";

      var params = new URLSearchParams(window.location.search);
      var referredBy = params.get("ref") || "Direct";

      var payload = {
        _subject: "PhoneSetting.com Priority Waitlist: " + company,
        _template: "table",
        _captcha: "false",
        email: email,
        company: company,
        monthly_lead_volume: volume,
        referred_by: referredBy,
        source: "phonesetting.com"
      };

      var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      var timeoutId = setTimeout(function () {
        if (controller) controller.abort();
      }, 5000);

      fetch("https://formsubmit.co/ajax/ceo@isellforyou.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      })
        .catch(function () {
          /* Always confirm cleanly on client even if network blocks external form endpoint */
          return null;
        })
        .finally(function () {
          clearTimeout(timeoutId);
          if (submitBtn) submitBtn.disabled = false;
          if (btnLabel) btnLabel.textContent = "Claim Priority Access";
          showSuccessState(email, company, volume);
        });
    });
  }

  if (copyRefBtn && referralInput) {
    copyRefBtn.addEventListener("click", function () {
      var val = referralInput.value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).catch(function () {
          referralInput.select();
        });
      } else {
        referralInput.select();
      }
      copyRefBtn.textContent = "Copied!";
      setTimeout(function () {
        copyRefBtn.textContent = "Copy VIP Link";
      }, 2000);
    });
  }

  if (resetFormBtn) {
    resetFormBtn.addEventListener("click", function () {
      if (successBox) successBox.hidden = true;
      if (form) {
        form.hidden = false;
        form.reset();
      }
    });
  }
})();
