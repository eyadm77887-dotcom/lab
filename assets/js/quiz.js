/* =========================================================
   «أي رواية أبدأ؟» — five questions, one lamp.
   Each answer raises --lamp on .quiz; the last answer goes to
   full white, holds, then the book arrives on the desk.
   Scoring lives here only: every option gives points to the
   three novels, and every novel can win.
   ========================================================= */
(function () {
  "use strict";

  var root = document.querySelector(".quiz");
  if (!root) return;

  var BOOKS = {};
  ((window.EYAD && window.EYAD.books) || []).forEach(function (b) { BOOKS[b.id] = b; });

  var QUESTIONS = [
    {
      q: "لو عندك ساعة فاضية، تحب تقرا عن إيه؟",
      opts: [
        { k: "أ", t: "عالم فضائي ومستقبل", s: "عالم فضائي", w: { hayth: 2, lost: 1 } },
        { k: "ب", t: "مغامرة وسفر بعيد", s: "مغامرة وسفر", w: { lost: 2, hayth: 1 } },
        { k: "ج", t: "حكاية ناس ومشاعر", s: "حكاية ناس", w: { matha: 2, hayth: 1 } }
      ]
    },
    {
      q: "إيه اللي بيمسكك في الحكاية أكتر؟",
      opts: [
        { k: "أ", t: "لغز بيتكشف شوية شوية", s: "لغز بيتكشف", w: { lost: 2, hayth: 1 } },
        { k: "ب", t: "شخصية بتفكر كتير قبل ما تتحرك", s: "شخصية بتفكر", w: { matha: 2, hayth: 1 } },
        { k: "ج", t: "إحساس بالحنين والخسارة", s: "حنين وخسارة", w: { matha: 2, lost: 1 } }
      ]
    },
    {
      q: "تحب النهاية تكون إزاي؟",
      opts: [
        { k: "أ", t: "مفتوحة تسيبك تفكر", s: "نهاية مفتوحة", w: { matha: 2, hayth: 1 } },
        { k: "ب", t: "مشهد هادي فيه معنى", s: "مشهد هادي", w: { hayth: 2 } },
        { k: "ج", t: "صدمة تقلب كل حاجة", s: "صدمة", w: { lost: 2, hayth: 1 } }
      ]
    },
    {
      q: "تحب البطل يكون مين؟",
      opts: [
        { k: "أ", t: "بنت هادية وذكية في مدينة كبيرة", s: "بنت هادية", w: { hayth: 2 } },
        { k: "ب", t: "أخوين مختلفين تمامًا", s: "أخوين", w: { lost: 2, matha: 1 } },
        { k: "ج", t: "شاب متردد في حكاية حب", s: "شاب متردد", w: { matha: 2, lost: 1 } }
      ]
    },
    {
      q: "لو الرواية تاخدك لمكان، تحب يكون فين؟",
      opts: [
        { k: "أ", t: "مدينة على الأرض تحت سما واسعة", s: "مدينة تحت سما", w: { hayth: 2, matha: 1 } },
        { k: "ب", t: "عالم تاني بعيد", s: "عالم بعيد", w: { lost: 2, hayth: 1 } },
        { k: "ج", t: "مكان صغير فيه ناس تعرفها", s: "مكان صغير", w: { matha: 2, lost: 1 } }
      ]
    }
  ];

  /* one line per novel, built only from its own blurb and tagline */
  var REASONS = {
    hayth: "إيريم تبدأ من الدار البيضاء وتنتهي في مدار لا خريطة له: خيال علمي هادئ، وأصوات على الأرض تنتظر إشارة.",
    lost: "كتاب لا يُفتح إلا مرة واحدة، وأخوان، وأهرامات وصحراء وحارث عجوز يعرف أكثر مما يقول: غموض يكتمل على مراحل.",
    matha: "هاروتو بين أوساكا ومدينة أخرى، وبضع محطات، وأشياء صغيرة لا ينساها أحد: نهاية هادئة وسؤال مفتوح."
  };

  /* light level after n answers */
  var LAMP = [0, 0.2, 0.4, 0.6, 0.78, 0.94];

  var panel = root.querySelector(".quiz__panel");
  var form = root.querySelector(".quiz__form");
  var kicker = root.querySelector(".quiz__kicker");
  var backBtn = root.querySelector(".quiz__back");
  var steps = root.querySelectorAll(".quiz__step");
  var result = root.querySelector(".quiz__result");
  var flash = document.querySelector(".quiz__flash");

  var idx = 0, answers = [], busy = false;

  function lamp(v) { root.style.setProperty("--lamp", String(v)); }

  function setSteps(n) {
    for (var i = 0; i < steps.length; i++) steps[i].classList.toggle("is-on", i < n);
  }

  function render(focusFirst) {
    var Q = QUESTIONS[idx];
    kicker.textContent = "سؤال " + ["١", "٢", "٣", "٤", "٥"][idx] + " من ٥";
    backBtn.hidden = idx === 0;
    var html = '<fieldset class="quiz__q"><legend class="quiz__qtext">' + Q.q + "</legend><div class=\"quiz__opts\">";
    Q.opts.forEach(function (o, i) {
      var checked = answers[idx] === i ? " checked" : "";
      html += '<label class="quiz__opt' + (answers[idx] === i ? " is-picked" : "") + '">' +
        '<input type="radio" name="q' + idx + '" value="' + i + '"' + checked + ">" +
        '<span class="quiz__opt-key" aria-hidden="true">' + o.k + "</span>" +
        '<span class="quiz__opt-txt">' + o.t + "</span></label>";
    });
    html += "</div></fieldset>";
    form.innerHTML = html;

    form.querySelectorAll("input").forEach(function (inp) {
      inp.addEventListener("change", function () { choose(Number(inp.value)); });
    });
    if (focusFirst) {
      var first = form.querySelector("input");
      if (first) first.focus({ preventScroll: true });
    }
  }

  function choose(v) {
    if (busy) return;
    answers[idx] = v;
    form.querySelectorAll(".quiz__opt").forEach(function (el, i) {
      el.classList.toggle("is-picked", i === v);
    });
    setSteps(idx + 1);
    lamp(LAMP[Math.min(idx + 1, 5)]);

    if (idx === QUESTIONS.length - 1) {
      busy = true;
      setTimeout(finish, 520);
      return;
    }
    busy = true;
    setTimeout(function () {
      idx += 1;
      busy = false;
      render(true);
    }, 420);
  }

  function score() {
    var s = { hayth: 0, lost: 0, matha: 0 };
    answers.forEach(function (a, i) {
      var w = QUESTIONS[i].opts[a].w || {};
      for (var k in w) if (w.hasOwnProperty(k)) s[k] += w[k];
    });
    var ids = ["hayth", "lost", "matha"], best = ids[0];
    ids.forEach(function (id) {
      if (s[id] > s[best]) best = id;
    });
    if (s[best] === s[ids[(ids.indexOf(best) + 1) % 3]]) {
      /* tie: the last answer decides, then the first */
      var last = QUESTIONS[4].opts[answers[4]].w || {};
      var first = QUESTIONS[0].opts[answers[0]].w || {};
      var tied = ids.filter(function (id) { return s[id] === s[best]; });
      tied.sort(function (a, b) {
        return (last[b] || 0) - (last[a] || 0) || (first[b] || 0) - (first[a] || 0);
      });
      best = tied[0];
    }
    return best;
  }

  function finish() {
    lamp(1);
    flash.classList.add("is-on");
    setTimeout(function () {
      panel.hidden = true;
      root.classList.add("is-result");
      showResult(score());
      flash.classList.remove("is-on");
    }, 1320); /* .7s fade in + .6s hold */
  }

  function showResult(id) {
    var b = BOOKS[id];
    if (!b) return;
    result.hidden = false;
    result.querySelector(".book3d__face img").src = b.cover;
    result.querySelector(".book3d__face img").alt = "غلاف " + b.title;
    result.querySelector(".book3d__glow").style.background =
      "radial-gradient(closest-side," + (b.accentSoft || "rgba(201,166,107,.4)") + ",transparent 72%)";
    result.querySelector(".quiz__result-title").textContent = b.title;
    result.querySelector(".quiz__result-reason").textContent = REASONS[id] || "";
    result.querySelector(".quiz__result-picks").textContent =
      "لأنك اخترت: " + QUESTIONS[0].opts[answers[0]].s + " · " + QUESTIONS[4].opts[answers[4]].s;
    result.querySelector(".quiz__cta-read").href = "reader.html?book=" + id + "&page=" + (b.firstChapter || 1);
    result.querySelector(".quiz__cta-world").href = b.world;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { result.classList.add("is-in"); });
    });
    var read = result.querySelector(".quiz__cta-read");
    if (read) read.focus({ preventScroll: true });
  }

  function reset() {
    idx = 0; answers = []; busy = false;
    result.classList.remove("is-in");
    setTimeout(function () {
      result.hidden = true;
      root.classList.remove("is-result");
      panel.hidden = false;
      setSteps(0);
      lamp(0);
      render(true);
    }, 320);
  }

  backBtn.addEventListener("click", function () {
    if (busy || idx === 0) return;
    idx -= 1;
    setSteps(idx);
    lamp(LAMP[idx]);
    render(true);
  });
  result.querySelector(".quiz__again").addEventListener("click", reset);

  render(false);
})();
