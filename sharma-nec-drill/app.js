// Sharma Daily NEC Drill — Phone-First NEC 2023 + FL FBC-R E3408.1 App
(function () {
  "use strict";

  var LETTERS = ["A", "B", "C", "D"];
  var MIN_SUMMARY_CHARS = 20;
  var DRILL_SIZE = 5;

  var state = window.NecSync.loadState();
  var activeTab = "today";
  var coachSelectedMember = "Roberto";
  var showPastSummaries = false;

  // Ephemeral UI state for current question
  var ui = {
    paused: false,
    accordionOpen: false,
    walkthroughStep: 1,
    reflectionDraft: ""
  };

  var sheetAction = null;

  // ── Helpers ──
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normPrompt(text) {
    return String(text || "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function getDailyQuestions() {
    var base = Array.isArray(window.NEC_DEFAULT_QUESTIONS) ? window.NEC_DEFAULT_QUESTIONS : [];
    var custom = (state.customQuestions || []).filter(function (q) {
      return q.pool !== "random";
    });
    return custom.concat(base);
  }

  function getRandomBank() {
    var bank = Array.isArray(window.NEC_RANDOM_QUESTIONS) ? window.NEC_RANDOM_QUESTIONS : [];
    var custom = (state.customQuestions || []).filter(function (q) { return q.pool === "random"; });
    var daily = getDailyQuestions();
    var dailyIds = {};
    var dailyPrompts = {};
    daily.forEach(function (q) {
      dailyIds[q.id] = true;
      dailyPrompts[normPrompt(q.prompt)] = true;
    });
    return custom.concat(bank).filter(function (q) {
      return !dailyIds[q.id] && !dailyPrompts[normPrompt(q.prompt)];
    });
  }

  function getAllQuestions() {
    return getDailyQuestions().concat(getRandomBank());
  }

  function scheduleDays() {
    return Array.isArray(window.NEC_DAILY_SCHEDULE) ? window.NEC_DAILY_SCHEDULE : [];
  }

  function plannedDayNumber(dateKey) {
    var anchor = window.NEC_SCHEDULE_ANCHOR || "2026-12-29";
    var a = new Date(anchor + "T12:00:00");
    var d = new Date((dateKey || todayKey()) + "T12:00:00");
    var diff = Math.round((d - a) / 86400000);
    var n = scheduleDays().length || 6;
    return ((diff % n) + n) % n + 1;
  }

  function plannedDay(dateKey) {
    var num = plannedDayNumber(dateKey);
    var days = scheduleDays();
    for (var i = 0; i < days.length; i++) if (days[i].day === num) return days[i];
    return days[0] || { day: 1, title: "Daily Drill", questionIds: [] };
  }

  function getQuestionById(id) {
    var all = getAllQuestions();
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === id) return all[i];
    }
    return null;
  }

  function ensureMember(name) {
    var clean = String(name || "").trim();
    if (!clean) clean = "Roberto";
    if (!state.members[clean]) {
      state.members[clean] = window.NecSync.defaultMemberState(clean);
    }
    return state.members[clean];
  }

  function getActiveMember() {
    if (!state.activeMember) return null;
    return ensureMember(state.activeMember);
  }

  function todayKey() {
    return window.NecSync.todayKey();
  }

  function yesterdayKey() {
    var d = new Date();
    d.setDate(d.getDate() - 1);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function daysAgoKey(n) {
    var d = new Date();
    d.setDate(d.getDate() - n);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function formatDisplayDate(iso) {
    if (!iso) return "";
    if (iso === todayKey()) return "Today";
    if (iso === yesterdayKey()) return "Yesterday";
    var parts = iso.split("-");
    if (parts.length !== 3) return iso;
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var mIdx = parseInt(parts[1], 10) - 1;
    return (months[mIdx] || parts[1]) + " " + parseInt(parts[2], 10) + ", " + parts[0];
  }

  function hasCompletedDailyToday(member) {
    if (!member || !Array.isArray(member.history)) return false;
    var t = todayKey();
    return member.history.some(function (h) { return h.date === t && h.mode === "daily"; });
  }

  function getTodaysEntry(member) {
    if (!member || !Array.isArray(member.history)) return null;
    var t = todayKey();
    for (var i = 0; i < member.history.length; i++) {
      if (member.history[i].date === t && member.history[i].mode === "daily") {
        return member.history[i];
      }
    }
    return null;
  }

  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.add("hidden"); }, 2600);
  }

  // ── Spaced-Repetition Drill Builder ──
  function buildPlannedDaily(member) {
    var day = plannedDay(todayKey());
    var planned = (day.questionIds || []).slice();
    var customToday = (state.customQuestions || []).filter(function (q) {
      return q.pool !== "random" && Number(q.plannedDay) === day.day;
    }).map(function (q) { return q.id; });
    customToday.forEach(function (id) {
      if (planned.indexOf(id) === -1) planned.unshift(id);
    });

    // Spaced repetition: review a missed question only from an earlier planned day.
    var earlier = {};
    scheduleDays().forEach(function (d) {
      if (d.day < day.day) (d.questionIds || []).forEach(function (id) { earlier[id] = true; });
    });
    var missed = Object.keys(member.questionStats || {}).filter(function (id) {
      return earlier[id] && member.questionStats[id].missed > 0 && planned.indexOf(id) === -1;
    }).sort(function (a, b) {
      return (member.questionStats[b].missed || 0) - (member.questionStats[a].missed || 0);
    });
    if (missed.length && planned.length >= 5) planned[planned.length - 1] = missed[0];
    return planned.slice(0, DRILL_SIZE);
  }

  function buildDrillQuestions(member, mode) {
    if (mode === "daily") return buildPlannedDaily(member);
    var all = mode === "weak" || mode === "bonus" ? getDailyQuestions() : getAllQuestions();
    var qStats = member.questionStats || {};
    var sStats = member.sectionStats || {};

    // Score each question for priority
    var scored = all.map(function (q, idx) {
      var qs = qStats[q.id] || { seen: 0, missed: 0, lastSeen: null };
      var ss = sStats[q.section] || { seen: 0, missed: 0 };
      var score = 0;

      // Custom questions added by Coach get strong priority if unseen
      if (q.custom && qs.seen === 0) score += 90;

      // Weak-spot / spaced-repetition callbacks
      if (qs.missed > 0) score += 70 + qs.missed * 15;
      if (ss.missed > 0) score += 25 + ss.missed * 10;

      // Unseen questions before already-mastered ones
      if (qs.seen === 0) score += 40;
      else if (qs.lastSeen === todayKey() && mode === "daily") score -= 60;
      else score -= qs.seen * 8;

      // On first-ever daily drill, anchor with Florida HVAC GFCI rule (nec-01) first
      if (member.history.length === 0 && q.id === "nec-01") score += 200;

      // Deterministic slight tie-breaker using index
      return { q: q, score: score, idx: idx };
    });

    if (mode === "weak") {
      scored.sort(function (a, b) {
        var am = (qStats[a.q.id] && qStats[a.q.id].missed) || 0;
        var bm = (qStats[b.q.id] && qStats[b.q.id].missed) || 0;
        if (bm !== am) return bm - am;
        return b.score - a.score;
      });
    } else {
      scored.sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return a.idx - b.idx;
      });
    }

    // Pick 5 with topic diversity when possible
    var picked = [];
    var usedTopics = {};
    for (var i = 0; i < scored.length && picked.length < DRILL_SIZE; i++) {
      var cand = scored[i].q;
      if (!usedTopics[cand.topic] || mode === "weak") {
        picked.push(cand.id);
        usedTopics[cand.topic] = true;
      }
    }
    for (var j = 0; j < scored.length && picked.length < DRILL_SIZE; j++) {
      if (picked.indexOf(scored[j].q.id) === -1) {
        picked.push(scored[j].q.id);
      }
    }
    return picked;
  }

  function startRandomPractice(member) {
    if (!hasCompletedDailyToday(member)) {
      showToast("Finish today's Daily Drill first");
      return;
    }
    var pool = getRandomBank().map(function (q) { return q.id; });
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    member.randomPractice = {
      mode: "random",
      questionIds: pool,
      index: 0,
      answers: [],
      answeredCount: 0,
      correctCount: 0
    };
    ui.accordionOpen = false;
    ui.walkthroughStep = 1;
    ui.paused = false;
    ui.randomActive = true;
    window.NecSync.saveState(state);
    render();
  }

  function startDrill(member, mode) {
    var ids = buildDrillQuestions(member, mode || "daily");
    ui.randomActive = false;
    member.inProgress = {
      date: todayKey(),
      mode: mode || "daily",
      questionIds: ids,
      index: 0,
      answers: []
    };
    ui.accordionOpen = false;
    ui.walkthroughStep = 1;
    ui.reflectionDraft = "";
    ui.paused = false;
    window.NecSync.saveState(state);
    render();
  }

  function selectCrewMember(name) {
    var clean = String(name || "").trim();
    if (!clean) return;
    var member = ensureMember(clean);
    ui.paused = false;
    state.activeMember = member.name;
    coachSelectedMember = member.name;
    if (!member.inProgress && !hasCompletedDailyToday(member)) {
      startDrill(member, "daily");
      return;
    }
    window.NecSync.saveState(state);
    render();
  }

  // ── Header & Tabs ──
  function updateChrome() {
    var titleEl = document.getElementById("pageTitle");
    var subEl = document.getElementById("pageSub");
    var crewBtn = document.getElementById("headerCrewBtn");

    if (activeTab === "today") {
      titleEl.textContent = "Daily NEC Drill";
      subEl.textContent = "NEC 2023 · FL FBC-R";
    } else if (activeTab === "history") {
      titleEl.textContent = "Drill History";
      subEl.textContent = "Past drills & weak spots";
    } else if (activeTab === "coach") {
      titleEl.textContent = "Coach View";
      subEl.textContent = "Crew Progress";
    } else {
      titleEl.textContent = "Settings";
      subEl.textContent = "Appearance & backup";
    }

    if (state.activeMember) {
      crewBtn.innerHTML = '<span class="dot"></span>' + esc(state.activeMember);
      crewBtn.classList.remove("hidden");
    } else {
      crewBtn.classList.add("hidden");
    }

    var activeMember = state.activeMember && state.members[state.activeMember];
    var inRandom = activeTab === "today" && !!activeMember && !!ui.randomActive && !!activeMember.randomPractice;
    var inDrill = inRandom || (activeTab === "today" && !!activeMember && !!activeMember.inProgress && !ui.paused);
    document.getElementById("tabbar").classList.toggle("hidden", inDrill);
    document.getElementById("exitDrillBtn").classList.toggle("hidden", !inDrill);
    document.body.classList.toggle("drill-active", inDrill);
    if (inDrill) crewBtn.classList.add("hidden");

    var tabs = document.querySelectorAll(".tab");
    tabs.forEach(function (t) {
      t.classList.toggle("active", t.getAttribute("data-tab") === activeTab);
    });
  }

  // ── Render: Crew Picker ──
  function renderPicker() {
    var names = Object.keys(state.members).filter(function (n) { return n !== "Roberto"; });
    var otherPills = names.length
      ? '<div class="crew-pills">' + names.map(function (n) {
          return '<button type="button" class="crew-pill" data-pick-crew="' + esc(n) + '">' + esc(n) + '</button>';
        }).join("") + '</div>'
      : "";

    return (
      '<section class="card picker-card">' +
        '<div class="picker-badge">NEC 2023 · 5 Questions · ~3 Min</div>' +
        '<h1 class="card-title">Ready for today&#39;s drill?</h1>' +
        '<p class="card-sub">One quick code drill a day. Instant NEC citations, plain-English explanations, and a short reflection to lock it in.</p>' +
        '<button type="button" class="btn btn-primary roberto-btn" id="pickRobertoBtn">Start as Roberto</button>' +
        '<div class="picker-divider">Switch crew member</div>' +
        '<form class="inline-form" id="addCrewForm">' +
          '<input class="input" id="newCrewInput" type="text" placeholder="Enter crew member name" autocomplete="name" maxlength="32">' +
          '<button type="submit" class="btn btn-secondary btn-sm">Start</button>' +
        '</form>' +
        otherPills +
      '</section>'
    );
  }

  function renderPausedDrill(member) {
    var ip = member.inProgress;
    var reflection = ip.index >= ip.questionIds.length;
    return '<section class="card">' +
      '<div class="section-eyebrow">' + esc(member.name) + ' · Drill saved</div>' +
      '<h1 class="card-title">Pick up where you left off</h1>' +
      '<p class="card-sub" style="margin-bottom:18px;">' +
        (reflection ? "Your answers are saved. Write What I Learned to complete this drill." : "Question " + (ip.index + 1) + " of " + ip.questionIds.length + ". Your progress is saved.") +
      '</p>' +
      '<button type="button" class="btn btn-primary" id="resumeDrillBtn">' + (ip.mode === "random" ? "Resume Random Practice" : "Resume Drill") + '</button>' +
    '</section>';
  }

  // ── Render: Active Question ──
  function renderActiveQuestion(member) {
    var ip = member.inProgress;
    var qId = ip.questionIds[ip.index];
    var q = getQuestionById(qId);
    if (!q) {
      startDrill(member, ip.mode);
      return "";
    }

    var currentAnswer = ip.answers[ip.index] || null;
    var isAnswered = currentAnswer !== null;
    var isReview = member.questionStats && member.questionStats[q.id] && member.questionStats[q.id].missed > 0;

    // 5-step progress segments
    var segs = "";
    for (var s = 0; s < ip.questionIds.length; s++) {
      var cls = "step-seg";
      if (ip.answers[s]) {
        cls += ip.answers[s].correct ? " correct" : " wrong";
      } else if (s === ip.index) {
        cls += " current";
      }
      segs += '<span class="' + cls + '"></span>';
    }

    // Options
    var optsHtml = q.options.map(function (opt, idx) {
      var cls = "option-tile";
      if (isAnswered) {
        if (idx === q.correctIndex) cls += " is-correct";
        else if (idx === currentAnswer.selectedIndex) cls += " is-wrong";
        else cls += " is-muted";
      }
      return (
        '<button type="button" class="' + cls + '" data-opt="' + idx + '"' + (isAnswered ? " disabled" : "") + '>' +
          '<span class="opt-letter">' + LETTERS[idx] + '</span>' +
          '<span class="opt-text">' + esc(opt) + '</span>' +
        '</button>'
      );
    }).join("");

    // Feedback card (only after answering)
    var feedbackHtml = "";
    if (isAnswered) {
      var steps = Array.isArray(q.walkthrough) ? q.walkthrough : [];
      var shownCount = Math.min(ui.walkthroughStep, steps.length);
      var stepsHtml = "";
      for (var k = 0; k < shownCount; k++) {
        stepsHtml +=
          '<li class="walkthrough-step">' +
            '<span class="step-num">' + (k + 1) + '</span>' +
            '<span>' + esc(steps[k]) + '</span>' +
          '</li>';
      }

      var wtActions = "";
      if (shownCount < steps.length) {
        wtActions =
          '<div class="walkthrough-actions">' +
            '<button type="button" class="btn btn-secondary btn-sm" id="nextStepBtn">Next Step (' + (shownCount + 1) + ' of ' + steps.length + ')</button>' +
            '<button type="button" class="btn btn-ghost btn-sm" id="showAllStepsBtn">Show All</button>' +
          '</div>';
      }

      feedbackHtml =
        '<section class="feedback-card ' + (currentAnswer.correct ? "is-correct" : "is-wrong") + '">' +
          '<div class="feedback-top">' +
            '<span class="verdict ' + (currentAnswer.correct ? "correct" : "wrong") + '">' +
              (currentAnswer.correct ? "Correct" : "Not quite — Answer is " + LETTERS[q.correctIndex]) +
            '</span>' +
            '<span class="citation-pill">' + esc(q.citation) + '</span>' +
          '</div>' +
          '<p class="takeaway-text">' + esc(q.takeaway) + '</p>' +
          '<div class="accordion">' +
            '<button type="button" class="accordion-trigger" id="walkthroughToggle" aria-expanded="' + (ui.accordionOpen ? "true" : "false") + '">' +
              '<span>Work Me Through It &amp; Common Trap</span>' +
              '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
            '</button>' +
            '<div class="accordion-body' + (ui.accordionOpen ? "" : " hidden") + '" id="walkthroughBody">' +
              (q.examTrap
                ? '<div class="trap-box"><div class="trap-label">Common Exam / Field Trap</div><p class="trap-text">' + esc(q.examTrap) + '</p></div>'
                : "") +
              '<ol class="walkthrough-list">' + stepsHtml + '</ol>' +
              wtActions +
            '</div>' +
          '</div>' +
        '</section>' +
        '<button type="button" class="btn btn-primary" id="nextQuestionBtn">' +
          (ip.mode === "random" ? "Next Random Question" : (ip.index + 1 < ip.questionIds.length ? "Next Question" : "Finish &amp; Reflect")) +
        '</button>';
    }

    var isRandom = ip.mode === "random";
    var modeLabel = ip.mode === "weak" ? "Weak Spots · " : (ip.mode === "bonus" ? "Bonus · " : "");
    var head = isRandom
      ? '<div class="progress-head"><span class="random-pill">Random Practice</span><span class="topic-tag">' + esc(q.topic) + '</span></div>'
      : '<div class="progress-head">' +
          '<span class="progress-label">' + modeLabel + (ip.index + 1) + ' of ' + ip.questionIds.length + '</span>' +
          '<span class="topic-tag">' + esc(q.topic) + '</span>' +
        '</div>' +
        '<div class="progress-steps" aria-hidden="true">' + segs + '</div>';
    return (
      head +
      '<section class="card question-card">' +
        (isReview ? '<div class="review-badge">Callback · Missed Earlier</div>' : '') +
        (q.custom ? '<div class="review-badge">Coach Custom Question</div>' : '') +
        '<p class="question-prompt">' + esc(q.prompt) + '</p>' +
      '</section>' +
      '<div class="options-stack">' + optsHtml + '</div>' +
      feedbackHtml
    );
  }

  // ── Render: Mandatory "What I Learned" Reflection ──
  function renderReflection(member) {
    var ip = member.inProgress;
    var correctCount = ip.answers.filter(function (a) { return a.correct; }).length;
    var missed = ip.answers.filter(function (a) { return !a.correct; }).map(function (a) { return a.section; });
    var uniqueMissed = missed.filter(function (v, i, arr) { return arr.indexOf(v) === i; });
    var trimmedLen = ui.reflectionDraft.trim().length;
    var isReady = trimmedLen >= MIN_SUMMARY_CHARS;

    var missedHtml = uniqueMissed.length
      ? '<div class="missed-pills">' + uniqueMissed.map(function (sec) {
          return '<span class="missed-pill">Review: ' + esc(sec) + '</span>';
        }).join("") + '</div>'
      : '<p class="card-sub" style="margin-top:6px;">Clean sweep — zero missed sections today.</p>';

    return (
      '<section class="card">' +
        '<div class="section-eyebrow">Drill Complete · Step 2 of 2</div>' +
        '<div class="score-banner">' +
          '<div>' +
            '<div class="score-big">' + correctCount + ' / ' + ip.questionIds.length + '</div>' +
            '<div class="score-meta">' + esc(member.name) + ' · ' + formatDisplayDate(ip.date) + '</div>' +
          '</div>' +
          '<span class="citation-pill">' + Math.round((correctCount / ip.questionIds.length) * 100) + '%</span>' +
        '</div>' +
        missedHtml +
      '</section>' +
      '<section class="card">' +
        '<div class="section-eyebrow">Required to Save Streak</div>' +
        '<h2 class="card-title">What I Learned</h2>' +
        '<p class="card-sub" style="margin-bottom:12px;">In your own words, what&#39;s one code rule from today you&#39;ll remember on the job?</p>' +
        '<textarea class="textarea" id="reflectionInput" placeholder="Example: In Florida residential jobs, outdoor HVAC condensers are exempt from 210.8(F) GFCI under FBC-R E3408.1...">' + esc(ui.reflectionDraft) + '</textarea>' +
        '<div class="char-hint' + (isReady ? " ready" : "") + '" id="charHint">' +
          '<span>' + (isReady ? "Ready to save" : "Write at least " + MIN_SUMMARY_CHARS + " characters") + '</span>' +
          '<span class="tabular">' + trimmedLen + ' / ' + MIN_SUMMARY_CHARS + '</span>' +
        '</div>' +
        '<button type="button" class="btn btn-primary" id="completeDayBtn"' + (isReady ? "" : " disabled") + '>Complete Day &amp; Save Streak</button>' +
      '</section>'
    );
  }

  // ── Render: Day Complete Celebration ──
  function renderDayComplete(member) {
    var entry = getTodaysEntry(member) || member.history[0];
    var hasWeak = getWeakSections(member).length > 0;
    var streakLabel = member.streak === 1 ? "day" : "days";

    return (
      '<section class="card streak-hero">' +
        '<div class="streak-circle">' +
          '<span class="num">' + member.streak + '</span>' +
          '<span class="lbl">' + streakLabel + '</span>' +
        '</div>' +
        '<h2 class="card-title">Today&#39;s Drill Complete</h2>' +
        '<p class="card-sub">' + esc(member.name) + ' scored <strong class="tabular">' + entry.score + ' / ' + entry.total + '</strong> and logged today&#39;s reflection.</p>' +
        '<div class="summary-quote">' + esc(entry.summary) + '</div>' +
        (entry.missedSections && entry.missedSections.length
          ? '<div class="missed-pills" style="justify-content:center; margin-bottom:14px;">' +
              entry.missedSections.map(function (s) { return '<span class="missed-pill">' + esc(s) + '</span>'; }).join("") +
            '</div>'
          : '') +
        '<div style="display:flex; flex-direction:column; gap:10px; margin-top:14px;">' +
          (hasWeak ? '<button type="button" class="btn btn-primary" id="practiceWeakBtn">Practice Weak Spots (5 Qs)</button>' : '') +
          '<button type="button" class="btn btn-secondary" id="bonusDrillBtn">Run Bonus 5-Question Drill</button>' +
          '<button type="button" class="btn btn-secondary" id="randomPracticeBtn">Practice Random Questions</button>' +
        '</div>' +
      '</section>'
    );
  }

  // ── Analytics Helpers (Coach + History) ──
  function getWeakSections(member) {
    var stats = member.sectionStats || {};
    var rows = [];
    Object.keys(stats).forEach(function (sec) {
      var st = stats[sec];
      if (st.missed > 0) {
        rows.push({
          section: sec,
          topic: st.topic || "NEC 2023",
          seen: st.seen,
          missed: st.missed,
          missRate: Math.round((st.missed / Math.max(1, st.seen)) * 100)
        });
      }
    });
    rows.sort(function (a, b) {
      if (b.missRate !== a.missRate) return b.missRate - a.missRate;
      return b.missed - a.missed;
    });
    return rows;
  }

  function getSevenDayAccuracy(member) {
    var cutoff = daysAgoKey(6);
    var correct = 0;
    var total = 0;
    (member.history || []).forEach(function (h) {
      if (h.date >= cutoff) {
        correct += h.score || 0;
        total += h.total || 0;
      }
    });
    if (total === 0) return null;
    return Math.round((correct / total) * 100);
  }

  // ── Render: History Tab ──
  function renderHistory() {
    var member = getActiveMember() || ensureMember("Roberto");
    var weak = getWeakSections(member);
    var hist = member.history || [];

    var histHtml = hist.length
      ? hist.map(function (h) {
          return (
            '<div class="list-row" style="flex-direction:column; align-items:stretch; gap:6px;">' +
              '<div style="display:flex; justify-content:space-between; align-items:center;">' +
                '<strong>' + formatDisplayDate(h.date) + (h.mode !== "daily" ? " · " + esc(h.mode) : "") + '</strong>' +
                '<span class="citation-pill">' + h.score + ' / ' + h.total + '</span>' +
              '</div>' +
              '<p class="card-sub" style="color:var(--label);">' + esc(h.summary) + '</p>' +
              (h.missedSections && h.missedSections.length
                ? '<div class="missed-pills">' + h.missedSections.map(function (s) {
                    return '<span class="missed-pill">' + esc(s) + '</span>';
                  }).join("") + '</div>'
                : '') +
            '</div>'
          );
        }).join("")
      : '<p class="card-sub">No completed drills yet for ' + esc(member.name) + '. Finish today&#39;s 5-question drill to start building history.</p>';

    var weakHtml = weak.length
      ? weak.slice(0, 5).map(function (w) {
          return (
            '<div class="weak-row">' +
              '<div><div class="weak-sec">' + esc(w.section) + '</div><div class="weak-topic">' + esc(w.topic) + '</div></div>' +
              '<span class="weak-rate">' + w.missed + ' missed (' + w.missRate + '%)</span>' +
            '</div>'
          );
        }).join("")
      : '<p class="card-sub">No weak NEC sections flagged yet.</p>';

    return (
      '<section class="card">' +
        '<div class="section-eyebrow">' + esc(member.name) + ' · Weak NEC Sections</div>' +
        weakHtml +
        (weak.length ? '<button type="button" class="btn btn-secondary" id="historyWeakBtn" style="margin-top:14px;">Practice Weak Spots</button>' : '') +
      '</section>' +
      '<section class="card">' +
        '<div class="section-eyebrow">Completed Drills (' + hist.length + ')</div>' +
        histHtml +
      '</section>'
    );
  }

  // ── Render: Coach View (/coach) — Scannable in 3 Seconds ──
  function renderCoach() {
    var names = Object.keys(state.members);
    if (!state.members[coachSelectedMember]) coachSelectedMember = names[0] || "Roberto";
    var member = state.members[coachSelectedMember];

    var doneToday = hasCompletedDailyToday(member);
    var todayEntry = getTodaysEntry(member);
    var acc7 = getSevenDayAccuracy(member);
    var weak = getWeakSections(member);
    var pastEntries = (member.history || []).filter(function (h) { return h !== todayEntry; });

    // Crew selector pills only if > 1 member
    var crewBar = names.length > 1
      ? '<div class="crew-pills" style="margin-top:0; margin-bottom:12px;">' + names.map(function (n) {
          return '<button type="button" class="crew-pill' + (n === coachSelectedMember ? " active" : "") + '" data-coach-member="' + esc(n) + '">' + esc(n) + '</button>';
        }).join("") + '</div>'
      : '';

    // 1. Top Strip: 3 crisp metrics (Streak, Today&#39;s Status, 7-Day Accuracy)
    var kpiHtml =
      '<div class="kpi-strip">' +
        '<div class="kpi-box">' +
          '<div class="kpi-val">' + member.streak + (member.streak === 1 ? "d" : "d") + '</div>' +
          '<div class="kpi-lbl">' + esc(member.name) + ' Streak</div>' +
        '</div>' +
        '<div class="kpi-box">' +
          '<div class="kpi-val ' + (doneToday ? "done" : "pending") + '">' + (doneToday ? "Done" : "Pending") + '</div>' +
          '<div class="kpi-lbl">Today&#39;s Status</div>' +
        '</div>' +
        '<div class="kpi-box">' +
          '<div class="kpi-val">' + (acc7 === null ? "—" : acc7 + "%") + '</div>' +
          '<div class="kpi-lbl">7-Day Accuracy</div>' +
        '</div>' +
      '</div>';

    // 2. Hero Card: Today&#39;s Written Summary
    var summaryHero = "";
    if (todayEntry) {
      summaryHero =
        '<section class="card summary-hero">' +
          '<div class="section-eyebrow">Today&#39;s Written Summary</div>' +
          '<div class="summary-meta-row">' +
            '<span>' + esc(member.name) + ' · ' + formatDisplayDate(todayEntry.date) + '</span>' +
            '<span class="citation-pill">' + todayEntry.score + ' / ' + todayEntry.total + '</span>' +
          '</div>' +
          '<p class="summary-body">"' + esc(todayEntry.summary) + '"</p>' +
          (todayEntry.missedSections && todayEntry.missedSections.length
            ? '<div class="missed-pills">' + todayEntry.missedSections.map(function (s) {
                return '<span class="missed-pill">Missed: ' + esc(s) + '</span>';
              }).join("") + '</div>'
            : '<div style="font-size:13px; color:var(--emerald); font-weight:600;">No missed sections today</div>') +
        '</section>';
    } else {
      summaryHero =
        '<section class="card summary-hero">' +
          '<div class="section-eyebrow">Today&#39;s Written Summary</div>' +
          '<p class="card-sub">' + esc(member.name) + ' hasn&#39;t submitted today&#39;s drill yet. Once he finishes Q5 and writes his takeaway, it appears right here.</p>' +
        '</section>';
    }

    // Optional Past Summaries toggle (keeps default view uncluttered)
    var pastHtml = "";
    if (pastEntries.length > 0) {
      pastHtml =
        '<div style="margin:-4px 0 14px; text-align:right;">' +
          '<button type="button" class="text-btn strong" id="togglePastBtn" style="font-size:13.5px; min-height:36px;">' +
            (showPastSummaries ? "Hide Past Summaries" : "View Past Summaries (" + pastEntries.length + ")") +
          '</button>' +
        '</div>' +
        (showPastSummaries
          ? '<section class="card">' +
              '<div class="section-eyebrow">Past Written Summaries</div>' +
              pastEntries.slice(0, 10).map(function (e) {
                return (
                  '<div class="list-row" style="flex-direction:column; align-items:stretch; gap:4px;">' +
                    '<div class="summary-meta-row" style="margin:0;"><span>' + formatDisplayDate(e.date) + '</span><strong>' + e.score + '/' + e.total + '</strong></div>' +
                    '<p class="card-sub" style="color:var(--label);">"' + esc(e.summary) + '"</p>' +
                  '</div>'
                );
              }).join("") +
            '</section>'
          : '');
    }

    // 3. Compact Weak NEC Sections list
    var weakCard =
      '<section class="card">' +
        '<div class="section-eyebrow">Weak NEC Sections</div>' +
        (weak.length
          ? weak.slice(0, 6).map(function (w) {
              return (
                '<div class="weak-row">' +
                  '<div><div class="weak-sec">' + esc(w.section) + '</div><div class="weak-topic">' + esc(w.topic) + '</div></div>' +
                  '<span class="weak-rate">' + w.missed + '/' + w.seen + ' missed</span>' +
                '</div>'
              );
            }).join("")
          : '<p class="card-sub">No weak sections yet — missed NEC citations will rank here automatically.</p>') +
      '</section>';

    // 4. Single + Add Custom Question button + quiet utility actions
    var customCount = (state.customQuestions || []).length;
    var actionBlock =
      '<button type="button" class="btn btn-primary" id="openAddQuestionBtn">+ Add Custom Question</button>' +
      (customCount > 0
        ? '<p class="card-sub" style="text-align:center; margin-top:8px; font-size:13px;">' + customCount + ' custom coach ' + (customCount === 1 ? 'question' : 'questions') + ' active in drill bank</p>'
        : '') +
      '<div style="display:flex; gap:8px; margin-top:12px;">' +
        '<button type="button" class="btn btn-ghost btn-sm" id="copyCoachSummaryBtn" style="flex:1;">Copy Summary</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="exportCoachJsonBtn" style="flex:1;">Export JSON</button>' +
      '</div>';

    var todayPlan = plannedDay(todayKey());
    var scheduleHtml =
      '<details class="card schedule-card">' +
        '<summary class="schedule-summary">Planned Daily Schedule</summary>' +
        '<p class="card-sub" style="margin:8px 0 10px;">Today is Day ' + todayPlan.day + ' · ' + esc(todayPlan.title) + '. The 6-day plan repeats by calendar date.</p>' +
        scheduleDays().map(function (d) {
          var ids = (d.questionIds || []).slice();
          (state.customQuestions || []).forEach(function (q) {
            if (q.pool !== "random" && Number(q.plannedDay) === d.day) ids.push(q.id);
          });
          return '<div class="schedule-day' + (d.day === todayPlan.day ? " today" : "") + '">' +
            '<div class="weak-sec">Day ' + d.day + ' · ' + esc(d.title) + (d.day === todayPlan.day ? " · Today" : "") + '</div>' +
            '<div class="weak-topic">' + ids.map(function (id) {
              var q = getQuestionById(id);
              return esc(q ? q.section : id);
            }).join(" · ") + '</div>' +
          '</div>';
        }).join("") +
      '</details>';

    return crewBar + kpiHtml + summaryHero + pastHtml + weakCard + scheduleHtml + actionBlock;
  }

  // ── Render: Settings Tab ──
  function renderSettings() {
    var theme = window.NecSync.getTheme();
    var allCount = getAllQuestions().length;
    var customCount = (state.customQuestions || []).length;

    return (
      '<section class="card">' +
        '<div class="section-eyebrow">Appearance</div>' +
        '<div class="seg-control" role="radiogroup" aria-label="Appearance">' +
          '<button type="button" class="seg-btn' + (theme === "light" ? " active" : "") + '" data-set-theme="light">Light</button>' +
          '<button type="button" class="seg-btn' + (theme === "dark" ? " active" : "") + '" data-set-theme="dark">Dark</button>' +
        '</div>' +
      '</section>' +
      '<section class="card">' +
        '<div class="section-eyebrow">Crew Member</div>' +
        '<div class="list-row">' +
          '<div><strong>' + esc(state.activeMember || "Not selected") + '</strong><div class="weak-topic">Active on this phone</div></div>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="settingsSwitchCrewBtn">Switch</button>' +
        '</div>' +
      '</section>' +
      '<section class="card">' +
        '<div class="section-eyebrow">Question Bank &amp; Backup</div>' +
        '<div class="list-row">' +
          '<div><strong>' + allCount + ' Questions Loaded</strong><div class="weak-topic">30 NEC 2023 + FL FBC-R · ' + customCount + ' custom</div></div>' +
        '</div>' +
        '<div style="display:flex; flex-direction:column; gap:8px; margin-top:12px;">' +
          '<button type="button" class="btn btn-secondary" id="settingsExportBtn">Export Backup JSON</button>' +
          '<button type="button" class="btn btn-ghost" id="settingsResetBtn" style="color:var(--crimson);">Reset Local Progress</button>' +
        '</div>' +
      '</section>'
    );
  }

  // ── Modal Sheet Helpers ──
  function openSheet(title, doneLabel, bodyHtml, onDone) {
    document.getElementById("sheetTitle").textContent = title;
    document.getElementById("sheetDone").textContent = doneLabel;
    document.getElementById("sheetBody").innerHTML = bodyHtml;
    document.getElementById("sheetBackdrop").classList.remove("hidden");
    document.getElementById("sheet").classList.remove("hidden");
    sheetAction = onDone;
  }

  function closeSheet() {
    document.getElementById("sheetBackdrop").classList.add("hidden");
    document.getElementById("sheet").classList.add("hidden");
    sheetAction = null;
  }

  function openCrewSwitcherSheet() {
    var names = Object.keys(state.members);
    var body =
      '<div class="crew-pills" style="margin-top:0;">' +
        names.map(function (n) {
          return '<button type="button" class="crew-pill' + (n === state.activeMember ? " active" : "") + '" data-sheet-crew="' + esc(n) + '">' + esc(n) + '</button>';
        }).join("") +
      '</div>' +
      '<div class="field" style="margin-top:6px;">' +
        '<label for="sheetNewCrew">Or add another crew member</label>' +
        '<input class="input" id="sheetNewCrew" type="text" placeholder="e.g. Carlos, Mike..." maxlength="32">' +
      '</div>';

    openSheet("Switch Crew Member", "Switch", body, function () {
      var val = document.getElementById("sheetNewCrew").value.trim();
      if (val) {
        closeSheet();
        selectCrewMember(val);
        showToast("Switched to " + val);
      } else {
        closeSheet();
      }
    });

    document.querySelectorAll("[data-sheet-crew]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var name = btn.getAttribute("data-sheet-crew");
        closeSheet();
        selectCrewMember(name);
        showToast("Switched to " + name);
      });
    });
  }

  function openAddCustomQuestionSheet() {
    var body =
      '<div class="field"><label for="cqPrompt">Question Prompt *</label><textarea class="textarea" id="cqPrompt" style="min-height:80px;" placeholder="Enter the NEC 2023 or field question..."></textarea></div>' +
      '<div class="field"><label for="cqCitation">NEC 2023 Citation *</label><input class="input" id="cqCitation" type="text" placeholder="e.g. NEC 2023 · 210.8(F) & FL FBC-R E3408.1"></div>' +
      '<div class="field"><label for="cqAssign">Assign to</label><select class="select" id="cqAssign"><option value="random">Random Bank</option><option value="1">Day 1 · GFCI, AFCI &amp; Florida HVAC Exemption</option><option value="2">Day 2 · Grounding, Bonding &amp; Small Conductors</option><option value="3">Day 3 · Ampacity, Box Fill &amp; Kitchen/Bath Circuits</option><option value="4">Day 4 · Dwelling Receptacles, Services &amp; Load Calcs</option><option value="5">Day 5 · Wiring Methods, Support &amp; HVAC Disconnects</option><option value="6">Day 6 · HVAC Sizing, Commercial &amp; Lighting</option></select></div>' +
      '<div class="field"><label for="cqTopic">Topic</label>' +
        '<select class="select" id="cqTopic">' +
          '<option>GFCI &amp; AFCI</option>' +
          '<option>Grounding &amp; Bonding</option>' +
          '<option>Conductors &amp; Box Fill</option>' +
          '<option>Branch Circuits</option>' +
          '<option>Services &amp; Working Space</option>' +
          '<option>Wiring Methods &amp; Support</option>' +
          '<option>Motors &amp; HVAC</option>' +
          '<option>Commercial &amp; Lighting</option>' +
        '</select>' +
      '</div>' +
      '<div class="field"><label for="cqA">Option A *</label><input class="input" id="cqA" type="text" placeholder="Choice A"></div>' +
      '<div class="field"><label for="cqB">Option B *</label><input class="input" id="cqB" type="text" placeholder="Choice B"></div>' +
      '<div class="field"><label for="cqC">Option C *</label><input class="input" id="cqC" type="text" placeholder="Choice C"></div>' +
      '<div class="field"><label for="cqD">Option D *</label><input class="input" id="cqD" type="text" placeholder="Choice D"></div>' +
      '<div class="field"><label for="cqCorrect">Correct Answer</label>' +
        '<select class="select" id="cqCorrect"><option value="0">A</option><option value="1">B</option><option value="2">C</option><option value="3">D</option></select>' +
      '</div>' +
      '<div class="field"><label for="cqTakeaway">Plain-English Explanation *</label><textarea class="textarea" id="cqTakeaway" style="min-height:72px;" placeholder="Why does this code rule exist on the job?"></textarea></div>' +
      '<div class="field"><label for="cqTrap">Common Exam / Field Trap</label><input class="input" id="cqTrap" type="text" placeholder="What usually trips techs up?"></div>' +
      '<div class="field"><label for="cqSteps">Work Me Through It (one step per line)</label><textarea class="textarea" id="cqSteps" style="min-height:72px;" placeholder="Step 1...&#10;Step 2...&#10;Step 3..."></textarea></div>';

    openSheet("Add Custom Question", "Add", body, function () {
      var prompt = document.getElementById("cqPrompt").value.trim();
      var citation = document.getElementById("cqCitation").value.trim();
      var topic = document.getElementById("cqTopic").value;
      var a = document.getElementById("cqA").value.trim();
      var b = document.getElementById("cqB").value.trim();
      var c = document.getElementById("cqC").value.trim();
      var d = document.getElementById("cqD").value.trim();
      var correctIndex = parseInt(document.getElementById("cqCorrect").value, 10) || 0;
      var takeaway = document.getElementById("cqTakeaway").value.trim();
      var trap = document.getElementById("cqTrap").value.trim();
      var stepsRaw = document.getElementById("cqSteps").value.trim();
      var steps = stepsRaw
        ? stepsRaw.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean)
        : [takeaway];

      if (!prompt || !citation || !a || !b || !c || !d || !takeaway) {
        showToast("Fill in prompt, citation, all 4 options, and explanation");
        return;
      }

      var sectionShort = citation.replace(/^NEC\s*2023\s*[·\-:]?\s*/i, "").trim() || citation;
      var newQ = {
        id: "custom-" + Date.now(),
        custom: true,
        topic: topic,
        section: sectionShort,
        citation: citation,
        prompt: prompt,
        options: [a, b, c, d],
        correctIndex: correctIndex,
        takeaway: takeaway,
        examTrap: trap || "Always verify the exact NEC 2023 article and any local Florida amendment.",
        walkthrough: steps,
        pool: document.getElementById("cqAssign").value === "random" ? "random" : "daily",
        plannedDay: document.getElementById("cqAssign").value === "random" ? null : parseInt(document.getElementById("cqAssign").value, 10)
      };

      state.customQuestions.unshift(newQ);
      window.NecSync.saveState(state);
      closeSheet();
      showToast("Custom question added to drill bank");
      render();
    });
  }

  function downloadBackupJson() {
    var blob = new Blob([window.NecSync.exportJson(state)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "sharma-nec-drill-backup-" + todayKey() + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    showToast("Backup JSON exported");
  }

  // ── Main Render & Event Wiring ──
  function render() {
    updateChrome();
    var main = document.getElementById("main");
    var html = "";

    if (activeTab === "today") {
      var member = getActiveMember();
      if (!member) {
        html = renderPicker();
      } else if (ui.randomActive && member.randomPractice) {
        html = renderActiveQuestion({ name: member.name, questionStats: member.questionStats, inProgress: member.randomPractice, history: member.history });
      } else if (member.inProgress && ui.paused) {
        html = renderPausedDrill(member);
      } else if (member.inProgress) {
        if (member.inProgress.index >= member.inProgress.questionIds.length) {
          html = renderReflection(member);
        } else {
          html = renderActiveQuestion(member);
        }
      } else if (hasCompletedDailyToday(member)) {
        html = renderDayComplete(member);
      } else {
        startDrill(member, "daily");
        return;
      }
    } else if (activeTab === "history") {
      html = renderHistory();
    } else if (activeTab === "coach") {
      html = renderCoach();
    } else if (activeTab === "settings") {
      html = renderSettings();
    }

    main.innerHTML = html;
    var resumeBtn = document.getElementById("resumeDrillBtn");
    if (resumeBtn) resumeBtn.addEventListener("click", function () {
      ui.paused = false;
      render();
      window.scrollTo({top: 0});
    });
    bindViewEvents();
  }

  function bindViewEvents() {
    // Crew Picker
    var robertoBtn = document.getElementById("pickRobertoBtn");
    if (robertoBtn) {
      robertoBtn.addEventListener("click", function () { selectCrewMember("Roberto"); });
    }
    var addCrewForm = document.getElementById("addCrewForm");
    if (addCrewForm) {
      addCrewForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var val = document.getElementById("newCrewInput").value.trim();
        if (val) selectCrewMember(val);
        else showToast("Enter a name first");
      });
    }
    document.querySelectorAll("[data-pick-crew]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectCrewMember(btn.getAttribute("data-pick-crew"));
      });
    });

    // Active Question Options
    document.querySelectorAll("[data-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var member = getActiveMember();
        var ip = member && ui.randomActive ? member.randomPractice : (member && member.inProgress);
        if (!member || !ip) return;
        if (ip.answers[ip.index]) return;
        var selectedIdx = parseInt(btn.getAttribute("data-opt"), 10);
        var q = getQuestionById(ip.questionIds[ip.index]);
        var isCorrect = selectedIdx === q.correctIndex;

        ip.answers[ip.index] = {
          questionId: q.id,
          section: q.section,
          selectedIndex: selectedIdx,
          correctIndex: q.correctIndex,
          correct: isCorrect
        };

        // Update spaced repetition & weak section stats
        if (!member.questionStats[q.id]) member.questionStats[q.id] = { seen: 0, missed: 0, lastSeen: null };
        member.questionStats[q.id].seen += 1;
        member.questionStats[q.id].lastSeen = todayKey();
        if (!isCorrect) member.questionStats[q.id].missed += 1;

        if (!member.sectionStats[q.section]) member.sectionStats[q.section] = { seen: 0, missed: 0, topic: q.topic };
        member.sectionStats[q.section].seen += 1;
        if (!isCorrect) member.sectionStats[q.section].missed += 1;

        ui.accordionOpen = false;
        ui.walkthroughStep = 1;
        window.NecSync.saveState(state);
        render();
      });
    });

    // Accordion + Walkthrough steps
    var wtToggle = document.getElementById("walkthroughToggle");
    if (wtToggle) {
      wtToggle.addEventListener("click", function () {
        ui.accordionOpen = !ui.accordionOpen;
        render();
      });
    }
    var nextStepBtn = document.getElementById("nextStepBtn");
    if (nextStepBtn) {
      nextStepBtn.addEventListener("click", function () {
        ui.walkthroughStep += 1;
        render();
      });
    }
    var showAllBtn = document.getElementById("showAllStepsBtn");
    if (showAllBtn) {
      showAllBtn.addEventListener("click", function () {
        ui.walkthroughStep = 99;
        render();
      });
    }

    // Next Question
    var nextQBtn = document.getElementById("nextQuestionBtn");
    if (nextQBtn) {
      nextQBtn.addEventListener("click", function () {
        var member = getActiveMember();
        if (member && ui.randomActive && member.randomPractice) {
          var rp = member.randomPractice;
          rp.index = (rp.index + 1) % Math.max(1, rp.questionIds.length);
          if (rp.index === 0) {
            for (var i = rp.questionIds.length - 1; i > 0; i--) {
              var j = Math.floor(Math.random() * (i + 1));
              var tmp = rp.questionIds[i]; rp.questionIds[i] = rp.questionIds[j]; rp.questionIds[j] = tmp;
            }
          }
          rp.answers = [];
          ui.accordionOpen = false;
          ui.walkthroughStep = 1;
          window.NecSync.saveState(state);
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        if (!member || !member.inProgress) return;
        member.inProgress.index += 1;
        ui.accordionOpen = false;
        ui.walkthroughStep = 1;
        window.NecSync.saveState(state);
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Mandatory "What I Learned" Reflection
    var reflInput = document.getElementById("reflectionInput");
    var completeBtn = document.getElementById("completeDayBtn");
    var charHint = document.getElementById("charHint");
    if (reflInput && completeBtn) {
      reflInput.addEventListener("input", function () {
        ui.reflectionDraft = reflInput.value;
        var len = ui.reflectionDraft.trim().length;
        var ready = len >= MIN_SUMMARY_CHARS;
        completeBtn.disabled = !ready;
        if (charHint) {
          charHint.className = "char-hint" + (ready ? " ready" : "");
          charHint.innerHTML =
            '<span>' + (ready ? "Ready to save" : "Write at least " + MIN_SUMMARY_CHARS + " characters") + '</span>' +
            '<span class="tabular">' + len + ' / ' + MIN_SUMMARY_CHARS + '</span>';
        }
      });

      completeBtn.addEventListener("click", function () {
        var member = getActiveMember();
        if (!member || !member.inProgress) return;
        var summary = ui.reflectionDraft.trim();
        if (summary.length < MIN_SUMMARY_CHARS) return;

        var ip = member.inProgress;
        var score = ip.answers.filter(function (a) { return a.correct; }).length;
        var missed = ip.answers.filter(function (a) { return !a.correct; }).map(function (a) { return a.section; });
        var uniqueMissed = missed.filter(function (v, i, arr) { return arr.indexOf(v) === i; });

        var alreadyDoneToday = hasCompletedDailyToday(member);
        member.history.unshift({
          date: ip.date,
          mode: ip.mode,
          score: score,
          total: ip.questionIds.length,
          missedSections: uniqueMissed,
          summary: summary
        });

        if (ip.mode === "daily" && !alreadyDoneToday) {
          if (member.lastCompletedDate === yesterdayKey()) {
            member.streak += 1;
          } else {
            member.streak = 1;
          }
          if (member.streak > member.bestStreak) member.bestStreak = member.streak;
          member.lastCompletedDate = ip.date;
        }

        member.inProgress = null;
        ui.reflectionDraft = "";
        window.NecSync.saveState(state);
        showToast("Day complete — streak saved!");
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Bonus / Weak spots buttons
    var practiceWeakBtn = document.getElementById("practiceWeakBtn");
    if (practiceWeakBtn) {
      practiceWeakBtn.addEventListener("click", function () {
        startDrill(getActiveMember(), "weak");
      });
    }
    var randomBtn = document.getElementById("randomPracticeBtn");
    if (randomBtn) {
      randomBtn.addEventListener("click", function () {
        startRandomPractice(getActiveMember());
      });
    }
    var bonusBtn = document.getElementById("bonusDrillBtn");
    if (bonusBtn) {
      bonusBtn.addEventListener("click", function () {
        startDrill(getActiveMember(), "bonus");
      });
    }
    var histWeakBtn = document.getElementById("historyWeakBtn");
    if (histWeakBtn) {
      histWeakBtn.addEventListener("click", function () {
        activeTab = "today";
        startDrill(getActiveMember() || ensureMember("Roberto"), "weak");
      });
    }

    // Coach View events
    document.querySelectorAll("[data-coach-member]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        coachSelectedMember = btn.getAttribute("data-coach-member");
        render();
      });
    });
    var togglePast = document.getElementById("togglePastBtn");
    if (togglePast) {
      togglePast.addEventListener("click", function () {
        showPastSummaries = !showPastSummaries;
        render();
      });
    }
    var addQBtn = document.getElementById("openAddQuestionBtn");
    if (addQBtn) {
      addQBtn.addEventListener("click", openAddCustomQuestionSheet);
    }
    var copyCoachBtn = document.getElementById("copyCoachSummaryBtn");
    if (copyCoachBtn) {
      copyCoachBtn.addEventListener("click", function () {
        var m = state.members[coachSelectedMember];
        var te = getTodaysEntry(m);
        var acc = getSevenDayAccuracy(m);
        var text =
          "Sharma Daily NEC Drill — " + m.name + " (" + todayKey() + ")\n" +
          "Streak: " + m.streak + "d | Today: " + (te ? te.score + "/" + te.total : "Pending") +
          " | 7-Day Accuracy: " + (acc === null ? "N/A" : acc + "%") + "\n" +
          (te ? "What I Learned: " + te.summary : "Not yet submitted today.");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { showToast("Coach summary copied"); }).catch(function () { showToast("Summary ready"); });
        } else {
          showToast("Summary prepared");
        }
      });
    }
    var exportCoachBtn = document.getElementById("exportCoachJsonBtn");
    if (exportCoachBtn) {
      exportCoachBtn.addEventListener("click", downloadBackupJson);
    }

    // Settings events
    document.querySelectorAll("[data-set-theme]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.NecSync.setTheme(btn.getAttribute("data-set-theme"));
        render();
      });
    });
    var switchCrewBtn = document.getElementById("settingsSwitchCrewBtn");
    if (switchCrewBtn) {
      switchCrewBtn.addEventListener("click", openCrewSwitcherSheet);
    }
    var settingsExportBtn = document.getElementById("settingsExportBtn");
    if (settingsExportBtn) {
      settingsExportBtn.addEventListener("click", downloadBackupJson);
    }
    var settingsResetBtn = document.getElementById("settingsResetBtn");
    if (settingsResetBtn) {
      settingsResetBtn.addEventListener("click", function () {
        if (window.confirm("Reset all local NEC Drill progress and custom questions on this device?")) {
          state = window.NecSync.createDefaultState();
          window.NecSync.saveState(state);
          activeTab = "today";
          showToast("Local progress cleared");
          render();
        }
      });
    }
  }

  // ── Init Global Listeners & Route Check ──
  function applyRouteFromUrl() {
    var hash = (window.location.hash || "").toLowerCase();
    var params = new URLSearchParams(window.location.search);
    if (hash === "#coach" || hash === "#/coach" || params.get("coach") === "1") {
      activeTab = "coach";
    } else if (hash === "#history") {
      activeTab = "history";
    } else if (hash === "#settings") {
      activeTab = "settings";
    }
  }

  document.querySelectorAll(".tab").forEach(function (tabBtn) {
    tabBtn.addEventListener("click", function () {
      activeTab = tabBtn.getAttribute("data-tab");
      if (activeTab === "coach" && window.location.hash !== "#coach") {
        try { history.replaceState(null, "", "#coach"); } catch (e) {}
      } else if (activeTab !== "coach" && window.location.hash) {
        try { history.replaceState(null, "", window.location.pathname + window.location.search); } catch (e) {}
      }
      render();
      window.scrollTo({ top: 0 });
    });
  });

  function exitDrill() {
    var member = getActiveMember();
    if (activeTab === "today" && member && ui.randomActive) {
      ui.randomActive = false;
      member.randomPractice = null;
      window.NecSync.saveState(state);
      render();
      window.scrollTo({top: 0});
      return;
    }
    if (activeTab === "today" && member && member.inProgress) {
      ui.paused = true;
      window.NecSync.saveState(state);
      render();
      window.scrollTo({top: 0});
    }
  }
  document.getElementById("exitDrillBtn").addEventListener("click", exitDrill);
  document.getElementById("brandLogo").addEventListener("click", exitDrill);
  document.getElementById("headerCrewBtn").addEventListener("click", openCrewSwitcherSheet);
  document.getElementById("sheetCancel").addEventListener("click", closeSheet);
  document.getElementById("sheetBackdrop").addEventListener("click", closeSheet);
  document.getElementById("sheetDone").addEventListener("click", function () {
    if (typeof sheetAction === "function") sheetAction();
  });

  window.addEventListener("hashchange", function () {
    applyRouteFromUrl();
    render();
  });

  // Boot
  window.NecSync.setTheme(window.NecSync.getTheme());
  applyRouteFromUrl();
  render();
  window.NecSync.onRemote(function (remoteState) {
    var active = state.activeMember;
    state = remoteState;
    if (active) state.activeMember = active;
    render();
  });
  window.NecSync.pull();
  setInterval(function () { window.NecSync.pull(); }, 20000);
})();
