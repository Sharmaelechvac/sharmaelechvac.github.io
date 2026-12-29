// Sharma Daily NEC Drill — NEC 2023 + FL FBC-R E3408.1 Question Bank (30 verified questions)
// Pure browser global (no bundler required)

window.NEC_DEFAULT_QUESTIONS = [
  {
    "id": "nec-01",
    "topic": "GFCI & AFCI",
    "section": "210.8(F) / FL E3408.1",
    "citation": "NEC 2023 · 210.8(F) & FL FBC-R E3408.1",
    "prompt": "On a new single-family home in Florida, you are wiring a 240V, 30A outdoor HVAC condenser (inverter heat pump). Does it require a GFCI breaker under Florida residential code?",
    "options": [
      "Yes — all outdoor 240V outlets up to 50A always require GFCI in Florida",
      "No — Florida FBC-R Section E3408.1 exempts outdoor residential HVAC equipment from 210.8(F) GFCI requirements",
      "Yes — only if the condenser is within 6 feet of a hose bib",
      "No — 240V circuits are never covered by NEC 210.8"
    ],
    "correctIndex": 1,
    "takeaway": "In Florida one- and two-family dwellings, Florida FBC-R Section E3408.1 (both 8th Ed. and 9th Ed., effective Dec 31, 2026) specifically exempts outdoor HVAC condensers and mini-splits from the NEC 210.8(F) GFCI mandate because inverter-driven compressors cause nuisance tripping.",
    "examTrap": "Base NEC 2023 210.8(F) expands GFCI to outdoor outlets up to 50A (with an exception for listed HVAC equipment until Sept 1, 2026), so techs who skip the Florida amendment waste money on 2-pole GFCI breakers that trip on variable-speed condensers.",
    "walkthrough": [
      "Start with base NEC 2023 210.8(F): it covers outdoor outlets for dwellings rated 50A or less, 150V or less to ground (which includes 120/240V split-phase).",
      "Check the HVAC exception: NEC 2023 added an exception for listed HVAC equipment (originally set through Sept 1, 2026) due to documented incompatibility between Class A GFCIs and variable-frequency/inverter drives.",
      "Apply Florida law: Florida FBC-R Section E3408.1 (both 8th Ed. and 9th Ed., effective Dec 31, 2026) explicitly removes the GFCI requirement for outdoor residential HVAC equipment.",
      "Field rule: Use a standard 2-pole breaker sized to the condenser nameplate MOCP — do not put a GFCI breaker on a residential Florida condenser unless the AHJ or manufacturer specifically requires one."
    ]
  },
  {
    "id": "nec-02",
    "topic": "GFCI & AFCI",
    "section": "210.8(A)(6)",
    "citation": "NEC 2023 · 210.8(A)(6)",
    "prompt": "Under NEC 2023, which 125V receptacles in a dwelling unit kitchen require GFCI protection?",
    "options": [
      "Only receptacles serving the countertop surfaces",
      "Only receptacles within 6 feet of the kitchen sink",
      "All receptacles installed in the kitchen, including the refrigerator and range hood",
      "Only countertop receptacles and the dishwasher"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 2023 removed the words 'where the receptacles are installed to serve the countertop surfaces' from 210.8(A)(6). Every receptacle in a dwelling kitchen — including the refrigerator, microwave, and pantry-adjacent kitchen walls — now requires GFCI.",
    "examTrap": "Many experienced electricians still quote the old NEC 2020 rule ('countertops and within 6 ft of the sink only'). On a 2023 inspection, a non-GFCI refrigerator receptacle behind the fridge will fail.",
    "walkthrough": [
      "Locate dwelling unit GFCI rules in NEC 2023 Article 210.8(A).",
      "Look at item (6) Kitchens: NEC 2023 simplified it to simply 'Kitchens' — no countertop qualifier.",
      "Physics & safety: Kitchens have grounded metal appliances, tile floors, and water everywhere. A fault in a fridge or hood frame can shock someone touching a sink or stainless appliance.",
      "Field rule: Protect every kitchen receptacle with GFCI (typically dual-function AFCI/GFCI breakers at the panel so you don't bury a GFCI reset behind a refrigerator)."
    ]
  },
  {
    "id": "nec-03",
    "topic": "GFCI & AFCI",
    "section": "210.8(D)",
    "citation": "NEC 2023 · 210.8(D)",
    "prompt": "Which of the following dwelling unit appliances requires GFCI protection under NEC 2023 Section 210.8(D) even when hardwired or plugged into a 240V receptacle?",
    "options": [
      "Electric ranges, wall-mounted ovens, and clothes dryers",
      "Only 120V cord-and-plug dishwashers",
      "Central air handlers in an attic",
      "Hardwired ceiling fans"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 2023 210.8(D) expanded GFCI protection to specific appliances rated 150V or less to ground and 60A or less — including electric ranges, wall ovens, cooktops, clothes dryers, dishwashers, and microwaves.",
    "examTrap": "Techs often think 240V dryers and ranges are exempt from GFCI. Under NEC 2023, 120/240V split-phase is only 120V to ground (under the 150V-to-ground threshold), so 2-pole GFCI breakers are required.",
    "walkthrough": [
      "Check the voltage-to-ground threshold in 210.8(D): 150V or less to ground, 60A or less.",
      "A residential 240V circuit has two hot legs, each 120V to ground — so it falls squarely inside 210.8(D).",
      "Review the 2023 appliance list in 210.8(D): ranges, wall-mounted ovens, counter-mounted cooking units, clothes dryers, dishwashers, and microwave ovens are all listed.",
      "Field rule: Bid 2-pole GFCI breakers for electric ranges and dryers on NEC 2023 jobs so you don't eat the material cost at trim-out."
    ]
  },
  {
    "id": "nec-04",
    "topic": "GFCI & AFCI",
    "section": "210.8(B)",
    "citation": "NEC 2023 · 210.8(B)",
    "prompt": "On a commercial tenant improvement (TI) office build-out, a 120V, 20A receptacle is installed 5 feet from a breakroom sink. Does it require GFCI protection?",
    "options": [
      "No — 210.8(B) only applies to commercial kitchens with cooking equipment",
      "Yes — all receptacles within 6 feet of the top inside edge of a sink bowl require GFCI",
      "Only if the receptacle is mounted below the countertop",
      "No — breakrooms are exempt from commercial GFCI rules"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 2023 210.8(B)(5), any single-phase receptacle (up to 50A, 150V or less to ground) installed within 6 feet of the top inside edge of a sink bowl in a commercial building requires GFCI protection.",
    "examTrap": "Do not measure straight through a wall, but DO measure the shortest path a cord can follow around corners or through an open doorway. Also remember: NEC 2023 measures from the top inside edge of the bowl, not the faucet.",
    "walkthrough": [
      "Commercial (other-than-dwelling) GFCI requirements live in NEC 2023 210.8(B).",
      "Item (5) covers sinks — any receptacle within 6 feet of the top inside edge of the sink bowl.",
      "Because 5 feet is inside the 6-foot radius, GFCI protection is mandatory regardless of whether the room is called a breakroom, lab, or office.",
      "Field rule: Use a GFCI receptacle or GFCI breaker and test with a plug-in GFCI tester before calling inspection."
    ]
  },
  {
    "id": "nec-05",
    "topic": "GFCI & AFCI",
    "section": "210.12(B)",
    "citation": "NEC 2023 · 210.12(B)",
    "prompt": "Which of these dwelling unit rooms does NOT require AFCI protection on its 120V, 15A or 20A branch circuits under NEC 2023 210.12(B)?",
    "options": [
      "Kitchens and laundry areas",
      "Bedrooms, hallways, and closets",
      "Bathrooms and garages",
      "Living rooms and dining rooms"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 2023 210.12(B) requires AFCI in almost every living area (bedrooms, living/dining, kitchens, laundry, hallways, closets), but bathrooms, garages, and outdoor outlets are NOT on the AFCI list — they require GFCI instead.",
    "examTrap": "People frequently waste dual-function AFCI/GFCI breakers on garage and bathroom circuits when a standard GFCI breaker or GFCI receptacle is all code requires.",
    "walkthrough": [
      "Think about what AFCI prevents: hidden fire-starting arcs from damaged cords, pinched wires behind furniture, or loose terminations in living spaces.",
      "Read the 210.12(B) room list: kitchens, family rooms, dining, living, parlors, libraries, dens, bedrooms, sunrooms, rec rooms, closets, hallways, laundry areas.",
      "Check what is missing from that list: bathrooms, garages, attics, and outdoor receptacles.",
      "Field rule: Put GFCI on bathrooms/garages/outdoors, AFCI on bedrooms/living/hallways, and Dual-Function (AFCI+GFCI) on kitchens and laundry.\nNEC only requires GFCI in bathrooms/garages, though Sharma house specs may use a 20A DF breaker on bath receptacles — always know Code minimum vs. company spec."
    ]
  },
  {
    "id": "nec-06",
    "topic": "Grounding & Bonding",
    "section": "250.53(A)(2)",
    "citation": "NEC 2023 · 250.53(A)(2) & (A)(3)",
    "prompt": "You drive one 8-foot copper ground rod for a new 200A residential service in sandy Florida soil and do not perform a fall-of-potential ground resistance test. What does NEC 2023 require?",
    "options": [
      "One 8-foot ground rod is always enough for a 200A service",
      "Drive a second ground rod spaced at least 6 feet away from the first rod",
      "Drive a second ground rod spaced 2 feet away so they share one clamp",
      "Bond to the PVC water main instead of driving a second rod"
    ],
    "correctIndex": 1,
    "takeaway": "Unless you prove a single ground rod has 25 ohms or less resistance to earth (rare in sandy Florida soil), NEC 250.53(A)(2) requires a supplemental electrode — and 250.53(A)(3) requires the two rods to be at least 6 feet apart.",
    "examTrap": "Driving two rods 3 or 4 feet apart fails inspection! When rods are too close, their spheres of influence overlap and you don't get the resistance drop.",
    "walkthrough": [
      "Check 250.53(A)(2): a single rod, pipe, or plate electrode must be supplemented by an additional electrode unless tested at 25 ohms or less.",
      "Because Florida sand is dry and high-resistance, inspectors always expect two rods (or a Ufer / concrete-encased electrode).",
      "Check spacing in 250.53(A)(3): supplemental rods must be installed not less than 6 feet apart.",
      "Field rule: Drive two 8-foot rods at least 6 feet apart with continuous #6 AWG copper GEC and listed acorn clamps."
    ]
  },
  {
    "id": "nec-07",
    "topic": "Grounding & Bonding",
    "section": "250.66(A)",
    "citation": "NEC 2023 · 250.66(A)",
    "prompt": "You are installing a 200A residential service with 4/0 AWG aluminum service-entrance conductors. What is the minimum copper Grounding Electrode Conductor (GEC) size required when it is the SOLE connection to two 8-foot ground rods?",
    "options": [
      "#8 AWG copper",
      "#6 AWG copper",
      "#4 AWG copper",
      "#2 AWG copper"
    ],
    "correctIndex": 1,
    "takeaway": "Although Table 250.66 calls for #4 AWG copper for 4/0 Al service conductors, Section 250.66(A) caps the GEC at #6 AWG copper when that portion of the conductor is the sole connection to ground rod, pipe, or plate electrodes.",
    "examTrap": "If the GEC also connects to a metal water pipe or building steel, the #6 cap does NOT apply to that section — you must use Table 250.66 (#4 AWG Cu for 4/0 Al). For a concrete-encased (Ufer) electrode, the cap is #4 AWG copper per 250.66(B).",
    "walkthrough": [
      "Look up 4/0 AWG aluminum in Table 250.66: the base table says #4 AWG copper.",
      "Check the special electrode rules in 250.66(A) for rod, pipe, and plate electrodes.",
      "250.66(A) states the portion of the GEC that is the sole connection to a rod electrode is not required to be larger than #6 AWG copper (because the earth's high resistance limits current into a rod — per NEC 250.4(A)(5), earth is for lightning/surge stabilization, never an effective ground-fault current path).",
      "Field rule: #6 AWG copper to ground rods; #4 AWG copper to a Ufer (concrete-encased electrode) on a 200A service."
    ]
  },
  {
    "id": "nec-08",
    "topic": "Grounding & Bonding",
    "section": "250.122",
    "citation": "NEC 2023 · Table 250.122",
    "prompt": "You are pulling a 60A feeder in PVC conduit to a detached garage subpanel (standard unadjusted conductors). What is the minimum size copper Equipment Grounding Conductor (EGC) required?",
    "options": [
      "#12 AWG copper",
      "#10 AWG copper",
      "#8 AWG copper",
      "#6 AWG copper"
    ],
    "correctIndex": 1,
    "takeaway": "Per Table 250.122, an Equipment Grounding Conductor is sized by the overcurrent device rating ahead of the circuit. For 30A, 40A, 50A, and 60A breakers, the minimum copper EGC is #10 AWG.",
    "examTrap": "Do not confuse Table 250.66 (service GEC, sized by conductor size) with Table 250.122 (branch/feeder EGC, sized by breaker size). Also remember: if you upsize the hots for voltage drop, 250.122(B) requires upsizing the EGC proportionally.",
    "walkthrough": [
      "Identify the conductor type: this is a feeder EGC (not a service GEC), so use Table 250.122.",
      "Find the breaker rating in Table 250.122: 60A.",
      "Read the copper column for 60A: #10 AWG copper (100A jumps to #8 Cu; 200A jumps to #6 Cu).",
      "Physics check: #10 Cu can safely carry the short-duration fault current needed to trip a 60A breaker instantaneously."
    ]
  },
  {
    "id": "nec-09",
    "topic": "Grounding & Bonding",
    "section": "250.24 / 250.32",
    "citation": "NEC 2023 · 250.24(A)(5) & 250.32(B)",
    "prompt": "When wiring an interior 100A subpanel fed from an exterior 200A main disconnect, how must the neutral (grounded) bar and equipment ground bar be configured inside the subpanel?",
    "options": [
      "Bond them together using the green bonding screw so fault current returns faster",
      "Keep the neutral bar isolated from the enclosure and land grounds on a separate bonded ground bar",
      "Land both neutrals and grounds on the same bar as long as it is inside the same house",
      "Leave the ground bar unconnected if there is a ground rod at the main panel"
    ],
    "correctIndex": 1,
    "takeaway": "Neutral and ground may ONLY be bonded at the first service disconnecting means. In every downstream subpanel, the green bonding screw must be removed, neutrals must stay on an insulated bar, and grounds must land on a separate bar bonded to the can.",
    "examTrap": "Leaving the green bonding screw in a subpanel creates parallel neutral return paths over metal conduit, water pipes, and equipment frames — putting live current on metal parts people touch.",
    "walkthrough": [
      "Find where the service disconnect is: it's outside at the 200A main disconnect, so the main bonding jumper lives THERE.",
      "Because the interior 100A panel is downstream of the service disconnect, it is a feeder-supplied subpanel.",
      "Per 250.24(A)(5), a grounded (neutral) conductor shall NOT be connected to normally non-current-carrying metal parts on the load side of the service disconnect.",
      "Field rule: Pull 4 wires (2 hots, 1 neutral, 1 EGC), toss the green bonding screw, isolate the neutral bar, and install a bonded ground bar."
    ]
  },
  {
    "id": "nec-10",
    "topic": "Conductors & Box Fill",
    "section": "240.4(D)",
    "citation": "NEC 2023 · 240.4(D)",
    "prompt": "Table 310.16 lists #12 AWG THHN copper at 25A (75°C) and 30A (90°C). For a general-purpose receptacle branch circuit, what is the maximum breaker size allowed on #12 AWG copper?",
    "options": [
      "15A",
      "20A",
      "25A",
      "30A"
    ],
    "correctIndex": 1,
    "takeaway": "Under the Small Conductor Rule in NEC 240.4(D), maximum overcurrent protection for general circuits is strictly capped at 15A for #14 Cu, 20A for #12 Cu, and 30A for #10 Cu — regardless of the higher 75°C/90°C ampacity in Table 310.16.",
    "examTrap": "Why does Table 310.16 even list 25A/30A for #12 Cu? You can use those higher numbers as your starting point for temperature/bundling derating (310.15) or for specific motor/HVAC circuits under Art. 430/440 — never for general branch circuits.",
    "walkthrough": [
      "Check 240.4(D) 'Small Conductors': it overrides Table 310.16 for #14, #12, and #10 copper on general circuits.",
      "Memorize the 3 hard caps: #14 Cu = 15A max, #12 Cu = 20A max, #10 Cu = 30A max.",
      "Safety reason: Small conductors heat up fast under overload and are easily damaged by over-tightened terminals or nicks, so the NEC builds in a thermal safety margin.",
      "Field rule: General #12 Cu branch circuit = 20A breaker max, every time."
    ]
  },
  {
    "id": "nec-11",
    "topic": "Conductors & Box Fill",
    "section": "334.80 / 310.16",
    "citation": "NEC 2023 · 334.80 & Table 310.16",
    "prompt": "You are wiring a 60A EV charger or subpanel using #6 AWG copper NM-B (Romex). What is the maximum allowable ampacity of #6 AWG copper NM-B under NEC 2023?",
    "options": [
      "50A",
      "55A",
      "65A",
      "75A"
    ],
    "correctIndex": 1,
    "takeaway": "Per NEC 334.80, the final ampacity of NM-B cable can never exceed the 60°C column of Table 310.16. For #6 AWG copper in the 60°C column, the ampacity is 55A — so #6 NM-B cannot carry a continuous 48A (60A-rated) EV charger!",
    "examTrap": "Because NM-B has 90°C-rated internal insulation, techs mistakenly read the 75°C column (65A) and put #6 NM-B on a 60A EV charger. For a 60A continuous EV charger (48A load), you need #6 THHN in conduit (65A @ 75°C) or #4 NM-B (70A @ 60°C).",
    "walkthrough": [
      "Check Article 334.80 for NM-B cable ampacity rules.",
      "334.80 says you may use the 90°C column ONLY for derating calculations, but the final ampacity shall NOT exceed the 60°C temperature rating.",
      "Read Table 310.16 for #6 AWG copper in the 60°C column: 55 amps.",
      "Field rule: #6 NM-B = 55A max (good for a 50A range/receptacle or a 60A non-continuous feeder using 240.4(B) next-size-up, but NEVER for a 48A continuous EV charger that needs 60A minimum)."
    ]
  },
  {
    "id": "nec-12",
    "topic": "Conductors & Box Fill",
    "section": "314.16(B)",
    "citation": "NEC 2023 · 314.16(B) & Table 314.16(B)(1)",
    "prompt": "A single-gang box with built-in internal cable clamps contains two 12/2 NM-B cables (in and out) and one duplex receptacle. What is the minimum box volume required?",
    "options": [
      "13.5 cubic inches (6 conductor equivalents)",
      "15.75 cubic inches (7 conductor equivalents)",
      "18.0 cubic inches (8 conductor equivalents)",
      "20.25 cubic inches (9 conductor equivalents)"
    ],
    "correctIndex": 2,
    "takeaway": "Count each #12 volume allowance (2.25 cu in): 4 insulated conductors (4) + both grounds combined (1) + 1 duplex receptacle yoke (2) + internal clamps (1) = 8 × 2.25 = 18.0 cubic inches minimum.",
    "examTrap": "The two most common mistakes are counting the receptacle yoke as 1 instead of 2, or forgetting to count internal cable clamps as 1. (Note: up to 4 EGCs count as 1 total; each EGC beyond 4 adds 1/4 allowance.)",
    "walkthrough": [
      "Insulated current-carrying conductors: two 12/2 cables have 2 hots + 2 neutrals = 4 allowances.",
      "Equipment grounding conductors: two #12 bare grounds (up to 4 total) = 1 allowance.",
      "Device yoke/strap: one duplex receptacle = 2 allowances (based on the largest wire attached, #12).",
      "Internal cable clamps: all clamps combined = 1 allowance. Total = 4 + 1 + 2 + 1 = 8 × 2.25 cu in (#12 AWG) = 18.0 cu in."
    ]
  },
  {
    "id": "nec-13",
    "topic": "Conductors & Box Fill",
    "section": "310.15(C)(1)",
    "citation": "NEC 2023 · Table 310.15(C)(1)",
    "prompt": "You pull 6 current-carrying #12 AWG THHN copper conductors (three 2-wire circuits) inside a 40-foot run of 3/4-inch EMT. What ampacity adjustment factor must you apply?",
    "options": [
      "No adjustment is needed up to 6 conductors",
      "80% of the 90°C ampacity (30A × 0.80 = 24A, still good for 20A)",
      "70% of the 60°C ampacity (20A × 0.70 = 14A)",
      "50% of the 75°C ampacity"
    ],
    "correctIndex": 1,
    "takeaway": "For 4 to 6 current-carrying conductors in a raceway longer than 24 inches, Table 310.15(C)(1) requires an 80% adjustment factor. Because THHN is 90°C rated (30A), 30A × 80% = 24A — which easily supports a 20A breaker.",
    "examTrap": "Don't start derating THHN from 20A! You start from the 90°C column (30A) for adjustment, then make sure the final result still respects 240.4(D) (20A max for #12 Cu) and 110.14(C) terminal ratings.",
    "walkthrough": [
      "Count current-carrying conductors: 3 hots + 3 neutrals (separate 2-wire circuits) = 6 current-carrying conductors (grounds don't count).",
      "Look up 4–6 conductors in Table 310.15(C)(1): adjustment factor is 80%.",
      "Start from the 90°C column of Table 310.16 for #12 THHN copper: 30A.",
      "Multiply: 30A × 0.80 = 24A. Since 24A exceeds the 20A max breaker allowed by 240.4(D), #12 THHN is completely code-compliant."
    ]
  },
  {
    "id": "nec-14",
    "topic": "Branch Circuits",
    "section": "210.11(C)(1)",
    "citation": "NEC 2023 · 210.11(C)(1) & 210.52(B)",
    "prompt": "What is the minimum number and rating of Small-Appliance Branch Circuits (SABCs) required for a dwelling unit kitchen, and may they also feed the kitchen recessed lights?",
    "options": [
      "One 20A circuit; yes, it may also feed the kitchen lights",
      "Two 15A circuits; no lighting allowed",
      "Two 20A circuits; no lighting outlets allowed on them",
      "Two 20A circuits; up to 4 LED recessed lights may share one circuit"
    ],
    "correctIndex": 2,
    "takeaway": "Every dwelling kitchen requires at least TWO 20A small-appliance branch circuits (210.11(C)(1)), and per 210.52(B)(2) they shall have NO other outlets — meaning zero lighting, zero exhaust fans, and zero living room plugs.",
    "examTrap": "A common rough-in mistake is jumping power from a kitchen countertop box up to the under-cabinet lights or kitchen cans. Inspectors will make you re-pull a dedicated lighting circuit.",
    "walkthrough": [
      "Check 210.11(C)(1): at least two 20A small-appliance branch circuits are required for dwelling kitchens/dining/pantry receptacles.",
      "Check 210.52(B)(2): 'The two or more small-appliance branch circuits shall have no other outlets.'",
      "Safety reason: High-draw appliances (toaster, air fryer, coffee maker, microwave) already push 20A circuits to their limit — tripping the circuit shouldn't plunge the kitchen into darkness.",
      "Field rule: Keep kitchen lighting on its own 15A or 20A lighting circuit, completely separate from the two 20A SABC circuits."
    ]
  },
  {
    "id": "nec-15",
    "topic": "Branch Circuits",
    "section": "210.11(C)(3)",
    "citation": "NEC 2023 · 210.11(C)(3)",
    "prompt": "You are wiring a single master bathroom on a dedicated 20A branch circuit. Under NEC 2023 210.11(C)(3), can that same 20A circuit also supply the vanity light and exhaust fan inside that same bathroom?",
    "options": [
      "No — bathroom receptacles can never share a circuit with lights or fans",
      "Yes — as long as the 20A circuit supplies ONLY that single bathroom and no other rooms",
      "Yes — and it can also feed the hallway receptacle outside the door",
      "Only if the vanity light is LED and draws less than 1 amp"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 210.11(C)(3) gives you two legal options: (1) one 20A circuit feeding receptacles across multiple bathrooms (with NO lights/fans), OR (2) one 20A circuit dedicated to a SINGLE bathroom that feeds its receptacles, lights, and exhaust fan.",
    "examTrap": "If you tie two bathrooms' receptacles together on one 20A circuit, you CANNOT put lights or fans on that circuit. The exception ONLY applies when the circuit serves a single bathroom.",
    "walkthrough": [
      "Read the base rule of 210.11(C)(3): at least one 20A circuit must supply bathroom receptacle(s) with no other outlets.",
      "Read the Exception right below it: where the 20A circuit supplies a SINGLE bathroom, outlets for other equipment within that same bathroom are permitted (subject to 210.23 load limits).",
      "Check if any other room is on it: none — just that one master bath.",
      "Field rule: Best practice is still a dedicated 20A receptacle circuit if there's a high-wattage heater/fan, but lighting + standard exhaust fan in a single bath is 100% code-legal."
    ]
  },
  {
    "id": "nec-16",
    "topic": "Branch Circuits",
    "section": "210.52(A)(1)",
    "citation": "NEC 2023 · 210.52(A)(1) & (A)(2)",
    "prompt": "In a residential bedroom, what is the maximum horizontal distance from any point along a wall space to a receptacle outlet, and what minimum wall width requires a receptacle?",
    "options": [
      "No point more than 6 feet from a receptacle; any wall space 2 feet or wider requires one",
      "No point more than 8 feet from a receptacle; any wall space 3 feet or wider requires one",
      "No point more than 12 feet from a receptacle; any wall space 4 feet or wider requires one",
      "No point more than 4 feet from a receptacle; any wall space 1 foot or wider requires one"
    ],
    "correctIndex": 0,
    "takeaway": "Per 210.52(A)(1), no point along the floor line of any wall space may be more than 6 feet from a receptacle (meaning max 12 feet between receptacles), and any unbroken wall space 2 feet or wider requires at least one receptacle.",
    "examTrap": "Electricians call it the '12-foot rule' and forget the start of the wall: the first receptacle must be within 6 feet of a doorway or fireplace edge — NOT 12 feet!",
    "walkthrough": [
      "Picture a standard lamp or TV cord: most cords are 6 feet long.",
      "NEC 210.52(A)(1) prevents homeowners from running extension cords under rugs by requiring a receptacle within 6 feet of any spot along the wall.",
      "That means max 6 feet from a door/opening, and max 12 feet between two receptacles on a long wall.",
      "Check 210.52(A)(2): any isolated wall section 2 feet or wider (like between a closet door and bedroom door) must have its own receptacle."
    ]
  },
  {
    "id": "nec-17",
    "topic": "Branch Circuits",
    "section": "210.52(G)(1)",
    "citation": "NEC 2023 · 210.11(C)(4) & 210.52(G)(1)",
    "prompt": "On a new 2-car attached residential garage, what is the minimum receptacle and branch-circuit setup required by NEC 2023?",
    "options": [
      "One 15A circuit with one GFCI receptacle anywhere in the garage",
      "At least one 20A branch circuit with at least one GFCI-protected receptacle in each vehicle bay (max 5.5 ft high)",
      "One 20A circuit shared with the laundry room receptacles",
      "Two separate 20A circuits, one for each car bay"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 210.11(C)(4) requires at least one dedicated 20A branch circuit for garage receptacles (no indoor outlets from other rooms), and 210.52(G)(1) requires at least one receptacle in each vehicle bay, mounted no higher than 5.5 feet above the floor.",
    "examTrap": "Ceiling-mounted garage door opener receptacles do NOT count toward the vehicle-bay requirement because they are above 5.5 feet! Also, you may feed readily accessible outdoor receptacles from the garage 20A circuit, but never indoor rooms.",
    "walkthrough": [
      "Check 210.11(C)(4): minimum one 20A branch circuit for garage receptacle outlets (may also supply readily accessible outdoor receptacles).",
      "Check 210.52(G)(1): at least one receptacle in each vehicle bay (so a 2-car garage needs at least 2 bay receptacles, or 1 placed cleanly serving each bay if permitted — best practice is 2 distinct boxes).",
      "Check mounting height: not more than 5.5 feet above the floor.",
      "Check protection: 100% GFCI protected per 210.8(A)(2)."
    ]
  },
  {
    "id": "nec-18",
    "topic": "Services & Working Space",
    "section": "230.85",
    "citation": "NEC 2023 · 230.85",
    "prompt": "On a new single-family home where the main breaker panel is inside the garage, what does NEC 2023 Section 230.85 require on the exterior of the house?",
    "options": [
      "Nothing — the garage panel is already accessible",
      "A readily accessible outdoor Emergency Disconnect, clearly labeled per 230.85",
      "Only a meter socket with a removable utility lock",
      "A shunt-trip pushbutton inside the front entryway"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 2023 230.85 requires a readily accessible outdoor Emergency Disconnect for all one- and two-family dwellings so firefighters can safely shut off power before entering a burning structure.",
    "examTrap": "Forgetting the exact required permanent label ('EMERGENCY DISCONNECT, SERVICE DISCONNECT' or 'EMERGENCY DISCONNECT, NOT SERVICE EQUIPMENT' in at least 1/2-inch letters) is an instant inspection failure.",
    "walkthrough": [
      "Why this rule exists: Firefighters need a guaranteed way to kill power from outside without pulling a live utility meter.",
      "NEC 230.85 mandates an outdoor, readily accessible emergency disconnect for 1- and 2-family dwellings.",
      "In Florida residential construction, a 200A meter-main combo on the exterior wall satisfies 230.85 cleanly and makes the indoor garage panel a 4-wire subpanel.",
      "Field rule: Always verify the permanent exterior marking label matches 230.85(E) before calling final."
    ]
  },
  {
    "id": "nec-19",
    "topic": "Services & Working Space",
    "section": "110.26(A)",
    "citation": "NEC 2023 · 110.26(A)(1)–(A)(3)",
    "prompt": "You are laying out a 120/240V residential or commercial panelboard. What is the minimum clear working space required in front of the panel?",
    "options": [
      "24 inches deep × 24 inches wide × 6 feet high",
      "30 inches deep × 36 inches wide × 6 feet high",
      "36 inches deep × 30 inches wide (or panel width) × 6.5 feet high",
      "48 inches deep × 36 inches wide × 7 feet high"
    ],
    "correctIndex": 2,
    "takeaway": "For 0–150V to ground panels (120/240V and 120/208V), NEC 110.26(A) requires a clear box of 36 inches deep in front, 30 inches wide (or width of equipment), and 6.5 feet high — with doors opening at least 90 degrees.",
    "examTrap": "The #1 jobsite mix-up is flipping depth and width: it is 36 inches DEEP (3 feet out from the panel) and 30 inches WIDE (left-to-right). Never let a plumber set a water heater or mop sink inside that 30×36 footprint!",
    "walkthrough": [
      "Depth (Table 110.26(A)(1)): 0–150V to ground is always 3 feet (36 inches) minimum.",
      "Width (110.26(A)(2)): 30 inches minimum, or the width of the equipment, whichever is greater (does not have to be centered on the panel).",
      "Height (110.26(A)(3)): 6.5 feet minimum (or height of the equipment).",
      "Field rule: Tape out a 30\" wide × 36\" deep box on the floor at rough-in so framers, plumbers, and HVAC techs stay out of your panel space."
    ]
  },
  {
    "id": "nec-20",
    "topic": "Services & Working Space",
    "section": "220.82(C)",
    "citation": "NEC 2023 · 220.82(C)",
    "prompt": "When performing a Dwelling Unit Optional Load Calculation (220.82) for a home with both a 5 kW central A/C condenser and a 10 kW electric heat strip, how do you include those two loads?",
    "options": [
      "Add both 100% of the A/C and 100% of the heat strip together",
      "Include only the LARGEST of the heating or A/C loads (non-coincident loads)",
      "Take 40% of the combined total of both",
      "Ignore the A/C and only count 65% of the heat strip"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 220.82(C), heating and air conditioning are non-coincident loads — a house doesn't run full A/C and full electric heat at the same time — so you only include the LARGER of the two (e.g., 100% of A/C vs 65% of central electric heat).",
    "examTrap": "Adding both A/C and electric heat together inflates the service calculation and can needlessly push a 200A house into a costly 320A/400A service upgrade. (Exception for heat pumps: where the compressor and heat strips can run together, 220.82(C)(4) counts 100% of the compressor + 65% of supplemental heat.)",
    "walkthrough": [
      "Open NEC 220.82(C) Heating and Air-Conditioning Load.",
      "Compare the six options (100% of A/C, vs 65% of central electric space heating, etc.).",
      "For a 5 kW A/C (100% = 5,000 VA) vs 10 kW central electric heat (65% = 6,500 VA), you only use the larger number (6,500 VA).",
      "Field rule: Never double-count A/C and heat strips in a dwelling load calc."
    ]
  },
  {
    "id": "nec-21",
    "topic": "Wiring Methods & Support",
    "section": "334.30",
    "citation": "NEC 2023 · 334.30",
    "prompt": "When stapling NM-B (Romex) cable along wood framing on a residential rough-in, what are the maximum distances allowed from a box with internal clamps and between staples along a run?",
    "options": [
      "Within 6 inches of the box and every 3 feet along the run",
      "Within 12 inches of the box and every 4.5 feet (54 inches) along the run",
      "Within 18 inches of the box and every 6 feet along the run",
      "Within 24 inches of the box and every 4.5 feet along the run"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 334.30 requires NM-B cable to be secured within 12 inches of every cabinet, box, or fitting, and at intervals not exceeding 4.5 feet (54 inches) along the framing.",
    "examTrap": "Watch out for single-gang plastic boxes WITHOUT built-in cable clamps (314.17(B)(3) Exception): those require a staple within 8 inches of the box measured along the sheath, not 12 inches!",
    "walkthrough": [
      "Check Article 334.30 for NM cable securing and supporting.",
      "Standard rule: within 12 inches of a box/enclosure (8 inches if a single-gang nonmetallic box has no cable clamp).",
      "Max spacing along studs/joists: 4.5 feet (54 inches).",
      "Field rule: Keep staples flat, never crush the outer jacket, and make sure the cable is centered in the stud (at least 1-1/4\" from the face)."
    ]
  },
  {
    "id": "nec-22",
    "topic": "Wiring Methods & Support",
    "section": "358.30(A)",
    "citation": "NEC 2023 · 358.30(A)",
    "prompt": "On a commercial TI build-out running 3/4-inch EMT overhead, what is the maximum distance allowed for the first strap from a junction box and the maximum spacing between straps along a straight run?",
    "options": [
      "Within 1 foot of the box and every 6 feet along the run",
      "Within 3 feet of the box and every 10 feet along the run",
      "Within 5 feet of the box and every 10 feet along the run",
      "Within 3 feet of the box and every 8 feet along the run"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 358.30(A) requires EMT to be securely fastened within 3 feet of every outlet box, junction box, cabinet, or fitting, and at intervals not exceeding 10 feet along the run.",
    "examTrap": "The 5-foot exception in 358.30(A) Exception 1 ONLY applies where structural members do not readily permit fastening within 3 feet — don't treat 5 feet as your normal spacing!",
    "walkthrough": [
      "Look up Article 358 (EMT), Section 358.30(A) Securing and Supporting.",
      "Near boxes/fittings: within 3 feet.",
      "Along straight runs: every 10 feet maximum (which matches one full 10-foot stick of EMT).",
      "Field rule: Put a strap within 3 feet of every box and at least one strap per 10-foot stick so the conduit stays rigid during wire pulls."
    ]
  },
  {
    "id": "nec-23",
    "topic": "Wiring Methods & Support",
    "section": "300.4(A)(1)",
    "citation": "NEC 2023 · 300.4(A)(1)",
    "prompt": "You bore a hole through a wood wall stud for NM-B cable, and the edge of the hole ends up 7/8 inch from the front face of the stud. What must you install to pass rough-in inspection?",
    "options": [
      "Nothing — 3/4 inch clearance is enough for drywall screws",
      "A 1/16-inch thick steel nail plate (protection plate) covering the area of the wiring",
      "Wrap the cable in two layers of electrical tape",
      "Switch from NM-B to MC cable without a plate"
    ],
    "correctIndex": 1,
    "takeaway": "Per NEC 300.4(A)(1), whenever the edge of a bored hole in wood framing is less than 1-1/4 inches from the nearest edge of the wood member, you must install a steel protection plate at least 1/16 inch thick.",
    "examTrap": "A standard 1-1/4 inch drywall screw penetrates 3/4 inch into the stud behind 1/2-inch drywall. Without a 1-1/4 inch setback (or a nail plate), drywallers and trim carpenters will drive screws straight into your wire.",
    "walkthrough": [
      "Check the setback rule in 300.4(A)(1): minimum 1-1/4 inches from the nearest edge of the stud to the edge of the bored hole.",
      "Compare 7/8 inch against 1-1/4 inches: 7/8 inch is too close to the face.",
      "Required fix: Install a listed steel nail plate (minimum 1/16 inch thick) over the stud face where the cable passes.",
      "Field rule: Always keep a pouch of nail plates on your belt during rough-in — especially on 2×4 plumbing walls and top/bottom plates."
    ]
  },
  {
    "id": "nec-24",
    "topic": "Wiring Methods & Support",
    "section": "300.5",
    "citation": "NEC 2023 · Table 300.5",
    "prompt": "You are trenching a 240V, 60A feeder in Schedule 40 PVC conduit across a residential backyard (not under a driveway or street) to a detached garage. What is the minimum burial cover depth required?",
    "options": [
      "12 inches",
      "18 inches",
      "24 inches",
      "6 inches"
    ],
    "correctIndex": 1,
    "takeaway": "Per Table 300.5 (Column 3: Nonmetallic Raceways), Schedule 40/80 PVC conduit in a general yard location requires a minimum of 18 inches of cover measured from the TOP of the conduit to finished grade.",
    "examTrap": "Two classic traps: (1) measuring to the bottom of the trench instead of the TOP of the pipe, and (2) confusing PVC (18\") with direct-buried UF-B cable (24\") or a 120V/20A GFCI-protected residential branch circuit (12\").",
    "walkthrough": [
      "Identify the wiring method: Schedule 40 PVC is a rigid nonmetallic raceway (Table 300.5, Column 3).",
      "Identify the location: general residential yard (Row 1 — 'All locations not specified below').",
      "Read the intersection: 18 inches minimum cover.",
      "Field rule: Dig the trench ~20–22 inches deep so that after laying 1-1/4\" or 1-1/2\" PVC, you still have a clean 18+ inches of cover above the top of the pipe."
    ]
  },
  {
    "id": "nec-25",
    "topic": "Motors & HVAC",
    "section": "440.14",
    "citation": "NEC 2023 · 440.14 & Art. 100",
    "prompt": "Where must the disconnecting means for an outdoor residential or commercial HVAC condensing unit be located?",
    "options": [
      "Inside the main electrical panel up to 100 feet away",
      "Within sight from (visible and not more than 50 feet away) and readily accessible from the unit, not blocking the nameplate or access panels",
      "Mounted directly on the removable service access panel of the condenser",
      "At least 10 feet away from the condenser in a locked cabinet"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 440.14 requires the HVAC disconnect to be within sight from the equipment (visible and ≤ 50 ft per Art. 100) and readily accessible — and NEVER mounted on removable access panels or covering the equipment nameplate.",
    "examTrap": "Mounting a whip disconnect on the condenser's removable service door or in front of the nameplate is an automatic red tag. Also remember: 110.26 working clearance still applies in front of the disconnect!",
    "walkthrough": [
      "Read 440.14: the disconnecting means shall be located 'within sight from' and 'readily accessible from' the A/C equipment.",
      "Check Article 100 definition of 'In Sight From': visible AND not more than 50 feet distant.",
      "Check 440.14 restrictions: it may be installed on or within the equipment, EXCEPT never on panels designed to allow access or where it obscures the nameplate.",
      "Field rule: Mount the pull-out or breaker disconnect on the exterior wall beside the condenser with clear 36\" front working space."
    ]
  },
  {
    "id": "nec-26",
    "topic": "Motors & HVAC",
    "section": "440.22",
    "citation": "NEC 2023 · 440.22",
    "prompt": "A residential A/C condenser nameplate lists MCA (Minimum Circuit Ampacity) = 23.4A and MOCP (Max Breaker / Fuse) = 40A. Can you legally wire it with #10 AWG copper (30A) on a 40A 2-pole breaker?",
    "options": [
      "No — 240.4(D) forbids putting #10 AWG copper on anything larger than a 30A breaker",
      "Yes — Article 440 allows sizing the wire to MCA (#10 Cu = 30A ≥ 23.4A) and the breaker up to the nameplate MOCP (40A)",
      "No — you must pull #8 AWG copper whenever you use a 40A breaker",
      "Yes — only if you use a 40A fused disconnect instead of a breaker"
    ],
    "correctIndex": 1,
    "takeaway": "Yes! HVAC compressors have built-in thermal overload protection, so NEC 440.22 and 240.4(G) allow sizing the wire to the nameplate MCA (#10 Cu covers 23.4A) while sizing the breaker up to the nameplate MOCP (40A) to handle compressor startup inrush.",
    "examTrap": "Many electricians mistakenly apply the 240.4(D) small-conductor cap to A/C units and either waste money pulling #8 Cu or install a 30A breaker that nuisance-trips on hot Florida afternoons.",
    "walkthrough": [
      "Check 240.4(G): Air-conditioning and refrigerating equipment circuits follow Article 440, which overrides the general 240.4(D) small-conductor limit.",
      "Size the conductors from the nameplate MCA (23.4A): #10 AWG copper is rated 30A (even at 60°C), which easily satisfies 23.4A.",
      "Size the overcurrent device from the nameplate MOCP (40A max): a 40A 2-pole breaker is code-compliant and handles locked-rotor startup current.",
      "Safety physics: The breaker provides short-circuit/ground-fault protection, while the unit's internal overload protects the #10 wire from sustained overloads."
    ]
  },
  {
    "id": "nec-27",
    "topic": "Motors & HVAC",
    "section": "440.32",
    "citation": "NEC 2023 · 440.32",
    "prompt": "When sizing branch-circuit conductors for a single hermetic refrigerant motor-compressor without a listed MCA on the nameplate, what multiplier of the rated-load current (RLA) does NEC 440.32 require?",
    "options": [
      "100% of the rated-load current",
      "115% of the rated-load current",
      "125% of the rated-load current",
      "175% of the rated-load current"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 440.32 requires branch-circuit conductors supplying a single motor-compressor to have an ampacity of at least 125% of the rated-load current (RLA) or branch-circuit selection current, whichever is greater.",
    "examTrap": "Don't mix up conductor sizing (125% per 440.32) with breaker sizing (175% to 225% per 440.22). Conductors = 125%; overcurrent device = 175% (up to 225% if needed to start).",
    "walkthrough": [
      "Locate single motor-compressor conductor sizing in NEC 440.32.",
      "Apply the 125% rule: Minimum conductor ampacity = 1.25 × RLA (or BCSC).",
      "Example: A 20A RLA compressor requires conductors rated at least 20A × 1.25 = 25A (#10 AWG copper).",
      "Note: On modern listed units, the manufacturer already does this 125% math (plus fan motors) and prints it as MCA on the nameplate."
    ]
  },
  {
    "id": "nec-28",
    "topic": "Commercial & Lighting",
    "section": "404.2(C)",
    "citation": "NEC 2023 · 404.2(C)",
    "prompt": "Why does NEC 2023 Section 404.2(C) generally require a grounded (neutral) conductor to be brought to switch box locations controlling lighting loads?",
    "options": [
      "So you can always add a convenience receptacle inside every switch box",
      "So smart switches, dimmers, and occupancy sensors have a proper neutral return instead of bleeding current onto the equipment ground",
      "Because all switches now break both the hot and the neutral",
      "Only on 277V commercial lighting circuits"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 404.2(C) requires a neutral at lighting switch locations so electronic dimmers, smart switches, and occupancy sensors have a real return path instead of using the bare equipment grounding conductor.",
    "examTrap": "The classic old-school 2-wire 'switch loop' (power to the ceiling box, one 14/2 down to the switch) violates 404.2(C) in finished walls! Pull a 3-wire cable (14/3 or 12/3) or feed power to the switch box first.",
    "walkthrough": [
      "Think about modern controls: occupancy sensors and smart switches need a small continuous current to power their internal electronics.",
      "Without a neutral in the box, those devices used to dump current onto the ground wire — a shock and troubleshooting hazard.",
      "NEC 404.2(C) requires a neutral at switch locations (exceptions exist for conduit where a neutral can be pulled later, or unfinished/accessible framing).",
      "Field rule: Feed power into the switch box whenever possible, or pull 3-wire (12/3 or 14/3) for any switch loop."
    ]
  },
  {
    "id": "nec-29",
    "topic": "Commercial & Lighting",
    "section": "410.16(C)",
    "citation": "NEC 2023 · 410.16(C)",
    "prompt": "You are installing a surface-mounted or recessed LED luminaire identified for use in a clothes closet. What is the minimum clearance required from the closet storage space?",
    "options": [
      "0 inches — LED fixtures can touch clothing directly",
      "6 inches from the storage space",
      "12 inches from the storage space",
      "18 inches from the storage space"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 410.16(C), surface-mounted or recessed LED luminaires identified for closet use require at least 6 inches of clearance from the storage space (12 inches is required for surface-mounted enclosed incandescent fixtures).",
    "examTrap": "Never install open-bulb keyless sockets or hanging pendant lights in a clothes closet — they are strictly prohibited under 410.16(B)! Also remember the storage space extends 12 inches out from the wall above the shelf all the way to the ceiling (24 inches below the rod).",
    "walkthrough": [
      "Check 410.16(A) to visualize the 'storage space': 24\" out from the back/side walls below the rod, and 12\" out (or shelf width) above the shelf to the ceiling.",
      "Check 410.16(B): open incandescent bulbs and pendants are strictly forbidden in clothes closets.",
      "Check 410.16(C)(3)–(5): surface-mounted or recessed LED luminaires identified for closet use = 6 inches minimum clearance from storage space.",
      "Field rule: Center your recessed wafer LED at least 18 inches off the back wall (12\" shelf + 6\" clearance) so it passes every time."
    ]
  },
  {
    "id": "nec-30",
    "topic": "Commercial & Lighting",
    "section": "408.4(A)",
    "citation": "NEC 2023 · 408.4(A)",
    "prompt": "Before final inspection on a commercial TI or residential panel, which of the following panel directory labels meets NEC 2023 Section 408.4(A)?",
    "options": [
      "'Lights' and 'Plugs'",
      "'Office' on six different breakers",
      "'Suite 305 Conference Room Receptacles' and 'Suite 305 Breakroom GFCI'",
      "Leaving blank lines for unused spare breakers with no label at all"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 408.4(A) requires every circuit to be legibly identified as to its clear, evident, and specific purpose — allowing anyone to distinguish each circuit from all others. Generic labels like 'Lights' or 'Plugs' fail inspection.",
    "examTrap": "Also remember: spare breakers and spaces should be labeled 'Spare' or 'Space', and the directory must NEVER depend on transient conditions of occupancy (e.g., don't write 'Bob's Desk' — write 'North Office Receptacles').",
    "walkthrough": [
      "Read 408.4(A): identification must be legible, specific, and distinguish each circuit from all others.",
      "Reject vague labels: 'Lights' or 'Office' on 6 breakers tells a tech nothing during an emergency shutdown.",
      "Check durability: labels must be legible and withstand the environment (printed or neat permanent marker on the panel schedule).",
      "Field rule: Label by permanent room name + load type (e.g., 'Master Bath GFCI', 'Kitchen East Counter SABC')."
    ]
  }
];
