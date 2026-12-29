// Sharma Daily NEC Drill — NEC 2023 + FL FBC-R Question Bank (180 scheduled daily questions, Days 1–36)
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
  },
  {
    "id": "nec-31",
    "topic": "GFCI & AFCI",
    "section": "210.8(A)(7)",
    "citation": "NEC 2023 · 210.8(A)(7)",
    "prompt": "In a residential home, a homeowner wants a 120V, 20A receptacle installed in a hallway closet 4 feet from a wet bar sink, separated by a solid drywall wall with no doorway in between. Does this receptacle require GFCI protection under 210.8(A)(7)?",
    "options": [
      "Yes — any receptacle within a 6-foot straight-line radius of a sink requires GFCI even through a wall",
      "No — distance from a sink is measured along the shortest path a cord can follow, not through a solid wall",
      "Yes — all hallway closet receptacles require GFCI regardless of sink distance",
      "No — wet bar sinks are exempt from 210.8(A)(7)"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 2023 210.8 states that distances for GFCI protection are measured as the shortest path the supply cord of an appliance connected to the receptacle would follow without piercing a floor, wall, ceiling, or fixed barrier.",
    "examTrap": "Exam questions love testing 'through a wall' vs. 'through an open doorway.' You never measure through a solid wall, but you DO measure through an open doorway or around a countertop corner.",
    "walkthrough": [
      "Check the measurement rule at the start of NEC 2023 Section 210.8.",
      "Distance is measured as the shortest path a cord would follow without piercing a floor, wall, ceiling, or fixed barrier.",
      "Because a solid drywall wall with no doorway separates the closet receptacle from the wet bar sink, a cord cannot reach the sink within 6 feet.",
      "Field rule: Still provide AFCI protection for the hallway closet under 210.12(B), but GFCI is not triggered by a sink on the other side of a solid wall."
    ]
  },
  {
    "id": "nec-32",
    "topic": "GFCI & AFCI",
    "section": "210.8(B)(2)",
    "citation": "NEC 2023 · 210.8(B)(2)",
    "prompt": "Under NEC 2023, which receptacles in a commercial restaurant kitchen require GFCI protection?",
    "options": [
      "Only 125V, 15A and 20A receptacles within 6 feet of a prep sink",
      "All 125V through 250V receptacles (single-phase ≤50A, 150V or less to ground, and 3-phase ≤100A, 150V or less to ground) installed in the kitchen",
      "Only cord-and-plug receptacles above stainless steel prep tables",
      "Only 120V receptacles; 208V commercial kitchen receptacles are exempt"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 2023 210.8(B) covers commercial kitchens broadly — single-phase receptacles rated 150V or less to ground, 50A or less, AND three-phase receptacles rated 150V or less to ground, 100A or less (which includes 208Y/120V 3-phase, since 120V to ground ≤ 150V!).",
    "examTrap": "Many commercial electricians forget that 208Y/120V 3-phase is only 120V to ground, so 208V commercial kitchen receptacles (like fryers, ovens, and mixers) MUST be on GFCI breakers!",
    "walkthrough": [
      "Open NEC 2023 Section 210.8(B) for other-than-dwelling units.",
      "Check the voltage/ampere thresholds: single-phase ≤50A (≤150V to ground) and three-phase ≤100A (≤150V to ground).",
      "In a 208Y/120V system, voltage to ground is 120V — under the 150V-to-ground limit — so item (2) Kitchens applies to both 120V and 208V receptacles.",
      "Field rule: Always quote 2-pole and 3-pole GFCI breakers on commercial kitchen jobs (restaurants, breakrooms with cooking, and food-service TI build-outs)."
    ]
  },
  {
    "id": "nec-33",
    "topic": "GFCI & AFCI",
    "section": "210.8(E)",
    "citation": "NEC 2023 · 210.8(E)",
    "prompt": "You are roughing in a crawl space under a Florida elevated home and installing a 120V LED luminaire for servicing mechanical equipment. What protection does NEC 2023 Section 210.8(E) require?",
    "options": [
      "AFCI protection only",
      "Standard 15A breaker with a weatherproof switch",
      "GFCI protection for the crawl space lighting outlet",
      "No special protection if the luminaire is LED and damp-rated"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 2023 210.8(E) explicitly requires GFCI protection for lighting outlets not exceeding 120 volts installed in crawl spaces. Crawling on damp earth while changing a lamp or brushing a luminaire housing is a high-risk shock scenario.",
    "examTrap": "Electricians always remember GFCI for crawl space receptacles (210.8(A)(4)), but forget that 210.8(E) separately mandates GFCI for crawl space LIGHTING outlets too.",
    "walkthrough": [
      "Check NEC 2023 210.8(A)(4) for crawl space receptacles — GFCI required.",
      "Now check 210.8(E) specifically for Crawl Space Lighting Outlets: GFCI protection is required for lighting outlets ≤120V in crawl spaces.",
      "Safety physics: Lying on damp soil lowers body contact resistance dramatically, so even a small insulation fault on a fixture can be lethal.",
      "Field rule: Feed the crawl space light from the load side of an accessible GFCI receptacle or put the circuit on a GFCI breaker."
    ]
  },
  {
    "id": "nec-34",
    "topic": "GFCI & AFCI",
    "section": "210.12(E)",
    "citation": "NEC 2023 · 210.12(E)",
    "prompt": "During a Florida home remodel, you extend an existing non-AFCI 120V bedroom branch circuit by 12 feet of NM-B cable to add two new receptacles. What does NEC 2023 Section 210.12(E) require?",
    "options": [
      "No AFCI is needed because the original panel predates NEC 2023",
      "AFCI protection is only required if the extension exceeds 20 feet",
      "Only GFCI protection is required on remodels",
      "AFCI protection must be provided for the modified/extended circuit (via an AFCI breaker or an OBC AFCI receptacle at the first outlet)"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 2023 210.12(E) (formerly 210.12(D)), whenever a branch circuit in an AFCI-required location is modified, replaced, or extended by MORE than 6 feet (or adds any outlet/device), AFCI protection must be added.",
    "examTrap": "The exception in 210.12(E) ONLY waives AFCI when the extension is 6 feet or less AND does not include any additional outlets or devices (for example, simply moving a panel or repairing a damaged cable).",
    "walkthrough": [
      "Look up NEC 2023 210.12(E) — Branch-Circuit Extensions or Modifications — Dwelling Units.",
      "Check the two-part exception: ≤ 6 feet of conductor AND no added outlets or devices.",
      "Here, you added 12 feet AND two new receptacles — both disqualify the exception.",
      "Field rule: Install a listed combination AFCI breaker at the panel, or install an Outlet Branch-Circuit (OBC) AFCI receptacle at the first outlet of the existing circuit."
    ]
  },
  {
    "id": "nec-35",
    "topic": "GFCI & AFCI",
    "section": "210.8",
    "citation": "NEC 2023 · 210.8",
    "prompt": "A homeowner asks you to install a GFCI receptacle directly behind a built-in commercial-style refrigerator so it stays hidden, with no upstream GFCI breaker. Why will this fail NEC 2023 inspection?",
    "options": [
      "GFCI devices must be installed in a readily accessible location",
      "Refrigerators cannot be plugged into GFCI receptacles",
      "GFCI receptacles cannot be mounted below 18 inches",
      "Kitchen receptacles must always use 15A GFCI devices"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 2023 Section 210.8 requires every GFCI device to be installed in a 'readily accessible' location — meaning it can be reached quickly for testing and resetting without moving heavy appliances, climbing ladders, or using tools.",
    "examTrap": "Under NEC 2023 210.8(A)(6), the refrigerator receptacle MUST be GFCI-protected, AND under 210.8 the reset button MUST be readily accessible — meaning behind a heavy built-in fridge is a guaranteed red tag.",
    "walkthrough": [
      "Read the parent text of NEC 2023 Section 210.8: 'The ground-fault circuit-interrupter shall be installed in a readily accessible location.'",
      "Check Article 100 definition of 'Readily Accessible': capable of being reached quickly without requiring portable ladders, tools, or removing obstacles.",
      "A built-in refrigerator is a heavy obstacle that blocks test/reset access.",
      "Field rule: Put the refrigerator on a dedicated 20A dual-function (AFCI/GFCI) breaker in the panel — clean, compliant, and easy to reset."
    ]
  },
  {
    "id": "nec-36",
    "topic": "Grounding & Bonding",
    "section": "250.4(A)(5)",
    "citation": "NEC 2023 · 250.4(A)(5)",
    "prompt": "A helper suggests saving wire on a detached shed by driving a ground rod at the shed instead of pulling an equipment grounding conductor (EGC) back to the main panel, claiming 'the dirt will trip the breaker if a hot wire hits the metal box.' Why is this dangerously wrong?",
    "options": [
      "Ground rods are only permitted on 240V circuits, not 120V circuits",
      "The earth is NOT considered an effective ground-fault current path — soil resistance is far too high to trip an overcurrent device",
      "NEC requires three ground rods before the earth can carry fault current",
      "Ground rods only work in clay soil, not sandy soil"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 250.4(A)(5) states explicitly: 'The earth shall not be considered as an effective ground-fault current path.' Even a 25-ohm ground rod on a 120V fault only allows 120V / 25Ω = 4.8 amps — nowhere near enough to trip a 20A breaker, leaving the metal enclosure energized at 120V!",
    "examTrap": "Confusing earthing (grounding to dirt for lightning/utility voltage stabilization) with bonding (low-impedance metallic path back to the source to trip the breaker) is the #1 misconception in the electrical trade.",
    "walkthrough": [
      "Apply Ohm's Law to a ground-fault through dirt: I = E / R = 120V / 25Ω = 4.8A.",
      "A 20A breaker will NEVER trip at 4.8A — it will sit there forever while the metal shed panel stays energized at 120V.",
      "Cite NEC 2023 250.4(A)(5): The earth shall NOT be considered an effective ground-fault current path.",
      "Field rule: Always pull an equipment grounding conductor (EGC) with the feeder back to the source so fault current has a low-impedance metallic path to clear the breaker instantly."
    ]
  },
  {
    "id": "nec-37",
    "topic": "Grounding & Bonding",
    "section": "250.52(A)(3)",
    "citation": "NEC 2023 · 250.52(A)(3)",
    "prompt": "On a new Florida concrete-slab home, you are stubbing up a concrete-encased electrode (Ufer ground) in the footer. What are the minimum requirements for the rebar or bare copper conductor encased in the footing?",
    "options": [
      "At least 10 feet of #6 AWG bare copper encased in 1 inch of concrete",
      "At least 20 feet of #4 AWG bare copper OR 20 feet of 1/2-inch (#4) steel rebar, encased by at least 2 inches of concrete in direct contact with earth",
      "At least 8 feet of 5/8-inch copper rod tied to the slab mesh",
      "At least 20 feet of #8 AWG insulated copper anywhere inside the garage slab"
    ],
    "correctIndex": 1,
    "takeaway": "A concrete-encased electrode (250.52(A)(3)) requires at least 20 feet of bare copper conductor not smaller than #4 AWG, OR at least 20 feet of 1/2-inch (#4) or larger electrically conductive rebar, encased by at least 2 inches of concrete within and near the bottom of a concrete foundation or footing in direct contact with the earth.",
    "examTrap": "Do NOT stub rebar directly out of concrete into soil where it will corrode, and remember that a vapor barrier (plastic visqueen) under a slab breaks direct contact with the earth — the electrode must be in the footer below the vapor barrier!",
    "walkthrough": [
      "Open NEC 2023 250.52(A)(3) — Concrete-Encased Electrode.",
      "Verify the dimensions: minimum 20 feet length, minimum 2 inches of concrete encasement, located near the bottom of a footing in direct contact with earth.",
      "Verify the material: minimum 1/2-inch (#4) zinc-galvanized or bare steel rebar, OR minimum #4 AWG bare copper conductor.",
      "Field rule: Remember 250.66(B) — the GEC connected solely to a concrete-encased electrode never needs to be larger than #4 AWG copper."
    ]
  },
  {
    "id": "nec-38",
    "topic": "Grounding & Bonding",
    "section": "250.50",
    "citation": "NEC 2023 · 250.50",
    "prompt": "A new commercial building has a concrete-encased electrode (Ufer) in the footing, a metal underground water pipe with 15 feet in earth contact, and a structural steel frame. Which of these electrodes must be bonded together?",
    "options": [
      "Only the concrete-encased electrode, since it has the lowest resistance",
      "Only the metal water pipe plus one supplemental ground rod",
      "All grounding electrodes described in 250.52(A)(1) through (A)(7) that are present at the building must be bonded together to form the grounding electrode system",
      "Any two of the three electrodes, chosen by the electrical contractor"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 250.50 requires ALL grounding electrodes in 250.52(A)(1)–(A)(7) that are present at each building or structure to be bonded together to form a single grounding electrode system. Leaving one unbonded creates dangerous step-and-touch voltage differences during a lightning strike.",
    "examTrap": "You cannot skip a present Ufer ground just because you drove two ground rods. In new construction, if the footing rebar qualifies under 250.52(A)(3), it is 'present' and must be used.",
    "walkthrough": [
      "Read NEC 2023 Section 250.50 — Grounding Electrode System.",
      "All electrodes described in 250.52(A)(1) through (A)(7) that are present at the building shall be bonded together.",
      "Safety physics: Bonding all electrodes equalizes potential across steel, water pipes, and footings during lightning or utility surges.",
      "Field rule: Coordinate with the concrete sub before the pour to stub up the Ufer, and bond structural steel and metal water pipe to the same GES."
    ]
  },
  {
    "id": "nec-39",
    "topic": "Grounding & Bonding",
    "section": "250.104(A)(1)",
    "citation": "NEC 2023 · 250.104(A)(1)",
    "prompt": "A home has a PVC main water service coming from the street, but the interior plumbing is copper piping. Does the interior metal water piping system still need to be bonded to the service equipment?",
    "options": [
      "No — bonding is only required when the underground water pipe is metal for at least 10 feet",
      "Yes — interior metal water piping must be bonded to the service equipment, sized per Table 250.102(C)(1)",
      "Only if the water heater is electric",
      "No — PEX or PVC entry isolates the copper pipes from earth"
    ],
    "correctIndex": 1,
    "takeaway": "Even when the underground service pipe is plastic (so it's NOT a grounding electrode), NEC 250.104(A)(1) still requires interior metal water piping to be bonded to the service equipment enclosure, grounded conductor, or grounding electrode system — sized per Table 250.102(C)(1).",
    "examTrap": "Don't confuse a 'water pipe grounding electrode' (250.52(A)(1), ≥10 ft metal in earth) with 'interior metal water piping bonding' (250.104(A)(1), required whenever interior metal water piping exists).",
    "walkthrough": [
      "Check 250.52(A)(1): PVC underground means the water pipe is NOT a grounding electrode.",
      "Now check 250.104(A)(1): Metal water piping systems installed in or attached to a building MUST be bonded to the service.",
      "Safety physics: If a frayed wire contacts a copper pipe inside a wall, bonding gives fault current a low-impedance path back to the panel to trip the breaker instead of energizing every shower faucet in the house.",
      "Field rule: Run a bonding jumper sized from Table 250.102(C)(1) (typically #4 Cu for a 200A service) to an accessible copper water pipe clamp, and jump across any dielectric unions or plastic filters."
    ]
  },
  {
    "id": "nec-40",
    "topic": "Grounding & Bonding",
    "section": "250.104(B)",
    "citation": "NEC 2023 · 250.104(B)",
    "prompt": "How is the bonding jumper sized for an interior metal gas piping system (other than lightning-bonded CSST) that is likely to become energized under NEC 2023 Section 250.104(B)?",
    "options": [
      "Based on Table 250.66 using the service-entrance conductors",
      "Always #6 AWG bare copper minimum",
      "Gas piping is never permitted to be bonded",
      "Sized per Table 250.122 based on the rating of the circuit that is likely to energize the piping (the equipment EGC of the gas appliance can serve as this bond)"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 250.104(B), other metal piping systems (including metal gas piping) likely to become energized must be bonded using Table 250.122 based on the OCPD of the circuit likely to energize it — and the EGC of that circuit (such as a gas furnace or tankless water heater) is permitted to serve as the bonding means. (Note: Corrugated Stainless Steel Tubing / CSST typically requires a separate #6 AWG Cu bond per NFPA 54 / FBC-Fuel Gas and manufacturer instructions!)",
    "examTrap": "Never use the gas piping itself as a grounding electrode (strictly prohibited by 250.52(B)(1)), and always check Florida Fuel Gas Code / manufacturer rules for CSST #6 Cu direct bonding.",
    "walkthrough": [
      "Distinguish 250.52(B)(1) (gas pipe CANNOT be a grounding electrode) from 250.104(B) (metal gas pipe MUST be bonded).",
      "Under 250.104(B), size the bonding jumper using Table 250.122 based on the circuit likely to energize the piping.",
      "The EGC serving the gas-fired appliance is permitted by 250.104(B) to serve as the bonding means for rigid black-iron pipe.",
      "Field rule: If the plumber installs yellow CSST gas tubing, check the FBC-Fuel Gas / manufacturer listing — almost all non-conductive-jacket CSST requires a dedicated #6 AWG Cu bond at the gas manifold."
    ]
  },
  {
    "id": "nec-41",
    "topic": "Grounding & Bonding",
    "section": "Table 250.66",
    "citation": "NEC 2023 · Table 250.66",
    "prompt": "CALCULATION: A 400A commercial service is fed by two parallel sets of 3/0 AWG copper service-entrance conductors. What is the minimum size copper Grounding Electrode Conductor (GEC) required to connect to the building's structural steel and metal water pipe?",
    "options": [
      "#4 AWG copper",
      "#2 AWG copper",
      "#1/0 AWG copper",
      "#6 AWG copper"
    ],
    "correctIndex": 1,
    "takeaway": "For parallel service conductors, Table 250.66 uses the SUM of the circular mil areas of the parallel conductors in one phase. Two 3/0 AWG copper conductors = 2 × 167.8 kcmil = 335.6 kcmil. In Table 250.66, 'Over 3/0 through 350 kcmil copper' requires a #2 AWG copper GEC.",
    "examTrap": "A huge exam trap is looking up a SINGLE 3/0 AWG conductor in Table 250.66 and picking #4 AWG copper. Whenever service conductors are in parallel, you MUST add their circular mil areas together first!",
    "walkthrough": [
      "Look up the circular mil area of one 3/0 AWG conductor in Chapter 9, Table 8: 167,800 cmil (167.8 kcmil).",
      "Multiply by 2 parallel sets per phase: 2 × 167.8 kcmil = 335.6 kcmil equivalent area.",
      "Enter NEC 2023 Table 250.66 in the Copper Service-Entrance Conductor column: 335.6 kcmil falls in the 'Over 3/0 through 350 kcmil' row.",
      "Read across to the Copper GEC column: #2 AWG copper minimum."
    ]
  },
  {
    "id": "nec-42",
    "topic": "Grounding & Bonding",
    "section": "250.122(B)",
    "citation": "NEC 2023 · 250.122(B)",
    "prompt": "CALCULATION: A 100A feeder originally requires #3 AWG copper ungrounded conductors (52,620 cmil), but you upsize them to 1/0 AWG copper (105,600 cmil) to compensate for voltage drop on a long run. What is the minimum size copper Equipment Grounding Conductor (EGC) required?",
    "options": [
      "#8 AWG copper (standard Table 250.122 size for 100A)",
      "#6 AWG copper",
      "#4 AWG copper",
      "#2 AWG copper"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 250.122(B), when ungrounded conductors are increased in size for voltage drop, the EGC must be increased proportionately in circular mil area! Ratio = 105,600 / 52,620 = 2.007. Base 100A EGC (#8 Cu = 16,510 cmil) × 2.007 = 33,133 cmil → #6 Cu (26,240 cmil) is too small, so you must step up to #4 AWG copper (41,740 cmil).",
    "examTrap": "Do NOT just bump the EGC up by 'one trade size' or 'two trade sizes' — 250.122(B) requires exact circular mil proportionality using Chapter 9, Table 8!",
    "walkthrough": [
      "Find base EGC for 100A OCPD from Table 250.122: #8 AWG copper = 16,510 cmil (Ch. 9 Table 8).",
      "Compute the upsizing ratio of the ungrounded conductor: 105,600 cmil (1/0) ÷ 52,620 cmil (#3) = 2.0068.",
      "Multiply the base EGC area by the ratio: 16,510 × 2.0068 = 33,133 cmil required.",
      "Select the next standard copper size from Ch. 9 Table 8: #6 Cu = 26,240 cmil (too small), #4 Cu = 41,740 cmil → #4 AWG copper."
    ]
  },
  {
    "id": "nec-43",
    "topic": "Grounding & Bonding",
    "section": "250.122(F)(1)",
    "citation": "NEC 2023 · 250.122(F)(1)",
    "prompt": "CALCULATION: A 600A feeder protected by a 600A circuit breaker is installed in two parallel 3-inch PVC conduits. What size copper Equipment Grounding Conductor (EGC) must be pulled in EACH PVC conduit?",
    "options": [
      "#4 AWG copper in each conduit (sized for 300A half-load)",
      "#1 AWG copper in EACH conduit (full size based on the 600A OCPD)",
      "#2 AWG copper in one conduit only",
      "#1/0 AWG copper in each conduit"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 250.122(F)(1)(a), when conductors are run in parallel in multiple raceways, a FULL-SIZE EGC (sized from Table 250.122 for the 600A OCPD = #1 AWG copper) must be installed in EACH raceway. If a fault occurs in one conduit, that single conduit's EGC carries the bulk of the 600A fault current because of inductive reactance.",
    "examTrap": "Never divide the OCPD rating by the number of parallel conduits when sizing EGCs! Splitting 600A into '300A per conduit' and pulling #4 AWG is a classic code violation.",
    "walkthrough": [
      "Identify the feeder overcurrent device rating: 600A.",
      "Look up 600A in NEC 2023 Table 250.122 (Copper EGC column): #1 AWG copper.",
      "Apply 250.122(F)(1)(a) for parallel raceways: each raceway must contain a full-size EGC based on the 600A OCPD.",
      "Field rule: Pull one #1 AWG copper EGC in Conduit A AND one #1 AWG copper EGC in Conduit B."
    ]
  },
  {
    "id": "nec-44",
    "topic": "Grounding & Bonding",
    "section": "250.30(A)(1) & Table 250.102(C)(1)",
    "citation": "NEC 2023 · 250.30(A)(1) & Table 250.102(C)(1)",
    "prompt": "CALCULATION: You install a 75 kVA, 480V-to-208Y/120V three-phase dry-type transformer (separately derived system) with 250 kcmil copper secondary conductors. What is the minimum size copper System Bonding Jumper (SBJ) required?",
    "options": [
      "#4 AWG copper",
      "#6 AWG copper",
      "#1/0 AWG copper",
      "#2 AWG copper"
    ],
    "correctIndex": 3,
    "takeaway": "For a separately derived system, the System Bonding Jumper (SBJ) connects the derived neutral (X0) to the equipment grounding terminal/enclosure and is sized per Table 250.102(C)(1) using the derived phase conductors. For 250 kcmil copper ('Over 3/0 through 350 kcmil'), the minimum copper SBJ is #2 AWG copper.",
    "examTrap": "Install the SBJ at ONLY ONE location — either inside the transformer OR at the first disconnecting means (250.30(A)(1)), NEVER at both, or you will create parallel neutral/ground current paths!",
    "walkthrough": [
      "Identify the largest derived ungrounded phase conductor: 250 kcmil copper.",
      "Open NEC 2023 Table 250.102(C)(1) (Grounded Conductor, Main Bonding Jumper, System Bonding Jumper, and Supply-Side Bonding Jumper).",
      "Locate 250 kcmil in the Copper column: 'Over 3/0 through 350 kcmil'.",
      "Read across to the minimum copper bonding jumper size: #2 AWG copper."
    ]
  },
  {
    "id": "nec-45",
    "topic": "Grounding & Bonding",
    "section": "Table 250.102(C)(1)",
    "citation": "NEC 2023 · Table 250.102(C)(1) Note 1",
    "prompt": "CALCULATION: A 1,200A commercial service uses three parallel sets of 500 kcmil copper service-entrance conductors (total = 1,500 kcmil per phase). What is the minimum size copper Main Bonding Jumper (MBJ) required?",
    "options": [
      "4/0 AWG copper",
      "3/0 AWG copper",
      "2/0 AWG copper",
      "250 kcmil copper"
    ],
    "correctIndex": 0,
    "takeaway": "When total service conductor area exceeds 1,100 kcmil copper, Note 1 to Table 250.102(C)(1) requires the bonding jumper to be at least 12.5% of the total circular mil area of the largest phase: 1,500 kcmil × 0.125 = 187.5 kcmil. Since 3/0 AWG is 167.8 kcmil (too small), the minimum standard size is 4/0 AWG copper (211.6 kcmil).",
    "examTrap": "Do NOT confuse Table 250.66 (where GEC caps out at 3/0 AWG copper!) with Table 250.102(C)(1) (where Main Bonding Jumpers and Supply-Side Bonding Jumpers do NOT cap at 3/0 — they scale at 12.5% forever!).",
    "walkthrough": [
      "Calculate total circular mil area per phase: 3 sets × 500 kcmil = 1,500 kcmil copper.",
      "Since 1,500 kcmil > 1,100 kcmil, apply Table 250.102(C)(1) Note 1: 12.5% of total area.",
      "Multiply: 1,500 kcmil × 0.125 = 187.5 kcmil (187,500 cmil).",
      "Check Ch. 9 Table 8: 3/0 AWG = 167.8 kcmil (under 187.5), 4/0 AWG = 211.6 kcmil → 4/0 AWG copper."
    ]
  },
  {
    "id": "nec-46",
    "topic": "Conductors & Ampacity",
    "section": "110.14(C)(1)",
    "citation": "NEC 2023 · 110.14(C)(1)",
    "prompt": "You are landing #6 AWG THHN copper conductors on an older 60A disconnect switch that has NO temperature rating marked on its terminals. Which column of Table 310.16 governs the maximum ampacity of those conductors?",
    "options": [
      "The 90°C column (75A) because THHN insulation is rated 90°C",
      "The 75°C column (65A) because all commercial disconnects default to 75°C",
      "The 60°C column (55A) because unmarked equipment rated 100A or less defaults to 60°C terminations",
      "The 75°C column only if the conductors are copper"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 110.14(C)(1)(a), termination provisions for circuits rated 100A or less (or marked for #14 through #1 AWG) default to the 60°C column UNLESS the equipment is listed and identified for 75°C terminations. Equipment over 100A defaults to 75°C under 110.14(C)(1)(b).",
    "examTrap": "You can NEVER use the 90°C column for final termination ampacity unless BOTH the breaker/lug and the wire are listed for 90°C (almost no standard panelboard lugs are). The 90°C column is primarily used as the starting point for ambient and bundling derating!",
    "walkthrough": [
      "Check the equipment rating: 60A (which is ≤ 100A).",
      "Apply NEC 2023 110.14(C)(1)(a): for ≤100A equipment without a 75°C marking, conductor ampacity is limited to the 60°C column.",
      "Look up #6 AWG copper in Table 310.16 at 60°C: 55A.",
      "Field rule: Always check lug markings (e.g. '60/75°C' or '75°C') — modern Siemens and Square D breakers are marked 75°C, allowing 65A on #6 THHN."
    ]
  },
  {
    "id": "nec-47",
    "topic": "Conductors & Ampacity",
    "section": "Table 310.15(B)(1)(1)",
    "citation": "NEC 2023 · Table 310.15(B)(1)(1)",
    "prompt": "CALCULATION: Three current-carrying #10 AWG THHN copper conductors run in EMT through a Florida attic where the ambient temperature reaches 122°F (50°C). What is the temperature-corrected ampacity of each conductor?",
    "options": [
      "24.6A",
      "26.3A",
      "40.0A",
      "32.8A"
    ],
    "correctIndex": 3,
    "takeaway": "Always start ambient temperature correction in the insulation's own temperature column! #10 AWG THHN (90°C) has a Table 310.16 base ampacity of 40A. At 46–50°C (114–122°F), Table 310.15(B)(1)(1) gives a 0.82 correction factor for 90°C insulation: 40A × 0.82 = 32.8A (which still supports a 30A circuit under 240.4(D)!).",
    "examTrap": "If you mistakenly started at the 75°C column (35A × 0.75 = 26.25A) or the 30A small-conductor cap (30A × 0.82 = 24.6A), you would needlessly upsize to #8 AWG! Section 110.14(C) specifically permits using the 90°C column for correction/adjustment as long as final ampacity doesn't exceed the 75°C terminal rating.",
    "walkthrough": [
      "Find #10 AWG THHN (90°C) base ampacity in Table 310.16: 40A.",
      "Find the ambient temperature correction factor for 50°C (122°F) in Table 310.15(B)(1)(1) under the 90°C column: 0.82.",
      "Multiply: 40A × 0.82 = 32.8A.",
      "Compare 32.8A against the 75°C terminal rating (35A) and 240.4(D) small-conductor OCPD cap (30A) — 32.8A safely carries a 30A load!"
    ]
  },
  {
    "id": "nec-48",
    "topic": "Conductors & Ampacity",
    "section": "Table 310.15(C)(1)",
    "citation": "NEC 2023 · Table 310.15(C)(1)",
    "prompt": "CALCULATION: You pull nine current-carrying #10 AWG THHN copper conductors into a single 3/4-inch EMT conduit at 86°F (30°C) ambient temperature. What is the adjusted ampacity of each conductor?",
    "options": [
      "28.0A",
      "21.0A",
      "24.5A",
      "32.0A"
    ],
    "correctIndex": 0,
    "takeaway": "From Table 310.16, #10 AWG THHN copper has a 90°C ampacity of 40A. From Table 310.15(C)(1), 7 to 9 current-carrying conductors require a 70% (0.70) adjustment factor: 40A × 0.70 = 28.0A.",
    "examTrap": "Notice that 28.0A is LESS than 30A! If these are 30A multi-outlet receptacle circuits or continuous 24A loads, you cannot just slap them on 30A breakers without checking 240.4(B) and actual load — and starting from 30A (21A) or 35A (24.5A) gives the wrong answer.",
    "walkthrough": [
      "Look up #10 AWG THHN (90°C) copper ampacity in Table 310.16: 40A.",
      "Look up the adjustment factor for 7–9 current-carrying conductors in Table 310.15(C)(1): 70% (0.70).",
      "Multiply: 40A × 0.70 = 28.0A.",
      "Field rule: Keep commercial EMT homeruns to 6 or fewer current-carrying conductors (80% factor) whenever possible so #12 THHN stays at 24A (good for 20A) and #10 THHN stays at 32A (good for 30A)."
    ]
  },
  {
    "id": "nec-49",
    "topic": "Conductors & Ampacity",
    "section": "310.15(B) & (C)",
    "citation": "NEC 2023 · Table 310.15(B)(1)(1) & Table 310.15(C)(1)",
    "prompt": "CALCULATION: Six current-carrying #8 AWG THHN copper conductors are pulled in EMT through a hot mechanical room at 104°F (40°C) ambient. What is the final corrected and adjusted ampacity of each conductor?",
    "options": [
      "44.0A",
      "35.2A",
      "40.04A",
      "50.05A"
    ],
    "correctIndex": 2,
    "takeaway": "Start with #8 AWG THHN (90°C) = 55A. Apply the 40°C (104°F) ambient correction factor for 90°C insulation from Table 310.15(B)(1)(1) (0.91) AND the 4–6 conductor adjustment factor from Table 310.15(C)(1) (0.80): 55A × 0.91 × 0.80 = 40.04A.",
    "examTrap": "Do NOT add the percentages together (e.g., 9% + 20% = 29% off) — you always MULTIPLY the ambient factor and the bundling factor together starting from the 90°C base ampacity.",
    "walkthrough": [
      "Look up #8 AWG THHN copper (90°C column) in Table 310.16: 55A.",
      "Look up 36–40°C (97–104°F) ambient factor for 90°C in Table 310.15(B)(1)(1): 0.91.",
      "Look up 4–6 current-carrying conductors adjustment factor in Table 310.15(C)(1): 0.80.",
      "Multiply all three: 55A × 0.91 × 0.80 = 40.04A (safely supports a 40A circuit!)."
    ]
  },
  {
    "id": "nec-50",
    "topic": "Conductors & Ampacity",
    "section": "310.12(A)",
    "citation": "NEC 2023 · 310.12(A) & Table 310.12",
    "prompt": "CALCULATION: Under NEC 2023 Section 310.12, what is the minimum size 75°C copper service-entrance conductor permitted for a 200A, 120/240V single-phase dwelling unit service?",
    "options": [
      "3/0 AWG copper (200A)",
      "2/0 AWG copper (175A — meets the 83% dwelling rule: 166A)",
      "1/0 AWG copper (150A)",
      "4/0 AWG copper (230A)"
    ],
    "correctIndex": 1,
    "takeaway": "For single-phase 120/240V dwelling services and feeders supplying the entire load of a dwelling unit, NEC 310.12 permits conductors rated at not less than 83% of the service rating: 200A × 0.83 = 166A. From Table 310.16 (75°C) or Table 310.12, 2/0 AWG copper (175A) or 4/0 AWG aluminum (180A) complies.",
    "examTrap": "The 83% rule ONLY applies to single-phase dwelling services/feeders carrying the ENTIRE load of a dwelling — never apply 83% to a commercial 200A service (which requires 3/0 AWG copper or 250 kcmil aluminum)!",
    "walkthrough": [
      "Confirm eligibility under NEC 2023 310.12: single-phase 120/240V dwelling unit service carrying the entire load.",
      "Multiply service rating by 83%: 200A × 0.83 = 166A minimum conductor ampacity.",
      "Check Table 310.16 (75°C copper): 1/0 = 150A (too small), 2/0 = 175A (≥ 166A) — also directly listed in Table 310.12.",
      "Field rule: Memorize the 200A residential pair: 2/0 AWG copper or 4/0 AWG aluminum."
    ]
  },
  {
    "id": "nec-51",
    "topic": "Box & Conduit Fill",
    "section": "314.16(B)(5)",
    "citation": "NEC 2023 · 314.16(B) & Table 314.16(B)",
    "prompt": "CALCULATION: A 4-inch square box with internal cable clamps contains four #12 AWG current-carrying conductors, two #14 AWG current-carrying conductors, one 20A duplex receptacle wired with #12 AWG, and SIX #12 AWG equipment grounding conductors. What is the minimum box volume required under NEC 2023?",
    "options": [
      "22.00 cubic inches",
      "20.875 cubic inches",
      "24.25 cubic inches",
      "23.125 cubic inches"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 2023 314.16(B)(5) gives 1 full allowance for up to four EGCs, PLUS a 1/4 (0.25) volume allowance for EACH additional EGC beyond four! Total: (4 × 2.25) + (2 × 2.00) + (2 × 2.25 yoke) + (1 × 2.25 clamps) + (1.5 × 2.25 for 6 EGCs) = 9.00 + 4.00 + 4.50 + 2.25 + 3.375 = 23.125 in³.",
    "examTrap": "Electricians trained on NEC 2017 still count ALL equipment grounding conductors as 'just 1 allowance total' (which gives 22.00 in³). Under NEC 2020/2023, EGCs #5 and #6 each add 0.25 allowance — pushing this box over a 21.0 in³ shallow 4-square box!",
    "walkthrough": [
      "Current-carrying conductors: 4 × #12 (2.25 in³) = 9.00 in³; 2 × #14 (2.00 in³) = 4.00 in³.",
      "Device yoke (wired with #12): 2 × 2.25 = 4.50 in³. Internal clamps (largest wire #12): 1 × 2.25 = 2.25 in³.",
      "EGCs (314.16(B)(5)): first 4 EGCs = 1.0 allowance; 2 extra EGCs × 0.25 = 0.50 allowance → 1.50 × 2.25 = 3.375 in³.",
      "Sum all volumes: 9.00 + 4.00 + 4.50 + 2.25 + 3.375 = 23.125 in³ (requires a 4\" × 2-1/8\" deep box at 30.3 in³)."
    ]
  },
  {
    "id": "nec-52",
    "topic": "Box & Conduit Fill",
    "section": "Table 314.16(B)",
    "citation": "NEC 2023 · Table 314.16(B)",
    "prompt": "CALCULATION: A commercial EMT junction box (no internal clamps, no devices) contains three #10 AWG conductors, four #12 AWG conductors, and one #10 AWG equipment grounding conductor spliced inside. What is the minimum box volume required?",
    "options": [
      "19.00 cubic inches",
      "16.50 cubic inches",
      "21.50 cubic inches",
      "17.75 cubic inches"
    ],
    "correctIndex": 0,
    "takeaway": "Use Table 314.16(B): #10 AWG = 2.50 in³ and #12 AWG = 2.25 in³. Three #10s (7.50) + four #12s (9.00) + one #10 EGC (2.50) = 19.00 in³. A standard 4\" × 1-1/2\" square box (21.0 in³) easily complies.",
    "examTrap": "Do NOT count wire nuts (wire connectors) or EMT locknuts/connectors in box fill — only internal cable clamps, support fittings, devices, conductors, and EGCs count.",
    "walkthrough": [
      "Look up Table 314.16(B) volumes: #10 AWG = 2.50 in³, #12 AWG = 2.25 in³.",
      "Count #10 AWG conductors: 3 current-carrying × 2.50 = 7.50 in³.",
      "Count #12 AWG conductors: 4 current-carrying × 2.25 = 9.00 in³.",
      "Count EGC: 1 × #10 AWG = 2.50 in³. Total = 7.50 + 9.00 + 2.50 = 19.00 in³."
    ]
  },
  {
    "id": "nec-53",
    "topic": "Box & Conduit Fill",
    "section": "314.16(B)(1) Exception",
    "citation": "NEC 2023 · 314.16(B)(1) Exception",
    "prompt": "CALCULATION: A ceiling outlet box with internal cable clamps and one fixture stud contains two 14/2 NM-B cables (four #14 current-carrying wires + two #14 EGCs) plus two #18 AWG fixture wires from a domed LED canopy. What is the minimum box volume required?",
    "options": [
      "17.00 cubic inches",
      "14.00 cubic inches",
      "12.00 cubic inches",
      "16.00 cubic inches"
    ],
    "correctIndex": 1,
    "takeaway": "Under 314.16(B)(1) Exception, up to 4 luminaire fixture wires smaller than #14 AWG (like #18 AWG canopy leads) are NOT counted in box fill! Count: 4 × #14 (8.00) + 1 EGC allowance (2.00) + 1 clamp allowance (2.00) + 1 fixture stud allowance (2.00) = 14.00 in³.",
    "examTrap": "Forgetting the fixture stud allowance (1 × largest wire) OR erroneously adding volume for #18 luminaire leads are the two classic traps on ceiling box fill problems.",
    "walkthrough": [
      "Table 314.16(B) volume for #14 AWG = 2.00 in³.",
      "Count current-carrying wires: 4 × 2.00 = 8.00 in³. Two #18 fixture wires = 0 in³ per 314.16(B)(1) Exception.",
      "Count EGC (1 × 2.00), internal clamps (1 × 2.00), and fixture stud (1 × 2.00) = 6.00 in³.",
      "Total required volume = 8.00 + 6.00 = 14.00 in³."
    ]
  },
  {
    "id": "nec-54",
    "topic": "Box & Conduit Fill",
    "section": "314.16(B)(4)",
    "citation": "NEC 2023 · 314.16(B)(4)",
    "prompt": "CALCULATION: A 2-gang plastic switch box with built-in cable clamps contains three 12/2 NM-B cables (six #12 current-carrying conductors + three #12 EGCs) and two single-pole switches. What is the minimum box volume required?",
    "options": [
      "22.50 cubic inches",
      "24.75 cubic inches",
      "27.00 cubic inches",
      "29.25 cubic inches"
    ],
    "correctIndex": 2,
    "takeaway": "Every device yoke (switch or receptacle) counts as TWO conductor allowances based on the largest conductor connected to that yoke. Total allowances (all #12 AWG @ 2.25 in³): 6 conductors + 4 (two yokes) + 1 (clamps) + 1 (EGCs) = 12 allowances × 2.25 in³ = 27.00 in³.",
    "examTrap": "Counting each switch as only 1 allowance instead of 2 gives 22.50 in³ — and buying a shallow 25 in³ 2-gang box instead of a 32 in³ deep 2-gang box fails inspection.",
    "walkthrough": [
      "All conductors are #12 AWG → 2.25 in³ per allowance (Table 314.16(B)).",
      "Count allowances: 6 current-carrying conductors + 1 clamp allowance + 1 EGC allowance (3 EGCs ≤ 4).",
      "Count device yokes: 2 switches × 2 allowances per yoke = 4 allowances.",
      "Total = (6 + 1 + 1 + 4) = 12 allowances × 2.25 in³ = 27.00 in³."
    ]
  },
  {
    "id": "nec-55",
    "topic": "Box & Conduit Fill",
    "section": "314.16(B)(1)",
    "citation": "NEC 2023 · 314.16(B)(1)",
    "prompt": "An unbroken #10 AWG THHN conductor passes through a pull/junction box with a 14-inch loop left inside the box for future splicing. How many conductor volume allowances does that single unbroken conductor count as?",
    "options": [
      "Zero allowances because it is not spliced",
      "One allowance (2.50 in³)",
      "Three allowances (7.50 in³)",
      "Two allowances (5.00 in³) because the unbroken loop is at least twice the 6-inch minimum free conductor length"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 314.16(B)(1), an unbroken conductor passing straight through a box counts as 1 allowance — UNLESS it has a loop or coil at least twice the minimum free conductor length required by 300.14 (2 × 6\" = 12\"), in which case it counts as TWO allowances (2 × 2.50 = 5.00 in³).",
    "examTrap": "Many techs memorize 'unbroken wire = 1 allowance' and miss the 12-inch loop rule. Leaving a generous 14-inch future loop doubles the box fill for that wire!",
    "walkthrough": [
      "Check NEC 300.14 minimum free conductor length: 6 inches.",
      "Check NEC 314.16(B)(1): an unbroken conductor with a loop ≥ 2 × 6\" (12 inches) counts as TWO conductors.",
      "Since 14 inches ≥ 12 inches, this #10 AWG conductor counts as 2 allowances.",
      "Multiply by Table 314.16(B) volume for #10 AWG: 2 × 2.50 in³ = 5.00 in³."
    ]
  },
  {
    "id": "nec-56",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(1)",
    "citation": "NEC 2023 · 314.28(A)(1)",
    "prompt": "CALCULATION: Two 3-inch EMT conduits and one 2-inch EMT conduit containing 3/0 AWG copper conductors enter the left side of a pull box and exit straight out the opposite right side. What is the minimum length of the pull box?",
    "options": [
      "24 inches",
      "18 inches",
      "28 inches",
      "32 inches"
    ],
    "correctIndex": 0,
    "takeaway": "For straight pulls containing #4 AWG or larger conductors, NEC 314.28(A)(1) requires the length of the box to be not less than 8 times the trade diameter of the LARGEST raceway: 8 × 3\" = 24 inches. Other conduits in the same row are NOT added for a straight pull!",
    "examTrap": "Do NOT add the other conduits (like you do for angle pulls). Straight pulls are simply 8 × the single largest raceway.",
    "walkthrough": [
      "Confirm 314.28 applies: conductors are #4 AWG or larger (3/0 AWG).",
      "Identify pull type: straight pull (enter one wall, exit opposite wall).",
      "Apply 314.28(A)(1) formula: Minimum length = 8 × largest raceway trade size.",
      "Calculate: 8 × 3\" = 24 inches."
    ]
  },
  {
    "id": "nec-57",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(2)",
    "citation": "NEC 2023 · 314.28(A)(2)",
    "prompt": "CALCULATION: One 3-inch conduit and two 2-inch conduits containing #2 AWG copper conductors enter the left wall of a pull box in a single row and make a 90-degree angle pull exiting the bottom wall. What is the minimum distance from the left wall to the opposite right wall?",
    "options": [
      "18 inches",
      "22 inches",
      "24 inches",
      "26 inches"
    ],
    "correctIndex": 1,
    "takeaway": "For angle or U-pulls (314.28(A)(2)), the distance from each raceway entry wall to the opposite wall must be at least 6 times the largest raceway in that row PLUS the sum of the trade sizes of all other raceways in the same row: (6 × 3\") + 2\" + 2\" = 18\" + 4\" = 22 inches.",
    "examTrap": "Using 8× (straight pull) instead of 6× + sum of others, or forgetting to add the two 2-inch conduits, are the classic mistakes on 314.28 angle-pull questions.",
    "walkthrough": [
      "Identify pull type: 90° angle pull with conductors #4 AWG and larger (#2 AWG).",
      "Apply NEC 314.28(A)(2) formula: (6 × largest raceway) + sum of other raceways in same row.",
      "Plug in trade sizes: (6 × 3\") + 2\" + 2\" = 18\" + 4\" = 22 inches.",
      "Field rule: Check BOTH walls (left-to-right AND bottom-to-top) and size the box for the larger dimension."
    ]
  },
  {
    "id": "nec-58",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(2)",
    "citation": "NEC 2023 · 314.28(A)(2)",
    "prompt": "CALCULATION: Two 2-1/2-inch conduits containing 250 kcmil conductors enter and exit the SAME bottom wall of a pull box (a U-pull). What is the minimum distance from the bottom entry wall to the opposite top wall?",
    "options": [
      "15.0 inches",
      "20.0 inches",
      "17.5 inches",
      "22.5 inches"
    ],
    "correctIndex": 2,
    "takeaway": "A U-pull uses the exact same 314.28(A)(2) formula as an angle pull: 6 times the largest raceway PLUS the sum of all other raceways in the same row on that wall. Here, both conduits are on the same wall: (6 × 2.5\") + 2.5\" = 15.0\" + 2.5\" = 17.5 inches.",
    "examTrap": "In a U-pull, the exiting conduit is in the SAME row on the SAME wall as the entering conduit, so you MUST add its diameter (+ 2.5\")!",
    "walkthrough": [
      "Identify pull type: U-pull (conductors enter and exit the same wall).",
      "List all raceways in the row on that wall: two 2-1/2\" conduits.",
      "Apply 314.28(A)(2): (6 × 2.5\") + 2.5\" = 15.0\" + 2.5\" = 17.5 inches.",
      "Field rule: You also need at least 6 × 2.5\" = 15\" between the two 2-1/2\" entries enclosing the same conductor!"
    ]
  },
  {
    "id": "nec-59",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(2)",
    "citation": "NEC 2023 · 314.28(A)(2)",
    "prompt": "CALCULATION: A 3-inch conduit containing 4/0 AWG conductors enters the left side of a pull box and makes a 90-degree turn out a 3-inch conduit on the bottom wall. What is the minimum straight-line distance required between the two 3-inch conduit entries enclosing the SAME conductor?",
    "options": [
      "12 inches",
      "15 inches",
      "24 inches",
      "18 inches"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 314.28(A)(2) has a second requirement that techs constantly forget: the distance between raceway entries enclosing the SAME conductor must be at least 6 times the trade diameter of the larger raceway (6 × 3\" = 18 inches) so the cable isn't kinked into a tight corner!",
    "examTrap": "Even if the pull box itself is 24\" × 24\", punching both 3\" knockouts right next to the bottom-left corner (only 8\" apart) violates 314.28(A)(2) and damages 4/0 insulation.",
    "walkthrough": [
      "Read the second sentence of NEC 2023 314.28(A)(2).",
      "Distance between raceway entries enclosing the same conductor ≥ 6 × trade size of the larger raceway.",
      "Calculate: 6 × 3\" = 18 inches minimum diagonal separation.",
      "Field rule: Layout your KOs near opposite corners (e.g., upper-left and lower-right) so the conductor sweeps gently through the box."
    ]
  },
  {
    "id": "nec-60",
    "topic": "Box & Conduit Fill",
    "section": "Chapter 9, Table 1 & Note 4",
    "citation": "NEC 2023 · Ch. 9 Table 1 & Note 4",
    "prompt": "You are connecting two side-by-side commercial panelboards using a 20-inch EMT conduit nipple containing 12 current-carrying #10 THHN conductors. What is the maximum allowable conduit fill percentage, and do 310.15(C)(1) bundling derating factors apply?",
    "options": [
      "60% maximum conduit fill, and NO bundling derating is required because the nipple is 24 inches or less",
      "40% maximum conduit fill, and 50% bundling derating applies",
      "53% maximum conduit fill, and 70% bundling derating applies",
      "60% maximum conduit fill, but 50% bundling derating still applies"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC Chapter 9, Note 4 to Tables, a conduit or tubing nipple not exceeding 24 inches in length between boxes, cabinets, and similar enclosures is permitted to be filled to 60% of its total cross-sectional area, AND Table 310.15(C)(1) adjustment factors do NOT apply!",
    "examTrap": "The cutoff is strictly 24 inches (≤ 24\"). A 25-inch offset between panels is NO LONGER a nipple — it drops back to 40% fill AND requires full 310.15(C)(1) bundling derating!",
    "walkthrough": [
      "Check the length of the raceway: 20 inches (which is ≤ 24 inches).",
      "Open NEC 2023 Chapter 9, Notes to Tables, Note (4).",
      "Note (4) grants two major allowances for nipples ≤ 24\": up to 60% fill AND exemption from 310.15(C)(1) bundling adjustment factors.",
      "Field rule: Keep panel-to-panel and trough-to-panel nipples 24 inches or shorter whenever possible to legally avoid bundling derating."
    ]
  },
  {
    "id": "nec-61",
    "topic": "Conductors & Ampacity",
    "section": "210.19 Info Note 3",
    "citation": "NEC 2023 · 210.19 Info Note & Ch. 9 Table 8",
    "prompt": "CALCULATION: A 240V single-phase, 40A load is fed 150 feet (one-way) using #8 AWG copper conductors (CM = 16,510; K = 12.9). What is the approximate voltage drop in volts and percentage?",
    "options": [
      "4.69V (1.95%)",
      "9.38V (3.91%)",
      "8.12V (3.38%)",
      "12.40V (5.17%)"
    ],
    "correctIndex": 1,
    "takeaway": "Use the single-phase voltage drop formula: VD = (2 × K × I × L) / CM = (2 × 12.9 × 40 × 150) / 16,510 = 154,800 / 16,510 = 9.38V. Percentage: 9.38V / 240V = 3.91% (exceeds the 3% branch-circuit recommendation, so upsizing to #6 AWG is smart practice).",
    "examTrap": "Forgetting the '2' in single-phase voltage drop (because current travels 150 ft out AND 150 ft back = 300 ft total!) cuts your answer in half to 4.69V.",
    "walkthrough": [
      "Write the single-phase voltage drop formula: VD = (2 × K × I × L) / CM.",
      "Plug in values: K = 12.9 (copper), I = 40A, L = 150 ft one-way, CM = 16,510 (#8 AWG).",
      "Calculate volts: (2 × 12.9 × 40 × 150) / 16,510 = 154,800 / 16,510 = 9.38V.",
      "Calculate percent: 9.38V ÷ 240V = 3.91%."
    ]
  },
  {
    "id": "nec-62",
    "topic": "Conductors & Ampacity",
    "section": "215.2 Info Note 2",
    "citation": "NEC 2023 · 215.2 Info Note & Ch. 9 Table 8",
    "prompt": "CALCULATION: A 208V three-phase, 60A balanced commercial load is fed 200 feet (one-way) with #4 AWG copper conductors (CM = 41,740; K = 12.9). What is the approximate three-phase voltage drop?",
    "options": [
      "7.42V (3.57%)",
      "3.71V (1.78%)",
      "6.42V (3.09%)",
      "11.12V (5.35%)"
    ],
    "correctIndex": 2,
    "takeaway": "For three-phase balanced loads, replace the '2' with √3 (1.732): VD = (1.732 × K × I × L) / CM = (1.732 × 12.9 × 60 × 200) / 41,740 = 268,113.6 / 41,740 = 6.42V, which is 6.42V / 208V = 3.09%.",
    "examTrap": "Using '2' instead of '1.732' on a three-phase problem gives 7.42V (3.57%) — always check whether the circuit is single-phase (2) or three-phase (1.732)!",
    "walkthrough": [
      "Write the three-phase voltage drop formula: VD = (1.732 × K × I × L) / CM.",
      "Plug in values: K = 12.9, I = 60A, L = 200 ft one-way, CM = 41,740 (#4 AWG).",
      "Calculate volts: (1.732 × 12.9 × 60 × 200) / 41,740 = 268,113.6 / 41,740 = 6.42V.",
      "Calculate percent: 6.42V ÷ 208V = 3.09%."
    ]
  },
  {
    "id": "nec-63",
    "topic": "Conductors & Ampacity",
    "section": "Ch. 9 Table 8",
    "citation": "NEC 2023 · Ch. 9 Table 8",
    "prompt": "CALCULATION: What is the minimum size copper conductor required to limit voltage drop to 3% on a 120V single-phase, 16A lighting circuit running 100 feet one-way? (Use K = 12.9; #12 = 6,530 cmil, #10 = 10,380 cmil, #8 = 16,510 cmil)",
    "options": [
      "#12 AWG copper",
      "#10 AWG copper",
      "#6 AWG copper",
      "#8 AWG copper"
    ],
    "correctIndex": 3,
    "takeaway": "Maximum allowed voltage drop = 120V × 0.03 = 3.60V. Rearrange the formula: CM = (2 × K × I × L) / VD = (2 × 12.9 × 16 × 100) / 3.60 = 41,280 / 3.60 = 11,467 cmil. Since #10 AWG is only 10,380 cmil, you must step up to #8 AWG copper (16,510 cmil)!",
    "examTrap": "10,380 cmil (#10 AWG) is close to 11,467 cmil, so people round down and fail the 3% spec. Never round down on circular mil area — always pick the next standard wire size UP!",
    "walkthrough": [
      "Calculate max allowable volts drop: 120V × 0.03 = 3.60V.",
      "Solve for required circular mils: CM = (2 × 12.9 × 16 × 100) / 3.60 = 41,280 / 3.60 = 11,466.7 cmil.",
      "Compare to Ch. 9 Table 8: #10 Cu = 10,380 cmil (too small), #8 Cu = 16,510 cmil (complies).",
      "Field rule: Long 120V parking-lot or landscape runs burn voltage drop fast — switching to 277V or 240V cuts conductor size dramatically."
    ]
  },
  {
    "id": "nec-64",
    "topic": "Conductors & Ampacity",
    "section": "210.19 & 215.2 Info Notes",
    "citation": "NEC 2023 · 210.19 & 215.2 Info Notes",
    "prompt": "What are the NEC Informational Note recommended maximum voltage drop percentages for a branch circuit alone and for a feeder plus branch circuit combined?",
    "options": [
      "3% for a branch circuit or feeder alone, and 5% total combined (feeder + branch circuit)",
      "5% for a branch circuit alone, and 8% total combined",
      "2% for a branch circuit alone, and 3% total combined",
      "3% for residential only; commercial buildings have no voltage drop guideline"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 210.19 and 215.2 Informational Notes recommend a maximum 3% voltage drop on the furthest outlet of a branch circuit (or on a feeder) and a maximum 5% total voltage drop for feeder and branch circuit combined. (Note: Florida Energy Conservation Code / ASHRAE 90.1 makes 2% feeder / 3% branch / 5% total MANDATORY on many commercial buildings!)",
    "examTrap": "In the base NEC, 3% / 5% is an Informational Note (not enforceable by itself except on fire pumps 695.7 and sensitive electronic equipment 647.4(D)), BUT the Florida Energy Code enforces 5% total on commercial jobs!",
    "walkthrough": [
      "Check NEC 2023 210.19 Informational Note: 3% max on branch circuit; 5% max combined feeder + branch.",
      "Check NEC 2023 215.2 Informational Note: 3% max on feeder; 5% max combined.",
      "Distinguish NEC recommendation from Florida Energy Code (FBC-EC): commercial buildings in Florida must comply with energy code voltage-drop limits.",
      "Field rule: Always check voltage drop on commercial feeders over 100 ft and remember to upsize the EGC per 250.122(B) whenever you upsize phase wires!"
    ]
  },
  {
    "id": "nec-65",
    "topic": "Conductors & Ampacity",
    "section": "310.10(G)(1)",
    "citation": "NEC 2023 · 310.10(G)(1) & (G)(2)",
    "prompt": "What is the minimum standard conductor size permitted to be connected in parallel for power feeders and services under NEC 2023 Section 310.10(G)(1)?",
    "options": [
      "#2 AWG",
      "1/0 AWG",
      "#4 AWG",
      "2/0 AWG"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 310.10(G)(1) permits aluminum, copper-clad aluminum, or copper conductors size 1/0 AWG and larger to be run in parallel. All paralleled conductors in each phase/neutral set must share 5 identical characteristics: same length, same conductor material, same circular mil area, same insulation type, and same termination method.",
    "examTrap": "Running two #2 AWG wires in parallel to save money instead of pulling one 3/0 AWG is a strict violation of 310.10(G)(1)! (Only control/instrumentation wires and frequencies ≥360 Hz have narrow exceptions.)",
    "walkthrough": [
      "Open NEC 2023 310.10(G)(1) — Conductors in Parallel: General.",
      "Verify minimum size: 1/0 AWG and larger.",
      "Check the 5 matching traits in 310.10(G)(2): length, material, circular mil area, insulation type, and termination.",
      "Physics: If one parallel wire is shorter or thicker than its twin, it has lower impedance and steals more than half the current, overheating its insulation."
    ]
  },
  {
    "id": "nec-66",
    "topic": "Branch Circuits",
    "section": "210.52(C)(2)",
    "citation": "NEC 2023 · 210.52(C)(2)",
    "prompt": "MAJOR NEC 2023 CHANGE: On a new Florida custom home with a large kitchen island, what does NEC 2023 Section 210.52(C)(2) now require regarding island and peninsular countertop receptacles?",
    "options": [
      "At least one receptacle must be mounted on the side of the island cabinet below the countertop overhang",
      "Receptacles on islands and peninsulas are now OPTIONAL, and if NOT installed, provisions (such as a junction box/wiring) must be made for a future pop-up/countertop receptacle — side-of-cabinet receptacles below the countertop are NO LONGER permitted",
      "One receptacle is required for every 9 square feet of island countertop mounted on the cabinet face",
      "Islands under 6 feet long are prohibited from having any electrical power"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 2023 completely rewrote 210.52(C)(2) after burn/scald injuries from kids pulling crock-pot cords hanging over island edges! Island/peninsula receptacles are now OPTIONAL (if omitted, you must provide future wiring provisions), and if installed, they MUST be on or above the countertop (listed pop-up or backsplash) — never below the countertop on the cabinet side!",
    "examTrap": "Still roughing standard duplex boxes into the side of kitchen island cabinets below the overhang is one of the #1 red tags on NEC 2023 Florida inspections.",
    "walkthrough": [
      "Open NEC 2023 Section 210.52(C)(2) — Island and Peninsular Countertops and Work Surfaces.",
      "Note the 2023 change: Receptacles are no longer mandatory on islands/peninsulas, eliminating the old 9-sq-ft / 18-sq-ft rule.",
      "Check 210.52(C)(3): Any receptacle installed to serve a countertop must be ON or ABOVE the countertop (pop-up assemblies listed for countertops, or above the counter) — NOT below it on the cabinet face.",
      "Field rule: If the homeowner skips a pop-up outlet, stub a capped 20A SABC whip into an accessible junction box inside the island cabinet to satisfy the future-provision rule."
    ]
  },
  {
    "id": "nec-67",
    "topic": "Branch Circuits",
    "section": "210.52(C)(1)",
    "citation": "NEC 2023 · 210.52(C)(1)",
    "prompt": "Along a residential kitchen wall countertop, what is the maximum horizontal distance from any point along the wall line to a countertop receptacle, and what is the minimum wall countertop width that requires a receptacle?",
    "options": [
      "36 inches max to a receptacle; required for countertops 18 inches or wider",
      "24 inches max to a receptacle (48 inches max between receptacles); required for wall countertops 12 inches or wider",
      "18 inches max to a receptacle; required for countertops 24 inches or wider",
      "6 feet max to a receptacle; required for countertops 12 inches or wider"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 210.52(C)(1) requires a receptacle on every kitchen wall countertop space 12 inches or wider, placed so no point along the wall line is more than 24 inches horizontally from a receptacle (which equals 48 inches maximum spacing between receptacles).",
    "examTrap": "Don't confuse general habitable room wall spacing (6 ft / 12 ft under 210.52(A)) with kitchen countertop spacing (24 in / 48 in under 210.52(C)(1)) — kitchen appliances have short 2-foot cords.",
    "walkthrough": [
      "Open NEC 2023 210.52(C)(1) — Wall Spaces.",
      "Minimum width requiring a receptacle: 12 inches or wider.",
      "Maximum distance from any point along the wall line: 24 inches (so max 48 inches between two receptacles).",
      "Field rule: Measure carefully around ranges and sinks — each separate 12-inch+ section of counter needs its own receptacle."
    ]
  },
  {
    "id": "nec-68",
    "topic": "Branch Circuits",
    "section": "210.52(E)(1)",
    "citation": "NEC 2023 · 210.52(E)(1)",
    "prompt": "On a new single-family dwelling in Florida, what is the minimum outdoor receptacle requirement at grade level, and what is the maximum mounting height?",
    "options": [
      "One outdoor receptacle at the front OR back, mounted no higher than 8 feet",
      "Two outdoor receptacles total (at least one at the front and one at the back), readily accessible from grade and mounted not more than 6-1/2 feet above grade",
      "One outdoor receptacle on every exterior wall, mounted at 48 inches",
      "One outdoor receptacle at the garage door only"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 210.52(E)(1) requires at least one outdoor GFCI-protected receptacle at the front AND one at the back of every one- and two-family dwelling, accessible while standing at grade level and located not more than 6-1/2 feet (6.5 ft) above grade.",
    "examTrap": "Don't forget 210.52(E)(3): balconies, decks, and porches attached to the dwelling and accessible from inside ALSO require at least one receptacle (regardless of square footage — NEC removed the old 20 sq ft exemption!).",
    "walkthrough": [
      "Open NEC 2023 210.52(E)(1) — One- and Two-Family Dwellings.",
      "Requirement: At least one receptacle at the front AND one at the back.",
      "Height limit: Not more than 6-1/2 feet above grade.",
      "Field rule: Use Weather-Resistant (WR), Tamper-Resistant (TR) receptacles with extra-duty in-use covers (406.9(B)(1)) and GFCI protection."
    ]
  },
  {
    "id": "nec-69",
    "topic": "Branch Circuits",
    "section": "210.52(D)",
    "citation": "NEC 2023 · 210.52(D)",
    "prompt": "In a residential bathroom, where must the required 20A GFCI receptacle be located relative to the outside edge of each basin (sink)?",
    "options": [
      "Within 3 feet of the outside edge of each basin, on a wall or partition adjacent to the basin/countertop (or on the countertop/side of basin cabinet not more than 12 inches below)",
      "Within 6 feet of the center of the bathroom",
      "Directly above the toilet tank",
      "At least 4 feet away from the sink to prevent splashing"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 210.52(D) requires at least one receptacle within 3 feet of the outside edge of EACH bathroom basin. On a double-vanity with two basins, a single receptacle centered between them complies if it is within 3 feet of the outside edge of BOTH basins.",
    "examTrap": "Never install a bathroom receptacle face-up in the countertop (406.5(F)) unless it's a listed countertop assembly, and never mount it more than 12 inches below the top of the basin on the cabinet side.",
    "walkthrough": [
      "Open NEC 2023 210.52(D) — Bathrooms.",
      "Distance rule: Within 3 feet (36 inches) of the outside edge of each basin.",
      "Location: On a wall or partition adjacent to the basin or countertop, on the countertop, or on the side/face of the basin cabinet ≤ 12 inches below the top.",
      "Field rule: On luxury double vanities in Florida homes, put one dedicated 20A GFCI duplex at EACH sink so both spouses can run hair dryers without sharing."
    ]
  },
  {
    "id": "nec-70",
    "topic": "Branch Circuits",
    "section": "210.70(A)(2)(3)",
    "citation": "NEC 2023 · 210.70(A)(2)(3)",
    "prompt": "An interior residential staircase between the first and second floor has 8 risers. What lighting control does NEC 2023 Section 210.70(A)(2)(3) require?",
    "options": [
      "A single switch at the bottom of the stairs is sufficient",
      "A wall switch at each floor level (3-way switching) is required whenever an interior stairway has 6 or more risers between floor levels",
      "3-way switching is only required when there are 10 or more risers",
      "Only a motion sensor at the top landing is permitted"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 210.70(A)(2)(3) mandates a wall-switch-controlled lighting outlet with a wall switch at EACH floor level (and landing level that includes an entryway) where an interior stairway has 6 or more risers between floor levels.",
    "examTrap": "Watch the threshold number: 6 risers (not 3, not 8, not 10). A sunken living room with 4 steps doesn't require 3-way switching; a 6-riser split-level stair DOES.",
    "walkthrough": [
      "Open NEC 2023 210.70(A)(2)(3) — Interior Stairways.",
      "Threshold: 6 or more risers between floor levels.",
      "Since 8 risers ≥ 6 risers, wall switches are required at both the bottom and top floor levels.",
      "Field rule: Remember 404.2(C) — bring a neutral conductor into at least one of the 3-way switch boxes for smart dimmers or occupancy sensors."
    ]
  },
  {
    "id": "nec-71",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.42 & 220.52",
    "citation": "NEC 2023 · Table 220.42 & 220.52",
    "prompt": "CALCULATION: Using the Standard Method for a 2,400 sq ft single-family dwelling with two Small-Appliance Branch Circuits (SABC) and one laundry circuit, what is the net general lighting and small-appliance demand load after applying Table 220.42?",
    "options": [
      "11,700 VA",
      "6,045 VA",
      "4,095 VA",
      "7,200 VA"
    ],
    "correctIndex": 1,
    "takeaway": "General lighting = 2,400 × 3 VA = 7,200 VA. Add 2 SABC (3,000 VA) + 1 laundry (1,500 VA) = 11,700 VA total. Apply Table 220.42: first 3,000 VA @ 100% = 3,000 VA; remaining 8,700 VA @ 35% = 3,045 VA. Net demand = 3,000 + 3,045 = 6,045 VA.",
    "examTrap": "Forgetting to include the 2 SABC (3,000 VA) and laundry (1,500 VA) BEFORE applying Table 220.42, or applying 35% to the entire 11,700 VA (giving 4,095 VA), are the two classic errors.",
    "walkthrough": [
      "Calculate general lighting: 2,400 sq ft × 3 VA/sq ft = 7,200 VA (220.14(J)).",
      "Add mandatory circuits (220.52): 2 SABC (3,000 VA) + 1 laundry (1,500 VA) = 4,500 VA. Subtotal = 11,700 VA.",
      "Apply Table 220.42: First 3,000 VA @ 100% = 3,000 VA; remainder (11,700 - 3,000 = 8,700 VA) @ 35% = 3,045 VA.",
      "Sum net demand: 3,000 + 3,045 = 6,045 VA."
    ]
  },
  {
    "id": "nec-72",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.53",
    "citation": "NEC 2023 · 220.53",
    "prompt": "CALCULATION: Under the Standard Method, a home has four fastened-in-place appliances: dishwasher (1,200 VA), disposal (900 VA), water heater (4,500 VA), and trash compactor (1,000 VA). What is their combined demand load under Section 220.53?",
    "options": [
      "7,600 VA (100%)",
      "3,040 VA (40%)",
      "5,700 VA (75%)",
      "6,080 VA (80%)"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 220.53 permits a 75% demand factor for FOUR OR MORE fastened-in-place appliances (excluding ranges, dryers, space heating, and A/C) in a dwelling unit: (1,200 + 900 + 4,500 + 1,000) = 7,600 VA × 0.75 = 5,700 VA.",
    "examTrap": "If there are only THREE fastened-in-place appliances, you CANNOT use 75% — you must take them at 100%! Also, NEVER include electric dryers, ranges, A/C, or space heating in the 220.53 count.",
    "walkthrough": [
      "Verify appliance count under NEC 220.53: 4 fastened-in-place appliances (qualifies for 75% demand since count ≥ 4).",
      "Confirm none are excluded (no ranges, dryers, A/C, or space heating).",
      "Sum nameplate ratings: 1,200 + 900 + 4,500 + 1,000 = 7,600 VA.",
      "Apply 75% demand factor: 7,600 VA × 0.75 = 5,700 VA."
    ]
  },
  {
    "id": "nec-73",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.54",
    "citation": "NEC 2023 · 220.54",
    "prompt": "A residential electric clothes dryer has a nameplate rating of 4,200 VA. What minimum load must be used for this dryer in a Standard Method dwelling service calculation?",
    "options": [
      "4,200 VA",
      "3,150 VA (75% of nameplate)",
      "6,000 VA",
      "5,000 VA (the greater of 5,000 VA or nameplate rating)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 220.54 mandates that the load for each household electric clothes dryer in a dwelling unit be the LARGER of 5,000 VA (watts) or the nameplate rating. Because 4,200 VA < 5,000 VA, you must use 5,000 VA.",
    "examTrap": "Using the 4,200 VA nameplate directly under-calculates the service. Only when the nameplate EXCEEDS 5,000 VA (e.g., 5,600 VA) do you use the nameplate.",
    "walkthrough": [
      "Open NEC 2023 Section 220.54 — Electric Clothes Dryers — Dwelling Unit(s).",
      "Read the rule: 5,000 watts (VA) OR the nameplate rating, whichever is LARGER.",
      "Compare 5,000 VA vs. 4,200 VA nameplate.",
      "Select the larger value: 5,000 VA."
    ]
  },
  {
    "id": "nec-74",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "Table 220.55 Note 1",
    "citation": "NEC 2023 · Table 220.55 Column C & Note 1",
    "prompt": "CALCULATION: What is the Standard Method demand load for ONE 16 kW residential electric range using Table 220.55?",
    "options": [
      "9.6 kW (9,600 VA)",
      "8.0 kW (8,000 VA)",
      "12.8 kW (12,800 VA)",
      "16.0 kW (16,000 VA)"
    ],
    "correctIndex": 0,
    "takeaway": "For a single range rated over 12 kW through 27 kW, Table 220.55 Note 1 increases the Column C demand (8 kW for 1 range) by 5% for each kW (or major fraction thereof) above 12 kW: 16 - 12 = 4 kW over → 4 × 5% = +20% → 8 kW × 1.20 = 9.6 kW (9,600 VA).",
    "examTrap": "Column C (8 kW) ONLY covers ranges up to 12 kW without adjustment! Forgetting Note 1 on a 14 kW or 16 kW luxury range is a guaranteed exam miss.",
    "walkthrough": [
      "Look up 1 range in Table 220.55, Column C: 8 kW (valid up to 12 kW).",
      "Find kW over 12 kW: 16 kW - 12 kW = 4 kW.",
      "Apply Table 220.55 Note 1: +5% per kW over 12 kW → 4 × 5% = +20%.",
      "Calculate demand: 8 kW × 1.20 = 9.6 kW (9,600 VA)."
    ]
  },
  {
    "id": "nec-75",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.60",
    "citation": "NEC 2023 · 220.60",
    "prompt": "A Florida single-family home has a 10,000 VA electric furnace (strip heat) and a 5,400 VA central air conditioner. Under NEC 2023 Section 220.60 (Noncoincident Loads), how much of these two loads is included in the Standard Method service calculation?",
    "options": [
      "15,400 VA (both loads must be added together)",
      "10,000 VA (include the larger load and omit the smaller 5,400 VA A/C load)",
      "5,400 VA (only A/C counts in Florida)",
      "11,500 VA (100% of A/C plus 65% of heat)"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 220.60, where it is unlikely that two or more noncoincident loads (like central A/C and central space heating) will be in use simultaneously, you are permitted to OMIT the smaller load(s) and include only the largest (10,000 VA).",
    "examTrap": "Watch out for heat pumps with supplemental strip heat! If the strip heat can run AT THE SAME TIME as the heat pump compressor, they ARE coincident — you can only omit the cooling-only A/C load against the heating load.",
    "walkthrough": [
      "Open NEC 2023 Section 220.60 — Noncoincident Loads.",
      "Compare central electric furnace (10,000 VA) vs. central A/C (5,400 VA).",
      "Because heating and cooling will not operate simultaneously, omit the smaller 5,400 VA load.",
      "Include 10,000 VA in the Standard Method calculation."
    ]
  },
  {
    "id": "nec-76",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.82(B)",
    "citation": "NEC 2023 · 220.82(B)",
    "prompt": "CALCULATION: Using the Dwelling Unit Optional Calculation (220.82(B)), a home's general loads (lighting, 2 SABC, laundry, range, dryer, water heater, dishwasher, disposal) total 34,000 VA at nameplate. What is the net general demand load BEFORE adding HVAC?",
    "options": [
      "13,600 VA",
      "23,600 VA",
      "19,600 VA",
      "25,500 VA"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 220.82(B), sum all general loads at 100% nameplate (34,000 VA), then take the FIRST 10,000 VA at 100% (10,000 VA) and the REMAINDER (24,000 VA) at 40% (9,600 VA): 10,000 + 9,600 = 19,600 VA.",
    "examTrap": "Unlike the Standard Method, the Optional Method (220.82) puts the range and dryer into the 10 kVA @ 100% + 40% bucket at nameplate (do NOT apply Table 220.55 first!).",
    "walkthrough": [
      "Total connected general loads = 34,000 VA (220.82(B)(1)–(4)).",
      "Take the first 10,000 VA at 100% = 10,000 VA.",
      "Take the remainder (34,000 - 10,000 = 24,000 VA) at 40%: 24,000 × 0.40 = 9,600 VA.",
      "Add them together: 10,000 + 9,600 = 19,600 VA."
    ]
  },
  {
    "id": "nec-77",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.82(C)(4)",
    "citation": "NEC 2023 · 220.82(C)(4)",
    "prompt": "CALCULATION: Under the Dwelling Optional Method (220.82(C)), a Florida home has a 5,000 VA heat pump compressor with 10,000 VA of supplemental electric strip heat that CAN operate simultaneously with the compressor. What HVAC/heating demand load must be added?",
    "options": [
      "15,000 VA (100% of both)",
      "10,000 VA (largest only)",
      "9,750 VA (65% of both)",
      "11,500 VA (100% of the 5,000 VA heat pump compressor + 65% of the 10,000 VA supplemental heat)"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 220.82(C)(4), when a heat pump has supplemental electric resistance heat that can run concurrently with the compressor, calculate 100% of the heat pump compressor (5,000 VA) PLUS 65% of the supplemental electric heat (10,000 × 0.65 = 6,500 VA) = 11,500 VA.",
    "examTrap": "Only if the heat pump control locks out the compressor when strip heat runs do you omit the compressor. Standard Florida air handlers run the compressor AND 10 kW strip heat together during cold snaps!",
    "walkthrough": [
      "Open NEC 2023 220.82(C) — Heating and Air-Conditioning Load.",
      "Look at item (4): 100% of heat pump compressor + 65% of supplemental electric heating if they can operate simultaneously.",
      "Calculate: 5,000 VA (100%) + (10,000 VA × 0.65 = 6,500 VA).",
      "Total HVAC demand = 5,000 + 6,500 = 11,500 VA."
    ]
  },
  {
    "id": "nec-78",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "625.41 & 625.42",
    "citation": "NEC 2023 · 625.41 & 625.42",
    "prompt": "CALCULATION: A homeowner buys a 48A hardwired Level 2 EV charger (Tesla Wall Connector). What is the minimum branch-circuit OCPD rating and conductor ampacity required under Article 625?",
    "options": [
      "60A circuit (48A × 125% = 60A continuous load)",
      "50A circuit (48A is under 50A)",
      "48A circuit on a 50A breaker",
      "70A circuit (48A × 150%)"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 625.41 explicitly classifies Electric Vehicle Supply Equipment (EVSE) as a CONTINUOUS LOAD! Multiply maximum charging current by 125%: 48A × 1.25 = 60A minimum branch-circuit overcurrent device and conductor ampacity.",
    "examTrap": "Remember wire temperature ratings too! #6 AWG copper NM-B (Romex) is only rated 55A (60°C column per 334.80) — NOT 60A! For a 60A continuous EV charger circuit, you MUST pull #6 AWG THHN in conduit (65A at 75°C) or #4 AWG NM-B (70A at 60°C)!",
    "walkthrough": [
      "Check NEC 2023 625.41: EVSE is classified as a continuous load (125% multiplier).",
      "Calculate minimum circuit rating: 48A × 1.25 = 60A.",
      "Select standard OCPD from 240.6(A): 60A 2-pole breaker.",
      "Field rule: Use #6 AWG THHN copper in EMT/PVC (65A @ 75°C) or #4 AWG NM-B — NEVER #6 NM-B (55A) on a 48A continuous EV charger!"
    ]
  },
  {
    "id": "nec-79",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.83(A)",
    "citation": "NEC 2023 · 220.83(A)",
    "prompt": "When using the Optional Calculation for an EXISTING dwelling unit (Section 220.83) to see if an existing 150A panel can handle a new EV charger or remodel load, what is the 100% / 40% demand threshold?",
    "options": [
      "First 10,000 VA at 100%, remainder at 40%",
      "First 8,000 VA at 100%, remainder at 40% (with A/C or heating added at 100%)",
      "First 3,000 VA at 100%, remainder at 35%",
      "All loads at 100% with no demand factors"
    ],
    "correctIndex": 1,
    "takeaway": "Unlike new dwellings in 220.82 (10 kVA @ 100% + 40%), NEC 220.83 for EXISTING dwelling units takes the FIRST 8,000 VA (8 kVA) at 100% and the remainder at 40%, then adds the larger of A/C or space heating at 100% (when adding A/C or heat per 220.83(B)).",
    "examTrap": "Mixing up 10 kVA (new home, 220.82) vs. 8 kVA (existing home, 220.83) is one of the sharpest Master Electrician exam distinctions.",
    "walkthrough": [
      "Check whether the home is NEW (220.82) or EXISTING (220.83).",
      "Open NEC 2023 220.83(A)/(B) — Existing Dwelling Unit.",
      "Threshold: First 8,000 VA at 100%, remainder of general/appliance loads at 40%.",
      "Field rule: Use 220.83 (or 220.87 actual 30-day utility demand data!) when evaluating Florida service upgrades for EV chargers or pool equipment."
    ]
  },
  {
    "id": "nec-80",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "702.4(A)(2)",
    "citation": "NEC 2023 · 702.4(A)(2)(a) & (b)",
    "prompt": "You are installing a 22 kW whole-home standby generator with an AUTOMATIC Transfer Switch (ATS) on a 200A residential service whose calculated Article 220 load is 28 kW. What does NEC 702.4(A)(2)(b) require?",
    "options": [
      "An ATS can be installed without load shedding because homeowners won't run everything at once",
      "A 22 kW generator can never be used on a 200A service",
      "With an automatic transfer switch, the generator must handle the FULL calculated load being transferred UNLESS an Energy Management System (EMS / load-shedding modules) automatically sheds loads to keep demand within the 22 kW generator rating",
      "Only a manual transfer switch requires load management"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 702.4(A)(2)(b), an automatic transfer switch (ATS) must be paired with a generator sized for the FULL Article 220 calculated load of all circuits transferred — OR equipped with an automatic Energy Management System (load-shedding modules for A/C, range, dryer, EV) so the generator is never overloaded.",
    "examTrap": "With a MANUAL transfer switch (702.4(A)(2)(a)), the homeowner chooses which loads to turn on; with an AUTOMATIC transfer switch (702.4(A)(2)(b)), the generator starts automatically while the owner is away, so automatic load shedding is mandatory if the generator is smaller than the full calculated load!",
    "walkthrough": [
      "Compare 702.4(A)(2)(a) (Manual transfer — owner selects loads) vs. 702.4(A)(2)(b) (Automatic transfer).",
      "Under 702.4(A)(2)(b), ATS requires either full Article 220 capacity OR an automatic Energy Management System (EMS).",
      "Since 22 kW < 28 kW calculated load, you MUST install load-shedding modules (e.g., Generac SMM modules) on heavy loads like A/C, EV charger, or range.",
      "Field rule: Always document your load-shedding schedule on the permit package for Florida generator inspections."
    ]
  },
  {
    "id": "nec-81",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "Table 220.12",
    "citation": "NEC 2023 · Table 220.12 & Note a",
    "prompt": "CALCULATION: Under NEC 2023 Table 220.12, what is the minimum calculated general lighting load for a 5,000 sq ft commercial office building?",
    "options": [
      "17,500 VA (3.5 VA/sq ft)",
      "8,125 VA (1.3 VA/sq ft × 125%)",
      "10,000 VA (2.0 VA/sq ft)",
      "6,500 VA (1.3 VA/sq ft — the 125% continuous-load multiplier is ALREADY included in Table 220.12)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 2020/2023 dramatically modernized Table 220.12 for LED lighting: Office Buildings dropped from 3.5 VA/sq ft to 1.3 VA/sq ft! Even better, Footnote 'a' states that the 125% continuous-load multiplier is ALREADY built into Table 220.12 values: 5,000 × 1.3 = 6,500 VA (do NOT multiply by 1.25 again!).",
    "examTrap": "Multiplying by the old 3.5 VA/sq ft (from NEC 2017) OR multiplying 6,500 VA by an extra 125% (giving 8,125 VA) are the two biggest commercial load-calc traps in NEC 2023.",
    "walkthrough": [
      "Open NEC 2023 Table 220.12 — General Lighting Loads by Non-Dwelling Occupancy.",
      "Look up 'Office Buildings': 1.3 VA per square foot.",
      "Read Footnote 'a' at the bottom of Table 220.12: the 125% continuous load multiplier is ALREADY included.",
      "Calculate: 5,000 sq ft × 1.3 VA/sq ft = 6,500 VA."
    ]
  },
  {
    "id": "nec-82",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.14(I) & Table 220.44",
    "citation": "NEC 2023 · 220.14(I) & Table 220.44",
    "prompt": "CALCULATION: A commercial office TI has 100 general-use duplex receptacles. Using 180 VA per yoke (220.14(I)) and Table 220.44 demand factors, what is the net calculated receptacle demand load?",
    "options": [
      "14,000 VA",
      "18,000 VA",
      "9,000 VA",
      "12,000 VA"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 220.14(I), calculate general-use commercial receptacles at 180 VA per strap/yoke: 100 × 180 VA = 18,000 VA. Apply Table 220.44: first 10,000 VA @ 100% = 10,000 VA; remaining 8,000 VA @ 50% = 4,000 VA → Total = 14,000 VA.",
    "examTrap": "A duplex receptacle is ONE yoke (180 VA), and a quad (two duplexes in a 2-gang box) is TWO yokes (360 VA). Also, commercial receptacles are NOT continuous loads unless actually running continuously for 3+ hours!",
    "walkthrough": [
      "Multiply receptacle straps by 180 VA (220.14(I)): 100 × 180 VA = 18,000 VA.",
      "Apply Table 220.44 — Demand Factors for Non-Dwelling Receptacle Loads.",
      "First 10,000 VA @ 100% = 10,000 VA; remainder (18,000 - 10,000 = 8,000 VA) @ 50% = 4,000 VA.",
      "Sum: 10,000 + 4,000 = 14,000 VA."
    ]
  },
  {
    "id": "nec-83",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.14(H)",
    "citation": "NEC 2023 · 220.14(H)(1) & (H)(2)",
    "prompt": "CALCULATION: You install 20 feet of fixed multioutlet assembly (Plugmold) along a commercial electronics test bench where multiple test instruments ARE likely to be used simultaneously. What is the minimum calculated load?",
    "options": [
      "720 VA (180 VA per 5 feet)",
      "3,600 VA (180 VA per 1 foot)",
      "1,800 VA (180 VA per 2 feet)",
      "2,400 VA (120 VA per 1 foot)"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 220.14(H), fixed multioutlet assemblies are calculated at 180 VA per 5 feet where appliances are UNLIKELY to be used simultaneously, OR 180 VA per 1 foot where appliances ARE likely to be used simultaneously: 20 ft × 180 VA/ft = 3,600 VA.",
    "examTrap": "Read the wording carefully! 'Unlikely to be simultaneous' = divide by 5 ft (720 VA). 'Likely to be simultaneous' (labs, test benches, POS counters) = every 1 ft (3,600 VA) — a 5× difference!",
    "walkthrough": [
      "Open NEC 2023 220.14(H) — Fixed Multioutlet Assemblies.",
      "Check usage condition: 'likely to be used simultaneously' → item (2): 180 VA for each 1 foot (or fraction thereof).",
      "Multiply: 20 feet × 180 VA/ft = 3,600 VA.",
      "Field rule: On a 20A, 120V circuit (2,400 VA max), 20 feet of simultaneous-use Plugmold requires at least TWO 20A circuits!"
    ]
  },
  {
    "id": "nec-84",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "Table 220.56",
    "citation": "NEC 2023 · Table 220.56",
    "prompt": "CALCULATION: A restaurant kitchen has 5 pieces of commercial electric kitchen equipment (fryer, griddle, steamer, dishwasher, booster heater) with a combined connected load of 40,000 VA. Using Table 220.56, what is the feeder demand load?",
    "options": [
      "40,000 VA (100%)",
      "32,000 VA (80%)",
      "28,000 VA (70%)",
      "26,000 VA (65%)"
    ],
    "correctIndex": 2,
    "takeaway": "Table 220.56 gives demand factors for commercial kitchen equipment: 1–2 units = 100%, 3 units = 90%, 4 units = 80%, 5 units = 70%, 6+ units = 65%. For 5 units: 40,000 VA × 0.70 = 28,000 VA (always check that the result isn't less than the sum of the two largest units!).",
    "examTrap": "Never let the Table 220.56 calculated demand drop BELOW the sum of the two largest kitchen equipment loads (220.56 final sentence) — and never include space heating, ventilating, or air-conditioning in Table 220.56!",
    "walkthrough": [
      "Count qualifying commercial kitchen equipment units: 5 units.",
      "Look up 5 units in NEC 2023 Table 220.56: 70% demand factor.",
      "Multiply: 40,000 VA × 0.70 = 28,000 VA.",
      "Sanity check per 220.56: ensure 28,000 VA is ≥ the sum of the two largest pieces of equipment."
    ]
  },
  {
    "id": "nec-85",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.14(F) & 600.5(A)",
    "citation": "NEC 2023 · 220.14(F) & 600.5(A)",
    "prompt": "Every commercial building and commercial occupancy accessible to pedestrians must have at least one 20A branch circuit for an exterior sign or outline lighting system. What minimum load must be included in the feeder/service calculation for this sign circuit?",
    "options": [
      "180 VA",
      "600 VA",
      "2,400 VA",
      "1,200 VA"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 600.5(A) mandates at least one 20A branch circuit for sign/outline lighting at each pedestrian-accessible commercial occupancy, and NEC 220.14(F) requires calculating each required sign circuit at a minimum of 1,200 VA.",
    "examTrap": "Even if the tenant says 'we're not putting up a lit sign yet,' 600.5(A) still requires the dedicated 20A sign circuit and 220.14(F) still requires 1,200 VA in the load calculation!",
    "walkthrough": [
      "Check NEC 2023 600.5(A): at least one 20A branch circuit for sign/outline lighting per pedestrian-accessible commercial occupancy.",
      "Check NEC 2023 220.14(F): Sign and outline lighting loads shall be calculated at a minimum of 1,200 VA for each required branch circuit.",
      "Note: No other loads are permitted on that dedicated 20A sign circuit.",
      "Field rule: Always include a 20A dedicated sign circuit stubbed to the storefront fascia with a timeclock/photocell on every commercial TI bid."
    ]
  },
  {
    "id": "nec-86",
    "topic": "Services & Working Space",
    "section": "230.24(B)",
    "citation": "NEC 2023 · 230.24(B)(1)–(4)",
    "prompt": "What are the minimum NEC 2023 vertical clearances above final grade for 120/240V overhead service-drop conductors over (1) residential sidewalks/pedestrian areas, (2) residential driveways, and (3) public streets/alleys/parking areas subject to truck traffic?",
    "options": [
      "10 ft pedestrian / 12 ft residential driveway / 18 ft public streets & truck areas",
      "8 ft pedestrian / 10 ft residential driveway / 15 ft public streets",
      "12 ft pedestrian / 15 ft residential driveway / 20 ft public streets",
      "10 ft everywhere regardless of traffic"
    ],
    "correctIndex": 0,
    "takeaway": "Memorize the NEC 230.24(B) overhead clearance ladder for 120/240V (≤150V to ground): 10 ft above finished grade/sidewalks (pedestrians only), 12 ft above residential property and driveways (≤300V to ground), and 18 ft above public streets, alleys, roads, and parking areas subject to truck traffic.",
    "examTrap": "A 15-ft clearance applies to commercial areas NOT subject to truck traffic where voltage exceeds 300V to ground — any parking lot or street with delivery trucks requires 18 feet!",
    "walkthrough": [
      "Open NEC 2023 230.24(B) — Vertical Clearance for Overhead Service Conductors.",
      "Item (1): 10 ft above finished grade/sidewalks accessible only to pedestrians (≤150V to ground).",
      "Item (2): 12 ft above residential property and driveways (≤300V to ground).",
      "Item (4): 18 ft above public streets, alleys, roads, and parking areas subject to truck traffic."
    ]
  },
  {
    "id": "nec-87",
    "topic": "Services & Working Space",
    "section": "230.71(B)",
    "citation": "NEC 2023 · 230.71(B)",
    "prompt": "Under NEC 2023 Section 230.71(B), can you install a new 400A commercial Main Lug Only (MLO) 'split-bus' panelboard with six 2-pole breakers inside a SINGLE enclosure as the building's service disconnecting means?",
    "options": [
      "Yes — the six-disconnect rule always allows six breakers in a single MLO panel",
      "No — NEC 2020/2023 eliminated the single-enclosure 6-breaker MLO rule; two to six service disconnects must now be in SEPARATE enclosures (or separated by barriers in switchgear/metering centers) so you cannot touch live line-side busbars while working on one disconnect",
      "Yes — as long as all six breakers are labeled 'MAIN'",
      "No — NEC 2023 only allows ONE service disconnect per building"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 2020/2023 230.71(B) closed a huge safety loophole! You can still have up to 6 service disconnects grouped together, BUT they must be in SEPARATE enclosures, separate vertical switchboard sections, or individual barriered compartments — NEVER a single-enclosure 6-breaker MLO panelboard!",
    "examTrap": "Old-school electricians still try to install a 6-breaker MLO panelboard as a service main. Under NEC 2023 230.71(B), that fails inspection immediately.",
    "walkthrough": [
      "Open NEC 2023 230.71(B) — Two to Six Service Disconnecting Means.",
      "Review the 4 permitted arrangements: separate enclosures, separate vertical switchboard sections, metering centers, or switchgear compartments.",
      "Safety physics: Turning off 1 breaker in a single-enclosure MLO panel leaves the entire busbar energized right next to your hands.",
      "Field rule: On 400A residential/commercial services, use a dual-main meter-main (2 separate barriered disconnects) or a single 400A main breaker."
    ]
  },
  {
    "id": "nec-88",
    "topic": "Services & Working Space",
    "section": "230.67",
    "citation": "NEC 2023 · 230.67(A)–(D)",
    "prompt": "Under NEC 2023 Section 230.67, when you install a new residential service OR replace an existing residential service panelboard, what surge protection is required?",
    "options": [
      "Surge protection is optional in Florida",
      "A Type 3 plug-in surge strip at the TV",
      "A listed Type 1 or Type 2 Surge Protective Device (SPD) integral with or immediately adjacent to the service equipment",
      "A Type 4 SPD installed at the utility transformer"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 2023 230.67 requires a listed Type 1 or Type 2 SPD on ALL new AND replaced dwelling unit services (plus dormitories, hotel/motel guest rooms, and nursing home sleeping units in NEC 2023!). Especially vital in Florida, the lightning capital of the US.",
    "examTrap": "230.67(D) applies to SERVICE REPLACEMENTS too — not just new construction! Always include a Siemens Type 2 SPD on every residential panel swap quote.",
    "walkthrough": [
      "Open NEC 2023 Section 230.67 — Surge Protection.",
      "Verify required type (230.67(C)): Type 1 or Type 2 SPD.",
      "Verify location (230.67(B)): Integral part of the service equipment or immediately adjacent thereto.",
      "Verify replacements (230.67(D)): Required whenever service equipment is replaced."
    ]
  },
  {
    "id": "nec-89",
    "topic": "Services & Working Space",
    "section": "230.95",
    "citation": "NEC 2023 · 230.95",
    "prompt": "Which commercial electrical service requires Ground-Fault Protection of Equipment (GFPE) under NEC 2023 Section 230.95?",
    "options": [
      "Any 120/208V service rated 400A or more",
      "Any 240V delta service rated 1,000A or more",
      "Any single-phase residential service over 400A",
      "Solidly grounded wye services of more than 150V to ground (such as 480Y/277V) with a service disconnecting means rated 1,000A or more"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 230.95 mandates GFPE (max 1,200A pickup, max 1-second delay for ≥3,000A ground faults) on solidly grounded wye services exceeding 150V to ground (480Y/277V = 277V to ground) where any service disconnect is rated 1,000A or more. 480V arcing ground faults can sustain themselves and burn down switchgear without tripping a 1,000A main breaker!",
    "examTrap": "208Y/120V is only 120V to ground (NOT over 150V to ground), so a 1,200A 208Y/120V service does NOT require 230.95 GFPE — only 480Y/277V (and higher) at ≥1,000A does!",
    "walkthrough": [
      "Open NEC 2023 230.95 — Ground-Fault Protection of Equipment.",
      "Check all 3 triggers: (1) solidly grounded wye, (2) >150V to ground (≤1,000V phase-to-phase), (3) disconnect rated ≥1,000A.",
      "480Y/277V has 277V to ground (>150V), so any 1,000A+ main disconnect triggers 230.95.",
      "Field rule: Remember 230.95(C) — GFPE MUST be performance-tested on site by a qualified testing agency before final energization, with a written test record kept for the AHJ!"
    ]
  },
  {
    "id": "nec-90",
    "topic": "Services & Working Space",
    "section": "408.36 & 408.41",
    "citation": "NEC 2023 · 408.41",
    "prompt": "Inside a commercial or residential panelboard, can you land TWO grounded (neutral) conductors from two different branch circuits under the same neutral bar terminal screw?",
    "options": [
      "No — each grounded (neutral) conductor must terminate in its own individual terminal (408.41)",
      "Yes — up to two #12 or #14 neutrals are always allowed per terminal",
      "Yes — as long as both circuits are on the same phase",
      "No — unless the panel is a subpanel"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 408.41 strictly mandates: 'Each grounded conductor shall terminate within the panelboard in an individual terminal that is not also used for another conductor.' Double-lugged neutrals can overheat, loosen, and cause dangerous open-neutral overvoltages on multiwire branch circuits.",
    "examTrap": "Many panelboards allow TWO equipment grounding conductors (EGCs) of the same size under one ground-bar screw (check the panel label!), which fools helpers into double-tapping NEUTRALS too. Neutrals are ALWAYS one wire per hole!",
    "walkthrough": [
      "Open NEC 2023 Section 408.41 — Grounded Conductor Terminations.",
      "Rule: One grounded (neutral) conductor per individual terminal — zero exceptions for separate branch circuits.",
      "Contrast with EGCs: Ground bars often allow 2–3 identical-size EGCs per terminal ONLY if explicitly listed on the panelboard label (110.3(B)).",
      "Field rule: Never double-tap a neutral screw — if a panel is short on neutral lugs, add a listed neutral lug kit."
    ]
  },
  {
    "id": "nec-91",
    "topic": "Services & Working Space",
    "section": "Table 110.26(A)(1)",
    "citation": "NEC 2023 · Table 110.26(A)(1)",
    "prompt": "You are installing a 480Y/277V commercial panelboard directly across a narrow electrical room hallway from a concrete block wall (grounded surface = Condition 2). What is the minimum clear working space depth in front of the 480V panel?",
    "options": [
      "3 feet (36 inches)",
      "3-1/2 feet (42 inches)",
      "4 feet (48 inches)",
      "5 feet (60 inches)"
    ],
    "correctIndex": 1,
    "takeaway": "In Table 110.26(A)(1), 480Y/277V is 277V to ground (row '151–600V'). Concrete, brick, or tile walls are explicitly considered GROUNDED surfaces (Condition 2). Reading across '151–600V' to Condition 2 gives 3-1/2 feet (42 inches) minimum depth!",
    "examTrap": "At 120/208V (0–150V to ground), Condition 1, 2, and 3 are ALL 3 feet. At 480Y/277V (151–600V to ground), Condition 1 = 3 ft, Condition 2 (concrete/block wall or grounded metal) = 3.5 ft, and Condition 3 (exposed live parts on both sides, facing panels!) = 4 ft!",
    "walkthrough": [
      "Determine nominal voltage to ground: 480Y/277V → 277V to ground (falls in 151–600V row).",
      "Determine Condition: Concrete block wall is a grounded surface → Condition 2.",
      "Read Table 110.26(A)(1) for 151–600V, Condition 2: 3-1/2 feet (42 inches).",
      "Field rule: If two 480V panels face each other across a corridor, that's Condition 3 — you MUST leave 4 feet (48 inches) between them!"
    ]
  },
  {
    "id": "nec-92",
    "topic": "Services & Working Space",
    "section": "110.26(C)(2) & (C)(3)",
    "citation": "NEC 2023 · 110.26(C)(2) & (C)(3)",
    "prompt": "A commercial electrical room contains a 1,600A main switchboard that is 8 feet wide. What special egress and door-hardware rules apply under NEC 2023 Section 110.26(C)(2) and (C)(3)?",
    "options": [
      "One standard 30-inch inward-swinging door with a deadbolt is fine",
      "Two entrances (one at each end of the working space) are required, and personnel doors within 25 feet must open IN THE DIRECTION OF EGRESS and be equipped with listed panic hardware",
      "Only one entrance is needed if the room has an LED exit sign",
      "Panic hardware is only required for switchgear over 4,000A"
    ],
    "correctIndex": 1,
    "takeaway": "For large equipment rated 1,200A or more AND over 6 feet wide (110.26(C)(2)), you must provide one entrance at EACH end of the working space (unless unobstructed egress or double working depth applies). And for equipment ≥800A (110.26(C)(3)), personnel doors within 25 ft MUST open outward in the direction of egress with listed panic hardware — no doorknobs that you can't turn with burned hands!",
    "examTrap": "Notice the two DIFFERENT amp thresholds: 1,200A (+ >6 ft wide) triggers TWO entrances (110.26(C)(2)), while 800A triggers outward-swinging doors with PANIC HARDWARE (110.26(C)(3))!",
    "walkthrough": [
      "Check 110.26(C)(2): 1,600A ≥ 1,200A AND 8 ft > 6 ft wide → two entrances required (one at each end, ≥24\" wide × 6.5' high).",
      "Check 110.26(C)(3): 1,600A ≥ 800A → doors within 25 ft must swing in direction of egress with listed panic hardware.",
      "Safety physics: If an arc flash injures an electrician's hands, they can push a panic bar with their hip or shoulder to escape.",
      "Field rule: Always check electrical room door swing and panic hardware on commercial TI plans before rough-in."
    ]
  },
  {
    "id": "nec-93",
    "topic": "Services & Working Space",
    "section": "110.26(E)(1)(a)",
    "citation": "NEC 2023 · 110.26(E)(1)(a)",
    "prompt": "A plumber wants to run a 2-inch copper chilled-water pipe horizontally 4 feet directly above an indoor commercial panelboard. Why must you stop them?",
    "options": [
      "Copper pipes cannot be within 10 feet of any electrical room",
      "Only PVC pipes are allowed above panelboards",
      "The dedicated electrical space directly above the footprint of the panelboard extends 6 feet above the panel (or to the structural ceiling, if lower) and must remain completely free of foreign piping, ducts, or leak-protection apparatus",
      "Pipes are allowed 2 feet above a panel if they are insulated"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 110.26(E)(1)(a) reserves the exact width and depth of indoor switchboards, switchgear, panelboards, and MCCs from the floor to 6 feet above the equipment (or to the structural ceiling, if lower) as DEDICATED ELECTRICAL SPACE. No plumbing, sprinkler pipes, or HVAC ducts are permitted inside that 6-ft zone!",
    "examTrap": "A suspended drop ceiling (T-bar grid) is NOT a 'structural ceiling' — the 6-ft dedicated space extends right through the drop ceiling up to 6 ft above the panel (or the concrete deck above). Foreign pipes ABOVE 6 ft are allowed ONLY with drip-pan leak protection!",
    "walkthrough": [
      "Open NEC 2023 110.26(E)(1)(a) — Dedicated Electrical Space (Indoor).",
      "Zone: footprint of panelboard (width × depth), from floor to 6 feet above top of panel (or structural ceiling, if lower).",
      "Since 4 feet is inside the 6-foot dedicated zone, the chilled-water pipe is strictly prohibited.",
      "Field rule: Coordinate early with mechanical and plumbing trades so no condensate drains, water lines, or VAV ducts cross over panel footprints."
    ]
  },
  {
    "id": "nec-94",
    "topic": "Services & Working Space",
    "section": "110.24(A)",
    "citation": "NEC 2023 · 110.24(A)",
    "prompt": "On a commercial tenant improvement (like an Amazon or Concentra build-out), what must be legibly field-marked on the service equipment under NEC 2023 Section 110.24(A)?",
    "options": [
      "Only the name of the electrical contractor",
      "The connected load in kVA only",
      "The utility transformer serial number",
      "The maximum Available Fault Current (AFC) at the service equipment AND the date the fault-current calculation was performed"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 110.24(A) requires service equipment in other-than-dwelling units to be legibly marked in the field with (1) the maximum available fault current (e.g., '27,500 A RMS Symmetrical') AND (2) the date the calculation was performed — durable enough to withstand the environment.",
    "examTrap": "Leaving off the DATE of the calculation fails 110.24(A)! And if a utility transformer upgrade later increases AFC, 110.24(B) requires recalculating and re-marking.",
    "walkthrough": [
      "Open NEC 2023 110.24(A) — Available Fault Current: Field Marking.",
      "Applies to: Service equipment in other-than-dwelling units.",
      "Required info: Maximum available fault current + date of calculation.",
      "Field rule: Order an engraved phenolic placard (e.g., 'MAX AVAILABLE FAULT CURRENT: 27,500 A · CALC DATE: 12/2026') for every commercial service panel."
    ]
  },
  {
    "id": "nec-95",
    "topic": "Services & Working Space",
    "section": "110.16(B)",
    "citation": "NEC 2023 · 110.16(B)",
    "prompt": "Under NEC 2023 Section 110.16(B), which commercial service equipment and feeder-supplied equipment requires a PERMANENT arc-flash label showing nominal system voltage, available fault current, clearing time, and date of label?",
    "options": [
      "Service equipment and feeder-supplied equipment rated 1,000 amperes or more in other-than-dwelling units",
      "Every 100A commercial lighting panel",
      "Only residential 200A services",
      "Only medium-voltage switchgear above 1,000V"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 2023 expanded 110.16(B) from 1,200A down to 1,000A (and added feeder-supplied equipment ≥1,000A)! Permanent arc-flash labels must be applied in accordance with industry practice (NFPA 70E) showing system voltage, AFC, clearing time, and date.",
    "examTrap": "NEC 2020 set the 110.16(B) threshold at 1,200A for service equipment only; NEC 2023 lowered it to 1,000A AND added feeder-supplied equipment ≥1,000A!",
    "walkthrough": [
      "Open NEC 2023 110.16(B) — Service Equipment and Feeder-Supplied Equipment.",
      "Check the 2023 threshold: 1,000 amperes or more (other-than-dwelling units).",
      "Check required data: permanent arc-flash warning label per applicable industry practice (NFPA 70E).",
      "Field rule: Note that general arc-flash warning labels (110.16(A)) are still required on ALL commercial switchboards, panelboards, and industrial control panels regardless of amperage."
    ]
  },
  {
    "id": "nec-96",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.4(B) & 240.4(C)",
    "citation": "NEC 2023 · 240.4(B) & (C)",
    "prompt": "A feeder using 350 kcmil THHN copper conductors (75°C ampacity = 310A) feeds a panelboard with a 305A calculated load. Can you protect it with a 350A circuit breaker? What if the feeder was 850A using conductors rated 840A?",
    "options": [
      "Both can use the next standard OCPD size up",
      "The 310A feeder CAN use the next size up (350A) under 240.4(B) because it is ≤800A; the 840A feeder CANNOT use the next size up because over 800A (240.4(C)), conductor ampacity must EQUAL OR EXCEED the OCPD rating",
      "Neither can use the next size up",
      "Only the 840A feeder can use the next size up"
    ],
    "correctIndex": 1,
    "takeaway": "The 'Next Size Up Rule' (240.4(B)) ONLY applies to overcurrent devices rated 800A or less (and not supplying multi-outlet receptacle branch circuits). Above 800A (240.4(C)), you can NEVER round up — the conductor ampacity MUST be equal to or greater than the OCPD rating!",
    "examTrap": "For a 1,000A commercial service or feeder, three parallel 400 kcmil Cu sets (3 × 335A = 1,005A) works, whereas three parallel 350 kcmil Cu sets (3 × 310A = 930A) FAILS 240.4(C) because 930A < 1,000A!",
    "walkthrough": [
      "Check 240.4(B): OCPD ≤ 800A, 310A is not a standard size in 240.6(A) → next standard size up (350A) is permitted.",
      "Check 240.4(C): OCPD > 800A → next-size-up rule is PROHIBITED.",
      "Therefore, an 840A conductor cannot be protected by a 1,000A breaker — conductor ampacity must be ≥ 1,000A.",
      "Field rule: Always double-check parallel conductor ampacity on 1,000A and 1,200A services against 240.4(C)."
    ]
  },
  {
    "id": "nec-97",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.6(A)",
    "citation": "NEC 2023 · Table 240.6(A)",
    "prompt": "Which of the following is a STANDARD ampere rating for fuses and inverse-time circuit breakers listed in NEC 2023 Section 240.6(A)?",
    "options": [
      "65A",
      "75A",
      "70A",
      "95A"
    ],
    "correctIndex": 2,
    "takeaway": "Memorize the NEC 240.6(A) standard OCPD sizes: 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 110, 125, 150, 175, 200, 225, 250, 300, 350, 400, 450, 500, 600, 700, 800, 1000, 1200... Notice that 55A, 65A, 75A, 85A, and 95A are NOT standard OCPD sizes!",
    "examTrap": "When #6 AWG copper (65A @ 75°C) is protected using 240.4(B) next-size-up, the next standard breaker above 65A is 70A — NOT 65A!",
    "walkthrough": [
      "Open NEC 2023 Table 240.6(A) — Standard Ampere Ratings for Fuses and Inverse Time Circuit Breakers.",
      "Check the 50A–100A range: 50, 60, 70, 80, 90, 100 (steps of 10A after 50A!).",
      "65A, 75A, and 95A do not exist in Table 240.6(A).",
      "Select 70A as the only standard rating listed."
    ]
  },
  {
    "id": "nec-98",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.21(B)(1)",
    "citation": "NEC 2023 · 240.21(B)(1)",
    "prompt": "CALCULATION: Under the 10-foot Feeder Tap Rule (240.21(B)(1)), you tap a 400A commercial feeder to supply a 60A fused disconnect located 8 feet away in EMT conduit. What is the minimum ampacity required for the tap conductors?",
    "options": [
      "40A (1/10th of 400A)",
      "133.3A (1/3rd of 400A)",
      "400A (full feeder size)",
      "60A (must be ≥ the combined calculated loads, ≥ the 60A disconnect/OCPD rating, AND ≥ 1/10th of the 400A feeder OCPD = 40A)"
    ],
    "correctIndex": 3,
    "takeaway": "Under the 10-ft Feeder Tap Rule (240.21(B)(1)), the tap conductor ampacity must satisfy THREE minimums: (1) ≥ combined calculated loads, (2) ≥ the rating of the device/OCPD supplied (60A), and (3) if leaving the enclosure, ≥ 1/10th of the feeder OCPD (400A / 10 = 40A). The governing minimum is 60A (so #6 AWG THHN Cu @ 65A complies!).",
    "examTrap": "Never apply the 240.4(B) 'next-size-up' rule to tap conductors! A 55A conductor (#6 NM-B) CANNOT be used as a 60A tap conductor — the tap wire ampacity itself must be ≥ 60A.",
    "walkthrough": [
      "Confirm 10-ft tap rule eligibility: 8 ft ≤ 10 ft, enclosed in EMT raceway.",
      "Check 240.21(B)(1)(1)(b): ampacity ≥ rating of OCPD/device supplied = 60A.",
      "Check 240.21(B)(1)(4): ampacity ≥ 1/10th of feeder OCPD = 400A ÷ 10 = 40A.",
      "Governing minimum = 60A → #6 AWG THHN copper (65A @ 75°C) complies."
    ]
  },
  {
    "id": "nec-99",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.21(B)(2)",
    "citation": "NEC 2023 · 240.21(B)(2)",
    "prompt": "CALCULATION: Under the 25-foot Feeder Tap Rule (240.21(B)(2)), you tap a 400A commercial feeder to supply a 150A main-breaker subpanel located 20 feet away in EMT. What is the minimum ampacity and copper THHN conductor size required for the tap?",
    "options": [
      "150A minimum (1/0 AWG THHN copper @ 150A — satisfies both the 1/3 rule of 133.3A AND terminates in a single 150A OCPD)",
      "133.3A minimum (#1 AWG THHN copper @ 130A rounded up to 150A)",
      "40A minimum (#8 AWG THHN copper)",
      "200A minimum (3/0 AWG THHN copper)"
    ],
    "correctIndex": 0,
    "takeaway": "Under the 25-ft Feeder Tap Rule (240.21(B)(2)), tap conductors must (1) have ampacity ≥ ONE-THIRD of the feeder OCPD (400A ÷ 3 = 133.3A), (2) terminate in a SINGLE circuit breaker or set of fuses that limits load to the tap conductor's ampacity (150A breaker requires ≥150A wire!), and (3) be protected from physical damage in a raceway. 1/0 AWG THHN Cu (150A @ 75°C) meets both!",
    "examTrap": "You CANNOT use #1 AWG Cu (130A) because (a) 130A < 133.3A (1/3 of 400A) AND (b) tap conductors NEVER get the 240.4(B) next-size-up allowance!",
    "walkthrough": [
      "Check 25-ft tap rule (240.21(B)(2)): 20 ft ≤ 25 ft, in EMT raceway.",
      "Apply 1/3 feeder OCPD rule: 400A ÷ 3 = 133.3A minimum.",
      "Check single-OCPD termination rule: terminating in a 150A main breaker requires conductor ampacity ≥ 150A (no next-size-up on taps!).",
      "Select from Table 310.16 (75°C Cu): 1/0 AWG copper = 150A."
    ]
  },
  {
    "id": "nec-100",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "110.9 & 240.86",
    "citation": "NEC 2023 · 110.9, 110.10 & 240.86",
    "prompt": "A commercial building's main panel has 27,500A Available Fault Current (AFC), and it feeds a downstream subpanel rated only 10 kAIC (10,000A). What happens if you feed that 10 kAIC subpanel directly from a standard 22 kAIC breaker without a listed series rating or current-limiting Class J fuse?",
    "options": [
      "It is code-compliant because the upstream 22 kAIC breaker protects the subpanel",
      "It violates NEC 110.9 and 110.10 — a short circuit can catastrophically blow apart the 10 kAIC subpanel; you must either use a fully rated 65 kAIC subpanel, a UL-listed series-rated combination, or an inline current-limiting Class J fused disconnect that reduces let-through fault current below 10,000A",
      "It is code-compliant as long as the feeder is at least 10 feet long",
      "Only the main service panel needs to match AFC; subpanels can always be 10 kAIC"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 110.9 mandates that EVERY overcurrent device have an interrupting rating NOT LESS THAN the available fault current at its line terminals. A 10 kAIC subpanel exposed to 27,500A AFC is an arc-blast bomb unless protected by a UL-tested series rating (240.86) or an upstream current-limiting Class J fuse (like Bussmann LPJ-SP) that clamps let-through current below 10,000A!",
    "examTrap": "Never assume an upstream breaker 'automatically protects' a lower-kAIC subpanel! Unless the manufacturer has a UL-tested series-rating table (and motor contribution is checked per 240.86(C)), every panel must be fully rated for AFC.",
    "walkthrough": [
      "Compare Available Fault Current (27,500A) against subpanel AIC rating (10,000A).",
      "Cite NEC 110.9: Equipment intended to interrupt fault current must have an interrupting rating ≥ AFC.",
      "Review compliant engineering fixes: (1) upgrade subpanel to ≥35/65 kAIC, (2) verify a UL-listed series rating per 240.86, or (3) install an inline Class J current-limiting fused disconnect.",
      "Field rule: On commercial TI jobs (like Amazon QC or retail plazas), always verify AFC before ordering 10 kAIC panels or non-fused disconnects!"
    ]
  },
  {
    "id": "nec-101",
    "topic": "Wiring Methods & Plenums",
    "section": "300.22(C)(1)",
    "citation": "NEC 2023 · 300.22(C)(1)",
    "prompt": "On a commercial office TI build-out, the space above the drop-ceiling T-bar grid is used as a return-air plenum (other space used for environmental air). Which of the following wiring methods is PERMITTED in this plenum space?",
    "options": [
      "NM-B (Romex) cable and Schedule 40 PVC conduit",
      "Standard PVC-jacketed liquidtight flexible metal conduit (LFMC) in 20-foot runs",
      "EMT conduit and standard metal-clad (MC) cable without a nonmetallic overall jacket",
      "Electrical Nonmetallic Tubing (ENT / Smurf tube)"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 300.22(C)(1), wiring in 'other spaces used for environmental air' (return-air plenums) must be metallic or plenum-rated (low-smoke/low-flame): EMT, RMC, IMC, FMC, and bare-armor MC cable are permitted; NM-B, PVC conduit, ENT, and long runs of PVC-jacketed LFMC are PROHIBITED because burning plastic fills the building's air supply with toxic smoke!",
    "examTrap": "Do NOT confuse 300.22(B) (inside actual sheet-metal HVAC ducts — where even MC cable is prohibited!) with 300.22(C) (return-air ceiling plenums — where bare-armor MC cable and EMT are permitted).",
    "walkthrough": [
      "Identify the space: above a drop ceiling used for return air → NEC 300.22(C) 'Other Spaces Used for Environmental Air'.",
      "Check permitted wiring methods in 300.22(C)(1): EMT, IMC, RMC, FMC, and Type MC cable (without an overall nonmetallic jacket).",
      "Eliminate prohibited plastic/non-plenum methods: NM-B, PVC conduit, ENT, and PVC-jacketed cables.",
      "Field rule: Use EMT homeruns and bare-armor MC whips (or plenum-rated CMP low-voltage cable) in every commercial return-air ceiling."
    ]
  },
  {
    "id": "nec-102",
    "topic": "Wiring Methods & Plenums",
    "section": "352.44",
    "citation": "NEC 2023 · 352.44 & Table 352.44",
    "prompt": "CALCULATION: You run 100 feet of exposed Schedule 40 PVC conduit along a Florida commercial roof parapet where temperatures swing from 40°F on winter mornings to 110°F in summer sun (ΔT = 70°F). Using Table 352.44 (2.84 inches per 100 ft at 70°F), is an expansion fitting required?",
    "options": [
      "No — PVC expansion fittings are only required when thermal movement exceeds 4 inches",
      "No — expansion fittings are only required on underground PVC runs",
      "Yes — only if the conduit is 2 inches or larger",
      "Yes — NEC 352.44 requires expansion fittings whenever thermal expansion/contraction is expected to be 1/4 inch (0.25 in.) or greater (here it is 2.84 inches!)"
    ],
    "correctIndex": 3,
    "takeaway": "PVC expands dramatically in heat! NEC 352.44 requires expansion fittings whenever calculated length change is 1/4 inch (0.25 in.) or greater. At ΔT = 70°F over 100 ft, Table 352.44 shows 2.84 inches of movement — without an expansion fitting, the conduit will buckle off the wall and shear off box connectors.",
    "examTrap": "A 1/4-inch threshold is tiny! Even a 20-foot exposed PVC run in Florida sun (0.20 × 2.84\" = 0.57\") exceeds 0.25\" and requires an expansion fitting!",
    "walkthrough": [
      "Calculate temperature swing: 110°F - 40°F = 70°F (ΔT).",
      "Look up ΔT = 70°F in NEC 2023 Table 352.44: 2.84 inches per 100 feet.",
      "Compare against NEC 352.44 threshold: 1/4 inch (0.25 in.).",
      "Since 2.84\" > 0.25\", install a listed PVC expansion fitting (with at least 4\" travel) and remember to allow the conduit to slide freely in its straps!"
    ]
  },
  {
    "id": "nec-103",
    "topic": "Wiring Methods & Plenums",
    "section": "300.20(A)",
    "citation": "NEC 2023 · 300.20(A)",
    "prompt": "To avoid pulling too many wires in one pipe, a helper suggests putting Phase A and Phase B of a 200A 3-phase feeder in one steel EMT conduit and Phase C plus the neutral in a second steel EMT conduit. Why is this a severe NEC violation?",
    "options": [
      "NEC 300.20(A) requires ALL phase conductors, the neutral, and the EGC of a circuit to be grouped in the SAME ferrous metal raceway so their magnetic fields cancel — separating phases causes destructive inductive heating in the steel conduit",
      "It is only a violation on circuits over 600V",
      "It is permitted as long as the two conduits are bonded together",
      "It only violates conduit fill rules, not inductive heating rules"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 300.20(A), all phase conductors, the grounded (neutral) conductor, and all equipment grounding conductors must be grouped together in the SAME raceway or cable. In AC systems, separating phases in steel conduit prevents magnetic fields from cancelling, turning the steel pipe and panel knockout into an induction heater!",
    "examTrap": "For parallel feeders in multiple conduits, EACH conduit must contain one conductor of EVERY phase (A, B, C), the neutral (if used), and a full-size EGC — never put all Phase A's in Pipe 1 and all Phase B's in Pipe 2!",
    "walkthrough": [
      "Open NEC 2023 300.20(A) — Induced Currents in Ferrous Metal Enclosures or Ferrous Metal Raceways.",
      "Physics: Balanced AC currents flowing in the same conduit produce equal-and-opposite magnetic fields that cancel to zero.",
      "Splitting phases leaves uncanceled AC magnetic flux that induces eddy currents and hysteresis heating in steel EMT and panel cans.",
      "Field rule: Every parallel conduit gets a complete set (A + B + C + N + EGC)."
    ]
  },
  {
    "id": "nec-104",
    "topic": "Wiring Methods & Plenums",
    "section": "330.30(B) & (C)",
    "citation": "NEC 2023 · 330.30(B) & (C)",
    "prompt": "When installing standard 12/2 Type MC cable in a commercial office build-out, what are the maximum securing/supporting intervals along the run and near every box or fitting?",
    "options": [
      "Secured every 4-1/2 feet and within 8 inches of every box",
      "Secured at intervals not exceeding 6 feet, and within 12 inches of every box, cabinet, or fitting (for cables with 4 or fewer conductors ≤ #10 AWG)",
      "Secured every 10 feet and within 3 feet of every box",
      "MC cable does not require strapping above a drop ceiling"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 330.30(B) and (C), Type MC cable must be secured at intervals not exceeding 6 feet, and cables containing four or fewer conductors sized #10 AWG or smaller must be secured within 12 inches of every box, cabinet, fitting, or other cable termination.",
    "examTrap": "Exception in 330.30(D)(2): Unsupported MC fixture whips up to 6 feet long are permitted from the last point of support to a luminaire/equipment inside an accessible ceiling — AND NEVER lay MC cable directly on top of T-bar ceiling tiles (300.11(B))!",
    "walkthrough": [
      "Open NEC 2023 330.30(B): Securing intervals ≤ 6 feet.",
      "Open NEC 2023 330.30(C): Within 12 inches of every box/fitting for ≤4 conductors, #10 AWG or smaller.",
      "Note the 330.30(D)(2) fixture-whip allowance: up to 6 feet unsupported to an accessible ceiling luminaire.",
      "Field rule: Use independent ceiling support wires or Caddy beam clamps — never rest MC cable on grid tiles or sprinkler pipes."
    ]
  },
  {
    "id": "nec-105",
    "topic": "Wiring Methods & Plenums",
    "section": "300.14",
    "citation": "NEC 2023 · 300.14",
    "prompt": "When trimming out outlet and switch boxes, what is the minimum length of free conductor required inside every box from the point where the wire emerges from its raceway or cable sheath, AND how far must it extend outside the box opening for standard boxes?",
    "options": [
      "4 inches free conductor; 2 inches outside the box opening",
      "8 inches free conductor; 4 inches outside the box opening",
      "At least 6 inches of free conductor from entry point, AND at least 3 inches extending outside the front opening of any box whose opening is less than 8 inches in any dimension",
      "3 inches free conductor; flush with the box opening"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 300.14 requires at least 6 inches of free conductor measured from the point in the box where it emerges from its raceway or cable sheath — AND where the box opening is less than 8 inches in any dimension, each conductor must be long enough to extend at least 3 inches OUTSIDE the opening!",
    "examTrap": "Cutting wires short at rough-in makes trim-out miserable and fails 300.14 inspection. Even if a deep 4-inch box has 6 inches of wire from the back clamp, if it only sticks 1 inch past the mud ring, it STILL violates the 3-inch outside-the-opening rule!",
    "walkthrough": [
      "Open NEC 2023 Section 300.14 — Length of Free Conductors at Outlets, Junctions, and Switch Points.",
      "Rule 1: Minimum 6 inches of free conductor from the point it emerges from the raceway/sheath.",
      "Rule 2: For boxes with an opening < 8 inches (all standard 1-gang, 2-gang, and 4-square boxes), conductors must extend at least 3 inches OUTSIDE the opening.",
      "Field rule: Use the width of your hand plus fingers (~8 inches) as a quick field gauge at rough-in."
    ]
  },
  {
    "id": "nec-106",
    "topic": "Wiring Methods & Plenums",
    "section": "Table 300.5",
    "citation": "NEC 2023 · Table 300.5",
    "prompt": "Under NEC 2023 Table 300.5, what is the minimum cover (burial depth) for a 120V, 20A GFCI-protected residential branch circuit (max 20A) running under a residential yard in Schedule 40 PVC or direct-buried UF-B cable?",
    "options": [
      "6 inches",
      "18 inches",
      "24 inches",
      "12 inches (Column 4 — Residential Branch Circuits Rated 120V or Less with GFCI Protection and Maximum Overcurrent Protection of 20A)"
    ],
    "correctIndex": 3,
    "takeaway": "Table 300.5 Column 4 gives a huge residential time-saver: a 120V, 20A max, GFCI-protected residential branch circuit (like a yard post light or patio outlet) only needs 12 inches of cover under a yard — even in direct-buried UF-B cable! (Without GFCI or on a 240V circuit, UF-B requires 24 inches and PVC requires 18 inches.)",
    "examTrap": "Column 4 ONLY applies to residential 120V ≤20A GFCI circuits! A 240V pool pump or 60A subpanel feeder does NOT qualify — it needs 18\" in PVC or 6\" in RMC.",
    "walkthrough": [
      "Open NEC 2023 Table 300.5 — Minimum Cover Requirements.",
      "Locate Column 4: Residential Branch Circuits Rated 120V or Less with GFCI Protection and Maximum OCPD of 20A.",
      "Read the 'All Locations Not Specified Below' (yard/lawn) row: 12 inches.",
      "Field rule: Remember that under a residential driveway (Column 4), it stays 18 inches — and RMC/IMC under a yard is only 6 inches!"
    ]
  },
  {
    "id": "nec-107",
    "topic": "Wiring Methods & Plenums",
    "section": "300.5(D)(3)",
    "citation": "NEC 2023 · 300.5(D)(3)",
    "prompt": "When backfilling a trench containing underground service conductors (not encased in concrete) buried 30 inches deep, where must you place the underground warning ribbon?",
    "options": [
      "At least 12 inches above the underground service installation",
      "Directly on top of the PVC conduit",
      "2 inches below final sod grade",
      "Warning ribbon is only required for commercial feeders over 600V"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 300.5(D)(3) requires an underground warning ribbon to be placed in the trench at least 12 inches ABOVE underground service conductors that are not encased in concrete, so an excavator hits the red ribbon a full foot before tearing into live utility conductors.",
    "examTrap": "Laying the warning tape directly on top of the conduit defeats its purpose — by the time a backhoe pulls up the tape, it has already ripped open the energized service!",
    "walkthrough": [
      "Open NEC 2023 300.5(D)(3) — Service Conductors.",
      "Requirement: Underground service conductors not encased in concrete and buried ≥18\" below grade must have their location identified by a warning ribbon.",
      "Placement: Placed in the trench at least 12 inches ABOVE the underground installation.",
      "Field rule: Keep a roll of red 'CAUTION BURIED ELECTRIC LINE BELOW' tape on every underground truck — inspectors love seeing it at trench inspection."
    ]
  },
  {
    "id": "nec-108",
    "topic": "Wiring Methods & Plenums",
    "section": "314.27(C)",
    "citation": "NEC 2023 · 314.27(C)",
    "prompt": "On a new Florida single-family home, you are roughing in a ceiling outlet box in the center of a bedroom where the builder plans to install a lightweight flush-mount LED dome light for now, with NO ceiling fan shown on the plans. What type of box does NEC 2023 Section 314.27(C) require?",
    "options": [
      "A standard plastic nail-on ceiling box rated for 50 lb luminaires",
      "A box listed for the sole support of a ceiling-suspended (paddle) fan, OR a box installed so a fan-rated box can be installed later without structural modification — because bedrooms are habitable rooms where a ceiling fan can be installed",
      "A 4-inch octagonal box with a drywall mud ring",
      "Fan-rated boxes are only required when a fan is explicitly shown on the electrical plan"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 2020/2023 314.27(C) requires outlet boxes mounted in the ceilings of habitable rooms of dwelling units (bedrooms, living rooms, family rooms) in a location acceptable for a ceiling fan to be EITHER listed for sole support of a paddle fan (up to 70 lb) OR installed to allow direct structural attachment without framing changes.",
    "examTrap": "Florida homeowners ALWAYS swap bedroom dome lights for ceiling fans after closing! Putting a cheap non-fan plastic box in the center of a bedroom fails NEC 2023 314.27(C) even if the plans only show a flush LED light.",
    "walkthrough": [
      "Open NEC 2023 314.27(C) — Boxes at Ceiling-Suspended (Paddle) Fan Outlets.",
      "Check the habitable room rule: Any ceiling outlet in a habitable room of a dwelling in a location acceptable for a paddle fan must support a fan.",
      "Use a fan-rated saddle/brace box listed for ceiling-suspended paddle fans (35 lb standard, 70 lb max without independent support).",
      "Field rule: Standardize on fan-rated ceiling boxes in every bedroom, living room, and covered lanai on Florida residential rough-ins."
    ]
  },
  {
    "id": "nec-109",
    "topic": "Wiring Methods & Plenums",
    "section": "406.9(B)(1)",
    "citation": "NEC 2023 · 406.9(B)(1)",
    "prompt": "You are installing a 120V, 20A outdoor receptacle on the exposed stucco exterior wall of a Florida commercial plaza (wet location). What type of weatherproof cover is required?",
    "options": [
      "A standard spring-loaded flip-lid cover that stays closed only when nothing is plugged in",
      "A standard plastic indoor decora plate with silicone caulk",
      "A weatherproof 'in-use' (bubble) cover that keeps the receptacle weatherproof whether or not a cord is plugged in, AND it must be identified as 'Extra-Duty'",
      "An extra-duty cover is only required on residential homes, not commercial plazas"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 406.9(B)(1), ALL 15A and 20A, 125V and 250V receptacles installed in a WET location must have an enclosure that is weatherproof whether or not the attachment plug cap is inserted (an 'in-use' bubble cover) AND must be listed/identified as EXTRA-DUTY!",
    "examTrap": "Those cheap flimsy plastic in-use covers snap off after one Florida summer. Always verify the cover is stamped 'EXTRA DUTY' (like TayMac metal or heavy-duty polycarbonate).",
    "walkthrough": [
      "Classify the location: exposed exterior wall → Wet Location (Article 100).",
      "Open NEC 2023 406.9(B)(1) — Receptacles of 15 and 20 Amperes in a Wet Location.",
      "Verify both requirements: (1) weatherproof whether or not plug is inserted (in-use cover), AND (2) identified as 'Extra-Duty'.",
      "Field rule: Pair every outdoor wet-location outlet with a Weather-Resistant (WR), Tamper-Resistant (TR) receptacle and an Extra-Duty metal in-use cover."
    ]
  },
  {
    "id": "nec-110",
    "topic": "Wiring Methods & Plenums",
    "section": "406.12",
    "citation": "NEC 2023 · 406.12",
    "prompt": "Which of the following commercial locations requires Tamper-Resistant (TR) 125V, 15A and 20A receptacles under NEC 2023 Section 406.12?",
    "options": [
      "Only residential homes; commercial buildings are completely exempt from TR receptacles",
      "Only hospital operating rooms",
      "Only receptacles mounted above 5-1/2 feet",
      "Child care facilities, guest rooms of hotels/motels, preschools/elementary schools, business offices/corridors/waiting rooms of clinics and medical offices, and assembly occupancies"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 2023 406.12 greatly expanded Tamper-Resistant (TR) receptacles beyond dwellings! They are now required in hotels/motels, child care facilities, preschools/elementary schools, clinics/medical/dental waiting rooms & corridors (like Concentra!), and assembly spaces.",
    "examTrap": "On medical clinic TIs (like Concentra Urgent Care), forgetting TR receptacles in waiting rooms, lobbies, and corridors is an instant inspection failure.",
    "walkthrough": [
      "Open NEC 2023 Section 406.12 — Tamper-Resistant Receptacles.",
      "Review items (1)–(8): dwellings, hotels/motels, child care, preschools/elementary, business offices/corridors/waiting rooms of clinics & medical offices, and assembly occupancies.",
      "Check exceptions: receptacles >5-1/2 ft above floor, dedicated single/duplex behind non-movable appliances, etc.",
      "Field rule: Spec commercial-grade TR receptacles on all medical clinic, pediatric, and hospitality TIs."
    ]
  },
  {
    "id": "nec-111",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.6(A)(1) & (A)(2)",
    "citation": "NEC 2023 · 430.6(A)(1) & (A)(2)",
    "prompt": "When wiring a 15 HP, 230V three-phase induction motor whose nameplate lists 39A FLA while NEC Table 430.250 lists 42A FLC, which current value do you use for (1) branch-circuit conductors & short-circuit OCPD, and (2) separate motor overload protection?",
    "options": [
      "Use Table 430.250 FLC (42A) for conductors, switches, and short-circuit/ground-fault OCPD; use Nameplate FLA (39A) ONLY for separate motor overload protection",
      "Use Nameplate FLA (39A) for everything",
      "Use Table 430.250 FLC (42A) for everything including overloads",
      "Average the two values (40.5A) for all calculations"
    ],
    "correctIndex": 0,
    "takeaway": "This is the golden rule of Article 430 (430.6(A)): ALWAYS use the NEC Table FLC (Tables 430.247–430.250) to size conductors, disconnects, controllers, and branch-circuit short-circuit/ground-fault OCPDs — because a replacement motor years later might draw slightly more current! Use the ACTUAL Nameplate FLA (430.6(A)(2)) ONLY to set separate motor overload protection!",
    "examTrap": "Using Nameplate FLA to size motor wires or breakers is the #1 motor calculation mistake on the Florida Master Electrician exam.",
    "walkthrough": [
      "Open NEC 2023 430.6(A)(1): Use Table FLC (42A) for ampacity of conductors, switches, and branch-circuit short-circuit/ground-fault protection.",
      "Open NEC 2023 430.6(A)(2): Use actual motor nameplate current rating (39A) for separate motor overload protection.",
      "Why? Overloads protect THIS specific motor's windings; wires and breakers must handle ANY standard 15 HP replacement motor.",
      "Field rule: Write 'TABLE = wires/breakers, NAMEPLATE = overloads' at the top of your motor calc sheet."
    ]
  },
  {
    "id": "nec-112",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.22 & Table 430.250",
    "citation": "NEC 2023 · 430.22 & Table 430.250",
    "prompt": "CALCULATION: What is the minimum branch-circuit conductor ampacity and minimum 75°C THHN copper conductor size for a single 10 HP, 230V three-phase squirrel-cage induction motor? (Table 430.250 FLC = 28A)",
    "options": [
      "28.0A — #10 AWG copper",
      "35.0A — #10 AWG THHN copper (35A @ 75°C; small-conductor rule 240.4(D) does NOT cap motor circuits per 240.4(G))",
      "35.0A — #8 AWG copper required because 240.4(D) caps #10 AWG at 30A",
      "42.0A — #8 AWG copper"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 430.22, single-motor branch-circuit conductors must have ampacity ≥ 125% of Table FLC: 28A × 1.25 = 35.0A. From Table 310.16 (75°C column), #10 AWG THHN copper is rated 35A! And because 240.4(G) exempts Article 430 motor circuits from the 240.4(D) small-conductor cap, #10 AWG THHN copper is 100% legal on a 70A motor breaker!",
    "examTrap": "Forgetting 240.4(G) and thinking '#10 AWG can never go over 30A' leads people to pick #8 AWG. Motor circuits use the full Table 310.16 ampacity (35A for #10 Cu at 75°C)!",
    "walkthrough": [
      "Look up 10 HP, 230V 3-phase in Table 430.250: FLC = 28A.",
      "Apply NEC 430.22 (125% of FLC): 28A × 1.25 = 35.0A minimum ampacity.",
      "Look up 35A in Table 310.16 (75°C copper column): #10 AWG THHN copper = 35A.",
      "Verify 240.4(G): Motor circuits are exempt from the 240.4(D) 30A cap on #10 AWG."
    ]
  },
  {
    "id": "nec-113",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.24",
    "citation": "NEC 2023 · 430.24 & Table 430.250",
    "prompt": "CALCULATION: A 230V three-phase commercial feeder supplies three continuous-duty induction motors: 10 HP (FLC 28A), 5 HP (FLC 15.2A), and 3 HP (FLC 9.6A). What is the minimum feeder conductor ampacity required under Section 430.24?",
    "options": [
      "52.8A",
      "66.0A",
      "59.8A (125% of largest motor + 100% of all other motors)",
      "70.0A"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 430.24 requires multi-motor feeder conductors to have ampacity ≥ 125% of the HIGHEST-rated motor FLC PLUS 100% of the FLC of all other motors on the feeder: (28A × 1.25) + 15.2A + 9.6A = 35.0 + 15.2 + 9.6 = 59.8A → #6 AWG THHN copper (65A @ 75°C).",
    "examTrap": "Do NOT multiply ALL three motors by 125% (that gives 66.0A)! Only the single LARGEST motor gets the 125% multiplier.",
    "walkthrough": [
      "Identify FLCs from Table 430.250 (230V 3-phase): 10 HP = 28A, 5 HP = 15.2A, 3 HP = 9.6A.",
      "Apply NEC 430.24: (1.25 × largest motor) + sum of remaining motors.",
      "Calculate: (1.25 × 28A) + 15.2A + 9.6A = 35.0 + 15.2 + 9.6 = 59.8A.",
      "Select 75°C copper conductor from Table 310.16: #6 AWG copper (65A)."
    ]
  },
  {
    "id": "nec-114",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.32(A)(1)",
    "citation": "NEC 2023 · 430.32(A)(1)",
    "prompt": "CALCULATION: A 10 HP, 230V three-phase motor has a nameplate Full-Load Current (FLA) of 26A and a marked Service Factor (SF) of 1.15. What is the maximum standard separate overload relay setting permitted under Section 430.32(A)(1)?",
    "options": [
      "35.0A (125% of Table FLC 28A)",
      "29.9A (115% of Nameplate FLA)",
      "36.4A (140% of Nameplate FLA)",
      "32.5A (125% of Nameplate FLA 26A)"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 430.32(A)(1), separate motor overload protection is based on NAMEPLATE FLA (26A): 125% for motors with a marked Service Factor ≥ 1.15 or marked temperature rise ≤ 40°C (26A × 1.25 = 32.5A), and 115% for all other motors.",
    "examTrap": "Two traps in one question: (1) using Table FLC (28A) instead of Nameplate FLA (26A), and (2) using 115% instead of 125% for a 1.15 Service Factor motor!",
    "walkthrough": [
      "Check 430.6(A)(2): Separate overload protection ALWAYS uses motor NAMEPLATE FLA = 26A.",
      "Check 430.32(A)(1): Service Factor = 1.15 (≥ 1.15) → 125% multiplier.",
      "Calculate: 26A × 1.25 = 32.5A maximum overload setting.",
      "Note: Only if 32.5A trips on starting can 430.32(C) allow stepping up to a max of 140% (36.4A)."
    ]
  },
  {
    "id": "nec-115",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.102(B)",
    "citation": "NEC 2023 · 430.102(B) & Art. 100",
    "prompt": "Under NEC 2023 Section 430.102(B), where must the disconnecting means for a commercial exhaust fan motor on a roof be located?",
    "options": [
      "Within sight from the motor location (visible and not more than 50 feet away), unless it qualifies for a specific lockable-open exception",
      "Anywhere in the building's electrical room as long as it is labeled",
      "Within 100 feet of the motor",
      "Inside the fan housing itself"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 430.102(B) requires a disconnecting means to be located IN SIGHT from the motor location and the driven machinery location. Under Article 100, 'In Sight From' means visible AND not more than 50 feet distant.",
    "examTrap": "A breaker in an indoor electrical room is NOT 'in sight' of a rooftop exhaust fan — put a weatherproof NEMA 3R disconnect right at the fan curb!",
    "walkthrough": [
      "Open NEC 2023 430.102(B) — Motor Disconnecting Means.",
      "Rule: Must be located in sight from the motor and driven machinery.",
      "Check Article 100 definition of 'In Sight From': visible and not more than 50 feet apart.",
      "Field rule: Always include a NEMA 3R disconnect switch at every rooftop exhaust fan, make-up air unit, and condenser."
    ]
  },
  {
    "id": "nec-116",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "Table 430.52",
    "citation": "NEC 2023 · Table 430.52 & Table 430.250",
    "prompt": "CALCULATION: What is the maximum standard Inverse-Time Circuit Breaker rating permitted by Table 430.52 for branch-circuit short-circuit and ground-fault protection of a 10 HP, 230V three-phase squirrel-cage induction motor (Table FLC = 28A)?",
    "options": [
      "35A",
      "70A (250% × 28A = 70A)",
      "50A",
      "80A"
    ],
    "correctIndex": 1,
    "takeaway": "Table 430.52 sets the maximum Inverse-Time Circuit Breaker for AC polyphase squirrel-cage motors at 250% of Table FLC: 28A × 2.50 = 70.0A. Because 70A is already a standard size in Table 240.6(A), 70A is the exact maximum standard breaker!",
    "examTrap": "Because 70A IS a standard breaker size, you CANNOT apply Exception 1 to round up to 80A! Next-size-up ONLY applies when the calculated percentage does NOT correspond to a standard OCPD rating.",
    "walkthrough": [
      "Find FLC in Table 430.250 (10 HP, 230V 3-phase): 28A.",
      "Look up 'Inverse Time Breaker' for AC polyphase squirrel-cage motor in Table 430.52: 250%.",
      "Multiply: 28A × 2.50 = 70.0A.",
      "Check Table 240.6(A): 70A is a standard rating → 70A 3-pole breaker."
    ]
  },
  {
    "id": "nec-117",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "Table 430.52 & 430.52(C)(1) Ex. 1",
    "citation": "NEC 2023 · Table 430.52 & 430.52(C)(1) Ex. 1",
    "prompt": "CALCULATION: What is the maximum standard Dual-Element (Time-Delay) Fuse rating permitted for a 15 HP, 460V three-phase induction motor (Table 430.250 FLC = 21A)?",
    "options": [
      "35A",
      "30A",
      "40A (175% × 21A = 36.75A → next standard size up per 430.52(C)(1) Ex. 1)",
      "60A"
    ],
    "correctIndex": 2,
    "takeaway": "Table 430.52 allows 175% of FLC for Dual-Element (Time-Delay) Fuses: 21A × 1.75 = 36.75A. Because 36.75A is NOT a standard fuse size in 240.6(A), Exception 1 to 430.52(C)(1) permits rounding UP to the next standard size: 40A!",
    "examTrap": "Memorize all 4 columns of Table 430.52 for AC polyphase motors: Non-time-delay fuse = 300%, Dual-element time-delay fuse = 175%, Instantaneous-trip breaker = 800%, Inverse-time breaker = 250%!",
    "walkthrough": [
      "Find FLC in Table 430.250 (15 HP, 460V 3-phase): 21A.",
      "Look up Dual-Element (Time-Delay) Fuse in Table 430.52: 175%.",
      "Multiply: 21A × 1.75 = 36.75A.",
      "Apply 430.52(C)(1) Ex. 1 (next standard size up from 36.75A in 240.6(A)): 40A fuse."
    ]
  },
  {
    "id": "nec-118",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.62(A)",
    "citation": "NEC 2023 · 430.62(A)",
    "prompt": "CALCULATION: A 230V three-phase motor feeder supplies three motors: 10 HP (FLC 28A, protected by a 70A inverse-time breaker), 5 HP (FLC 15.2A), and 3 HP (FLC 9.6A). What is the MAXIMUM standard inverse-time circuit breaker permitted to protect this multi-motor FEEDER?",
    "options": [
      "100A (rounded up from 94.8A)",
      "125A",
      "80A",
      "90A (70A + 15.2A + 9.6A = 94.8A — Section 430.62(A) does NOT allow rounding UP, so you must select 90A!)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 430.62(A) sizes a multi-motor feeder OCPD as the LARGEST branch-circuit OCPD (70A) PLUS the sum of the FLCs of all other motors (15.2A + 9.6A) = 94.8A. CRITICAL RULE: Section 430.62(A) says 'not greater than' — you NEVER round up! Drop down to the next standard size: 90A!",
    "examTrap": "Rounding 94.8A UP to 100A is the single most famous Florida Master Electrician motor exam trap. Branch-circuit OCPD (430.52) rounds UP; Feeder OCPD (430.62) ALWAYS rounds DOWN!",
    "walkthrough": [
      "Take the largest motor branch-circuit OCPD: 70A (for the 10 HP motor).",
      "Add the Table FLCs of the other two motors: 70A + 15.2A + 9.6A = 94.8A.",
      "Apply NEC 430.62(A): Rating shall NOT BE GREATER THAN 94.8A (no next-size-up allowed!).",
      "Select the largest standard breaker ≤ 94.8A from Table 240.6(A): 90A."
    ]
  },
  {
    "id": "nec-119",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.52(C)(1) Ex. 2",
    "citation": "NEC 2023 · 430.52(C)(1) Ex. 2(c)",
    "prompt": "A 10 HP, 230V three-phase motor (FLC = 28A) drives a heavy high-inertia commercial blower that trips its 250% (70A) inverse-time breaker during startup. What is the ABSOLUTE MAXIMUM inverse-time breaker percentage permitted by Exception 2 to 430.52(C)(1)?",
    "options": [
      "400% of FLC (since FLC ≤ 100A; 400% × 28A = 112A → 110A max breaker, never rounding up above 400%)",
      "300% of FLC",
      "500% of FLC",
      "800% of FLC"
    ],
    "correctIndex": 0,
    "takeaway": "Under 430.52(C)(1) Exception 2(c), if a 250% inverse-time breaker won't hold motor starting current, you may increase it up to a hard ceiling of 400% of FLC for motors with FLC ≤ 100A (or 300% if FLC > 100A). You CANNOT round up above 400%: 28A × 4.0 = 112A → 110A max!",
    "examTrap": "Do NOT round 112A up to 125A! Exception 2 percentages (400% / 300% / 225% for time-delay fuses) are HARD CEILINGS — never exceed them.",
    "walkthrough": [
      "Check FLC: 28A (which is ≤ 100A).",
      "Open NEC 2023 430.52(C)(1) Exception 2(c) for Inverse-Time Breakers: max 400% when FLC ≤ 100A (300% when FLC > 100A).",
      "Calculate hard ceiling: 28A × 4.00 = 112A.",
      "Pick largest standard breaker ≤ 112A: 110A."
    ]
  },
  {
    "id": "nec-120",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.110(A)",
    "citation": "NEC 2023 · 430.110(A)",
    "prompt": "What is the minimum ampere rating required for a motor disconnecting means supplying a 10 HP, 230V three-phase motor (Table 430.250 FLC = 28A)?",
    "options": [
      "100% of FLC (28A)",
      "At least 115% of the motor's Full-Load Current rating (1.15 × 28A = 32.2A → minimum 60A disconnect, and horsepower-rated for ≥ 10 HP)",
      "125% of FLC (35A)",
      "250% of FLC (70A)"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 430.110(A), the disconnecting means for a motor circuit (≤1,000V) must have an ampere rating of at least 115% of the motor's FLC (1.15 × 28A = 32.2A → a 30A disconnect is TOO SMALL, so you need a 60A switch!) AND must be horsepower-rated for the motor HP under 430.109.",
    "examTrap": "Putting a 30A disconnect on a 28A motor seems close enough until you apply the 115% rule (32.2A > 30A) — guaranteed inspection failure!",
    "walkthrough": [
      "Find Table 430.250 FLC for 10 HP, 230V 3-phase: 28A.",
      "Apply NEC 430.110(A): Minimum disconnect ampere rating = 115% × FLC.",
      "Calculate: 28A × 1.15 = 32.2A.",
      "Since 32.2A > 30A, install a 60A, horsepower-rated disconnect switch."
    ]
  },
  {
    "id": "nec-121",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.33",
    "citation": "NEC 2023 · 440.33",
    "prompt": "CALCULATION: A 208V three-phase commercial rooftop HVAC unit has two hermetic compressors (RLA 18A and 14A) plus one condenser fan motor (FLA 3.5A). What is the minimum branch-circuit conductor ampacity (MCA) under Section 440.33?",
    "options": [
      "35.5A",
      "44.4A",
      "40.0A (125% of largest compressor 18A + 100% of 14A + 100% of 3.5A)",
      "45.0A"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 440.33, conductors supplying a hermetic refrigerant motor-compressor plus other motors must have ampacity ≥ 125% of the highest-rated motor (18A × 1.25 = 22.5A) + 100% of all other motors (14A + 3.5A) = 40.0A. (In the field, the factory nameplate prints this exact calculation as 'MCA' — always follow nameplate MCA per 110.3(B)!)",
    "examTrap": "Do NOT multiply the nameplate MCA by an EXTRA 125%! The manufacturer already included the 125% largest-motor factor inside the nameplate MCA!",
    "walkthrough": [
      "Identify largest motor RLA: 18A.",
      "Multiply largest motor by 125%: 18A × 1.25 = 22.5A.",
      "Add 100% of all remaining motors: 22.5A + 14.0A + 3.5A = 40.0A.",
      "Select 75°C copper conductor from Table 310.16: #8 AWG THHN copper (50A)."
    ]
  },
  {
    "id": "nec-122",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.22(A)",
    "citation": "NEC 2023 · 440.22(A)",
    "prompt": "CALCULATION: A single hermetic refrigerant motor-compressor has a Rated-Load Current (RLA) of 22A and no factory-marked MOCP. If a 175% breaker (38.5A → 35A) trips on startup, what is the MAXIMUM standard breaker permitted by Section 440.22(A)?",
    "options": [
      "50A (rounded up from 49.5A)",
      "60A (250% × 22A)",
      "40A",
      "45A (225% × 22A = 49.5A — Section 440.22(A) NEVER rounds up above 225%, so 45A is the hard max!)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 440.22(A) sets standard hermetic compressor OCPD at 175% of RLA (22 × 1.75 = 38.5A → 35A or 40A if needed to start), with an ABSOLUTE CEILING of 225% of RLA (22 × 2.25 = 49.5A). Because 440.22(A) forbids exceeding 225%, you MUST round DOWN to 45A — never 50A!",
    "examTrap": "Rounding 49.5A up to 50A violates 440.22(A)! Remember: 175% standard, 225% HARD MAX (never round up past 225%).",
    "walkthrough": [
      "Open NEC 2023 440.22(A) — Rating or Setting for Individual Motor-Compressor.",
      "Standard limit: 175% × 22A = 38.5A.",
      "Maximum limit if 175% won't start: 225% × 22A = 49.5A (hard ceiling — do NOT exceed!).",
      "Select largest standard OCPD ≤ 49.5A from Table 240.6(A): 45A."
    ]
  },
  {
    "id": "nec-123",
    "topic": "Motors & HVAC Art. 440",
    "section": "210.63(A)",
    "citation": "NEC 2023 · 210.63(A)",
    "prompt": "On both residential homes and commercial rooftops, what service receptacle is required for HVAC equipment under NEC 2023 Section 210.63(A)?",
    "options": [
      "A 125V, single-phase, 15A or 20A GFCI-protected receptacle located on the SAME LEVEL and within 25 feet of the HVAC equipment (not connected to the load side of the equipment disconnect!)",
      "A 240V receptacle within 50 feet",
      "A 120V receptacle only on commercial roofs, not residential yards",
      "A receptacle tapped off the load side of the condenser disconnect"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 210.63(A) requires a 125V, 15A or 20A GFCI receptacle on the SAME LEVEL and within 25 feet of all heating, air-conditioning, and refrigeration equipment (both residential and commercial — including attics and rooftops!) so HVAC techs can plug in vacuum pumps and recovery machines safely.",
    "examTrap": "Two classic red tags: (1) tapping the service receptacle off the LOAD side of the HVAC disconnect (strictly forbidden — techs turn off the disconnect while servicing the unit!), and (2) putting the outlet on the ground floor when the air handler is in the attic!",
    "walkthrough": [
      "Open NEC 2023 210.63(A) — Heating, Air-Conditioning, and Refrigeration Equipment.",
      "Verify specs: 125V, 1-phase, 15A or 20A, GFCI-protected, within 25 feet, on the SAME LEVEL.",
      "Verify power source: Must NOT be connected to the load side of the equipment disconnecting means.",
      "Field rule: On commercial rooftops, use a dedicated 20A GFCI circuit with WR/TR receptacle and Extra-Duty metal in-use cover mounted on a Unistrut stand."
    ]
  },
  {
    "id": "nec-124",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.14",
    "citation": "NEC 2023 · 440.14",
    "prompt": "On a commercial rooftop unit (RTU), an apprentice screws the 60A NEMA 3R disconnect switch directly onto the removable sheet-metal compressor access door of the RTU. Why will the inspector fail this?",
    "options": [
      "Disconnects can never be mounted on an RTU cabinet",
      "NEC 440.14 prohibits mounting the disconnecting means on panels designed to allow access to the equipment OR where it obscures the equipment nameplate",
      "Only fused disconnects can be mounted on access doors",
      "Disconnects must always be mounted at least 6 feet away from the RTU"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 440.14 permits mounting the disconnect ON or WITHIN the HVAC equipment — EXCEPT it shall NOT be located on panels that are designed to allow access to the air-conditioning or refrigeration equipment, nor shall it obscure the equipment nameplate!",
    "examTrap": "Even if the disconnect is mounted on a fixed corner post of an RTU, never run self-tapping screws into the condenser coil or refrigerant lines behind the sheet metal — mounting on a galvanized Unistrut stand beside the curb is always the cleanest pro move.",
    "walkthrough": [
      "Open NEC 2023 Section 440.14 — Location (HVAC Disconnecting Means).",
      "Check the mounting prohibition: NOT on removable access panels and NOT obscuring the nameplate.",
      "Also verify 110.26 working space (30\" wide × 36\" deep) in front of the disconnect!",
      "Field rule: Mount rooftop disconnects on galvanized Unistrut stands anchored to the roof curb or sleeper blocks, clear of all access doors."
    ]
  },
  {
    "id": "nec-125",
    "topic": "Motors & HVAC Art. 440",
    "section": "424.4(B)",
    "citation": "NEC 2023 · 424.4(B)",
    "prompt": "CALCULATION: A residential 240V electric air handler contains a 10 kW (10,000W) electric heat strip kit plus a 4A blower motor. Under NEC 2023 Section 424.4(B) (fixed electric space-heating continuous load rule), what minimum circuit breaker rating is required?",
    "options": [
      "45A",
      "50A",
      "60A (((10,000W / 240V) + 4A) × 125% = 45.67A × 1.25 = 57.08A → 60A circuit)",
      "70A"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 424.4(B) requires fixed electric space-heating equipment AND its associated blower motor to be sized as a CONTINUOUS LOAD at 125%: Heater current = 10,000 / 240 = 41.67A. Plus blower = 45.67A. Multiply by 125% = 57.08A → 60A breaker and #6 AWG THHN Cu (65A @ 75°C) or #4 AWG NM-B!",
    "examTrap": "Putting a 10 kW Florida air handler on a 50A breaker or #6 NM-B (55A) fails 424.4(B) — 57.08A > 55A! That's why every 10 kW Florida air handler requires a 60A breaker and wire rated ≥ 57.1A.",
    "walkthrough": [
      "Calculate 10 kW heater current at 240V: 10,000W ÷ 240V = 41.67A.",
      "Add blower motor current: 41.67A + 4.0A = 45.67A.",
      "Apply NEC 424.4(B) 125% continuous-load multiplier: 45.67A × 1.25 = 57.08A.",
      "Select next standard OCPD from Table 240.6(A): 60A 2-pole breaker (and wire rated ≥ 57.1A — NEVER #6 NM-B at 55A!)."
    ]
  },
  {
    "id": "nec-126",
    "topic": "Transformers Art. 450",
    "section": "450.3(B)",
    "citation": "NEC 2023 · 450.3(B)",
    "prompt": "CALCULATION: A 75 kVA, three-phase dry-type transformer steps 480V delta primary down to 208Y/120V wye secondary. What are its rated full-load primary and secondary currents?",
    "options": [
      "Primary 156.3A / Secondary 360.6A",
      "Primary 75.0A / Secondary 175.0A",
      "Primary 104.2A / Secondary 240.4A",
      "Primary 90.2A / Secondary 208.2A (I = kVA × 1,000 ÷ (1.732 × V))"
    ],
    "correctIndex": 3,
    "takeaway": "For ANY three-phase transformer, full-load current is I = (kVA × 1,000) ÷ (1.732 × V). Primary: 75,000 ÷ (1.732 × 480) = 75,000 ÷ 831.36 = 90.2A. Secondary: 75,000 ÷ (1.732 × 208) = 75,000 ÷ 360.26 = 208.2A.",
    "examTrap": "Forgetting to multiply voltage by √3 (1.732) gives single-phase currents (156.3A / 360.6A) — way too big!",
    "walkthrough": [
      "Write the 3-phase current formula: I = (kVA × 1,000) ÷ (1.732 × V).",
      "Primary (480V): 75,000 ÷ (1.732 × 480) = 75,000 ÷ 831.36 = 90.21A.",
      "Secondary (208V): 75,000 ÷ (1.732 × 208) = 75,000 ÷ 360.26 = 208.18A.",
      "Quick field check for 208V 3-phase: kVA × 2.776 ≈ Secondary Amps (75 × 2.776 = 208.2A)!"
    ]
  },
  {
    "id": "nec-127",
    "topic": "Transformers Art. 450",
    "section": "Table 450.3(B)",
    "citation": "NEC 2023 · Table 450.3(B) & Note 1",
    "prompt": "CALCULATION: Using Table 450.3(B) 'Primary Protection Only' for a 75 kVA, 480V-to-208Y/120V three-phase transformer (primary FLC = 90.2A), what is the maximum standard primary OCPD rating?",
    "options": [
      "125A (90.2A × 125% = 112.8A → next standard size up per Note 1 = 125A)",
      "110A (must round down from 112.8A)",
      "100A",
      "225A (250% primary)"
    ],
    "correctIndex": 0,
    "takeaway": "For transformers ≤1,000V with primary current ≥9A, Table 450.3(B) 'Primary Only' allows 125% of primary FLC: 90.2A × 1.25 = 112.8A. Note 1 explicitly permits the NEXT HIGHER STANDARD RATING when 125% is not a standard size: 125A!",
    "examTrap": "Remember: Primary-only protection protects the TRANSFORMER WINDINGS under Art. 450, NOT the secondary conductors! For a 3-phase delta-wye transformer, you STILL need a secondary main breaker to protect the secondary conductors under 240.21(C)(1)!",
    "walkthrough": [
      "Primary FLC = 90.2A (≥ 9A).",
      "Look up 'Primary Only, Currents of 9A or More' in Table 450.3(B): 125% (see Note 1).",
      "Multiply: 90.2A × 1.25 = 112.76A.",
      "Apply Note 1 (next standard rating up from Table 240.6(A)): 125A."
    ]
  },
  {
    "id": "nec-128",
    "topic": "Transformers Art. 450",
    "section": "Table 450.3(B)",
    "citation": "NEC 2023 · Table 450.3(B)",
    "prompt": "CALCULATION: Using Table 450.3(B) 'Primary AND Secondary Protection' for a 75 kVA, 480V-to-208Y/120V three-phase transformer (primary FLC = 90.2A), what is the MAXIMUM standard primary OCPD rating permitted?",
    "options": [
      "250A (rounded up from 225.5A)",
      "225A (90.2A × 250% = 225.5A — Note 1 does NOT apply to the 250% primary column, so you MUST round DOWN to 225A!)",
      "125A",
      "175A"
    ],
    "correctIndex": 1,
    "takeaway": "When secondary protection ≤125% is provided, Table 450.3(B) allows up to 250% on the primary: 90.2A × 2.50 = 225.5A. CRITICAL EXAM RULE: Note 1 (next size up) ONLY applies to the 125% columns — NEVER to the 250% primary column! Therefore 225.5A MUST round DOWN to 225A!",
    "examTrap": "Rounding 225.5A up to 250A is a classic Master Electrician trap. Always check which cells in Table 450.3(B) actually say '(see Note 1)' — the 250% column does NOT!",
    "walkthrough": [
      "Primary FLC = 90.21A.",
      "Look up 'Primary and Secondary Protection' → Primary column in Table 450.3(B): 250% (NO Note 1!).",
      "Multiply: 90.21A × 2.50 = 225.5A.",
      "Round DOWN to largest standard breaker ≤ 225.5A: 225A."
    ]
  },
  {
    "id": "nec-129",
    "topic": "Transformers Art. 450",
    "section": "Table 450.3(B) & 240.21(C)",
    "citation": "NEC 2023 · Table 450.3(B) & 240.21(C)(2)",
    "prompt": "CALCULATION: A 45 kVA, 480V-to-208Y/120V three-phase transformer (secondary FLC = 124.9A) feeds a 208Y/120V main-breaker panel 8 feet away. What is the maximum standard secondary main breaker per Table 450.3(B), and what minimum 75°C THHN copper secondary conductor size is required under 240.21(C)(2)?",
    "options": [
      "150A breaker and 1/0 AWG copper",
      "175A breaker and 1/0 AWG copper (using next-size-up)",
      "175A breaker (124.9A × 125% = 156.1A → 175A per Note 1) and 2/0 AWG THHN copper (175A @ 75°C — NO next-size-up allowed on transformer secondary conductors!)",
      "200A breaker and 3/0 AWG copper"
    ],
    "correctIndex": 2,
    "takeaway": "Secondary FLC = 45,000 ÷ (1.732 × 208) = 124.9A. Max secondary OCPD = 124.9 × 1.25 = 156.1A → 175A per Note 1. Under 240.21(C), transformer secondary conductors are NEVER eligible for 240.4(B) next-size-up, so the secondary wire ampacity must be ≥ 175A → 2/0 AWG THHN Cu (175A @ 75°C)!",
    "examTrap": "Putting 1/0 AWG Cu (150A) on a 175A secondary breaker thinking '240.4(B) lets me round up' fails 240.21(C) — tap and transformer secondary rules strictly forbid 240.4(B) next-size-up!",
    "walkthrough": [
      "Calculate secondary FLC: 45,000 ÷ (1.732 × 208) = 124.91A.",
      "Apply Table 450.3(B) secondary 125% + Note 1: 124.91 × 1.25 = 156.1A → 175A breaker.",
      "Apply 240.21(C)(2) (10-ft secondary conductor rule): conductor ampacity must be ≥ 175A OCPD (no next-size-up!).",
      "Select from Table 310.16 (75°C Cu): 2/0 AWG THHN copper = 175A."
    ]
  },
  {
    "id": "nec-130",
    "topic": "Transformers Art. 450",
    "section": "240.21(C)(1)",
    "citation": "NEC 2023 · 240.21(C)(1)",
    "prompt": "Can the secondary conductors of a 3-phase, 4-wire delta-wye transformer (480V delta primary to 208Y/120V wye secondary) be protected solely by the primary circuit breaker without any secondary overcurrent device?",
    "options": [
      "Yes — if the primary breaker is sized at 125%",
      "Yes — if the secondary panel is within 10 feet",
      "Yes — if the secondary conductors are upsized by 125%",
      "No — NEC 240.21(C)(1) ONLY allows primary OCPD to protect secondary conductors on single-phase 2-wire or 3-phase delta-delta 3-wire transformers, NEVER on 3-phase 4-wire delta-wye transformers!"
    ],
    "correctIndex": 3,
    "takeaway": "On a 3-phase delta-wye transformer, a line-to-neutral overload on ONE secondary phase splits across two primary phases — so the primary breaker CANNOT accurately sense a single-phase secondary overload! That's why 240.21(C)(1) strictly forbids relying on primary OCPD for delta-wye secondary conductors.",
    "examTrap": "Never feed a Main Lug Only (MLO) 208Y/120V panel directly from a 480V-to-208Y/120V transformer without a secondary main breaker or fused disconnect!",
    "walkthrough": [
      "Open NEC 2023 240.21(C)(1) — Protection by Primary Overcurrent Device.",
      "Allowed ONLY for: 2-wire (single-voltage) single-phase OR 3-wire delta-delta (single-voltage) three-phase.",
      "A 480V delta to 208Y/120V wye transformer is a 4-wire multi-voltage secondary → EXCLUDED.",
      "Field rule: Always order a Main Circuit Breaker (MCB) 208Y/120V panelboard downstream of every commercial 480V-to-208Y/120V transformer."
    ]
  },
  {
    "id": "nec-131",
    "topic": "Transformers Art. 450",
    "section": "250.30(A)(1)",
    "citation": "NEC 2023 · 250.30(A)(1)",
    "prompt": "When grounding and bonding a new 75 kVA, 480V-to-208Y/120V dry-type transformer (separately derived system), where should the System Bonding Jumper (SBJ) be installed?",
    "options": [
      "At ONLY ONE point — either at the transformer (X0 to case) OR at the first secondary disconnecting means, NEVER at both!",
      "At BOTH the transformer AND the first secondary panelboard for extra safety",
      "At every downstream 208Y/120V subpanel",
      "No system bonding jumper is needed because the primary EGC grounds the transformer"
    ],
    "correctIndex": 0,
    "takeaway": "Just like a service main bonding jumper, a separately derived system's System Bonding Jumper (SBJ) connects X0 (derived neutral) to ground at ONLY ONE point — either inside the transformer OR at the first secondary disconnect (250.30(A)(1)). Bonding at BOTH creates objectionable parallel neutral current on conduits and EGCs!",
    "examTrap": "Forgetting to remove the factory green bonding screw in the secondary MCB panel when you already bonded X0 inside the transformer creates a double-bond violation!",
    "walkthrough": [
      "Open NEC 2023 250.30(A)(1) — System Bonding Jumper.",
      "Rule: Install at any single point from the source (transformer) to the first system disconnecting means.",
      "Prohibition: Never bond neutral to ground at BOTH the transformer and the first panel, nor downstream of the first disconnect.",
      "Field rule: Most pros bond X0 inside the transformer (and land the GEC right there) and leave the downstream 208V MCB panel neutral bar ISOLATED."
    ]
  },
  {
    "id": "nec-132",
    "topic": "Transformers Art. 450",
    "section": "250.30(A)(4)",
    "citation": "NEC 2023 · 250.30(A)(4)",
    "prompt": "When connecting the Grounding Electrode Conductor (GEC) for an indoor commercial dry-type transformer (separately derived system), what grounding electrode must you connect to first if present and nearest?",
    "options": [
      "Drive a new outdoor ground rod 150 feet away and ignore the building steel",
      "The nearest available effectively grounded structural metal frame of the building OR the nearest available metal water pipe electrode (or the service GES if neither is present)",
      "The nearest copper sprinkler pipe",
      "The primary 480V neutral conductor"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 250.30(A)(4) requires the grounding electrode for a separately derived system to be as near as practicable to the source — specifically the nearest effectively grounded building structural steel OR nearest qualifying metal water pipe (≥10 ft in earth), or if neither exists, another 250.52 electrode bonded to the building GES.",
    "examTrap": "Never connect a transformer GEC to an ungrounded steel roof truss or a sprinkler pipe! Verify the structural steel column is actually part of the building's Grounding Electrode System.",
    "walkthrough": [
      "Open NEC 2023 250.30(A)(4) — Grounding Electrode (Separately Derived Systems).",
      "Priority: Nearest effectively grounded structural metal OR nearest metal water pipe electrode.",
      "Size the GEC using Table 250.66 based on the derived (secondary) phase conductors.",
      "Field rule: On commercial TIs where structural steel isn't accessible in the suite, run a continuous GEC (or tap a 250.30(A)(6) common GEC bus) back to the main building GES."
    ]
  },
  {
    "id": "nec-133",
    "topic": "Transformers Art. 450",
    "section": "450.14",
    "citation": "NEC 2023 · 450.14",
    "prompt": "You install a 45 kVA dry-type transformer in a mezzanine mechanical room, fed from a 480V panelboard located on the first floor around the corner. Under NEC 2023 Section 450.14, is a local disconnect required right next to the transformer?",
    "options": [
      "Yes — a disconnect is always required within 6 feet of every transformer",
      "No — transformers never require a disconnecting means",
      "Not if the remote first-floor feeder breaker is LOCKABLE in the open position (per 110.25) AND its exact location is field-marked on the transformer",
      "Only if the transformer is over 100 kVA"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 450.14 requires every transformer (other than Class 2/3) to have a disconnecting means either (1) IN SIGHT of the transformer, OR (2) in a REMOTE location if it is lockable in the open position (110.25) AND its location is field-marked on the transformer!",
    "examTrap": "A remote breaker WITHOUT a permanent lock-off attachment (110.25) OR without a field-marked placard on the transformer ('FED FROM PANEL H1, CKT 14-16-18, 1ST FLOOR ELEC ROOM') fails 450.14!",
    "walkthrough": [
      "Open NEC 2023 Section 450.14 — Disconnecting Means (Transformers).",
      "Option 1: Located in sight of the transformer (visible and ≤50 ft).",
      "Option 2: Located remotely IF lockable in the open position per 110.25 AND its location is field-marked on the transformer.",
      "Field rule: Always install a breaker lock-off device AND stick an engraved phenolic label on the transformer naming the exact feeding panel and circuit."
    ]
  },
  {
    "id": "nec-134",
    "topic": "Transformers Art. 450",
    "section": "450.9",
    "citation": "NEC 2023 · 450.9",
    "prompt": "When setting a floor-mounted 75 kVA ventilated dry-type transformer against a block wall in an electrical room, what determines the minimum clearance from the transformer's ventilation louvers to the wall?",
    "options": [
      "Always 36 inches on all four sides",
      "Flush against the wall is always fine",
      "Always 12 inches minimum",
      "The clear distance marked on the transformer nameplate (typically 6 inches from rear/sides per manufacturer listing, NEC 450.9 & 110.3(B)) — plus 110.26 working space on any side requiring live examination/servicing"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 450.9 requires ventilation openings not to be blocked by walls or obstructions, and requires clearances to be clearly marked on the transformer (usually 6\" back/sides per UL listing). Blocking transformer louvers causes insulation meltdown!",
    "examTrap": "Don't confuse 450.9 ventilation clearance (e.g., 6\" on rear/sides per nameplate) with 110.26 working space (36\"–42\" on the front where live terminals are accessed)!",
    "walkthrough": [
      "Open NEC 2023 Section 450.9 — Ventilation.",
      "Read the transformer nameplate for required rear and side ventilation clearances (commonly 6 inches).",
      "Verify front access meets 110.26(A) working space (36\" or 42\" depending on voltage/condition).",
      "Field rule: Check the floor pad dimensions before pouring — a 30\" deep transformer + 6\" rear ventilation needs a 36\" pad."
    ]
  },
  {
    "id": "nec-135",
    "topic": "Transformers Art. 450",
    "section": "450.13(B)",
    "citation": "NEC 2023 · 450.13(B)",
    "prompt": "On a tight commercial tenant improvement, can you hang a 30 kVA dry-type transformer above a suspended drop-ceiling grid?",
    "options": [
      "Yes — dry-type transformers rated 50 kVA or less (≤1,000V) are permitted in hollow spaces/above suspended ceilings if fire-resistant, accessible, and not permanently closed in, with adequate ventilation",
      "No — transformers can NEVER be installed above a suspended ceiling",
      "Yes — any size up to 150 kVA can be hung above a drop ceiling",
      "Only if the ceiling space is a return-air plenum"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 450.13(B) specifically permits dry-type transformers rated 1,000V or less and NOT EXCEEDING 50 kVA in hollow spaces (such as above an accessible suspended ceiling) provided they are not permanently closed in and have adequate ventilation!",
    "examTrap": "Two critical limits: (1) 50 kVA MAX (so a 45 kVA works, a 75 kVA does NOT!), and (2) check 300.22(C)(3) if the ceiling is a return-air plenum (equipment must be listed/metal-enclosed and suitable for plenum use) AND support it independently from the building structure — never from the ceiling grid!",
    "walkthrough": [
      "Open NEC 2023 450.13(B) — Hollow Space Installations.",
      "Check maximum rating: ≤ 50 kVA and ≤ 1,000V nominal.",
      "30 kVA ≤ 50 kVA → permitted if accessible (lift-out tiles) and ventilated.",
      "Field rule: Hang with 4 threaded rods anchored to the structural deck with vibration-isolation neoprene hangers so the tenant below doesn't hear 60 Hz hum!"
    ]
  },
  {
    "id": "nec-136",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "500.5",
    "citation": "NEC 2023 · 500.5(B), (C) & (D)",
    "prompt": "Under NEC Article 500, how do Class I, Class II, and Class III hazardous locations differ — and what distinguishes Division 1 from Division 2?",
    "options": [
      "Class I = Dust, Class II = Gases, Class III = Fibers; Div 1 = outdoors, Div 2 = indoors",
      "Class I = Flammable Gases/Vapors, Class II = Combustible Dust, Class III = Ignitable Fibers/Flyings; Division 1 = hazard present under NORMAL operating conditions, Division 2 = hazard present only under ABNORMAL/accidental conditions",
      "Class I = 480V+, Class II = 208V, Class III = 120V",
      "Division 1 is less hazardous than Division 2"
    ],
    "correctIndex": 1,
    "takeaway": "Memorize the NEC Article 500 matrix: Class I = Gases/Vapors (gas stations, paint booths), Class II = Combustible Dust (grain elevators, wood/flour mills), Class III = Ignitable Fibers (textile mills). Division 1 = hazard present NORMALLY; Division 2 = hazard present only ABNORMALLY (rupture/leak/fan failure).",
    "examTrap": "Students constantly flip Division 1 and Division 2. Remember: Div 1 = #1 danger (present normally); Div 2 = secondary/abnormal (only if something breaks or leaks).",
    "walkthrough": [
      "Class I (500.5(B)): Flammable gases, flammable liquid-produced vapors, or combustible liquid-produced vapors.",
      "Class II (500.5(C)): Combustible dust.",
      "Class III (500.5(D)): Easily ignitable fibers or flyings.",
      "Division 1 = normal operations; Division 2 = abnormal conditions (accidental rupture, breakdown, or ventilation failure)."
    ]
  },
  {
    "id": "nec-137",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "501.15(A)(1)",
    "citation": "NEC 2023 · 501.15(A)(1)",
    "prompt": "In a Class I, Division 1 hazardous location, you run Rigid Metal Conduit (RMC) into an explosionproof enclosure containing an arcing switch/circuit breaker. Within what maximum distance from that enclosure must you install a conduit sealing fitting (EYS seal-off)?",
    "options": [
      "Within 6 inches",
      "Within 36 inches",
      "Within 18 inches of the enclosure",
      "Only at the boundary leaving the hazardous area"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 501.15(A)(1) requires a listed sealing fitting (EYS) within 18 inches of an explosionproof enclosure containing arcing/sparking devices (switches, breakers, relays) in Class I, Division 1 — so an internal explosion cannot propagate through the conduit and pressure-pile into the next room!",
    "examTrap": "Also remember 501.15(C)(6): conduit fill inside a sealing fitting is capped at 25% (unless specifically listed for 40% fill) so the sealing compound completely surrounds every individual wire!",
    "walkthrough": [
      "Open NEC 2023 501.15(A)(1) — Conduit Seals, Class I, Division 1.",
      "Check maximum distance from an arcing enclosure: 18 inches.",
      "Check permitted fittings between the enclosure and seal: only explosionproof unions, couplings, reducers, elbows, and capped elbows (no boxes!).",
      "Field rule: Never use Chico fiber/compound from a different manufacturer than the EYS fitting — 501.15(C)(3) requires matching listed sealing compound."
    ]
  },
  {
    "id": "nec-138",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "514.9(A)",
    "citation": "NEC 2023 · 514.9(A) & Table 514.3(B)(1)",
    "prompt": "At a commercial gas station (motor fuel dispensing facility), an underground RMC conduit runs from the fuel dispenser island (Class I, Division 1) back to the convenience store electrical room (unclassified). Where MUST a conduit seal be installed?",
    "options": [
      "Only inside the convenience store electrical room",
      "No seal is needed if the conduit is underground",
      "Only on 240V circuits, not 120V circuits",
      "As the FIRST fitting after the conduit emerges from the earth or concrete at the dispenser (AND at the boundary entering the unclassified building if not already sealed before leaving the classified zone)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 514.9(A) mandates a listed conduit seal as the VERY FIRST fitting after the conduit emerges from earth or concrete at a fuel dispenser — with NO unions, couplings, boxes, or fittings allowed between the seal and the point of emergence (except a listed explosionproof reducer at the seal)!",
    "examTrap": "Gasoline vapors are heavier than air and pool in underground conduits! Putting a coupling or junction box below the seal-off at a gas pump island is a catastrophic safety violation.",
    "walkthrough": [
      "Open NEC 2023 514.9(A) — Sealing at Dispenser.",
      "Rule: Listed seal shall be the FIRST fitting after the conduit emerges from earth or concrete.",
      "Also check Table 514.3(B)(1): the area within 20 feet horizontally of a dispenser up to 18 inches above grade is Class I, Division 2.",
      "Field rule: Verify 5 full threads engaged on all RMC joints in Class I locations (500.8(E))."
    ]
  },
  {
    "id": "nec-139",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "514.11(A)",
    "citation": "NEC 2023 · 514.11(A)",
    "prompt": "What special requirement applies to the emergency shutoff / circuit-disconnecting means for circuits supplying a motor fuel dispenser (gas pump) under NEC 2023 Section 514.11(A)?",
    "options": [
      "It must simultaneously disconnect ALL conductors of the circuit — INCLUDING THE GROUNDED (NEUTRAL) CONDUCTOR!",
      "It only needs to disconnect the hot (ungrounded) conductors",
      "A standard 1-pole breaker is sufficient for 120V pump circuits",
      "Emergency shutoffs are only required for diesel pumps"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 514.11(A) requires every circuit leading to or through a dispensing pump to have a clearly identified, readily accessible switch or circuit breaker that disconnects ALL conductors of the circuit — INCLUDING THE GROUNDED (NEUTRAL) CONDUCTOR! A stray neutral voltage can still spark gasoline vapors during a fire or spill.",
    "examTrap": "Standard 1-pole or 2-pole breakers do NOT open the neutral! You must use a 2-pole breaker (for 120V + neutral) or a multi-pole contactor/shunt-trip setup wired to switch the neutral too!",
    "walkthrough": [
      "Open NEC 2023 514.11(A) — Circuit Disconnects (Motor Fuel Dispensing).",
      "Read the critical phrase: 'disconnect all conductors of the circuit, including the grounded conductor, simultaneously.'",
      "Check 514.11(B) emergency shutoff location: 20 ft to 100 ft from dispensers for unattended self-service.",
      "Field rule: Use a multi-pole emergency stop contactor (breaking L1, L2, L3, AND Neutral) wired to a mushroom E-stop button."
    ]
  },
  {
    "id": "nec-140",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "511.3(C)",
    "citation": "NEC 2023 · Table 511.3(C)",
    "prompt": "In a commercial auto repair garage (without adequate mechanical ventilation of 4 air changes/hr) where gasoline vehicles are serviced, what is the hazardous classification of the floor area?",
    "options": [
      "Unclassified everywhere",
      "Class I, Division 2 from the floor up to 18 inches above the floor (and any unventilated below-floor grease pit is Class I, Division 1!)",
      "Class I, Division 1 from floor to ceiling",
      "Class II, Division 2 up to 4 feet above the floor"
    ],
    "correctIndex": 1,
    "takeaway": "Under Table 511.3(C), in a commercial repair garage servicing liquid-fuel vehicles (without qualifying continuous ventilation), the entire floor area up to 18 inches above the floor is Class I, Division 2 — and any unventilated below-grade pit is Class I, Division 1!",
    "examTrap": "Keep all standard wall receptacles, air compressor switches, and panels mounted ABOVE 18 inches (typically 48\" AFF) in commercial auto shops — and remember 511.12 requires GFCI on all 125V 15/20A receptacles used for diagnostic tools and hand lamps!",
    "walkthrough": [
      "Open NEC 2023 Table 511.3(C) — Extent of Classified Locations for Major Repair Garages.",
      "Unventilated floor area: Up to 18 inches above floor level = Class I, Division 2.",
      "Unventilated below-grade pit: Entire pit = Class I, Division 1.",
      "Field rule: Mount receptacles at 48\" AFF with GFCI protection (511.12) and keep overhead cord reels well above the 18\" zone."
    ]
  },
  {
    "id": "nec-141",
    "topic": "Healthcare Art. 517",
    "section": "517.13(A) & (B)",
    "citation": "NEC 2023 · 517.13(A) & (B)",
    "prompt": "On a Florida medical clinic build-out (such as Concentra Urgent Care or a dental office), what REDUNDANT grounding is required for ALL branch circuits serving patient care spaces under NEC 2023 Section 517.13?",
    "options": [
      "Standard NM-B (Romex) with a single bare copper EGC",
      "PVC conduit with one insulated copper EGC",
      "TWO independent equipment grounding paths: (1) a metal raceway or listed metal cable armor/sheath that itself qualifies as an EGC under 250.118 (EMT or Hospital-Grade HCF MC cable), PLUS (2) an INSULATED copper EGC inside",
      "Standard aluminum-armored MC cable with a green insulated wire"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 517.13(A) & (B) require REDUNDANT grounding in all patient care spaces (exam rooms, treatment rooms, dental chairs): (1) the outer metal raceway or cable armor MUST qualify as an EGC under 250.118 (EMT, RMC, or green-striped Hospital Care Facility 'HCF' MC cable with full-size aluminum bonding strip), AND (2) an INSULATED copper EGC inside!",
    "examTrap": "STANDARD MC cable does NOT qualify under 517.13(A) because its interlocking aluminum armor is NOT a recognized EGC under 250.118! You MUST use EMT (with green insulated copper wire) or listed HCF (green-striped) MC cable!",
    "walkthrough": [
      "Check 517.13(A) — Wiring Methods: Must be a metal raceway or metal-armored cable whose armor qualifies as an EGC under 250.118 (EMT or HCF MC cable).",
      "Check 517.13(B) — Insulated Equipment Grounding Conductor: Must ALSO contain an insulated copper EGC.",
      "Why? If a coupling loosens OR a wire breaks, the second independent grounding path protects vulnerable patients connected to medical monitors.",
      "Field rule: Never bring standard MC cable or Romex onto a medical clinic patient-care rough-in — order green-striped HCF MC cable or pull green Cu in EMT!"
    ]
  },
  {
    "id": "nec-142",
    "topic": "Healthcare Art. 517",
    "section": "517.18(B)",
    "citation": "NEC 2023 · 517.18(B)",
    "prompt": "In a Category 2 (General Care) patient bed location of a hospital, what is the minimum number of listed 'Hospital-Grade' receptacles required at each patient bed location?",
    "options": [
      "4 receptacles",
      "6 receptacles",
      "14 receptacles",
      "8 receptacles (single, duplex, or quadruplex combinations, all listed Hospital-Grade with green dot)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 517.18(B) requires a minimum of 8 listed 'Hospital-Grade' (green-dot) receptacles at each Category 2 (General Care) patient bed location, supplied by at least TWO branch circuits (one from the normal system and one from the critical branch, or two from the critical branch).",
    "examTrap": "Older editions of the NEC required only 4 receptacles for General Care and 6 for Critical Care — NEC 2023 requires 8 for General Care (517.18(B)) and 14 for Critical Care (517.19(B))!",
    "walkthrough": [
      "Open NEC 2023 517.18(B) — Patient Bed Location Receptacles (Category 2, General Care).",
      "Minimum count: 8 receptacles (e.g., four duplex or two quad assemblies).",
      "Grade: Listed 'Hospital Grade' (green dot on face).",
      "Circuits (517.18(A)): Served by at least 2 branch circuits (minimum 1 normal + 1 critical, or 2 critical)."
    ]
  },
  {
    "id": "nec-143",
    "topic": "Healthcare Art. 517",
    "section": "517.19(B)",
    "citation": "NEC 2023 · 517.19(B)",
    "prompt": "In a Category 1 (Critical Care) patient bed location (such as an ICU or ER trauma bay), what is the minimum number of listed Hospital-Grade receptacles required?",
    "options": [
      "14 receptacles (at least one connected to either a normal system branch circuit or a critical branch circuit supplied by a different transfer switch)",
      "8 receptacles",
      "10 receptacles",
      "6 receptacles"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 517.19(B) mandates a minimum of 14 listed Hospital-Grade receptacles at each Category 1 (Critical Care) patient bed location (operating rooms require 36 under 517.19(C)!).",
    "examTrap": "Memorize the three Article 517 healthcare receptacle numbers: General Care (Cat 2) = 8, Critical Care (Cat 1) = 14, Operating Rooms = 36!",
    "walkthrough": [
      "Open NEC 2023 517.19(B) — Patient Bed Location Receptacles (Category 1, Critical Care).",
      "Minimum count: 14 listed Hospital-Grade receptacles.",
      "Redundancy (517.19(A)): Minimum of two branch circuits, at least one dedicated critical branch circuit.",
      "Field rule: Use red faceplates/receptacles for Emergency/Critical Branch circuits so nurses instantly know which outlets stay live on generator power."
    ]
  },
  {
    "id": "nec-144",
    "topic": "Healthcare Art. 517",
    "section": "517.17(B) & (C)",
    "citation": "NEC 2023 · 517.17(B) & (C)",
    "prompt": "When a hospital or healthcare facility has 230.95 Ground-Fault Protection of Equipment (GFPE) on its 480Y/277V main service disconnect, what additional GFPE requirement does NEC 517.17 impose?",
    "options": [
      "GFPE is prohibited in hospitals",
      "An ADDITIONAL (second) level of GFPE must be installed on the next level of feeder disconnecting means downstream, with at least 6 cycles (0.1 second) of selective time separation so a feeder fault never blacks out the entire hospital!",
      "GFPE must be set to 5 mA on all feeders",
      "Only emergency generators need GFPE"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 517.17(B) & (C), if a healthcare facility has service GFPE, it MUST have an additional level of GFPE on all downstream feeders with 100% selective coordination (minimum 6-cycle / 0.1-second separation) so a ground fault in one wing never trips the main service breaker and kills power to the whole hospital!",
    "examTrap": "Also note 517.17(B): Do NOT put GFPE on the load side of an essential electrical system (emergency) transfer switch or between the on-site generator and transfer switch — you never want a ground fault to drop life-support power!",
    "walkthrough": [
      "Open NEC 2023 517.17 — Ground-Fault Protection (Healthcare).",
      "517.17(B): Additional level of GFPE required on next level of feeder disconnects downstream.",
      "517.17(C): Selectivity — at least 6 cycles (0.1 sec) separation between feeder and service GFPE operating bands.",
      "Safety physics: Isolates a fault to a single feeder instead of plunging the entire hospital into darkness."
    ]
  },
  {
    "id": "nec-145",
    "topic": "Healthcare Art. 517",
    "section": "517.13(B) Ex. 2",
    "citation": "NEC 2023 · 517.13(B) Ex. 2",
    "prompt": "In a medical clinic exam room (patient care space), are luminaires mounted 8 feet above the finished floor and their wall switches outside the patient care vicinity exempt from the insulated copper EGC requirement of 517.13(B)?",
    "options": [
      "No — even 12-foot-high ceiling lights require redundant grounding",
      "Yes — lighting can be wired with NM-B Romex",
      "Yes — luminaires mounted MORE than 7-1/2 feet above the floor (and switches outside the patient care vicinity) are exempt from the 517.13(B) insulated EGC, though they STILL must use a 517.13(A) metallic raceway/HCF cable!",
      "Yes — all lighting in medical offices is exempt from Article 517"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 517.13(B) Exception 2 exempts luminaires mounted MORE than 7-1/2 feet (7.5 ft) above the floor (and switches located outside the patient care vicinity) from the insulated copper EGC of 517.13(B) — BUT they STILL must comply with 517.13(A) (metal raceway/HCF cable)! In practice, most pros just use HCF MC or EMT + green Cu everywhere in medical spaces to avoid confusion.",
    "examTrap": "Exception 2 ONLY exempts 517.13(B) (the insulated wire) — it does NOT exempt 517.13(A) (the metallic raceway/HCF armor)! You still CANNOT use standard MC cable or Romex for exam-room ceiling lights!",
    "walkthrough": [
      "Check height: 8 feet > 7-1/2 feet (7.5 ft) threshold in 517.13(B) Exception 2.",
      "Verify what is exempted: ONLY the insulated copper EGC in 517.13(B).",
      "Verify what STILL applies: 517.13(A) metal raceway or HCF-rated armor.",
      "Field rule: Pull green insulated Cu in EMT or use HCF MC for exam-room lights anyway — it costs pennies and eliminates inspector debates."
    ]
  },
  {
    "id": "nec-146",
    "topic": "Swimming Pools Art. 680",
    "section": "680.22(A)(1)",
    "citation": "NEC 2023 · 680.22(A)(1) & (A)(4)",
    "prompt": "On a new Florida backyard swimming pool at a single-family home, where MUST the required 125V, 15A or 20A GFCI-protected convenience receptacle be located relative to the inside wall of the pool?",
    "options": [
      "Within 5 feet of the pool edge so pool vacuums reach easily",
      "At least 6 feet and not more than 20 feet from the inside wall of the pool, and not more than 6-1/2 feet above the floor, platform, or grade level serving the pool",
      "At least 10 feet and not more than 30 feet from the pool",
      "No convenience receptacle is required for residential pools"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 680.22(A)(1) mandates at least one 125V, 15A or 20A GFCI-protected convenience receptacle located NOT LESS THAN 6 feet and NOT MORE THAN 20 feet from the inside wall of a permanently installed dwelling pool, mounted ≤ 6-1/2 feet above grade — so homeowners don't drag ungrounded indoor extension cords out to the pool deck!",
    "examTrap": "Putting a receptacle 5 feet from the water's edge violates 680.22(A)(2) (minimum 6 ft clearance!), and forgetting to install one within 20 feet violates 680.22(A)(1)!",
    "walkthrough": [
      "Open NEC 2023 680.22(A)(1) — Required Receptacle, Location.",
      "Horizontal zone: ≥ 6 feet AND ≤ 20 feet from the inside wall of the pool.",
      "Height limit: ≤ 6-1/2 feet above floor, platform, or grade.",
      "Protection (680.22(A)(4)): ALL 125V–250V receptacles ≤60A within 20 feet of the inside wall MUST have GFCI protection!"
    ]
  },
  {
    "id": "nec-147",
    "topic": "Swimming Pools Art. 680",
    "section": "680.21(C)",
    "citation": "NEC 2023 · 680.21(C)",
    "prompt": "You are hardwiring a 240V, 20A variable-speed swimming pool circulation pump motor on a Florida residential pool. Does this hardwired 240V pool pump require GFCI protection under NEC 2023?",
    "options": [
      "No — hardwired 240V pool pumps are exempt from GFCI",
      "No — Florida FBC-R E3408.1 exempts pool pumps just like HVAC condensers",
      "Yes — NEC 680.21(C) requires Class A GFCI protection for ALL pool pump motors (hardwired OR cord-and-plug) rated 150V or less to ground and 60A or less (including 240V split-phase!)",
      "Only if the pump is within 10 feet of the pool water"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 680.21(C) mandates Class A GFCI protection for ALL outlets supplying pool pump motors rated 150V or less to ground, 60A or less (single- or 3-phase), whether hardwired or receptacle-connected! And Florida FBC-R E3408.1 ONLY exempts HVAC equipment — it does NOT exempt pool pumps!",
    "examTrap": "A 240V variable-speed pool pump MUST have a 2-pole GFCI breaker (use a Siemens or Pentair-compatible Class A GFCI breaker). Skipping GFCI on a pool pump is a life-safety red tag.",
    "walkthrough": [
      "Open NEC 2023 680.21(C) — GFCI Protection (Pool Motors).",
      "Check thresholds: ≤ 150V to ground (240V split-phase is 120V to ground) and ≤ 60A.",
      "Applies to BOTH hardwired and cord-and-plug pool pump motors.",
      "Verify Florida FBC-R E3408.1: Exempts HVAC ONLY — pool pumps ALWAYS require GFCI in Florida!"
    ]
  },
  {
    "id": "nec-148",
    "topic": "Swimming Pools Art. 680",
    "section": "680.26(B)",
    "citation": "NEC 2023 · 680.26(B)",
    "prompt": "When installing the equipotential bonding grid around a Florida gunite swimming pool (tying together pool rebar, deck steel, metal ladders, pool pump motor lug, and water bond), what is the minimum conductor size and type required — and does the bonding grid have to be run back to the main electrical panel?",
    "options": [
      "#6 AWG stranded copper, and it MUST be run all the way back to the main panel ground bar",
      "#12 AWG insulated green copper, bonded to a dedicated ground rod",
      "#10 AWG solid copper, run back to the pool subpanel neutral bar",
      "#8 AWG SOLID copper minimum (bare, covered, or insulated), and NO — equipotential bonding is NOT required to be extended back to any remote panelboard or service equipment!"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 680.26(B) requires a minimum #8 AWG SOLID copper conductor to bond all conductive pool parts (shell rebar, perimeter deck surface, metallic fittings, water bond, and pool pump motor lug) to eliminate voltage gradients across the wet deck. Under 680.26(B), the bonding grid does NOT need to be extended back to the panelboard or a ground rod!",
    "examTrap": "Two huge Article 680 facts: (1) SOLID #8 AWG copper (NOT stranded, unless encased in concrete/listed lug — solid #8 is the standard code requirement), and (2) equipotential bonding equalizes voltage right at the pool; fault clearing is handled separately by the insulated copper EGC!",
    "walkthrough": [
      "Open NEC 2023 680.26(B) — Bonded Parts (Equipotential Bonding).",
      "Minimum conductor: #8 AWG SOLID copper.",
      "Check connection to panelboard: Explicitly NOT required to extend or attach to any remote panelboard, service equipment, or electrode.",
      "Field rule: Connect the #8 solid copper ring to the pool shell at 4 equally spaced points around the perimeter, to the perimeter deck mesh, to the water-bond fitting (680.26(C)), and to the external bonding lug on the pool pump motor!"
    ]
  },
  {
    "id": "nec-149",
    "topic": "Swimming Pools Art. 680",
    "section": "680.22(B)(1)",
    "citation": "NEC 2023 · 680.22(B)(1)",
    "prompt": "On a Florida screen-enclosed pool lanai, what is the minimum vertical height above the maximum water level for a standard new ceiling-suspended paddle fan or luminaire installed directly OVER the pool water (or within 5 feet horizontally of the inside pool wall)?",
    "options": [
      "At least 12 feet above the maximum water level",
      "At least 7-1/2 feet above the maximum water level",
      "At least 10 feet above the maximum water level",
      "At least 8 feet if GFCI-protected"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 680.22(B)(1), new luminaires, lighting outlets, and ceiling-suspended paddle fans installed OVER a pool or within 5 feet horizontally of the inside pool walls must be at least 12 feet above the maximum water level! (Between 5 ft and 10 ft horizontally, 680.22(B)(4) allows lower mounting if GFCI-protected and rigidly attached ≥5 ft above water.)",
    "examTrap": "7-1/2 feet (680.22(B)(3)) ONLY applies to EXISTING luminaires that are rigidly attached and GFCI-protected — NEW construction over a pool ALWAYS requires 12 feet!",
    "walkthrough": [
      "Open NEC 2023 680.22(B)(1) — New Outdoor Installations (Luminaires & Paddle Fans).",
      "Zone: Over the pool OR within 5 feet horizontally of the inside walls.",
      "Minimum height above maximum water level: 12 feet.",
      "Field rule: Keep lanai ceiling fans at least 5 feet horizontally back from the pool water edge (and on a GFCI circuit) when the lanai ceiling is 9–10 feet high."
    ]
  },
  {
    "id": "nec-150",
    "topic": "Swimming Pools Art. 680",
    "section": "680.21(A)(1) & 680.25(B)",
    "citation": "NEC 2023 · 680.21(A)(1) & 680.25(B)",
    "prompt": "When pulling a feeder in PVC conduit from a house main panel to an outdoor pool equipment subpanel, what type and minimum size Equipment Grounding Conductor (EGC) is required under Article 680?",
    "options": [
      "A bare copper EGC sized per Table 250.122",
      "An INSULATED copper EGC sized per Table 250.122, but in no case smaller than #12 AWG",
      "An aluminum EGC is permitted if insulated",
      "No EGC is needed if you drive a ground rod at the pool subpanel"
    ],
    "correctIndex": 1,
    "takeaway": "Because chlorine and pool chemicals rapidly corrode bare metal and aluminum, NEC 680.21(A)(1) and 680.25(B) require an INSULATED COPPER EGC (never bare, never aluminum) sized per Table 250.122 and never smaller than #12 AWG!",
    "examTrap": "You cannot pull bare copper or aluminum EGC to outdoor pool equipment or pool subpanels — it MUST be insulated green copper!",
    "walkthrough": [
      "Open NEC 2023 680.25(B) (Feeders) and 680.21(A)(1) (Pool Pump Motors).",
      "Material: Copper ONLY (no aluminum).",
      "Covering: INSULATED (green or green with yellow stripe) — no bare wire in outdoor pool raceways.",
      "Minimum size: Per Table 250.122, not smaller than #12 AWG."
    ]
  },
  {
    "id": "nec-151",
    "topic": "Solar PV Art. 690",
    "section": "705.12(B)(3)(2)",
    "citation": "NEC 2023 · 705.12(B)(3)(2)",
    "prompt": "CALCULATION: A residential home has a 200A-rated panelboard busbar fed by a 200A main circuit breaker. Under the NEC 120% Busbar Rule (705.12(B)(3)(2)), what is the MAXIMUM solar PV backfeed breaker size permitted at the opposite end of the busbar from the main breaker?",
    "options": [
      "20A",
      "60A",
      "40A ((200A × 120%) - 200A = 240A - 200A = 40A)",
      "50A"
    ],
    "correctIndex": 2,
    "takeaway": "Under the 120% Busbar Rule (705.12(B)(3)(2)), the sum of 125% of the inverter output circuit current (i.e., the PV backfeed breaker rating) PLUS the main breaker rating cannot exceed 120% of the busbar rating: (200A × 1.20) - 200A = 240A - 200A = 40A max PV breaker — AND it must be located at the OPPOSITE end of the busbar from the main breaker with a warning label!",
    "examTrap": "Want a 60A solar backfeed breaker on a 200A busbar? You either (1) derate the main breaker to 175A (240 - 175 = 65A → 60A breaker works!) if the Article 220 load calc is ≤175A, OR (2) do a supply-side tap (705.11) ahead of the main breaker!",
    "walkthrough": [
      "Write the 120% Busbar Rule formula (705.12(B)(3)(2)): Max PV Breaker = (1.20 × Busbar Rating) - Main Breaker Rating.",
      "Plug in values: (1.20 × 200A) - 200A = 240A - 200A = 40A.",
      "Verify placement: PV backfeed breaker MUST be at the opposite end of the busbar from the main breaker.",
      "Verify label: Permanent warning label 'DO NOT RELOCATE THIS OVERCURRENT DEVICE'."
    ]
  },
  {
    "id": "nec-152",
    "topic": "Solar PV Art. 690",
    "section": "690.12(B)(2)",
    "citation": "NEC 2023 · 690.12(B)(1) & (B)(2)",
    "prompt": "To protect firefighters cutting through a solar-equipped roof, what are the NEC 2023 Rapid Shutdown (690.12) voltage and time limits INSIDE the PV array boundary and OUTSIDE the 1-foot array boundary after rapid shutdown is initiated?",
    "options": [
      "120V within 60 seconds everywhere",
      "600V within 30 seconds inside; 120V outside",
      "Zero volts instantly",
      "Inside the array boundary: ≤ 80V within 30 seconds (typically via module-level microinverters or optimizers); Outside the 1-foot array boundary: ≤ 30V within 30 seconds"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 690.12 requires PV systems on or in buildings to reduce controlled conductors OUTSIDE the 1-foot array boundary to ≤ 30V within 30 seconds, AND conductors INSIDE the array boundary to ≤ 80V within 30 seconds (achieved via microinverters, DC optimizers, or listed module-level rapid shutdown devices).",
    "examTrap": "Don't forget 690.12(C): The rapid shutdown initiation device must be located at a readily accessible location OUTSIDE the building (for one- and two-family dwellings, right at the service disconnect/emergency disconnect)!",
    "walkthrough": [
      "Open NEC 2023 Section 690.12 — Rapid Shutdown of PV Systems on Buildings.",
      "Outside the 1-foot array boundary (690.12(B)(1)): ≤ 30 volts within 30 seconds.",
      "Inside the array boundary (690.12(B)(2)): ≤ 80 volts within 30 seconds (or listed PV hazard control system).",
      "Field rule: Post the required red/white rapid shutdown placard at the service disconnect per 690.56(C)."
    ]
  },
  {
    "id": "nec-153",
    "topic": "Solar PV Art. 690",
    "section": "690.8(A) & (B)",
    "citation": "NEC 2023 · 690.8(A)(1) & (B)(1)",
    "prompt": "CALCULATION: A PV source circuit string has a module Short-Circuit Current (Isc) of 10.0A. Applying BOTH the 125% irradiance factor (690.8(A)(1)) AND the 125% continuous-load factor (690.8(B)(1)), what is the minimum OCPD rating required?",
    "options": [
      "20A (10A × 1.25 × 1.25 = 15.63A → next standard OCPD size = 20A)",
      "15A (10A × 1.25 = 12.5A → 15A)",
      "10A",
      "25A"
    ],
    "correctIndex": 0,
    "takeaway": "PV DC source circuits get TWO 125% multipliers (1.25 × 1.25 = 1.5625, known as the '156% rule'!): First 690.8(A)(1) accounts for cloud-edge irradiance spikes (10A × 1.25 = 12.5A max circuit current), then 690.8(B)(1) applies the 125% continuous-load rule (12.5A × 1.25 = 15.63A) → minimum 20A OCPD!",
    "examTrap": "Only applying ONE 125% factor (giving 12.5A → 15A fuse) is the classic PV exam mistake. Note that AC inverter output circuits only get ONE 125% multiplier (continuous load), whereas DC PV source circuits get BOTH (156%)!",
    "walkthrough": [
      "Step 1 (690.8(A)(1) — Max Circuit Current): Isc × 125% = 10.0A × 1.25 = 12.5A.",
      "Step 2 (690.8(B)(1) — Continuous Load OCPD): 12.5A × 125% = 15.625A (i.e., 156% of Isc).",
      "Select next standard OCPD from Table 240.6(A): 20A.",
      "Field rule: Remember that rooftop DC conductors also need ambient temperature correction (Table 310.15(B)(1)) for hot Florida roofs!"
    ]
  },
  {
    "id": "nec-154",
    "topic": "Solar PV Art. 690",
    "section": "690.7(A)",
    "citation": "NEC 2023 · 690.7(A)",
    "prompt": "Why must a solar designer adjust a PV string's Open-Circuit Voltage (Voc) UPWARD using the record coldest expected ambient temperature at the jobsite under NEC 690.7(A)?",
    "options": [
      "Because solar panels produce higher voltage in hot Florida summer afternoons",
      "Because solar PV module open-circuit voltage INCREASES as temperature DROPS — cold winter mornings can push string voltage above the 600V residential inverter/cable limit and destroy the inverter!",
      "Because cold temperatures increase wire resistance",
      "NEC 690.7 only applies in snowy northern states, not Florida"
    ],
    "correctIndex": 1,
    "takeaway": "Physics of silicon solar cells: as temperature DROPS, Voc RISES! Even in Central/North Florida, winter mornings hit 25–30°F (-4°C to -1°C), which can boost string Voc by 10–12% above its 25°C (77°F) STC rating — enough to blow a 600V residential inverter if you didn't apply 690.7(A)!",
    "examTrap": "Never confuse conductor ampacity (gets WORSE in HEAT) with PV string voltage Voc (gets HIGHER in COLD)!",
    "walkthrough": [
      "Open NEC 2023 690.7(A) — Maximum Voltage (PV Systems).",
      "Check module temperature coefficient of Voc (negative % per °C — colder = higher voltage!).",
      "Use ASHRAE extreme annual mean minimum design dry-bulb temperature for the Florida city.",
      "Verify adjusted string Voc stays ≤ 600V for one- and two-family dwellings (690.7(C)) and ≤ inverter max DC input voltage."
    ]
  },
  {
    "id": "nec-155",
    "topic": "Solar PV Art. 690",
    "section": "690.31(D)",
    "citation": "NEC 2023 · 690.31(D)",
    "prompt": "When running DC PV system circuits (above 30V) inside a building (such as through a residential attic from the roof array down to a garage inverter), what wiring method is required by NEC 2023 Section 690.31(D)?",
    "options": [
      "Exposed PV wire stapled to roof trusses is fine inside an attic",
      "Schedule 40 PVC conduit",
      "A metallic raceway (EMT, RMC, IMC), Type MC cable, or metallic enclosure from the point of roof penetration all the way to the first readily accessible disconnecting means",
      "Standard NM-B cable"
    ],
    "correctIndex": 2,
    "takeaway": "Because DC arcs do not self-extinguish like AC (no 60 Hz zero-crossing!), NEC 690.31(D) requires indoor DC PV circuits (>30V) to be contained in a METAL raceway (like EMT), Type MC cable, or metal enclosure from roof entry to the first disconnect — AND kept at least 10 inches below the roof decking if running parallel to framing!",
    "examTrap": "Running PVC conduit or exposed PV wire inside an attic for DC solar homeruns fails 690.31(D) immediately. Use EMT or MC cable inside the building!",
    "walkthrough": [
      "Open NEC 2023 690.31(D) — Direct-Current Circuits on or in a Building.",
      "Required wiring method inside building: Metal raceway (EMT/RMC/IMC), Type MC cable, or metal enclosure.",
      "Safety physics: DC arcs burn relentlessly like a welder if a roofer drives a nail into a nonmetallic raceway.",
      "Field rule: Label the metallic raceway 'SOLAR PV DC CIRCUIT' every 10 feet per 690.31(D)(2)!"
    ]
  },
  {
    "id": "nec-156",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "700.12 & 701.12",
    "citation": "NEC 2023 · 700.12 & 701.12",
    "prompt": "What are the maximum automatic transfer times to restore power after a utility outage for (1) Article 700 Emergency Systems (exit signs, egress lighting, life safety) vs. (2) Article 701 Legally Required Standby Systems?",
    "options": [
      "60 seconds for Emergency; 10 seconds for Legally Required",
      "30 seconds for both",
      "5 minutes for Emergency; 10 minutes for Legally Required",
      "10 seconds for Article 700 Emergency Systems; 60 seconds for Article 701 Legally Required Standby Systems"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 700.12 requires Article 700 Emergency Systems (life-safety egress lighting, exit signs, fire alarm) to restore power within 10 SECONDS. NEC 701.12 gives Article 701 Legally Required Standby Systems (smoke removal, sewage pumps, heating/refrigeration) up to 60 SECONDS. Article 702 Optional Standby has NO code-mandated transfer time.",
    "examTrap": "Don't flip 10 seconds and 60 seconds! Life safety (Art. 700) = 10 sec; Legally Required (Art. 701) = 60 sec.",
    "walkthrough": [
      "Article 700 (Emergency — Life Safety, 700.12): Maximum 10 seconds.",
      "Article 701 (Legally Required Standby, 701.12): Maximum 60 seconds.",
      "Article 702 (Optional Standby — home/commercial convenience): No mandated transfer time.",
      "Field rule: Battery-pack exit signs and egress bug-eyes satisfy the 10-second rule instantly (and provide ≥90 minutes of backup per 700.12(C))."
    ]
  },
  {
    "id": "nec-157",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "700.10(B)",
    "citation": "NEC 2023 · 700.10(B)",
    "prompt": "On a commercial office TI, can you pull an Article 700 Emergency Egress Lighting circuit in the SAME EMT conduit or junction box as normal office receptacle circuits?",
    "options": [
      "No — NEC 700.10(B) mandates that Article 700 emergency wiring be kept ENTIRELY INDEPENDENT of all other wiring and equipment (separate raceways, cables, and boxes — except inside transfer equipment or dual-source exit/egress luminaires)",
      "Yes — as long as all conductors are rated 600V",
      "Yes — if the emergency wire has an orange stripe",
      "No — only in hospitals, not commercial offices"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 700.10(B) strictly requires Article 700 Emergency circuit wiring to be kept ENTIRELY INDEPENDENT of all other wiring and equipment (separate EMT, separate J-boxes, separate panels) so a short circuit or arc fault in normal wiring can NEVER knock out emergency egress lighting!",
    "examTrap": "Note the contrast: Article 701 (Legally Required) and Article 702 (Optional Standby) ARE permitted to share raceways with normal wiring (701.10 / 702.10), whereas Article 700 (Emergency) is STRICTLY SEPARATE!",
    "walkthrough": [
      "Open NEC 2023 700.10(B) — Wiring (Emergency Systems).",
      "Rule: Kept entirely independent of all other wiring and equipment.",
      "Permitted narrow exceptions: inside transfer equipment, inside exit/emergency luminaires supplied from two sources, or common junction boxes attached to dual-source luminaires.",
      "Field rule: Paint or mark all Article 700 emergency junction box covers RED/ORANGE and label them 'EMERGENCY — ART. 700' per 700.10(A)."
    ]
  },
  {
    "id": "nec-158",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "700.32",
    "citation": "NEC 2023 · 700.32",
    "prompt": "What does 'Selective Coordination' (NEC 700.32) require for all overcurrent protective devices in an Article 700 Emergency System?",
    "options": [
      "All breakers must be the same ampere rating",
      "Every emergency OCPD must be selectively coordinated with ALL supply-side OCPDs so that a short circuit or overload on one emergency branch circuit trips ONLY the nearest branch breaker — never an upstream feeder or main emergency breaker!",
      "Only ground-fault breakers are permitted",
      "Selective coordination only applies to 480V systems"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 700.32 mandates full SELECTIVE COORDINATION of emergency system OCPDs (verified by a licensed PE / engineering time-current curve study!) so a fault in one corridor light trips ONLY its 20A branch breaker and NEVER trips the 100A emergency panel main and blacks out the entire building's egress lighting.",
    "examTrap": "Standard molded-case breakers often overlap in their instantaneous trip region during high-fault currents! Achieving 700.32 selective coordination frequently requires engineered fuse-to-fuse ratios (e.g., 2:1 Class J fuses) or manufacturer-tested breaker coordination tables.",
    "walkthrough": [
      "Open NEC 2023 Section 700.32 — Selective Coordination.",
      "Definition (Art. 100): Localization of an overcurrent condition to restrict outages to the circuit or equipment affected.",
      "Requires coordination across the FULL range of available fault currents (overload AND instantaneous short-circuit).",
      "Field rule: On commercial jobs with emergency generators, never swap specified fuses or breakers without checking the PE's selective coordination study!"
    ]
  },
  {
    "id": "nec-159",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "702.7(A)",
    "citation": "NEC 2023 · 702.7(A)",
    "prompt": "After installing a whole-home optional standby generator (or portable generator inlet + interlock kit) on a Florida home, what sign MUST be placed at the service-entrance equipment under NEC 702.7(A)?",
    "options": [
      "No sign is required for residential generators",
      "Only a sticker inside the generator enclosure",
      "A permanent sign at the service-entrance equipment indicating the TYPE and LOCATION of the on-site optional standby power source",
      "A sign listing the homeowner's phone number"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 702.7(A) requires a permanent sign at the service-entrance equipment showing the TYPE and LOCATION of every on-site optional standby power source (e.g., 'OPTIONAL STANDBY GENERATOR LOCATED ON WEST SIDE OF HOUSE') so firefighters and utility linemen immediately know there is a second power source on site!",
    "examTrap": "Forgetting the engraved phenolic standby-source placard at the main service panel is a super common final-inspection fail on Florida generator installs.",
    "walkthrough": [
      "Open NEC 2023 702.7(A) — Standby (Signs).",
      "Required location: At the service-entrance equipment.",
      "Required content: Type and location of on-site optional standby power source(s).",
      "Note 702.7(B): If the generator is a separately derived system (switched neutral), also mark whether neutral is bonded at the generator!"
    ]
  },
  {
    "id": "nec-160",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "702.5",
    "citation": "NEC 2023 · 702.5 & 702.12",
    "prompt": "Why is a 'suicide cord' (male-to-male extension cord plugged into a dryer outlet) illegal and lethal for backfeeding a portable generator, and what does NEC 702.5 require instead?",
    "options": [
      "It is only illegal if the cord is smaller than #10 AWG",
      "A manual breaker flip is sufficient without any mechanical interlock",
      "NEC 702.5 only applies to commercial generators over 50 kW",
      "NEC 702.5 requires listed transfer equipment (transfer switch OR listed panelboard mechanical interlock kit + flanged power inlet) designed so it is physically IMPOSSIBLE to connect the generator and utility simultaneously — protecting utility linemen from fatal backfeed!"
    ],
    "correctIndex": 3,
    "takeaway": "Backfeeding a house without a listed transfer switch or mechanical breaker interlock energizes the neighborhood utility transformer IN REVERSE (stepping 240V back up to 7,200V–13,800V!) and kills utility linemen repairing hurricane lines. NEC 702.5 requires listed transfer equipment preventing inadvertent interconnection.",
    "examTrap": "Remember: A portable generator inlet uses a MALE flanged inlet (recessed prongs) mounted outdoors (702.12), never a female receptacle!",
    "walkthrough": [
      "Open NEC 2023 Section 702.5 — Transfer Equipment.",
      "Rule: Listed transfer equipment must prevent inadvertent interconnection of normal and alternate sources.",
      "Physics: A utility pole transformer works in both directions — 240V backfed into the secondary outputs lethal 13,200V onto downed lines!",
      "Field rule: Install a UL-listed Siemens/Square D mechanical interlock kit + 50A CS6375 flanged outdoor power inlet + 702.7 placard."
    ]
  },
  {
    "id": "nec-161",
    "topic": "Commercial Lighting & Controls",
    "section": "410.116(A)",
    "citation": "NEC 2023 · 410.116(A)(1) & (A)(2)",
    "prompt": "When installing a NON-IC (non-insulation-contact) recessed downlight in an insulated attic ceiling, what minimum clearances must be maintained from (1) combustible framing and (2) thermal insulation?",
    "options": [
      "1/2 inch from combustible materials (except at points of support), and 3 inches from thermal insulation (and insulation must not be placed above the fixture trapping heat)",
      "0 inches from framing and 1 inch from insulation",
      "6 inches from framing and 12 inches from insulation",
      "Non-IC luminaires can be covered directly with fiberglass batts"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 410.116(A)(1) & (B) require NON-IC recessed luminaires to maintain at least 1/2 inch clearance from combustible materials (except support points) AND at least 3 inches from thermal insulation (no insulation over top!). Type IC (Insulation Contact) luminaires are permitted to be in direct contact with both framing and insulation.",
    "examTrap": "Always specify Type IC-rated, Air-Tight (AT) LED wafer or recessed housings in Florida insulated attics so insulation installers never create a fire hazard!",
    "walkthrough": [
      "Open NEC 2023 410.116(A)(1): Non-IC luminaire ≥ 1/2 inch from combustible materials.",
      "Open NEC 2023 410.116(B): Thermal insulation ≥ 3 inches from recessed Non-IC enclosure and not entrapping heat above it.",
      "Check 410.116(A)(2): Type IC luminaires may contact combustibles and insulation directly.",
      "Field rule: Use IC-rated airtight LED recessed trims on all residential and commercial insulated ceilings."
    ]
  },
  {
    "id": "nec-162",
    "topic": "Commercial Lighting & Controls",
    "section": "410.36(B)",
    "citation": "NEC 2023 · 410.36(B)",
    "prompt": "When installing 2×4 LED lay-in troffer luminaires in a commercial suspended T-bar drop ceiling, what does NEC 2023 Section 410.36(B) require to secure the luminaire?",
    "options": [
      "Simply resting the troffer on the T-bar grid is always sufficient",
      "The framing members of the suspended ceiling must be securely fastened to each other and the building structure, AND the luminaire must be securely fastened to the ceiling framing members by mechanical means (bolts, screws, rivets, or listed clips) — plus independent support wires where required by FBC/local seismic or wind codes",
      "Only one tie wire at one corner is required",
      "Troffers may be supported from overhead sprinkler piping"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 410.36(B) prohibits merely dropping a 2×4 troffer loose onto a T-bar grid! It MUST be mechanically fastened to the grid with listed hold-down/hurricane clips (or screws/bolts), and Florida Building Code / local AHJs commonly require two diagonal #12 galvanized independent support wires tied to the structural deck!",
    "examTrap": "Forgetting to bend/snap the integral grid clips OR failing to install independent support wires on 2×4 troffers is a guaranteed commercial ceiling-grid inspection fail.",
    "walkthrough": [
      "Open NEC 2023 410.36(B) — Suspended Ceilings.",
      "Requirement 1: Ceiling framing members must be securely fastened to each other and to the building structure.",
      "Requirement 2: Luminaire must be securely fastened to the framing members by bolts, screws, rivets, or listed clips.",
      "Field rule: Snap all 4 integral T-bar grid clips AND tie two diagonal independent support wires to the structure on every commercial 2×4 LED troffer."
    ]
  },
  {
    "id": "nec-163",
    "topic": "Commercial Lighting & Controls",
    "section": "410.130(G)",
    "citation": "NEC 2023 · 410.130(G)(1)",
    "prompt": "In a commercial office building with 277V fluorescent or LED luminaires (double-ended lamps or non-dwelling luminaires with ballasts/drivers), why do modern commercial troffers come with an orange/yellow quick-disconnect plug inside the wiring compartment?",
    "options": [
      "To make factory shipping cheaper",
      "Only for dimming control",
      "To satisfy NEC 410.130(G), which requires a disconnecting means (internal or external) to simultaneously disconnect all ungrounded conductors so maintenance techs can swap a 277V ballast/driver without working hot!",
      "NEC 410.130(G) only applies to residential kitchens"
    ],
    "correctIndex": 2,
    "takeaway": "277V lighting shocks kill more maintenance workers than almost any other commercial voltage! NEC 410.130(G) requires a luminaire disconnect (commonly an internal listed plug-in ballast/driver disconnect) accessible to qualified persons before servicing.",
    "examTrap": "When retrofitting older commercial 277V troffers to LED drivers, NEVER cut out and throw away the luminaire disconnect plug — keep it wired in line with the hot and neutral!",
    "walkthrough": [
      "Open NEC 2023 410.130(G)(1) — Disconnecting Means (Luminaires).",
      "Purpose: Allows safe de-energizing of the ballast/driver without shutting down the entire floor's 277V lighting circuit.",
      "Applies to: Indoor commercial/non-dwelling luminaires with ballasts/drivers (with narrow exceptions for cord-and-plug or dedicated local switches).",
      "Field rule: Always verify every commercial 277V troffer ships with a UL-listed luminaire disconnect."
    ]
  },
  {
    "id": "nec-164",
    "topic": "Commercial Lighting & Controls",
    "section": "725.136(A) & (D)",
    "citation": "NEC 2023 · 725.136(A) & (D)",
    "prompt": "On a commercial TI with 277V LED troffers controlled by 0-10V dimming (purple/pink Class 2 control wires), can you pull standard 300V-rated Class 2 thermostat wire inside the SAME EMT conduit as the 277V power conductors?",
    "options": [
      "Yes — low-voltage wires can always share conduit with 277V power",
      "Yes — as long as the dimming wires are purple and pink",
      "No — 0-10V dimming can NEVER enter the same luminaire junction box as 277V power",
      "No — NEC 725.136(A) prohibits Class 2 conductors in the same raceway with power conductors UNLESS separated by a barrier, OR reclassified as Class 1 (600V-rated insulation like THHN or listed Luminary MC-PCS cable with Class 1/600V control conductors)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 725.136(A) forbids mixing Class 2 low-voltage dimming wires with power conductors in the same raceway! The clean commercial solution is using listed MC-PCS (Luminary Cable) where the purple/pink control wires have 600V-rated insulation/jacket per 725.136(I) — OR running separate plenum-rated Class 2 dimming cable outside the power raceway!",
    "examTrap": "Remember the NEC 2020/2023 color change too: 0-10V dimming negative changed from GRAY to PINK (purple = +, pink = -) so nobody confuses it with a 277V GRAY neutral!",
    "walkthrough": [
      "Open NEC 2023 725.136(A) — Separation from Electric Light, Power, Class 1 Conductors.",
      "General rule: Class 2 circuits CANNOT share a raceway or enclosure with power conductors.",
      "Compliant commercial methods: (1) Listed MC-PCS Luminary cable, (2) separate Class 2 plenum cable entering a separate KO, or (3) reclassify as Class 1 using 600V-rated conductors (if driver allows).",
      "Field rule: Stock MC-PCS (12/2 + 16/2 purple/pink) for all commercial 0-10V LED troffer whips — one pull, 100% code-compliant!"
    ]
  },
  {
    "id": "nec-165",
    "topic": "Commercial Lighting & Controls",
    "section": "600.6(A)(1)",
    "citation": "NEC 2023 · 600.6(A)(1)",
    "prompt": "Where must the disconnecting means for a commercial storefront exterior electric sign be located under NEC 2023 Section 600.6(A)(1)?",
    "options": [
      "At the point where the feeder or branch circuit enters the sign enclosure/pole, OR within sight of the sign (or lockable in the open position if remotely located per 600.6(A)(1))",
      "Always inside the landlord's locked utility closet 200 feet away",
      "Electric signs do not require a disconnecting means",
      "Only on signs over 50 amps"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 600.6(A)(1) requires every electric sign and outline lighting system to have a disconnecting means that opens ALL ungrounded conductors, located either at the point of entry to the sign, within sight of the sign (≤50 ft), OR remotely if capable of being locked in the open position (110.25) with its location permanently marked on the sign!",
    "examTrap": "Forgetting the weatherproof toggle switch / disconnect at the sign fascia (or forgetting to lock-off and label the remote panel breaker) fails sign final inspection.",
    "walkthrough": [
      "Open NEC 2023 600.6(A)(1) — Disconnects: Location.",
      "Primary rule: At the point of entry or within sight of the sign (visible and ≤50 ft).",
      "Remote option: Permitted if lockable open per 110.25 AND permanently marked on the sign.",
      "Field rule: Install a weatherproof 20A disconnect switch right beside the exterior storefront sign J-box."
    ]
  },
  {
    "id": "nec-166",
    "topic": "Branch Circuits",
    "section": "625.54",
    "citation": "NEC 2023 · 625.54",
    "prompt": "You install a 240V, 50A NEMA 14-50 receptacle in a residential garage specifically for a plug-in Level 2 EV charger. Does this 50A garage receptacle require GFCI protection under NEC 2023?",
    "options": [
      "No — 50A receptacles are exempt from GFCI",
      "Yes — NEC 625.54 requires GFCI protection for ALL receptacles installed for the connection of electric vehicle charging (AND 210.8(A)(2) also requires GFCI for all 125V–250V garage receptacles!)",
      "Only if the EV charger lacks built-in CCID protection",
      "No — only 120V garage outlets require GFCI"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 625.54 explicitly mandates GFCI protection for ALL single-phase receptacles (≤150V to ground, ≤50A) installed for EV charging — even though the plug-in EV cord has its own internal CCID! (Hardwired EV chargers like the Tesla Wall Connector do NOT use a receptacle and therefore do NOT require an upstream GFCI breaker!)",
    "examTrap": "Plug-in NEMA 14-50 EV outlets require BOTH a 2-pole 50A GFCI breaker AND a heavy-duty industrial-grade EV-rated NEMA 14-50 receptacle (cheap $10 range outlets melt on continuous 40A EV charging!). Hardwiring eliminates both the melting outlet AND nuisance GFCI trips!",
    "walkthrough": [
      "Open NEC 2023 Section 625.54 — Ground-Fault Circuit-Interrupter Protection for Personnel.",
      "Rule: ALL receptacles installed for EV charging (≤150V to ground, ≤50A) require GFCI protection.",
      "Contrast with hardwired EVSE: No receptacle → 625.54 does not apply (internal UL 2231 CCID protects the vehicle cord).",
      "Field rule: Recommend hardwired 48A EV chargers on a standard 60A 2-pole breaker, or if the client insists on a NEMA 14-50, quote a 50A GFCI breaker + Hubbell/Bryant industrial-grade 14-50R!"
    ]
  },
  {
    "id": "nec-167",
    "topic": "Branch Circuits",
    "section": "625.42(A)",
    "citation": "NEC 2023 · 625.42(A) & 750.30",
    "prompt": "A homeowner with a nearly full 200A panel wants to add TWO 48A Level 2 EV chargers without upgrading their service to 400A. How does NEC 2023 Section 625.42(A) allow this legally?",
    "options": [
      "By ignoring the second EV charger in the load calculation",
      "By putting both 48A chargers on a single 60A breaker without controls",
      "By using a listed Energy Management System (EMS / EVEMS load-sharing system per Article 750) that automatically limits combined charging current to the maximum available service capacity",
      "NEC 2023 prohibits more than one EV charger per dwelling"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 625.42(A) and Article 750 explicitly permit an Energy Management System (EMS / EVEMS) to dynamically share power or pause EV charging when house loads peak — allowing you to use the EMS setpoint (instead of 100% of both chargers) in your Article 220 service load calculation!",
    "examTrap": "A homeowner-adjustable smartphone app slider does NOT count as a 625.42(B) permanent load setting — the setting must be restricted to qualified persons (password/DIP switch/commissioned EMS) per 625.42(B) & 750.30!",
    "walkthrough": [
      "Open NEC 2023 625.42(A) — Energy Management System (EMS).",
      "An EMS complying with Article 750 can cap total EVSE demand to fit inside the existing 200A service.",
      "Example: Two Wall Connectors power-sharing a single 60A allocation (48A max total) count as ONE 11,520 VA load instead of two!",
      "Field rule: Offering EVEMS load management saves Florida homeowners $5,000–$10,000 in unnecessary 400A service upgrades."
    ]
  },
  {
    "id": "nec-168",
    "topic": "Wiring Methods & Plenums",
    "section": "590.6(A)(1)",
    "citation": "NEC 2023 · 590.6(A)(1)",
    "prompt": "On a Florida construction jobsite using a temporary power pole (T-pole), which receptacles MUST have GFCI protection under NEC 2023 Section 590.6(A)(1)?",
    "options": [
      "Only 15A receptacles; 20A and 30A receptacles are exempt",
      "Only receptacles used in the rain",
      "None if the crew uses an Assured Equipment Grounding Conductor Program on 15A/20A outlets",
      "ALL 125V, single-phase, 15A, 20A, and 30A receptacle outlets that are not part of the permanent wiring of the building (and 590.6(B) covers other receptacles too — GFCI or AEGCP)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 590.6(A)(1) mandates GFCI protection for ALL 125V, 15A, 20A, and 30A temporary construction receptacles — with NO Assured Equipment Grounding Conductor Program (AEGCP) loophole allowed for standard 125V 15/20/30A T-pole outlets!",
    "examTrap": "Even if a crew plugs into a permanent building outlet during a remodel (590.6(A)(3)), they MUST use a portable GFCI spider box or listed GFCI cord set!",
    "walkthrough": [
      "Open NEC 2023 590.6(A)(1) — Receptacle Outlets Not Part of Permanent Wiring.",
      "Covered ratings: All 125V, 1-phase, 15A, 20A, and 30A receptacles.",
      "Required protection: GFCI protection for personnel (mandatory — OSHA enforces this aggressively too!).",
      "Field rule: Always build Florida T-poles with weather-resistant GFCI receptacles + Extra-Duty in-use covers + 2 ground rods."
    ]
  },
  {
    "id": "nec-169",
    "topic": "Wiring Methods & Plenums",
    "section": "590.3(B)",
    "citation": "NEC 2023 · 590.3(B)",
    "prompt": "Under NEC 2023 Section 590.3(B), what is the MAXIMUM period of time permitted for temporary holiday decorative lighting and similar seasonal temporary wiring?",
    "options": [
      "90 days",
      "30 days",
      "180 days",
      "365 days"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 590.3(B) strictly limits temporary electric power and lighting installations for holiday decorative lighting and similar purposes to a period NOT TO EXCEED 90 DAYS — and 590.3(D) requires immediate removal upon completion of the purpose!",
    "examTrap": "Construction temporary power (590.3(A)) is allowed for the duration of construction/remodeling, whereas holiday decorative lighting (590.3(B)) is strictly capped at 90 days.",
    "walkthrough": [
      "Open NEC 2023 590.3 — Time Constraints (Temporary Installations).",
      "590.3(A): During the period of construction, remodeling, maintenance, repair, or demolition.",
      "590.3(B): Holiday decorative lighting and similar purposes → NOT TO EXCEED 90 DAYS.",
      "590.3(D): Temporary wiring must be removed immediately upon completion."
    ]
  },
  {
    "id": "nec-170",
    "topic": "Commercial Lighting & Controls",
    "section": "620.51(A) & (B)",
    "citation": "NEC 2023 · 620.51(A)–(C)",
    "prompt": "When wiring the main power disconnecting means for a commercial hydraulic or traction elevator machine room under NEC 2023 Section 620.51, what type of disconnect is required and what special lockout rule applies?",
    "options": [
      "A standard non-lockable toggle switch anywhere in the building",
      "An enclosed externally operable fused motor-circuit switch or circuit breaker, capable of being LOCKED IN THE OPEN POSITION (110.25), located readily accessible to qualified persons (typically inside the machine room right by the lock-jamb side of the entry door) — and NO provision to close it from any other part of the premises!",
      "A disconnect that can be turned back ON remotely from the fire alarm panel",
      "A GFCI breaker mounted inside the elevator car"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 620.51 requires an enclosed, externally operable fused motor-circuit switch or circuit breaker lockable in the open position, located readily accessible by the machine room door. And 620.51(B) states: while it MAY be opened automatically (e.g., via shunt-trip before sprinkler activation), there shall be NO provision to CLOSE it from any other part of the premises!",
    "examTrap": "Also remember 620.22: the elevator CAR LIGHTING/RECEPTACLE/VENTILATION circuit requires its own SEPARATE branch circuit and its own lockable disconnect in the machine room (usually a 20A/120V fused switch)!",
    "walkthrough": [
      "Open NEC 2023 620.51(A): Enclosed externally operable fused motor-circuit switch or circuit breaker, lockable open.",
      "Check 620.51(B): No provision to close from any remote location (shunt-trip can OPEN it, never close it).",
      "Check 620.51(C): Readily accessible to qualified persons (standard practice: lock-jamb side of machine room door).",
      "Field rule: Coordinate early with the elevator contractor and fire sprinkler sub on shunt-trip voltage (24VDC vs 120VAC) and elevator pit GFCI light/receptacle (620.23/620.24)."
    ]
  },
  {
    "id": "nec-171",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 489.505(12)",
    "citation": "Florida Statutes · Ch. 489 Part II (489.505)",
    "prompt": "Under Florida Statutes Chapter 489 Part II, what is the difference between a state-certified 'EC' (Electrical Contractor) license and an 'ER' (Registered Electrical Contractor) license?",
    "options": [
      "An EC can only do residential work, while an ER can do commercial work",
      "There is no difference — both work statewide",
      "A Certified 'EC' (unlimited) contractor passed the state ECLB exam and can contract anywhere in Florida; a Registered 'ER' contractor passed a local competency exam and can ONLY contract in the specific Florida county/municipality where they are registered!",
      "An ER license allows unlimited voltage while an EC is capped at 240V"
    ],
    "correctIndex": 2,
    "takeaway": "In Florida, a state-Certified Unlimited Electrical Contractor ('EC' prefix, e.g., EC1300xxxx) has passed the state ECLB examination and is authorized to pull permits and perform unlimited residential, commercial, and industrial electrical work in EVERY Florida county and city. A Registered ('ER') contractor is restricted strictly to the local jurisdiction(s) where they hold a local license.",
    "examTrap": "Florida's licensing prefixes matter on every permit and bid: EC = Certified Unlimited Electrical Contractor; ER = Registered Electrical Contractor; EF = Certified Alarm System Contractor I; CAC = Certified Class A Air Conditioning Contractor!",
    "walkthrough": [
      "Check Florida Statutes 489.505(4) & (12) — Certified Electrical Contractor (EC).",
      "Certified (EC): Statewide authority across all 67 Florida counties, unlimited scope.",
      "Registered (ER, 489.505(21)): Limited strictly to the county/municipality where locally licensed and registered with DBPR.",
      "Field rule: Always display your state EC license number on all commercial proposals, trucks, ads, and business cards per FL Stat. 489.521(7)(b)!"
    ]
  },
  {
    "id": "nec-172",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 489.522(1)",
    "citation": "Florida Statutes · 489.522(1)(a)",
    "prompt": "Under Florida Statutes Section 489.522(1), what legal responsibility does a Qualifying Agent (the Master Electrician / EC license holder) have for a business organization they qualify?",
    "options": [
      "They only need to sign permit applications once a year",
      "They are responsible only for code compliance, not financial matters",
      "They can rent their license to an unlicensed crew without supervising the work",
      "They have primary responsibility for SUPERVISING ALL field work, operations, and financial matters of the business organization — 'license renting' without active supervision is a serious disciplinary violation under 489.533!"
    ],
    "correctIndex": 3,
    "takeaway": "FL Stat. 489.522(1)(a) places full legal responsibility on the Qualifying Agent to supervise, direct, manage, and control BOTH the contracting operations AND financial matters of the business (unless a separate Financially Responsible Officer is approved by the ECLB). 'Renting' a license to an unsupervised party violates 489.533 and can result in license revocation and felony charges!",
    "examTrap": "If a Qualifying Agent leaves a company, they MUST notify DBPR/ECLB and the company has only 60 days to qualify a new agent (489.522(2)) — and cannot bid or start new jobs without one!",
    "walkthrough": [
      "Open Florida Statutes 489.522(1)(a) — Qualifying Agents.",
      "Duty 1: Supervise, direct, manage, and control contracting activities and field work.",
      "Duty 2: Responsible for financial matters unless a separate FRO (Financially Responsible Officer) is designated.",
      "Compliance rule: Never sign permits for an entity you do not actively supervise — your EC license is on the line on every single job."
    ]
  },
  {
    "id": "nec-173",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 713.06 & 713.08",
    "citation": "Florida Construction Lien Law · Ch. 713",
    "prompt": "Under Florida Construction Lien Law (Chapter 713), when a subcontractor (not in direct contract with the property owner) starts work on a private Florida job, what are the two CRITICAL statutory deadlines for (1) serving a Notice to Owner (NTO) and (2) recording a Claim of Lien?",
    "options": [
      "Notice to Owner (NTO) within 45 days of FIRST furnishing labor/materials; Claim of Lien within 90 days of FINAL furnishing of labor/materials",
      "NTO within 90 days; Claim of Lien within 180 days",
      "NTO within 30 days; Claim of Lien within 60 days",
      "Subcontractors do not need to send an NTO in Florida"
    ],
    "correctIndex": 0,
    "takeaway": "Memorize Florida's 45 / 90 Lien Law rule: As a subcontractor (not in privity with the owner), you MUST serve your Notice to Owner (NTO) so it is RECEIVED within 45 CALENDAR DAYS of your FIRST day furnishing labor or materials (713.06), and record a Claim of Lien within 90 CALENDAR DAYS of your LAST day of contract work (713.08 — punch-list/warranty visits do NOT extend the 90 days!).",
    "examTrap": "The 45-day NTO clock starts on your FIRST day on site (or first custom material delivery), and it is a HARD deadline — day 46 permanently extinguishes your lien rights! Always send NTOs on Day 1–10!",
    "walkthrough": [
      "FL Stat. 713.06(2)(a): Notice to Owner (NTO) must be served no later than 45 days from FIRST furnishing labor/services/materials (and before owner's final payment to GC).",
      "FL Stat. 713.08(5): Claim of Lien must be recorded no later than 90 days after FINAL furnishing of labor/services/materials.",
      "FL Stat. 713.22: Action to foreclose a Claim of Lien must be filed within 1 year of recording.",
      "Business rule: Serve an NTO automatically on every private commercial/residential sub job within the first week — it protects our AR without offending good GCs."
    ]
  },
  {
    "id": "nec-174",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 713.13",
    "citation": "Florida Statutes · 713.13 (Notice of Commencement)",
    "prompt": "On a Florida private construction job, what is the contract-price threshold at which a recorded Notice of Commencement (NOC) must be posted on the jobsite BEFORE the first building inspection (other than HVAC repair/replacement)?",
    "options": [
      "$1,000",
      "$5,000 (updated from $2,500 by Florida law — and $15,000 for direct HVAC repair/replacement!)",
      "$25,000",
      "$50,000"
    ],
    "correctIndex": 1,
    "takeaway": "Under Florida Statutes 713.135(1)(d), a recorded Notice of Commencement (NOC) must be filed and posted on site before the first inspection for direct contracts exceeding $5,000 (raised from $2,500 in 2023) — and $15,000 for direct contracts to repair or replace an existing HVAC system!",
    "examTrap": "If a GC or homeowner forgets to record and post the NOC on the permit board, the Florida building inspector will fail your rough-in inspection on the spot without even looking at your wiring!",
    "walkthrough": [
      "Check FL Stat. 713.135(1)(d) — Notice of Commencement threshold.",
      "General construction / electrical threshold: Direct contract > $5,000.",
      "Existing HVAC repair/replacement threshold: Direct contract > $15,000.",
      "Field rule: Always verify a certified copy of the recorded NOC is taped in the permit box BEFORE scheduling your first inspection."
    ]
  },
  {
    "id": "nec-175",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FBC 8th/9th Ed. & E3408.1",
    "citation": "Florida Building Code · 8th & 9th Editions",
    "prompt": "Which edition of the NEC is adopted by the Florida Building Code (FBC) 9th Edition (effective December 31, 2026), and what key Florida-specific residential electrical amendment continues in Section E3408.1?",
    "options": [
      "NEC 2017, with no Florida amendments",
      "NEC 2020, requiring GFCI on all outdoor condensers",
      "NEC 2023 (NFPA 70-2023), while retaining Florida FBC-R Section E3408.1 which exempts outdoor residential HVAC equipment from NEC 210.8(F) GFCI requirements",
      "NEC 2026, eliminating AFCI breakers statewide"
    ],
    "correctIndex": 2,
    "takeaway": "The Florida Building Code 9th Edition (effective Dec 31, 2026) adopts the 2023 NEC (NFPA 70-2023) statewide, while carrying forward Florida's crucial residential amendment in FBC-R Section E3408.1 exempting outdoor residential HVAC condensers/heat pumps from 210.8(F) GFCI nuisance tripping!",
    "examTrap": "Remember that Florida updates the FBC on a strict 3-year cycle (8th Ed. = Dec 31, 2023 / NEC 2020; 9th Ed. = Dec 31, 2026 / NEC 2023). Always check the permit application date to confirm which FBC edition governs an active job!",
    "walkthrough": [
      "FBC 8th Edition (effective Dec 31, 2023): Adopted NEC 2020 + FL E3408.1 HVAC GFCI exemption.",
      "FBC 9th Edition (effective Dec 31, 2026): Adopts NEC 2023 + retains FL E3408.1 HVAC GFCI exemption.",
      "Key NEC 2023 changes now live in Florida: 210.8(A)(6) all kitchen receptacles GFCI, 210.8(D) 240V ranges/dryers GFCI, 210.52(C)(2) island receptacles optional & never on cabinet side, 110.16(B) arc-flash labels at ≥1,000A.",
      "Field rule: Every new permit pulled on or after Dec 31, 2026 in Florida is inspected under NEC 2023!"
    ]
  },
  {
    "id": "nec-176",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "215.2(A)(1) & 215.3",
    "citation": "NEC 2023 · 215.2(A)(1) & 215.3",
    "prompt": "CAPSTONE CALCULATION: A 208Y/120V three-phase commercial feeder supplies 80A of continuous lighting load (runs 3+ hours) and 60A of noncontinuous receptacle/equipment load (at 30°C ambient, 75°C terminals). What is the minimum feeder OCPD rating and minimum 75°C THHN copper conductor size?",
    "options": [
      "150A breaker and 1/0 AWG copper (80A + 60A = 140A)",
      "200A breaker and 3/0 AWG copper ((80A + 60A) × 125% = 175A)",
      "150A breaker and 2/0 AWG copper",
      "175A breaker and 2/0 AWG THHN copper ((80A × 125%) + 60A = 100A + 60A = 160A → next standard OCPD = 175A, 2/0 Cu = 175A)"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 215.2(A)(1) and 215.3, feeder conductors and OCPD must be sized for 125% of CONTINUOUS loads PLUS 100% of NONCONTINUOUS loads: (80A × 1.25) + 60A = 100A + 60A = 160A minimum. Next standard OCPD in 240.6(A) = 175A. From Table 310.16 (75°C Cu): 2/0 AWG THHN copper = 175A!",
    "examTrap": "Two traps: (1) forgetting 125% on continuous load gives 140A → 150A (fails!), and (2) multiplying BOTH loads by 125% gives 175A → oversizing needlessly when noncontinuous loads only take 100%!",
    "walkthrough": [
      "Apply 215.2(A)(1)(a) & 215.3: (125% × continuous load) + (100% × noncontinuous load).",
      "Calculate: (1.25 × 80A) + 60A = 100A + 60A = 160A minimum ampacity and OCPD.",
      "Select next standard breaker from Table 240.6(A): 175A 3-pole breaker.",
      "Select 75°C copper conductor from Table 310.16 ≥ 160A: 2/0 AWG THHN copper (175A)."
    ]
  },
  {
    "id": "nec-177",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.24",
    "citation": "NEC 2023 · 430.24 & Table 430.250",
    "prompt": "CAPSTONE CALCULATION: A 480Y/277V three-phase commercial feeder supplies a 25 HP motor (Table 430.250 FLC = 34A), a 10 HP motor (FLC = 14A), and a 45 kVA three-phase 480V transformer carrying a 54.1A noncontinuous load. What is the minimum feeder conductor ampacity and 75°C THHN copper size?",
    "options": [
      "110.6A — #2 AWG THHN copper (115A @ 75°C)",
      "102.1A — #3 AWG THHN copper",
      "127.6A — #1 AWG THHN copper",
      "135.0A — 1/0 AWG THHN copper"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 430.24, take 125% of the LARGEST motor FLC (34A × 1.25 = 42.5A) + 100% of all other motor FLCs (14A) + 100% of the noncontinuous transformer load (54.1A) = 42.5 + 14.0 + 54.1 = 110.6A! From Table 310.16 (75°C Cu): #3 Cu = 100A (too small), #2 AWG THHN copper = 115A!",
    "examTrap": "Do NOT apply 125% to the 45 kVA noncontinuous transformer load — only the single largest motor (and any continuous non-motor loads) gets 125%!",
    "walkthrough": [
      "Verify 45 kVA 480V 3-phase FLC: 45,000 ÷ (1.732 × 480) = 54.1A.",
      "Apply NEC 430.24: (1.25 × largest motor 34A) + other motor (14A) + noncontinuous load (54.1A).",
      "Calculate: 42.5A + 14.0A + 54.1A = 110.6A minimum conductor ampacity.",
      "Select 75°C copper conductor from Table 310.16: #2 AWG THHN copper (115A)."
    ]
  },
  {
    "id": "nec-178",
    "topic": "Grounding & Bonding",
    "section": "Table 250.66 & 240.4(B)",
    "citation": "NEC 2023 · Table 250.66 & 240.4(B)",
    "prompt": "CAPSTONE CALCULATION: An 800A commercial service uses two parallel sets of 500 kcmil THHN copper conductors (75°C ampacity = 380A each; 2 × 380A = 760A, permitted on an 800A main per 240.4(B) if calculated load ≤ 760A). What is the minimum size copper Grounding Electrode Conductor (GEC) to building structural steel?",
    "options": [
      "#1/0 AWG copper",
      "2/0 AWG copper (2 × 500 kcmil = 1,000 kcmil → Table 250.66 'Over 600 through 1,100 kcmil Cu' = 2/0 AWG Cu)",
      "3/0 AWG copper",
      "#2 AWG copper"
    ],
    "correctIndex": 1,
    "takeaway": "Sum the circular mil areas of the parallel service conductors in one phase: 2 × 500 kcmil = 1,000 kcmil copper. Enter Table 250.66: 'Over 600 kcmil through 1,100 kcmil copper' requires a 2/0 AWG copper GEC!",
    "examTrap": "Looking up a single 500 kcmil wire gives #1/0 AWG copper (wrong!), and thinking '800A must be the biggest row' gives 3/0 AWG copper (over-sized for 1,000 kcmil; 3/0 Cu starts OVER 1,100 kcmil!).",
    "walkthrough": [
      "Sum parallel phase area: 2 parallel sets × 500 kcmil = 1,000 kcmil copper.",
      "Open NEC 2023 Table 250.66 (Copper Service-Entrance Conductor column).",
      "Locate 1,000 kcmil: falls in 'Over 600 through 1,100 kcmil'.",
      "Read across to Copper GEC: 2/0 AWG copper minimum."
    ]
  },
  {
    "id": "nec-179",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.82",
    "citation": "NEC 2023 · 220.82(B) & (C)",
    "prompt": "CAPSTONE CALCULATION: Using the Dwelling Unit Optional Calculation (220.82), a 120/240V single-phase home has 30,000 VA of total connected general/appliance loads and a 6,000 VA central air conditioner (gas heat). What is the minimum calculated service amperage?",
    "options": [
      "150.0A",
      "125.0A",
      "100.0A (General: 10,000 + (20,000 × 0.40) = 18,000 VA; plus 6,000 VA A/C @ 100% = 24,000 VA ÷ 240V = 100.0A)",
      "85.0A"
    ],
    "correctIndex": 2,
    "takeaway": "Step 1 (220.82(B) General): First 10,000 VA @ 100% (10,000) + remaining 20,000 VA @ 40% (8,000) = 18,000 VA. Step 2 (220.82(C) A/C): 6,000 VA @ 100% = 6,000 VA. Step 3: Total = 24,000 VA ÷ 240V = 100.0A → minimum 100A residential service!",
    "examTrap": "Do NOT apply 40% to the air conditioner! Under 220.82(C)(1), central A/C is ALWAYS taken at 100%.",
    "walkthrough": [
      "General loads (220.82(B)): 10,000 VA @ 100% = 10,000 VA; (30,000 - 10,000 = 20,000 VA) @ 40% = 8,000 VA → 18,000 VA.",
      "HVAC load (220.82(C)(1)): Central A/C = 6,000 VA @ 100% = 6,000 VA.",
      "Total calculated demand: 18,000 VA + 6,000 VA = 24,000 VA.",
      "Convert to single-phase amps at 240V: 24,000 VA ÷ 240V = 100.0A."
    ]
  },
  {
    "id": "nec-180",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(1) & (A)(2)",
    "citation": "NEC 2023 · 314.28(A)(1) & (A)(2)",
    "prompt": "CAPSTONE CALCULATION: A commercial pull box contains #3/0 AWG conductors in TWO separate rows on the left wall: Row 1 has one 3-inch conduit and one 2-inch conduit making a 90-degree angle pull out the bottom wall; Row 2 has one 3-inch conduit making a STRAIGHT pull out the opposite right wall. What is the minimum left-to-right length of the pull box?",
    "options": [
      "20 inches (angle pull governs)",
      "18 inches",
      "26 inches",
      "24 inches (Row 1 angle pull needs (6 × 3\") + 2\" = 20\"; Row 2 straight pull needs 8 × 3\" = 24\" — the LARGER governing dimension is 24 inches!)"
    ],
    "correctIndex": 3,
    "takeaway": "When a pull box contains BOTH straight pulls and angle pulls in separate rows, NEC 314.28(A) requires calculating EACH row independently and using the LARGEST resulting dimension! Row 1 (angle): (6 × 3\") + 2\" = 20\". Row 2 (straight): 8 × 3\" = 24\". Governing minimum length = 24 inches!",
    "examTrap": "Do NOT add Row 1 and Row 2 together (they are separate rows!), and don't stop after calculating Row 1 (20\") without checking the straight pull in Row 2 (24\")!",
    "walkthrough": [
      "Calculate Row 1 (90° angle pull, 314.28(A)(2)): (6 × 3\") + 2\" = 18\" + 2\" = 20 inches.",
      "Calculate Row 2 (straight pull, 314.28(A)(1)): 8 × 3\" = 24 inches.",
      "Compare both rows for the left-to-right dimension: max(20\", 24\") = 24 inches.",
      "Field rule: Always check every row and every wall on mixed commercial pull boxes before ordering a NEMA 1/3R J-box."
    ]
  }
];
