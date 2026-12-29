// Planned Daily Drill schedule — Day 1–6, 30 audited NEC 2023 questions assigned by day.
// Source of truth for the scheduled daily pool. questions.js remains the audited bank this file organizes.
(function () {
  var bank = Array.isArray(window.NEC_DEFAULT_QUESTIONS) ? window.NEC_DEFAULT_QUESTIONS : [];
  function byIds(ids) {
    return ids.map(function (id) {
      for (var i = 0; i < bank.length; i++) if (bank[i].id === id) return bank[i];
      return null;
    }).filter(Boolean);
  }
  window.NEC_DAILY_SCHEDULE = [
    { day: 1, title: "GFCI, AFCI & Florida HVAC Exemption", questionIds: ["nec-01","nec-02","nec-03","nec-04","nec-05"] },
    { day: 2, title: "Grounding, Bonding & Small Conductors", questionIds: ["nec-06","nec-07","nec-08","nec-09","nec-10"] },
    { day: 3, title: "Ampacity, Box Fill & Kitchen/Bath Circuits", questionIds: ["nec-11","nec-12","nec-13","nec-14","nec-15"] },
    { day: 4, title: "Dwelling Receptacles, Services & Load Calcs", questionIds: ["nec-16","nec-17","nec-18","nec-19","nec-20"] },
    { day: 5, title: "Wiring Methods, Support & HVAC Disconnects", questionIds: ["nec-21","nec-22","nec-23","nec-24","nec-25"] },
    { day: 6, title: "HVAC Sizing, Commercial & Lighting", questionIds: ["nec-26","nec-27","nec-28","nec-29","nec-30"] }
  ];
  window.NEC_DAILY_SCHEDULE.forEach(function (d) { d.questions = byIds(d.questionIds); });
  // Anchor: Tuesday, Dec 29, 2026 is Day 1 of the planned rotation.
  window.NEC_SCHEDULE_ANCHOR = "2026-12-29";
})();
