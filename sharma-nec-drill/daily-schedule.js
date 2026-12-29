// Planned Daily Drill schedule — Day 1–40, 200 verified NEC 2023 + FL FBC questions assigned by day.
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
      {
          "day": 1,
          "title": "GFCI, AFCI & Florida HVAC Exemption",
          "questionIds": [
              "nec-01",
              "nec-02",
              "nec-03",
              "nec-04",
              "nec-05"
          ]
      },
      {
          "day": 2,
          "title": "Grounding, Bonding & Small Conductors",
          "questionIds": [
              "nec-06",
              "nec-07",
              "nec-08",
              "nec-09",
              "nec-10"
          ]
      },
      {
          "day": 3,
          "title": "Ampacity, Box Fill & Kitchen/Bath Circuits",
          "questionIds": [
              "nec-11",
              "nec-12",
              "nec-13",
              "nec-14",
              "nec-15"
          ]
      },
      {
          "day": 4,
          "title": "Dwelling Receptacles, Services & Load Calcs",
          "questionIds": [
              "nec-16",
              "nec-17",
              "nec-18",
              "nec-19",
              "nec-20"
          ]
      },
      {
          "day": 5,
          "title": "Wiring Methods, Support & HVAC Disconnects",
          "questionIds": [
              "nec-21",
              "nec-22",
              "nec-23",
              "nec-24",
              "nec-25"
          ]
      },
      {
          "day": 6,
          "title": "HVAC Sizing, Commercial & Lighting",
          "questionIds": [
              "nec-26",
              "nec-27",
              "nec-28",
              "nec-29",
              "nec-30"
          ]
      },
      {
          "day": 7,
          "title": "GFCI & AFCI Locations and Replacements",
          "questionIds": [
              "nec-31",
              "nec-32",
              "nec-33",
              "nec-34",
              "nec-35"
          ]
      },
      {
          "day": 8,
          "title": "Grounding Electrodes & Bonding",
          "questionIds": [
              "nec-36",
              "nec-37",
              "nec-38",
              "nec-39",
              "nec-40"
          ]
      },
      {
          "day": 9,
          "title": "GEC, EGC Upsizing & Separately Derived Systems",
          "questionIds": [
              "nec-41",
              "nec-42",
              "nec-43",
              "nec-44",
              "nec-45"
          ]
      },
      {
          "day": 10,
          "title": "Ampacity, Temperature Correction & Derating",
          "questionIds": [
              "nec-46",
              "nec-47",
              "nec-48",
              "nec-49",
              "nec-50"
          ]
      },
      {
          "day": 11,
          "title": "Box Fill Calculations",
          "questionIds": [
              "nec-51",
              "nec-52",
              "nec-53",
              "nec-54",
              "nec-55"
          ]
      },
      {
          "day": 12,
          "title": "Pull Boxes, Junction Boxes & Conduit Fill",
          "questionIds": [
              "nec-56",
              "nec-57",
              "nec-58",
              "nec-59",
              "nec-60"
          ]
      },
      {
          "day": 13,
          "title": "Voltage Drop & Parallel Conductors",
          "questionIds": [
              "nec-61",
              "nec-62",
              "nec-63",
              "nec-64",
              "nec-65"
          ]
      },
      {
          "day": 14,
          "title": "Dwelling Receptacle & Lighting Placement",
          "questionIds": [
              "nec-66",
              "nec-67",
              "nec-68",
              "nec-69",
              "nec-70"
          ]
      },
      {
          "day": 15,
          "title": "Dwelling Load Calculations",
          "questionIds": [
              "nec-71",
              "nec-72",
              "nec-73",
              "nec-74",
              "nec-75"
          ]
      },
      {
          "day": 16,
          "title": "Optional Dwelling Loads, EV & Standby",
          "questionIds": [
              "nec-76",
              "nec-77",
              "nec-78",
              "nec-79",
              "nec-80"
          ]
      },
      {
          "day": 17,
          "title": "Commercial Lighting & Receptacle Loads",
          "questionIds": [
              "nec-81",
              "nec-82",
              "nec-83",
              "nec-84",
              "nec-85"
          ]
      },
      {
          "day": 18,
          "title": "Services, Disconnects & Surge Protection",
          "questionIds": [
              "nec-86",
              "nec-87",
              "nec-88",
              "nec-89",
              "nec-90"
          ]
      },
      {
          "day": 19,
          "title": "Working Space & Available Fault Current",
          "questionIds": [
              "nec-91",
              "nec-92",
              "nec-93",
              "nec-94",
              "nec-95"
          ]
      },
      {
          "day": 20,
          "title": "Overcurrent Protection & SCCR",
          "questionIds": [
              "nec-96",
              "nec-97",
              "nec-98",
              "nec-99",
              "nec-100"
          ]
      },
      {
          "day": 21,
          "title": "Wiring Methods, Plenums & Support",
          "questionIds": [
              "nec-101",
              "nec-102",
              "nec-103",
              "nec-104",
              "nec-105"
          ]
      },
      {
          "day": 22,
          "title": "Burial Depth, Boxes & Receptacles",
          "questionIds": [
              "nec-106",
              "nec-107",
              "nec-108",
              "nec-109",
              "nec-110"
          ]
      },
      {
          "day": 23,
          "title": "Motor Circuits & Overload Protection",
          "questionIds": [
              "nec-111",
              "nec-112",
              "nec-113",
              "nec-114",
              "nec-115"
          ]
      },
      {
          "day": 24,
          "title": "Motor Short-Circuit & Feeder Protection",
          "questionIds": [
              "nec-116",
              "nec-117",
              "nec-118",
              "nec-119",
              "nec-120"
          ]
      },
      {
          "day": 25,
          "title": "HVAC MCA, MOCP & Disconnects",
          "questionIds": [
              "nec-121",
              "nec-122",
              "nec-123",
              "nec-124",
              "nec-125"
          ]
      },
      {
          "day": 26,
          "title": "Transformer Overcurrent Protection",
          "questionIds": [
              "nec-126",
              "nec-127",
              "nec-128",
              "nec-129",
              "nec-130"
          ]
      },
      {
          "day": 27,
          "title": "Transformer Grounding & Installation",
          "questionIds": [
              "nec-131",
              "nec-132",
              "nec-133",
              "nec-134",
              "nec-135"
          ]
      },
      {
          "day": 28,
          "title": "Hazardous Locations",
          "questionIds": [
              "nec-136",
              "nec-137",
              "nec-138",
              "nec-139",
              "nec-140"
          ]
      },
      {
          "day": 29,
          "title": "Healthcare Facilities",
          "questionIds": [
              "nec-141",
              "nec-142",
              "nec-143",
              "nec-144",
              "nec-145"
          ]
      },
      {
          "day": 30,
          "title": "Swimming Pools & Equipotential Bonding",
          "questionIds": [
              "nec-146",
              "nec-147",
              "nec-148",
              "nec-149",
              "nec-150"
          ]
      },
      {
          "day": 31,
          "title": "Solar PV & Interconnection",
          "questionIds": [
              "nec-151",
              "nec-152",
              "nec-153",
              "nec-154",
              "nec-155"
          ]
      },
      {
          "day": 32,
          "title": "Emergency & Standby Systems",
          "questionIds": [
              "nec-156",
              "nec-157",
              "nec-158",
              "nec-159",
              "nec-160"
          ]
      },
      {
          "day": 33,
          "title": "Commercial Lighting & Controls",
          "questionIds": [
              "nec-161",
              "nec-162",
              "nec-163",
              "nec-164",
              "nec-165"
          ]
      },
      {
          "day": 34,
          "title": "EV Charging, Temporary Power & Elevators",
          "questionIds": [
              "nec-166",
              "nec-167",
              "nec-168",
              "nec-169",
              "nec-170"
          ]
      },
      {
          "day": 35,
          "title": "Florida FBC & Chapter 489 Rules",
          "questionIds": [
              "nec-171",
              "nec-172",
              "nec-173",
              "nec-174",
              "nec-175"
          ]
      },
      {
          "day": 36,
          "title": "Master Electrician Capstone",
          "questionIds": [
              "nec-176",
              "nec-177",
              "nec-178",
              "nec-179",
              "nec-180"
          ]
      },
      {
          "day": 37,
          "title": "Plenums, Kitchen Loads, Switches & Feeder Taps",
          "questionIds": [
              "nec-181",
              "nec-182",
              "nec-183",
              "nec-184",
              "nec-185"
          ]
      },
      {
          "day": 38,
          "title": "Motor Feeders, VFDs & Motor Protection",
          "questionIds": [
              "nec-186",
              "nec-187",
              "nec-188",
              "nec-189",
              "nec-190"
          ]
      },
      {
          "day": 39,
          "title": "Fault Current, Grounding & Florida Engineering Rules",
          "questionIds": [
              "nec-191",
              "nec-192",
              "nec-193",
              "nec-194",
              "nec-195"
          ]
      },
      {
          "day": 40,
          "title": "Final Review: Boxes, Derating, Voltage Drop & Loads",
          "questionIds": [
              "nec-196",
              "nec-197",
              "nec-198",
              "nec-199",
              "nec-200"
          ]
      }
  ];
  window.NEC_DAILY_SCHEDULE.forEach(function (d) { d.questions = byIds(d.questionIds); });
  // Anchor: Tuesday, Dec 29, 2026 is Day 1 of the planned rotation.
  window.NEC_SCHEDULE_ANCHOR = "2026-12-29";
})();
