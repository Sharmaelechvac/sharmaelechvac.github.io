// Sharma Daily NEC Drill — NEC 2023 + FL FBC-R Question Bank (200 scheduled daily questions, Days 1–40)
// Pure browser global (no bundler required)

window.NEC_DEFAULT_QUESTIONS = [
  {
    "id": "nec-01",
    "topic": "GFCI & AFCI",
    "section": "210.8(F) / FL E3408.1",
    "citation": "NEC 2023 · 210.8(F) & FL FBC-R E3408.1",
    "prompt": "On a new single-family home in Orlando, Florida, you are terminating a 240V, 30A outdoor inverter heat-pump condenser (MCA 21.4A, MOCP 30A) fed with #10 AWG THWN-2 copper in 3/4-in. LFNC from a 200A Siemens main panel. What overcurrent protection does Florida residential code require at the panel?",
    "options": [
      "Standard 2-pole 30A breaker — FL FBC-R E3408.1 exempts outdoor residential HVAC equipment from 210.8(F) GFCI",
      "Class A 2-pole 30A GFCI breaker — NEC 2023 210.8(F) mandates GFCI on every 240V outdoor dwelling load up to 50A",
      "Class A 2-pole 30A GFCI breaker — required only when the condenser sits within 6 ft of a hose bib or pool deck",
      "Standard 2-pole 25A breaker — 240V single-phase branch circuits are excluded from all NEC 210.8 GFCI provisions"
    ],
    "correctIndex": 0,
    "takeaway": "Florida FBC-R Section E3408.1 specifically exempts outdoor residential HVAC equipment from NEC 210.8(F) GFCI protection to prevent inverter-driven compressor nuisance tripping.",
    "examTrap": "Base NEC 2023 210.8(F) covers outdoor dwelling outlets up to 50A, 150V to ground, with a temporary HVAC exception; Florida's statewide amendment permanently removes that GFCI mandate for residential outdoor HVAC.",
    "walkthrough": [
      "Rule lookup: Base NEC 2023 210.8(F) requires GFCI for outdoor dwelling outlets rated 50A or less, 150V or less to ground, which includes 120/240V condensers.",
      "Florida amendment: Florida Building Code — Residential (FBC-R) Section E3408.1 explicitly exempts outdoor residential HVAC equipment from 210.8(F) GFCI requirements.",
      "Breaker selection: Match the nameplate MOCP (30A) with a standard 2-pole 30A thermal-magnetic breaker; #10 Cu at 75°C (35A) satisfies the 21.4A MCA per 440.32.",
      "Field takeaway: Skip the expensive 2-pole GFCI on Florida residential condensers unless the manufacturer or local AHJ specifies one — inverter drives leak high-frequency current that nuisance-trips Class A GFCIs."
    ]
  },
  {
    "id": "nec-02",
    "topic": "GFCI & AFCI",
    "section": "210.8(A)(6)",
    "citation": "NEC 2023 · 210.8(A)(6)",
    "prompt": "During rough-in on a custom 3,400 sq ft dwelling in Tampa, your crew installs 120V 20A duplex receptacles for the countertop SABCs, a dedicated 20A simplex behind the built-in refrigerator 9 ft from the sink, and a 20A receptacle inside the pantry alcove. Under NEC 2023 210.8(A)(6), which kitchen receptacles require GFCI?",
    "options": [
      "Only countertop receptacles and any receptacle located within 6 ft of the sink bowl rim",
      "All 125V through 250V receptacles installed anywhere in the kitchen, including the refrigerator",
      "All 125V countertop and island receptacles, plus any receptacle serving cord-connected microwaves",
      "Only 125V 15A and 20A receptacles serving countertop surfaces, excluding dedicated appliance outlets"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 2023 210.8(A)(6) removed the 'to serve the countertop surfaces' limiter — every 125V–250V receptacle in a dwelling kitchen now requires Class A GFCI protection.",
    "examTrap": "Older NEC editions exempted the refrigerator and non-countertop kitchen receptacles beyond 6 ft of the sink; under NEC 2023, distance to the sink no longer exempts any kitchen receptacle.",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.8(A)(6) lists 'Kitchens' without the prior NEC 2020 qualifier 'where the receptacles are installed to serve the countertop surfaces.'",
      "Scope check: 210.8(A) applies to all 125V through 250V receptacles supplied by single-phase branch circuits rated 150V or less to ground.",
      "Application: The countertop SABCs, the dedicated refrigerator receptacle 9 ft from the sink, and any receptacle inside the kitchen footprint all require Class A GFCI protection.",
      "Field takeaway: Use dual-function AFCI/GFCI breakers on kitchen circuits so the refrigerator reset stays readily accessible at the panel per 210.8 rather than trapped behind a 350-lb fridge."
    ]
  },
  {
    "id": "nec-03",
    "topic": "GFCI & AFCI",
    "section": "210.8(D)",
    "citation": "NEC 2023 · 210.8(D)",
    "prompt": "You are trimming out a new Florida residence with a 200A 120/240V main panel. The appliance package includes a hardwired 240V 40A electric range, a 240V 30A clothes dryer, a 120V 20A microwave, a 240V 30A tank-type water heater, and a 120V 15A sump pump. Which appliance is NOT listed under NEC 2023 210.8(D) for specific-appliance GFCI?",
    "options": [
      "Hardwired 240V 40A electric range in the kitchen island",
      "Cord-and-plug 240V 30A electric clothes dryer in the laundry",
      "Hardwired 240V 30A residential tank-type electric water heater",
      "Cord-and-plug 120V 15A basement or crawl-space sump pump"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 2023 210.8(D) added ranges, ovens, cooktops, dryers, and microwaves (<=150V to ground, <=60A) to the specific-appliance GFCI list, while standard hardwired electric water heaters remain outside 210.8(D).",
    "examTrap": "Electricians often miss that NEC 2023 210.8(D) covers hardwired ranges, wall ovens, and dryers — not just cord-and-plug appliances — whereas a hardwired water heater is not on the 210.8(D) list.",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.8(D) requires GFCI protection for specific branch-circuit appliances rated 150V or less to ground and 60A or less (single- or 3-phase).",
      "List check: Items (7)–(12) explicitly include sump pumps, dishwashers, electric ranges, wall-mounted ovens, counter-mounted cooking units, clothes dryers, and microwave ovens.",
      "Elimination: Ranges, dryers, and sump pumps are all on the 210.8(D) list; a standard hardwired tank-type electric water heater is not listed in 210.8(D).",
      "Field takeaway: Budget 2-pole GFCI breakers for every residential electric range, wall oven, cooktop, and dryer on NEC 2023 bids so you don't eat $400+ in surprise breaker costs at trim."
    ]
  },
  {
    "id": "nec-04",
    "topic": "GFCI & AFCI",
    "section": "210.8(B)",
    "citation": "NEC 2023 · 210.8(B)",
    "prompt": "On a 208Y/120V commercial medical office tenant improvement in Sarasota, you are installing 120V 20A duplex receptacles in a breakroom with a sink, a copier alcove 12 ft from the sink, a rooftop RTU service outlet, and an indoor janitorial sink closet. Which receptacle does NOT require GFCI under NEC 2023 210.8(B)?",
    "options": [
      "Breakroom countertop receptacle located 4 ft from the sink rim",
      "Copier alcove receptacle located 12 ft from the breakroom sink",
      "Rooftop 120V 20A maintenance receptacle near the 5-ton RTU",
      "Janitorial closet receptacle located 5 ft from the mop sink"
    ],
    "correctIndex": 1,
    "takeaway": "In non-dwelling occupancies, NEC 2023 210.8(B) requires GFCI for receptacles on rooftops, in kitchens/food-prep areas, and within 6 ft of sinks — an ordinary dry office alcove 12 ft from a sink is exempt.",
    "examTrap": "Don't confuse a commercial breakroom sink with a full commercial kitchen: a breakroom with only a sink and microwave triggers the 6-ft sink rule (210.8(B)(5)), while permanent food-prep kitchens trigger 210.8(B)(2) everywhere.",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.8(B) mandates GFCI for 125V–250V single-phase (<=50A) and 3-phase (<=100A) receptacles in specified non-dwelling locations.",
      "Location check: Rooftops (210.8(B)(3)) and receptacles within 6 ft of the top inside edge of any sink bowl (210.8(B)(5)) require GFCI — covering the breakroom sink, RTU outlet, and mop sink.",
      "Determination: A dry copier alcove 12 ft from the sink (outside any kitchen or food-prep boundary) is not listed in 210.8(B)(1)–(15).",
      "Field takeaway: Measure the 6-ft sink arc along the shortest path an appliance cord would follow without piercing a wall, floor, or ceiling, and verify whether the breakroom qualifies as a kitchen."
    ]
  },
  {
    "id": "nec-05",
    "topic": "GFCI & AFCI",
    "section": "210.12(B)",
    "citation": "NEC 2023 · 210.12(B)",
    "prompt": "On a 200A single-family new construction rough-in in Lakeland, you are assigning AFCI and dual-function breakers for 120V 15A and 20A branch circuits serving the master bedroom, kitchen SABCs, laundry room, hallway lighting, and the 2-car attached garage. Which circuit does NOT require AFCI protection under NEC 2023 210.12(B)?",
    "options": [
      "Dedicated 20A laundry room receptacle circuit",
      "General 15A hallway recessed lighting circuit",
      "Dedicated 20A attached garage receptacle circuit",
      "20A kitchen small-appliance branch circuit"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 2023 210.12(B) requires AFCI in habitable dwelling rooms, kitchens, hallways, closets, and laundry areas, but excludes garages, bathrooms, outdoors, and unfinished basements.",
    "examTrap": "Garages require GFCI under 210.8(A)(2) and a dedicated 20A circuit under 210.11(C)(4), which tricks techs into putting a dual-function AFCI/GFCI breaker where only GFCI is required.",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.12(B) covers all 120V, single-phase, 15A and 20A branch circuits supplying outlets or devices in listed dwelling unit areas.",
      "Area check: Kitchens, hallways, bedrooms, closets, and laundry areas are explicitly listed in 210.12(B) and require AFCI protection.",
      "Exclusion: Attached garages, bathrooms, outdoor outlets, and unfinished basements are NOT listed in 210.12(B) — the garage needs GFCI (210.8(A)(2)), not AFCI.",
      "Field takeaway: Use a standard 20A breaker feeding a garage GFCI receptacle (or 20A GFCI breaker) rather than a dual-function breaker, avoiding nuisance trips from garage power tools and freezers."
    ]
  },
  {
    "id": "nec-06",
    "topic": "Grounding & Bonding",
    "section": "250.53(A)(2)",
    "citation": "NEC 2023 · 250.53(A)(2) & (A)(3)",
    "prompt": "On a 200A 120/240V residential service upgrade in sandy soil near Clearwater, Florida, you drive one 8-ft, 5/8-in. copper-clad ground rod because no Ufer or metal water pipe exists. Without performing a 3-point fall-of-potential earth resistance test, what does NEC 2023 250.53(A)(2)–(3) require?",
    "options": [
      "Drive a second 8-ft rod spaced at least 6 ft apart, bonded together with the GEC",
      "Drive a second 8-ft rod spaced at least 10 ft apart, bonded with #4 AWG copper minimum",
      "Drive a single 10-ft rod to full depth and bond it directly to the exterior meter can",
      "Drive two 6-ft rods spaced 4 ft apart because Florida sandy soil has high resistivity"
    ],
    "correctIndex": 0,
    "takeaway": "Unless a single ground rod is proven by test to have 25 ohms or less resistance to earth, NEC 250.53(A)(2)–(3) requires a supplemental electrode spaced at least 6 ft away.",
    "examTrap": "Many installers think 25 ohms is required even after driving two rods — once the second rod is installed at least 6 ft apart, no 25-ohm test is required (and 6 ft is the NEC minimum, though 16 ft reduces sphere-of-influence overlap).",
    "walkthrough": [
      "Rule lookup: NEC 2023 250.53(A)(2) states a single rod, pipe, or plate electrode must be supplemented by an additional electrode unless proven <=25 ohms to earth.",
      "Spacing requirement: NEC 250.53(A)(3) mandates supplemental rods be installed not less than 6 ft apart from any other electrode of the grounding system.",
      "Conductor check: Per 250.66(A), the GEC to rod electrodes never needs to be larger than #6 AWG copper (or #4 AWG aluminum).",
      "Field takeaway: Remember 250.4(A)(5) — earth is NOT an effective ground-fault current path; ground rods stabilize voltage during lightning surges, while the MBJ and EGC clear breaker faults."
    ]
  },
  {
    "id": "nec-07",
    "topic": "Grounding & Bonding",
    "section": "250.66(A)",
    "citation": "NEC 2023 · 250.66(A) & Table 250.66",
    "prompt": "You are installing a 400A 120/240V residential service in Naples with parallel 4/0 AWG aluminum service-entrance conductors (total 423.2 kcmil Al) feeding two 200A main disconnects. The ONLY grounding electrodes on site are two 8-ft driven ground rods spaced 8 ft apart. What is the minimum copper GEC size required to the ground rods?",
    "options": [
      "#4 AWG copper per Table 250.66 for 423.2 kcmil Al",
      "#2 AWG copper per Table 250.66 for 400A services",
      "#6 AWG copper per the 250.66(A) sole-connection cap",
      "#8 AWG copper per 250.66(A) for driven rod electrodes"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 250.66(A), the portion of a grounding electrode conductor that is the sole connection to a rod, pipe, or plate electrode is never required to be larger than #6 AWG copper.",
    "examTrap": "Techs routinely size the rod GEC straight off Table 250.66 (#2 Cu for 400A parallel Al) and waste copper — Table 250.66 applies to water pipes and structural steel, while 250.66(A) caps ground rods at #6 Cu.",
    "walkthrough": [
      "Rule lookup: Table 250.66 sizes the GEC from the largest service-entrance conductor (parallel 4/0 Al = 423.2 kcmil Al would indicate #2 Cu for a metal water pipe).",
      "Apply 250.66(A): Where the GEC is the sole connection to a rod, pipe, or plate electrode, that portion shall not be required to be larger than #6 AWG copper (#4 AWG aluminum).",
      "Protection check: Per 250.64(B)(2), #6 Cu run along the building surface is permitted without raceway protection if free from physical damage and securely stapled.",
      "Field takeaway: Save #4 Cu for Ufer (concrete-encased) electrodes per 250.66(B), and use #6 Cu for driven ground rods even on 400A or 800A services."
    ]
  },
  {
    "id": "nec-08",
    "topic": "Grounding & Bonding",
    "section": "250.122",
    "citation": "NEC 2023 · Table 250.122",
    "prompt": "You are pulling a 100A 120/240V feeder in 1-1/4-in. Schedule 40 PVC conduit from a 200A main panel to a detached workshop subpanel 55 ft away in Ocala. The feeder uses three #3 AWG THWN-2 copper ungrounded/neutral conductors protected by a 100A 2-pole breaker, with no voltage-drop upsizing. What minimum copper EGC size is required?",
    "options": [
      "#10 AWG copper EGC per Table 250.122",
      "#8 AWG copper EGC per Table 250.122",
      "#6 AWG copper EGC per Table 250.122",
      "#4 AWG copper EGC per Table 250.122"
    ],
    "correctIndex": 1,
    "takeaway": "Equipment grounding conductors are sized from Table 250.122 based on the upstream overcurrent device rating — a 100A OCPD requires a minimum #8 AWG copper (or #6 AWG aluminum) EGC.",
    "examTrap": "Do not confuse Table 250.122 (EGC sized by breaker rating) with Table 250.66 (GEC sized by service conductor area); #10 Cu stops at 60A, and #8 Cu covers 61A through 100A.",
    "walkthrough": [
      "Rule lookup: NEC 2023 250.122(A) requires wire-type EGCs to be sized not smaller than shown in Table 250.122 based on the rating of the OCPD ahead of the feeder.",
      "Table lookup: In Table 250.122, the row for a 100A overcurrent device specifies #8 AWG copper (or #6 AWG aluminum/copper-clad aluminum).",
      "Upsizing check: Because #3 Cu (100A at 75°C) is the standard minimum for a 100A feeder and was not upsized for voltage drop, 250.122(B) proportional upsizing does not apply.",
      "Field takeaway: In PVC conduit, the wire EGC is the sole low-impedance fault-return path back to the main bonding jumper to trip the 100A breaker instantaneously."
    ]
  },
  {
    "id": "nec-09",
    "topic": "Grounding & Bonding",
    "section": "250.24 / 250.32",
    "citation": "NEC 2023 · 250.24(A)(5) & 250.32(B)",
    "prompt": "On a 200A Florida home with an exterior meter-main disconnect, you feed an interior 125A 40-circuit subpanel with 4-wire SER cable (#2 Al hot/hot/neutral, #4 Al EGC). During inspection, you notice the factory green main bonding screw is still threaded through the neutral bar into the subpanel enclosure. What hazard does this create?",
    "options": [
      "Parallel neutral return current flows on the EGC and metal enclosures, violating 250.24(A)(5)",
      "The subpanel breakers lose their AIC interrupting rating during a bolted line-to-line fault",
      "The exterior main disconnect cannot trip on a line-to-ground fault inside the interior subpanel",
      "Voltage between neutral and ground rises above 120V whenever unbalanced 120V loads operate"
    ],
    "correctIndex": 0,
    "takeaway": "Bonding the neutral to the enclosure downstream of the service disconnect violates 250.24(A)(5) and splits normal neutral return current onto the EGC, metal raceways, and appliance frames.",
    "examTrap": "A subpanel still gets a ground bar bonded to the can, and at a separate building it also gets ground rods bonded to the ground bar — never to the isolated neutral bar.",
    "walkthrough": [
      "Rule lookup: NEC 2023 250.24(A)(5) prohibits connecting a grounded (neutral) conductor to normally non-current-carrying metal parts on the load side of the service disconnecting means.",
      "Circuit physics: Leaving the bonding screw installed places the EGC and metallic enclosures directly in parallel with the feeder neutral conductor.",
      "Result: Normal unbalanced 120V return current divides between the neutral and the EGC/metal parts, creating objectionable current (250.6), shock hazards, and stray magnetic fields.",
      "Field takeaway: Remove the green bonding screw in every subpanel, keep neutrals isolated on the insulated neutral bar, and land all EGCs on a separate equipment ground bar bonded to the can."
    ]
  },
  {
    "id": "nec-10",
    "topic": "Conductors & Box Fill",
    "section": "240.4(D)",
    "citation": "NEC 2023 · 240.4(D) & Table 310.16",
    "prompt": "On a commercial office TI in Orlando, you pull three #12 AWG THHN copper conductors (75°C ampacity = 25A, 90°C = 30A) in 3/4-in. EMT from a 208Y/120V panel to supply a general-purpose duplex receptacle circuit. What is the maximum overcurrent device rating permitted by NEC 2023 240.4(D)?",
    "options": [
      "25A breaker based on the 75°C column of Table 310.16",
      "30A breaker based on the 90°C column of Table 310.16",
      "20A breaker per the small-conductor cap in 240.4(D)(5)",
      "15A breaker because receptacles are rated 15A maximum"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 240.4(D) caps overcurrent protection for #14, #12, and #10 AWG copper at 15A, 20A, and 30A respectively, unless a specific exception (such as motors or HVAC in 240.4(G)) applies.",
    "examTrap": "Even though #12 THHN is rated 25A at 75°C and 30A at 90°C (which you CAN use as the starting point for ambient/bundling derating), 240.4(D)(5) strictly caps its general-purpose breaker at 20A.",
    "walkthrough": [
      "Rule lookup: NEC 2023 240.4(D)(5) limits overcurrent protection for #12 AWG copper conductors to 20 amperes unless permitted otherwise by 240.4(E) through (G).",
      "Table comparison: Table 310.16 shows 25A (75°C) and 30A (90°C) for #12 THHN Cu — those values are used for ampacity adjustment/correction, not to upsize a general-purpose breaker.",
      "Exception check: General-purpose receptacle circuits are not in Table 240.4(G) (unlike HVAC compressors or motors, where #12 Cu can sit on a 25A or 30A MOCP breaker).",
      "Field takeaway: Start derating #12 THHN from 30A (90°C), verify the final ampacity meets the load and 75°C limit, and always cap general branch-circuit breakers at 20A."
    ]
  },
  {
    "id": "nec-11",
    "topic": "Conductors & Box Fill",
    "section": "334.80 / 310.16",
    "citation": "NEC 2023 · 334.80 & Table 310.16",
    "prompt": "A homeowner in Winter Park asks you to hardwire a 48A Level 2 EV charger (60A continuous-duty circuit per 625.41) in their attached garage using #6/3 NM-B (Romex) copper cable routed through the framed wall from a 200A main panel. Does #6 AWG NM-B copper comply for this 60A EV circuit?",
    "options": [
      "Yes — #6 NM-B uses 90°C THHN conductors rated 75A, which exceeds 60A",
      "Yes — #6 NM-B is permitted at 65A (75°C) whenever terminals are rated 75°C",
      "No — 334.80 limits NM-B to the 60°C column (55A), below the 60A continuous load",
      "No — NM-B cable is prohibited in residential attached garages by NEC 334.12"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 334.80 caps NM-B ampacity at the 60°C column of Table 310.16 (#6 Cu = 55A), which cannot carry a 60A continuous EV load (48A × 1.25 = 60A) — use #6 THHN in conduit (65A @ 75°C) or #4 NM-B (70A @ 60°C).",
    "examTrap": "You CAN use 240.4(B) next-size-up (60A breaker on 55A wire) ONLY if the calculated load is <=55A; a 48A continuous EVSE requires 60A minimum conductor ampacity (625.41), so 55A fails!",
    "walkthrough": [
      "Load calculation: Per NEC 625.41, EVSE is a continuous load: 48A × 1.25 = 60A minimum required conductor ampacity and OCPD rating.",
      "Cable lookup: Under NEC 334.80, NM-B ampacity cannot exceed the 60°C column of Table 310.16; #6 AWG copper at 60°C is rated only 55A.",
      "Next-size-up trap: 240.4(B) cannot rescue a 55A conductor supplying a 60A continuous load — conductor ampacity must be >=60A before applying OCPD rules.",
      "Field takeaway: Pull #6 THWN-2 copper in EMT/PVC (65A at 75°C) or #6 Cu MC/SER cable (65A at 75°C) for 48A EV chargers — never run #6 NM-B for a 48A continuous charger."
    ]
  },
  {
    "id": "nec-12",
    "topic": "Conductors & Box Fill",
    "section": "314.16(B)",
    "citation": "NEC 2023 · 314.16(B) & Table 314.16(B)(1)",
    "prompt": "On a residential rough-in, a single-gang PVC nail-on box contains three #12/2 NM-B cables (6 insulated #12 conductors, 3 bare #12 EGCs), one duplex receptacle yoke, and internal cable clamps molded into the box. Using NEC 2023 Table 314.16(B)(1) (#12 = 2.25 cu in.), what is the minimum box volume required?",
    "options": [
      "18.00 cu in. (8 allowances × 2.25 cu in.)",
      "20.25 cu in. (9 allowances × 2.25 cu in.)",
      "22.50 cu in. (10 allowances × 2.25 cu in.)",
      "24.75 cu in. (11 allowances × 2.25 cu in.)"
    ],
    "correctIndex": 2,
    "takeaway": "Count 6 insulated conductors + 1 allowance for internal clamps + 2 allowances for the device yoke + 1 allowance for up to four EGCs = 10 × 2.25 = 22.50 cu in. minimum.",
    "examTrap": "Forgetting the 1 allowance for internal cable clamps (20.25 cu in.) or counting each EGC individually (27.00 cu in.) are the two most common box-fill misses on Florida inspections.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Table 314.16(B)(1) assigns 2.25 cu in. per #12 AWG conductor allowance.",
      "Count allowances: 6 insulated #12s = 6; internal clamps = 1 (314.16(B)(2)); 1 duplex device yoke = 2 (314.16(B)(4)); 3 EGCs (<=4) = 1 (314.16(B)(5)).",
      "Total volume: (6 + 1 + 2 + 1) = 10 allowances × 2.25 cu in. = 22.50 cu in. minimum box volume.",
      "Field takeaway: A standard 18 cu in. or 20 cu in. single-gang box fails inspection here — use a deep 22.5 or 23 cu in. single-gang box (or 4-square with mud ring) whenever three #12/2 cables hit a device."
    ]
  },
  {
    "id": "nec-13",
    "topic": "Conductors & Box Fill",
    "section": "310.15(C)(1)",
    "citation": "NEC 2023 · Table 310.15(C)(1) & Table 310.16",
    "prompt": "On a commercial office TI in Jacksonville, you pull four 120V 20A two-wire circuits (8 current-carrying #12 AWG THHN copper conductors plus one #12 EGC) through a 35-ft run of 3/4-in. EMT in a conditioned 78°F ceiling plenum. What is the adjusted ampacity of each #12 THHN conductor after bundling derating?",
    "options": [
      "17.5 A (25 A × 0.70 from the 75°C column)",
      "21.0 A (30 A × 0.70 from the 90°C column)",
      "24.0 A (30 A × 0.80 from the 90°C column)",
      "20.0 A (25 A × 0.80 from the 75°C column)"
    ],
    "correctIndex": 1,
    "takeaway": "With 8 current-carrying conductors (7–9 range = 70%), derate #12 THHN from its 90°C column (30A × 0.70 = 21.0A), which still meets the 20A breaker and 75°C terminal limit.",
    "examTrap": "Two traps in one: counting the EGC as a 9th conductor (still 7–9 = 70%, though EGCs never count per 310.15(F)), and wrongly starting derating from the 75°C column (25A × 0.70 = 17.5A) instead of 90°C.",
    "walkthrough": [
      "Rule lookup: Count current-carrying conductors (8 CCCs; the EGC is excluded per 310.15(F)). Table 310.15(C)(1) gives a 70% adjustment factor for 7–9 conductors.",
      "Starting ampacity: Per 110.14(C), THHN (90°C insulation) may use the 90°C Table 310.16 value (30A for #12 Cu) as the starting point for derating.",
      "Calculation: 30A × 0.70 = 21.0A adjusted ampacity, which is <=25A (75°C limit) and >=20A (OCPD rating per 240.4(D)(5)).",
      "Field takeaway: You can pull up to 9 current-carrying #12 THHN conductors in one raceway at 86°F ambient and stay legal on 20A breakers — jump to 10 CCCs (50% = 15A) and you must upsize to #10."
    ]
  },
  {
    "id": "nec-14",
    "topic": "Branch Circuits",
    "section": "210.11(C)(1)",
    "citation": "NEC 2023 · 210.11(C)(1) & 210.52(B)",
    "prompt": "While roughing in a 2,400 sq ft single-family home in Kissimmee, your helper proposes putting the kitchen recessed LED cans on one of the two 20A small-appliance branch circuits (SABCs) and tapping the dining room wall receptacles onto the other SABC. Which part of this layout violates NEC 2023 210.52(B)?",
    "options": [
      "Putting the dining room wall receptacles on the second 20A SABC",
      "Putting the kitchen recessed LED lighting on the first 20A SABC",
      "Using 20A circuits instead of 15A circuits for dining room outlets",
      "Serving both the kitchen and pantry receptacles from two 20A SABCs"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 210.52(B)(2) strictly prohibits lighting outlets on the two required 20A kitchen small-appliance branch circuits, whereas dining room, pantry, and breakfast-area receptacles are permitted.",
    "examTrap": "Many installers think dining room receptacles cannot share a kitchen SABC — 210.52(B)(1) explicitly includes kitchen, pantry, breakfast room, and dining room receptacles on the SABCs, but forbids lighting.",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.11(C)(1) requires at least two 20A small-appliance branch circuits to serve receptacle outlets specified in 210.52(B).",
      "Permitted outlets: 210.52(B)(1) allows those SABCs to supply wall/floor/countertop receptacles in the kitchen, pantry, breakfast room, dining room, or similar area.",
      "Prohibition: 210.52(B)(2) states the two or more SABCs shall have NO other outlets — lighting outlets (such as recessed cans) are prohibited (only exceptions: clock receptacle and gas-range ignition/clock).",
      "Field takeaway: Keep kitchen lighting on a dedicated 15A lighting circuit so a toaster + coffee maker trip never plunges the kitchen into darkness."
    ]
  },
  {
    "id": "nec-15",
    "topic": "Branch Circuits",
    "section": "210.11(C)(3)",
    "citation": "NEC 2023 · 210.11(C)(3)",
    "prompt": "On a 3-bath custom home in St. Petersburg, you run a single dedicated 20A 120V branch circuit to serve ONLY the vanity GFCI receptacles in all three bathrooms (Master, Bath 2, and Bath 3), with bathroom lights and exhaust fans on a separate 15A lighting circuit. Does this comply with NEC 2023 210.11(C)(3)?",
    "options": [
      "No — each bathroom requires its own dedicated 20A receptacle circuit",
      "No — bathroom lighting and fans must share the 20A receptacle circuit",
      "Yes — one 20A circuit may serve receptacles in multiple bathrooms with no other outlets",
      "Yes — one 20A circuit may serve receptacles and fans across up to two bathrooms"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 210.11(C)(3) allows one 20A circuit to supply receptacles in multiple bathrooms (with zero other outlets), OR the Exception allows one 20A circuit to supply receptacles plus lights/fans inside a SINGLE bathroom.",
    "examTrap": "Do not mix the two options: you can share a 20A circuit across multiple bathrooms ONLY if it feeds receptacles alone, OR feed lights/fans + receptacles ONLY if it stays inside one single bathroom.",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.11(C)(3) requires at least one 120V, 20A branch circuit to supply bathroom receptacle outlet(s), with no other outlets on that circuit.",
      "Multi-bathroom rule: Because the circuit supplies ONLY bathroom receptacles (zero lights, fans, or hallway outlets), it may legally serve all three bathrooms.",
      "Compare the Exception: The Exception allows lights/fans on the 20A circuit ONLY when that circuit supplies a single bathroom exclusively.",
      "Field takeaway: On production homes, one 20A bath-receptacle circuit is code-minimum; on custom homes, pull a dedicated 20A circuit to the master bath so dual hair dryers never trip the breaker."
    ]
  },
  {
    "id": "nec-16",
    "topic": "Branch Circuits",
    "section": "210.52(A)(1)",
    "citation": "NEC 2023 · 210.52(A)(1) & (A)(2)",
    "prompt": "On a Florida residential framing walk, a living room has an unbroken 14-ft drywall wall between a corner and a sliding glass door, plus a separate 30-in. wall segment between two hallway doors. Applying NEC 2023 210.52(A)(1)–(2), what is the minimum number of wall receptacles required on these two wall sections combined?",
    "options": [
      "2 receptacles total (1 on the 14-ft wall, 1 on the 30-in. wall)",
      "3 receptacles total (2 on the 14-ft wall, 1 on the 30-in. wall)",
      "2 receptacles total (2 on the 14-ft wall, 0 on the 30-in. wall)",
      "4 receptacles total (3 on the 14-ft wall, 1 on the 30-in. wall)"
    ],
    "correctIndex": 1,
    "takeaway": "The 6-ft/12-ft rule requires 2 receptacles on a 14-ft unbroken wall (e.g., at 4 ft and 10 ft so no point is >6 ft from an outlet), plus 1 receptacle on any wall space 2 ft (24 in.) or wider.",
    "examTrap": "A 30-in. (2.5-ft) wall segment between two doors exceeds the 24-in. threshold in 210.52(A)(2)(1), so skipping it is an instant rough-in inspection failure.",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.52(A)(1) requires receptacles so no point measured horizontally along the floor line of any wall space is more than 6 ft from a receptacle.",
      "14-ft wall check: One receptacle can cover at most 12 ft (6 ft left + 6 ft right); a 14-ft wall exceeds 12 ft, so it requires at least 2 receptacles.",
      "30-in. wall check: Under 210.52(A)(2)(1), any wall space 2 ft (24 in.) or more in width requires a receptacle — 30 in. >= 24 in., requiring 1 receptacle.",
      "Total & field takeaway: 2 + 1 = 3 receptacles minimum; also count fixed glass panels of sliding doors as wall space (sliding panels don't count)."
    ]
  },
  {
    "id": "nec-17",
    "topic": "Branch Circuits",
    "section": "210.52(G)(1)",
    "citation": "NEC 2023 · 210.11(C)(4) & 210.52(G)(1)",
    "prompt": "You are laying out rough-in boxes for an attached 3-car garage on a new single-family home in Sarasota, with a 120V garage door opener receptacle in the ceiling and an exterior floodlight by the side man-door. What does NEC 2023 210.11(C)(4) and 210.52(G)(1) require for the garage receptacle circuit?",
    "options": [
      "One 20A circuit serving at least 3 wall receptacles (one per bay) at <=5.5 ft height, with no other outlets except readily accessible outdoor outlets",
      "One 20A circuit serving at least 1 wall receptacle total at <=5.5 ft height, plus the ceiling garage door opener and garage lighting",
      "Two 20A circuits serving at least 2 wall receptacles per car bay, with ceiling opener receptacles counted toward the bay requirement",
      "One 15A GFCI circuit serving at least 3 wall receptacles (one per bay) at <=6.5 ft height, allowing exterior lighting on the same circuit"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 210.52(G)(1) requires at least one receptacle in each vehicle bay (not over 5.5 ft above floor), supplied by a dedicated 20A circuit (210.11(C)(4)) that permits only readily accessible outdoor receptacles as extra outlets.",
    "examTrap": "Ceiling garage-door-opener outlets do NOT satisfy the per-bay wall receptacle rule (they're above 5.5 ft), and garage lighting cannot be tapped onto the required 20A garage receptacle circuit.",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.52(G)(1) requires at least one receptacle outlet in each vehicle bay, installed not more than 5.5 ft above the floor (3 bays = 3 receptacles minimum).",
      "Circuit rule: NEC 2023 210.11(C)(4) requires at least one 120V, 20A branch circuit to supply garage receptacle outlets, with no other outlets except readily accessible outdoor receptacles.",
      "Elimination: Ceiling openers (>5.5 ft) don't count for bays, lighting is prohibited on this 20A circuit, and 15A is non-compliant.",
      "Field takeaway: Put all garage wall receptacles (1 per bay, <=5.5 ft) and exterior hose-bib/front-porch GFCI receptacles on the dedicated 20A garage circuit, and put openers/lights on a separate 15A circuit."
    ]
  },
  {
    "id": "nec-18",
    "topic": "Services & Working Space",
    "section": "230.85",
    "citation": "NEC 2023 · 230.85",
    "prompt": "You are doing a full 200A service replacement (new meter base, service-entrance conductors, and interior 200A panel) on an existing single-family home in Orlando. Under NEC 2023 230.85, what must be installed outdoors at a readily accessible location, and how must it be labeled?",
    "options": [
      "An exterior emergency disconnect labeled 'EMERGENCY DISCONNECT, SERVICE DISCONNECT' (or meter/other disconnect)",
      "An exterior shunt-trip pushbutton wired to the interior main breaker, labeled 'FIREMAN SHUNT SWITCH'",
      "An exterior lockable 200A non-fused pullout switch labeled 'UTILITY DISCONNECT ONLY — DO NOT OPEN'",
      "No exterior disconnect is required on existing residential service upgrades unless the panel moves >10 ft"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 2023 230.85 requires an exterior readily accessible emergency disconnect on new AND replaced one- and two-family dwelling services, permanently marked with the exact required wording.",
    "examTrap": "NEC 2023 230.85(C) explicitly extended the exterior emergency disconnect rule to service replacements (when the service equipment is replaced), not just new construction.",
    "walkthrough": [
      "Rule lookup: NEC 2023 230.85(A) & (C) require an exterior emergency disconnect in a readily accessible outdoor location for all new AND replaced one- and two-family dwelling services.",
      "Permitted types: (1) Service disconnect (meter-main combo), (2) Meter disconnect, or (3) Other listed disconnect switch/breaker.",
      "Marking rule: Per 230.85(E), the label must be permanent, weather-resistant, and read 'EMERGENCY DISCONNECT, SERVICE DISCONNECT' (matching the type installed) with >=1/2-in. letters.",
      "Field takeaway: On Florida residential service upgrades, install a 200A exterior meter-main combo, make the MBJ there, and run 4-wire SER to the interior subpanel (isolating neutrals inside)."
    ]
  },
  {
    "id": "nec-19",
    "topic": "Services & Working Space",
    "section": "110.26(A)",
    "citation": "NEC 2023 · 110.26(A)(1)–(A)(3)",
    "prompt": "Inside a residential garage in Tampa, you are mounting a 200A 120/240V Siemens panelboard (14.25 in. wide, top at 6 ft 0 in.) flush in a drywall wall directly across from a painted drywall opposite wall. What are the minimum required working space depth, width, and headroom per NEC 2023 110.26(A)?",
    "options": [
      "30 in. deep × 30 in. wide × 6 ft 0 in. high",
      "36 in. deep × 30 in. wide × 6 ft 6 in. high",
      "42 in. deep × 36 in. wide × 6 ft 6 in. high",
      "36 in. deep × 36 in. wide × 6 ft 0 in. high"
    ],
    "correctIndex": 1,
    "takeaway": "For 0–150V to ground (120/240V panel), NEC 110.26(A) requires at least 36 in. (3 ft) depth, 30 in. width (or equipment width if wider), and 6 ft 6 in. headroom — plus 90° door swing.",
    "examTrap": "Do not swap depth (36 in.) and width (30 in.)! Also, in a 0–150V to ground system, Table 110.26(A)(1) depth is 3 ft for ALL three Conditions (1, 2, and 3) — Condition 2 (3.5 ft) only jumps at 151–600V.",
    "walkthrough": [
      "Depth (110.26(A)(1)): 120/240V has 120V nominal to ground (0–150V row in Table 110.26(A)(1)), requiring 3 ft (36 in.) depth across Conditions 1, 2, and 3.",
      "Width (110.26(A)(2)): Greater of 30 in. or the width of the equipment (14.25 in.) = 30 in. minimum (need not be centered on the panel, and doors must open at least 90°).",
      "Height (110.26(A)(3)): Minimum 6 ft 6 in. (or height of equipment if greater) clear headroom from floor/grade.",
      "Field takeaway: Check garage laundry tubs, water heaters, and builder cabinets on the framing walk — if a tub encroaches 2 in. into the 30 × 36 in. footprint, you fail final inspection."
    ]
  },
  {
    "id": "nec-20",
    "topic": "Services & Working Space",
    "section": "220.82(C)",
    "citation": "NEC 2023 · 220.82(C)",
    "prompt": "Using the NEC 2023 Optional Dwelling Load Calculation (220.82) for a new Florida home in Polk County, the house has a 240V 4-ton heat pump with a 20A compressor (4,800 VA) and a 10 kW (10,000 VA) auxiliary electric strip heater that CAN operate simultaneously with the compressor during defrost. What total HVAC VA must be entered under 220.82(C)?",
    "options": [
      "10,000 VA (largest single heating or cooling load at 100%)",
      "11,300 VA (100% of compressor + 65% of 10 kW strip heat)",
      "14,800 VA (100% of compressor + 100% of 10 kW strip heat)",
      "9,620 VA (65% of combined compressor and strip heat VA)"
    ],
    "correctIndex": 1,
    "takeaway": "Under 220.82(C)(4), when a heat pump compressor can run simultaneously with supplemental electric strip heat, take 100% of the heat pump compressor PLUS 65% of the supplemental electric heat.",
    "examTrap": "Techs often take 100% of both (14,800 VA, oversizing the service) or drop the compressor as non-coincident (10,000 VA, violating 220.82(C)(4) unless an interlock prevents simultaneous operation).",
    "walkthrough": [
      "Rule lookup: NEC 2023 220.82(C) requires taking the largest of items (1) through (6) for HVAC loads.",
      "Apply 220.82(C)(4): For a heat pump without an interlock preventing simultaneous compressor and supplemental strip-heat operation, take 100% of the heat pump compressor + 65% of supplemental electric heat.",
      "Calculation: 4,800 VA × 1.00 + 10,000 VA × 0.65 = 4,800 + 6,500 = 11,300 VA (compare against 100% A/C = 4,800 VA and 65% heat alone = 6,500 VA; largest is 11,300 VA).",
      "Field takeaway: In Florida, almost all residential heat pumps have 5 kW–10 kW auxiliary heat strips that energize during defrost — always use 100% compressor + 65% strip heat on optional load calcs."
    ]
  },
  {
    "id": "nec-21",
    "topic": "Wiring Methods & Support",
    "section": "334.30",
    "citation": "NEC 2023 · 334.30",
    "prompt": "During wood-frame rough-in on a 2-story home in Clermont, your crew staples #12/2 NM-B cables running along studs into a 2-gang plastic box with internal cable clamps, and also enters a 4-square metal box with a listed NM connector. What are the maximum staple distances from each box and along the framing per NEC 2023 334.30?",
    "options": [
      "Within 8 in. of both boxes, and every 4.5 ft along framing",
      "Within 12 in. of both boxes, and every 4.5 ft along framing",
      "Within 8 in. of the clamped plastic box, 12 in. of the metal box, and every 4.5 ft",
      "Within 12 in. of the clamped plastic box, 8 in. of the metal box, and every 6 ft"
    ],
    "correctIndex": 1,
    "takeaway": "NM-B must be secured within 12 in. of any box with cable clamps (plastic OR metal) and at intervals not exceeding 4-1/2 ft; the 8-in. rule applies ONLY to single-gang nonmetallic boxes WITHOUT internal clamps.",
    "examTrap": "Many crews think ALL plastic boxes require an 8-in. staple — per 314.17(C) Exception, the 8-in. staple rule applies specifically to single-gang nonmetallic boxes that have NO integral cable clamps.",
    "walkthrough": [
      "Rule lookup: NEC 2023 334.30 requires NM cable to be secured within 12 in. of every cabinet, box, or fitting and at intervals not exceeding 4-1/2 ft (54 in.).",
      "Box-clamp check: Both boxes in this scenario have cable clamps (internal clamps on the 2-gang plastic box, listed NM connector on the metal box), so the standard 12-in. rule applies to both.",
      "Clarify 8-in. exception: Only single-gang nonmetallic boxes WITHOUT integral clamps require securing within 8 in. measured along the sheath (314.17(C) Exception).",
      "Field takeaway: Keep a 12-in. staple near every clamped box, an 8-in. staple on clampless 1-gang nail-on boxes, and don't over-drive staples — crushed NM-B jacket fails rough inspection."
    ]
  },
  {
    "id": "nec-22",
    "topic": "Wiring Methods & Support",
    "section": "358.30(A)",
    "citation": "NEC 2023 · 358.30(A)",
    "prompt": "You are running a 40-ft horizontal rack of 1-in. EMT on unistrut trapeze hangers across a commercial warehouse ceiling in Tampa, terminating into a 480Y/277V panelboard at one end and a 6×6×4 junction box at the other. What are the standard NEC 2023 358.30(A) securing and support intervals for this EMT run?",
    "options": [
      "Within 3 ft of each box/panel and at intervals not exceeding 10 ft",
      "Within 3 ft of each box/panel and at intervals not exceeding 6 ft",
      "Within 5 ft of each box/panel and at intervals not exceeding 10 ft",
      "Within 12 in. of each box/panel and at intervals not exceeding 8 ft"
    ],
    "correctIndex": 0,
    "takeaway": "EMT must be securely fastened within 3 ft of every outlet box, junction box, cabinet, or fitting, and supported at intervals not exceeding 10 ft (5 ft exception only where framing prevents 3 ft).",
    "examTrap": "Do not confuse EMT (3 ft / 10 ft) with PVC Schedule 40 (3 ft from box, then 3 ft for 1/2\"–1\", 5 ft for 1-1/4\"–2\") or MC cable (12 in. from box, 6 ft intervals).",
    "walkthrough": [
      "Rule lookup: NEC 2023 358.30(A) mandates EMT be securely fastened in place at least every 10 ft and within 3 ft of each outlet box, junction box, device box, cabinet, or conduit body.",
      "Exception check: 358.30(A) Exception 1 allows extending the box-termination support up to 5 ft ONLY where structural members do not readily permit fastening within 3 ft.",
      "Horizontal framing exception: Unbroken horizontal lengths through framing members (358.30(B)) are considered supported at <=10 ft, but open trapeze racks require hangers at <=10 ft.",
      "Field takeaway: Lay out trapeze hangers on 8-ft or 10-ft centers with a hanger within 3 ft of every panel, j-box, and coupling transition so the rack stays laser-straight."
    ]
  },
  {
    "id": "nec-23",
    "topic": "Wiring Methods & Support",
    "section": "300.4(A)(1)",
    "citation": "NEC 2023 · 300.4(A)(1)",
    "prompt": "While boring 2×4 wood wall studs on a residential rough-in in Ocala for #12/2 NM-B homerun cables, your apprentice drills a 7/8-in. hole whose nearest edge is only 3/4 in. from the front face of the stud. Under NEC 2023 300.4(A)(1), what minimum edge setback is required without a nail plate, and what steel plate thickness protects this hole?",
    "options": [
      "1-1/4 in. minimum setback, or a steel nail plate at least 1/16 in. thick",
      "1-1/2 in. minimum setback, or a steel nail plate at least 1/16 in. thick",
      "1-1/4 in. minimum setback, or a steel nail plate at least 1/8 in. thick",
      "1 in. minimum setback, or a steel nail plate at least 1/16 in. thick"
    ],
    "correctIndex": 0,
    "takeaway": "Bored holes in wood framing must keep the nearest edge at least 1-1/4 in. from the face of the stud, or be protected by a steel plate or bushing at least 1/16 in. thick.",
    "examTrap": "A standard 2×4 is only 3.5 in. deep — centered perfectly, a 7/8-in. hole leaves 1-5/16 in. on each side, so drifting off-center by just 1/8 in. requires a 1/16-in. steel nail plate!",
    "walkthrough": [
      "Rule lookup: NEC 2023 300.4(A)(1) requires bored holes in wood framing to be positioned so the edge of the hole is not less than 1-1/4 in. from the nearest edge of the wood member.",
      "Check actual setback: 3/4 in. (0.75 in.) is less than 1-1/4 in. (1.25 in.), so physical nail-plate protection is mandatory.",
      "Plate thickness: Where the 1-1/4 in. distance cannot be maintained, install a steel plate or bushing at least 1/16 in. (1.6 mm) thick covering the area of the wiring.",
      "Field takeaway: On Florida furring strips (1×2 over CBS block), you never have 1-1/4 in. of depth — keep a bucket of 1/16-in. steel nail plates on every truck for framing walks."
    ]
  },
  {
    "id": "nec-24",
    "topic": "Wiring Methods & Support",
    "section": "300.5",
    "citation": "NEC 2023 · Table 300.5",
    "prompt": "You are trenching a 120V, 20A GFCI-protected branch circuit in 3/4-in. Schedule 40 PVC conduit across a residential backyard lawn (no vehicular traffic) in Winter Garden to feed a pergola outlet, plus a separate 240V 60A feeder in 1-1/4-in. Schedule 40 PVC in the same trench. What are the minimum cover depths per Table 300.5?",
    "options": [
      "12 in. for the 120V 20A GFCI circuit and 18 in. for the 240V 60A PVC feeder",
      "18 in. for the 120V 20A GFCI circuit and 24 in. for the 240V 60A PVC feeder",
      "6 in. for the 120V 20A GFCI circuit and 18 in. for the 240V 60A PVC feeder",
      "12 in. for the 120V 20A GFCI circuit and 24 in. for the 240V 60A PVC feeder"
    ],
    "correctIndex": 0,
    "takeaway": "Under Table 300.5, a residential 120V <=20A GFCI-protected circuit needs only 12 in. cover (Column 4), while a 240V 60A feeder in Schedule 40 PVC requires 18 in. cover (Column 3).",
    "examTrap": "Cover is measured from finished grade to the TOP of the conduit (not trench bottom!), and the 12-in. Column 4 shortcut applies ONLY to residential 120V, <=20A, GFCI-protected circuits.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Table 300.5 lists minimum cover from finished grade to the top of the raceway/cable.",
      "Circuit 1 (120V, 20A GFCI): Column 4 allows 12 in. minimum cover for residential branch circuits rated 120V or less with GFCI protection and <=20A OCPD.",
      "Circuit 2 (240V, 60A in Sch 40 PVC): Column 3 (nonmetallic raceways listed for direct burial without concrete encasement) requires 18 in. minimum cover under a lawn.",
      "Field takeaway: Dig the shared trench at least 20–21 in. deep so the top of the 1-1/4-in. PVC sits cleanly below 18 in. after backfill and passes Florida trench inspection first try."
    ]
  },
  {
    "id": "nec-25",
    "topic": "Motors & HVAC",
    "section": "440.14",
    "citation": "NEC 2023 · 440.14 & Art. 100",
    "prompt": "On a Florida residential new-build, a 3.5-ton 240V outdoor condenser sits on a pad on the east side of the house. Your apprentice mounts the 60A non-fused pullout disconnect 12 ft away around the rear corner of the house so it isn't visible from the front yard. Why does this fail NEC 2023 440.14?",
    "options": [
      "The disconnect must be within sight (visible and <=50 ft) and readily accessible from the condenser",
      "The disconnect must be mounted directly on the condenser cabinet frame within 3 ft of the whip",
      "A fused disconnect is mandatory on all outdoor residential HVAC condensers over 3 tons",
      "The disconnect must be located within 25 ft of the unit and at least 5 ft above finished grade"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 440.14 requires the HVAC disconnecting means to be within sight from (visible AND not more than 50 ft per Art. 100) and readily accessible from the air-conditioning equipment.",
    "examTrap": "Even if the disconnect is only 12 ft away, putting it around a corner breaks line-of-sight — Article 100 defines 'In Sight From' as BOTH visible AND not more than 50 ft distant.",
    "walkthrough": [
      "Rule lookup: NEC 2023 440.14 mandates the disconnecting means be located within sight from and readily accessible from the air-conditioning or refrigerating equipment.",
      "Definition check: Article 100 defines 'In Sight From (Within Sight From)' as visible and not more than 50 ft (15 m) distant from the specified equipment.",
      "Violation: Mounting the disconnect around a building corner makes it NOT visible from the condenser — failing the 'in sight from' requirement even at 12 ft.",
      "Field takeaway: Mount the pullout disconnect on the wall right beside the condenser (never behind the unit where 110.26 working clearance is blocked, and never on removable service access panels)."
    ]
  },
  {
    "id": "nec-26",
    "topic": "Motors & HVAC",
    "section": "440.22",
    "citation": "NEC 2023 · 440.22(A)",
    "prompt": "On a commercial rooftop condensing unit in Tampa where the nameplate MOCP is missing, the 240V single-phase hermetic compressor has an RLA of 24A and the condenser fan motor has an FLA of 2.0A. Using NEC 2023 440.22(A) (standard 175% rule, assuming the compressor starts normally), what is the maximum standard inverse-time breaker rating?",
    "options": [
      "45 A breaker (rounding up from 44.0 A per 240.4(B))",
      "50 A breaker (using 225% × RLA for standard starting)",
      "35 A breaker (using 125% × RLA + 100% × fan FLA)",
      "40 A breaker (175% × 24 A + 2.0 A = 44.0 A, no round-up)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 440.22(A) sets the standard maximum OCPD at 175% of compressor RLA plus other loads — you NEVER round up above 175% (drop down to 40A here); 225% is allowed only if the 175% device cannot start the compressor.",
    "examTrap": "Unlike general motor rules in 430.52, NEC 440.22(A) explicitly forbids rounding up to the next standard breaker size above 175% (44.0A must go DOWN to 40A, not up to 45A).",
    "walkthrough": [
      "Rule lookup: NEC 2023 440.22(A) limits the branch-circuit short-circuit and ground-fault protective device to 175% of the compressor rated-load current (RLA) plus other loads on the circuit.",
      "Calculation: (24 A × 1.75) + 2.0 A = 42.0 A + 2.0 A = 44.0 A maximum permitted rating under the standard 175% rule.",
      "Standard breaker selection: 440.22(A) does NOT permit rounding up above 175%; select the next standard size DOWN from Table 240.6(A), which is 40 A (225% applies only if 40A trips on start).",
      "Field takeaway: Always read the HVAC nameplate MOCP first per 110.3(B) — when sizing by code, remember 440.22(A) rounds DOWN at 175% and 225%."
    ]
  },
  {
    "id": "nec-27",
    "topic": "Motors & HVAC",
    "section": "440.32",
    "citation": "NEC 2023 · 440.32 & Table 310.16",
    "prompt": "You are pulling 75°C THWN-2 copper conductors in 3/4-in. EMT from a 200A panel to a 240V single-phase 4-ton residential condenser with a hermetic compressor RLA of 28A, a condenser fan FLA of 2.5A, and a nameplate MOCP of 50A. What minimum copper conductor ampacity and AWG size are required per NEC 2023 440.32?",
    "options": [
      "30.5 A minimum — #10 AWG THWN-2 copper (35 A @ 75°C)",
      "37.5 A minimum — #8 AWG THWN-2 copper (50 A @ 75°C)",
      "38.1 A minimum — #8 AWG THWN-2 copper (50 A @ 75°C)",
      "50.0 A minimum — #6 AWG THWN-2 copper (65 A @ 75°C)"
    ],
    "correctIndex": 1,
    "takeaway": "Per 440.32/440.33, size HVAC branch-circuit conductors at 125% of the compressor RLA plus 100% of the fan FLA (1.25 × 28 + 2.5 = 37.5A), requiring #8 AWG Cu (50A at 75°C).",
    "examTrap": "Do NOT size HVAC wire to the 50A MOCP breaker (#6 Cu is not needed when #8 Cu @ 50A meets 37.5A MCA), and do NOT apply 125% to the fan motor too (that gives 38.1A).",
    "walkthrough": [
      "Rule lookup: NEC 2023 440.32 and 440.33 require branch-circuit conductors for a compressor plus fan motor to have an ampacity >= 125% of compressor RLA + 100% of fan FLA.",
      "Calculation: (28 A × 1.25) + 2.5 A = 35.0 A + 2.5 A = 37.5 A minimum circuit ampacity (MCA).",
      "Conductor selection: From Table 310.16 (75°C column), #10 Cu is only 35A (too small), so upsize to #8 AWG copper (50A at 75°C), which easily satisfies 37.5A.",
      "Field takeaway: Under 240.4(G), HVAC wire is sized to MCA while the breaker is sized up to MOCP — #8 Cu on a 50A condenser breaker is 100% code-compliant because the compressor has internal overload protection."
    ]
  },
  {
    "id": "nec-28",
    "topic": "Commercial & Lighting",
    "section": "404.2(C)",
    "citation": "NEC 2023 · 404.2(C)",
    "prompt": "On a commercial office TI in Orlando, you wire a 277V lighting switch box fed via a 1/2-in. EMT conduit drop from a junction box above an accessible acoustic drop ceiling, pulling only a hot and switch leg to a standard toggle switch. Does NEC 2023 404.2(C) require pulling a neutral conductor into this switch box now?",
    "options": [
      "Yes — every switch box must contain a capped neutral regardless of raceway type",
      "Yes — 277V commercial lighting circuits are excluded from all 404.2(C) exceptions",
      "No — commercial offices are completely exempt from 404.2(C) neutral rules",
      "No — 404.2(C)(1) exempts raceways with capacity to pull a neutral later"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 404.2(C) requires a grounded (neutral) conductor at most lighting switch locations for future smart controls, EXCEPT where the wiring enters in a raceway with sufficient cross-sectional area to add a neutral later.",
    "examTrap": "With NM-B or MC cable in closed drywall walls, you MUST pull a neutral (3-wire cable) to the switch box; EMT/conduit drops with spare fill capacity qualify for the 404.2(C)(1) exception.",
    "walkthrough": [
      "Rule lookup: NEC 2023 404.2(C) requires a grounded (neutral) circuit conductor at switch locations controlling lighting loads supplied by a grounded general-purpose branch circuit.",
      "Check Exception 1: 404.2(C)(1) exempts the switch location where conductors enter the box through a raceway with sufficient cross-sectional area to permit extending a neutral later.",
      "Verify scenario: A 1/2-in. EMT drop with two #12 THHN conductors from an accessible ceiling j-box has ample spare fill to pull a neutral if an occupancy sensor is added.",
      "Field takeaway: In residential NM-B rough-ins, skip old dead-end 2-wire switch loops — bring power to the switch box first or run 14/3 so every switch box has a real neutral."
    ]
  },
  {
    "id": "nec-29",
    "topic": "Commercial & Lighting",
    "section": "410.16(C)",
    "citation": "NEC 2023 · 410.16(C)",
    "prompt": "On a residential master walk-in closet in Lakeland, the builder installs a 16-in.-deep wire shelf along the left wall and asks you to mount a surface-mounted, completely enclosed LED wafer luminaire on the ceiling near the shelf edge. What is the minimum horizontal clearance from the storage space required by NEC 2023 410.16(C)?",
    "options": [
      "12 in. minimum horizontal clearance from the storage space boundary",
      "6 in. minimum horizontal clearance from the storage space boundary",
      "18 in. minimum horizontal clearance from the storage space boundary",
      "0 in. clearance — surface-mounted LED luminaires may sit inside storage"
    ],
    "correctIndex": 1,
    "takeaway": "Surface-mounted or recessed completely enclosed LED luminaires require at least 6 in. clearance from clothes closet storage space (12 in. is required for surface-mounted incandescent or open-lamp LEDs).",
    "examTrap": "Do NOT confuse surface-mounted enclosed LED (6 in.) with surface-mounted incandescent (12 in.) — and remember closet storage space extends 12 in. from the wall OR the shelf width (16 in. here), whichever is greater!",
    "walkthrough": [
      "Rule lookup: NEC 2023 410.16(C)(1)–(5) sets minimum clearances between clothes closet luminaires and the defined storage space.",
      "Storage space boundary: Per 410.16(A), above the closet rod the storage space extends horizontally the width of the shelf (16 in. here, since 16 in. > 12 in. minimum) all the way to the ceiling.",
      "Luminaire clearance: Under 410.16(C)(3) & (5), surface-mounted or recessed luminaires with completely enclosed LED light sources require at least 6 in. clearance (only listed 'closet-storage-space' LEDs may go inside).",
      "Field takeaway: On small reach-in closets, center a listed enclosed LED wafer at least 18–22 in. off the back wall (12–16 in. shelf + 6 in. clearance) so you never fail final inspection."
    ]
  },
  {
    "id": "nec-30",
    "topic": "Commercial & Lighting",
    "section": "408.4(A)",
    "citation": "NEC 2023 · 408.4(A)",
    "prompt": "Before final inspection on a 40-circuit commercial retail build-out in Sarasota, you review the panelboard directory on a 208Y/120V panel. Your helper wrote 'Lights', 'Plugs', 'Misc Back', and 'Spare' for several active breakers, and left the directory card handwritten in pencil. Which NEC 2023 408.4(A) requirement is violated?",
    "options": [
      "Circuit directories must be typewritten only — handwritten directories are prohibited",
      "Every circuit must be legibly and specifically identified as to its clear, evident purpose",
      "Panel directories must list the wire AWG size and conduit trade size for each breaker",
      "Unused spaces and spare breakers are prohibited from being labeled on the directory"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 408.4(A) requires every circuit and circuit modification to be legibly identified as to its clear, evident, and specific purpose or use, with enough detail to distinguish each circuit from all others.",
    "examTrap": "Handwriting is allowed if legible and durable (not fading pencil!), and spares SHOULD be labeled 'Spare' — the real violation is vague labels like 'Lights', 'Plugs', or 'Misc Back' that depend on transient occupancy.",
    "walkthrough": [
      "Rule lookup: NEC 2023 408.4(A) mandates every circuit and circuit modification be legibly identified as to its clear, evident, and specific purpose or use on a directory on the face or inside of the panel door.",
      "Specificity test: Generic labels like 'Lights', 'Plugs', or 'Misc Back' fail because they do not distinguish which specific area or load each breaker controls.",
      "Spares & durability: Unused spares must be clearly marked as spare/space, and identification must be durable enough to remain legible (not erasable pencil).",
      "Field takeaway: Print a clean, laminated typed directory listing exact room/load names ('NW Sales Floor Receptacles', 'Breakroom Fridge') — Florida inspectors love clean panel schedules and it speeds up service calls."
    ]
  },
  {
    "id": "nec-31",
    "topic": "GFCI & AFCI",
    "section": "210.8(A)(7)",
    "citation": "NEC 2023 · 210.8(A)(7)",
    "prompt": "In a custom Florida home's bonus room wet bar (outside the kitchen), a 120V 20A duplex receptacle is mounted 4.5 ft horizontally along the wall from the wet bar sink, and a second receptacle sits inside a closed cabinet 2 ft beneath the sink bowl. Under NEC 2023 210.8(A)(7), which receptacles require GFCI protection?",
    "options": [
      "Only the wall receptacle 4.5 ft away — receptacles inside closed cabinets are exempt",
      "Only the under-sink receptacle — wall receptacles beyond 3 ft of a wet bar are exempt",
      "Neither receptacle — 210.8(A)(7) applies only to kitchen and bathroom vanity sinks",
      "Both receptacles — both lie within 6 ft of the top inside edge of the sink bowl"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 210.8(A)(7) requires GFCI for all 125V–250V receptacles within 6 ft of the top inside edge of ANY dwelling sink bowl — including wet bars, laundry tubs, and under-sink cabinets (open cabinet doors don't block cord paths).",
    "examTrap": "A cabinet door does NOT count as a permanent wall/barrier when measuring the 6-ft shortest cord path per 210.8 — under-sink disposal/ice-maker outlets within 6 ft of the rim MUST be GFCI protected.",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.8(A)(7) requires GFCI protection for all 125V–250V receptacles located within 6 ft from the top inside edge of the bowl of any sink.",
      "Measurement rule: Per 210.8, measure the shortest path a cord of an appliance connected to the receptacle would follow without piercing a floor, wall, ceiling, or fixed barrier — cabinet doors are NOT fixed barriers.",
      "Check both outlets: The wall outlet (4.5 ft <= 6 ft) and the under-sink cabinet outlet (~2.5–3 ft around the door edge <= 6 ft) both fall inside the 6-ft zone.",
      "Field takeaway: Protect wet-bar and under-sink circuits with a GFCI breaker (or upstream readily accessible GFCI receptacle) so the reset button isn't buried behind cleaning bottles."
    ]
  },
  {
    "id": "nec-32",
    "topic": "GFCI & AFCI",
    "section": "210.8(B)(2)",
    "citation": "NEC 2023 · 210.8(B)(2)",
    "prompt": "On a commercial restaurant TI in Orlando, you are wiring a 208V 3-phase 50A twist-lock receptacle for a commercial convection oven, a 208V single-phase 30A receptacle for a prep cooler, and a 120V 20A receptacle 10 ft from the hand sink inside the commercial kitchen. Which receptacles require GFCI under NEC 2023 210.8(B)(2)?",
    "options": [
      "Only the 120V 20A receptacle — 208V and 3-phase commercial receptacles are exempt",
      "Only the 120V 20A and 208V single-phase 30A receptacles — 3-phase loads are exempt",
      "Only receptacles located within 6 ft of the commercial kitchen prep or wash sinks",
      "All three receptacles — 210.8(B) covers <=50A 1-phase and <=100A 3-phase up to 150V to ground"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 2023 210.8(B) covers non-dwelling receptacles rated 125V–250V single-phase <=50A AND 3-phase <=100A (150V or less to ground, including 208Y/120V) anywhere inside a commercial kitchen.",
    "examTrap": "A 208Y/120V 3-phase system is only 120V to ground (<=150V to ground!), so its 3-phase receptacles up to 100A inside a commercial kitchen MUST have 3-pole GFCI protection.",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.8(B) applies to non-dwelling receptacles rated <=150V to ground, <=50A single-phase OR <=100A three-phase.",
      "Voltage-to-ground check: On a 208Y/120V wye system, each phase is 120V to ground (<=150V), so both the 208V 1-phase 30A and 208V 3-phase 50A receptacles are covered.",
      "Location check: 210.8(B)(2) covers ALL such receptacles in a commercial kitchen (permanent food-prep/cooking area), regardless of distance to a sink.",
      "Field takeaway: Price 2-pole and 3-pole GFCI breakers into every Florida restaurant and commercial kitchen bid — a single 3-pole 50A GFCI breaker costs $350–$600 and kills margin if missed."
    ]
  },
  {
    "id": "nec-33",
    "topic": "GFCI & AFCI",
    "section": "210.8(E)",
    "citation": "NEC 2023 · 210.8(E)",
    "prompt": "On an elevated coastal home in St. Petersburg with a 3.5-ft vented under-house crawl space, you install a keyless LED luminaire with a pull chain, a 120V 20A HVAC service receptacle, and a hardwired condensate pump inside the crawl space. Under NEC 2023 210.8(E) and 210.8(A)(4), which item requires GFCI protection?",
    "options": [
      "Both the 120V 20A crawl-space receptacle AND the 120V crawl-space lighting outlet",
      "Only the 120V 20A crawl-space receptacle — lighting outlets are exempt from GFCI",
      "Only the hardwired condensate pump — lighting and service outlets are exempt",
      "Neither lighting nor receptacles — crawl spaces over 3 ft tall are dry locations"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 210.8(E) explicitly requires GFCI protection for ALL 120V lighting outlets installed in crawl spaces (not just receptacles under 210.8(A)(4)) because techs work on damp earth near exposed metal.",
    "examTrap": "Crawl-space lighting is one of the very few places in the NEC where a 120V LIGHTING outlet (not a receptacle!) requires Class A GFCI protection per 210.8(E).",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.8(A)(4) requires GFCI protection for all 125V–250V receptacles in crawl spaces at or below grade level.",
      "Lighting rule: NEC 2023 210.8(E) specifically mandates GFCI protection for lighting outlets not exceeding 120 volts installed in crawl spaces.",
      "Determination: Both the 120V 20A HVAC service receptacle and the 120V crawl-space luminaire require Class A GFCI protection.",
      "Field takeaway: Feed the crawl-space light and service receptacle off the LOAD side of a readily accessible GFCI receptacle mounted right outside the crawl-space access hatch."
    ]
  },
  {
    "id": "nec-34",
    "topic": "GFCI & AFCI",
    "section": "210.12(E)",
    "citation": "NEC 2023 · 210.12(E)",
    "prompt": "During a kitchen/dining remodel in an older 1995 Florida home with a non-AFCI 150A panel, you extend an existing 120V 15A dining room branch circuit by 14 ft using #14/2 NM-B cable to add two new wall receptacles. What does NEC 2023 210.12(E) require for this modified branch circuit?",
    "options": [
      "No AFCI required — existing branch circuits in pre-2002 homes are grandfathered",
      "AFCI protection is required because the branch circuit extension exceeds 6 ft",
      "AFCI protection is required only if the panelboard itself is also being replaced",
      "GFCI protection only — AFCI applies strictly to newly pulled homerun circuits"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 210.12(E), extending or modifying a dwelling branch circuit in an AFCI-required area by MORE than 6 ft (or adding any outlet/device) requires bringing that circuit up to AFCI protection.",
    "examTrap": "The 6-ft Exception in 210.12(E) applies ONLY when the extension is <=6 ft AND includes NO additional outlets or devices (for example, relocating a panelboard 4 ft away).",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.12(E) states that where branch-circuit wiring for any area specified in 210.12(B) is modified, replaced, or extended, the branch circuit must be AFCI protected.",
      "Check Exception: The Exception waives AFCI ONLY where the extension of existing conductors is not more than 6 ft AND does not include any additional outlets or devices.",
      "Verify scenario: Extending 14 ft AND adding two new receptacles fails both conditions of the Exception, so AFCI protection is mandatory.",
      "Field takeaway: Install a listed combination AFCI breaker at the panel, or an Outlet Branch-Circuit (OBC) AFCI receptacle at the first outlet on the circuit if the old panel lacks compatible AFCI breakers."
    ]
  },
  {
    "id": "nec-35",
    "topic": "GFCI & AFCI",
    "section": "210.8",
    "citation": "NEC 2023 · 210.8 & Art. 100",
    "prompt": "On a Florida single-family rough-in, an electrician installs a 120V 20A GFCI duplex receptacle on the 9-ft garage ceiling to feed the garage door opener, and wires the garage wall receptacles off its LOAD terminals. Why will the county inspector red-tag this installation under NEC 2023 210.8?",
    "options": [
      "A 20A GFCI receptacle cannot feed downstream wall outlets from its LOAD terminals",
      "Garage door opener receptacles are exempt from GFCI and cannot share wall circuits",
      "The GFCI device is not readily accessible because reaching it requires a ladder",
      "Ceiling-mounted receptacles in garages must be twist-lock locking-type devices"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 210.8 requires every ground-fault circuit-interrupter to be installed in a READILY ACCESSIBLE location — a GFCI mounted 9 ft up on a ceiling requires a ladder and violates Article 100.",
    "examTrap": "A standard (non-GFCI) duplex receptacle on the ceiling IS legal when protected by a readily accessible wall-mounted GFCI or a GFCI breaker at the panel — it's putting the GFCI TEST/RESET button on the ceiling that fails!",
    "walkthrough": [
      "Rule lookup: The parent text of NEC 2023 210.8 explicitly mandates: 'The ground-fault circuit-interrupter shall be installed in a readily accessible location.'",
      "Definition check: Article 100 defines 'Readily Accessible' as capable of being reached quickly without climbing over obstacles or resorting to portable ladders.",
      "Violation: Mounting the GFCI receptacle on a 9-ft ceiling requires a portable ladder to test or reset it, failing 210.8.",
      "Field takeaway: Put the GFCI at a wall receptacle (48 in. AFF) or use a GFCI breaker in the panel, and feed the ceiling opener outlet from its LOAD side — also keep garage wall outlets on their dedicated 20A circuit per 210.11(C)(4)."
    ]
  },
  {
    "id": "nec-36",
    "topic": "Grounding & Bonding",
    "section": "250.4(A)(5)",
    "citation": "NEC 2023 · 250.4(A)(5)",
    "prompt": "At a Florida pool equipment pad, a 120V 20A pump motor experiences a dead short from hot to its metal frame. Suppose the installer omitted the wire EGC and relied solely on a 25-ohm driven ground rod at the pad (with the utility transformer neutral also at 5 ohms to earth). Approximately how much fault current flows, and what happens to the 20A breaker?",
    "options": [
      "4.0 A flows through earth — far too low to trip the 20A breaker, leaving the frame energized at ~100V",
      "24.0 A flows through earth — enough to trip the 20A thermal breaker in under 2 seconds",
      "120.0 A flows through earth — trips the 20A magnetic instantaneous element immediately",
      "0.0 A flows through earth — soil is a complete insulator with infinite electrical resistance"
    ],
    "correctIndex": 0,
    "takeaway": "Ohm's Law proves NEC 250.4(A)(5): 120V / (25Ω + 5Ω) = 4.0A — earth is NEVER an effective ground-fault current path, leaving the metal motor frame fatally energized indefinitely!",
    "examTrap": "Never confuse earthing (grounding to dirt for lightning/surge voltage stabilization) with bonding (low-impedance metallic return via EGC + MBJ back to the source to trip the breaker).",
    "walkthrough": [
      "Rule lookup: NEC 2023 250.4(A)(5) states plainly: 'The earth shall not be considered as an effective ground-fault current path.'",
      "Ohm's Law math: Total series earth resistance = 25 Ω (pad rod) + 5 Ω (utility ground) = 30 Ω. Fault current I = V / R = 120 V / 30 Ω = 4.0 A.",
      "Breaker response: 4.0 A is only 20% of the 20 A breaker rating — the breaker will NEVER trip, and the motor frame sits at 4.0 A × 25 Ω = 100 V to remote earth!",
      "Field takeaway: Only a continuous metallic EGC bonded to the service neutral via the MBJ provides the <1-ohm fault path needed to drive hundreds of amps and clear the breaker in milliseconds."
    ]
  },
  {
    "id": "nec-37",
    "topic": "Grounding & Bonding",
    "section": "250.52(A)(3)",
    "citation": "NEC 2023 · 250.52(A)(3)",
    "prompt": "Before the slab pour on a new residential home in Clermont, Florida, you inspect the footing Ufer (concrete-encased electrode) stub-up near the exterior meter location. To qualify as a compliant NEC 2023 250.52(A)(3) concrete-encased electrode, what minimum dimensions and encasement are required?",
    "options": [
      "At least 10 ft of #3 rebar (3/8 in.) or #6 bare copper encased by 1 in. of concrete",
      "At least 20 ft of #4 rebar (1/2 in.) or #4 bare copper encased by 2 in. of concrete",
      "At least 20 ft of #5 rebar (5/8 in.) or #2 bare copper encased by 3 in. of concrete",
      "At least 16 ft of #4 rebar (1/2 in.) or #4 insulated copper encased by 2 in. of concrete"
    ],
    "correctIndex": 1,
    "takeaway": "A concrete-encased (Ufer) electrode requires at least 20 ft of bare/zinc-coated steel rebar >=1/2 in. (#4) OR at least 20 ft of bare copper >=#4 AWG, encased by at least 2 in. of concrete in direct contact with earth.",
    "examTrap": "Do NOT use insulated copper inside the footing (it must be BARE copper so concrete contacts the metal), and do NOT let the plumber or builder cover the Ufer clamp inside poured concrete without a listed direct-burial/encased clamp.",
    "walkthrough": [
      "Rule lookup: NEC 2023 250.52(A)(3) defines a concrete-encased electrode (Ufer) installed in a footing or foundation in direct contact with the earth.",
      "Material spec: Must be at least 20 ft of one or more bare or zinc-galvanized/electrically conductive coated steel reinforcing bars >=1/2 in. (#4 rebar), OR at least 20 ft of bare copper >=#4 AWG.",
      "Encasement spec: Must be encased by at least 2 in. of concrete, located horizontally near the bottom or vertically within the footing in direct earth contact (no vapor barrier under the footing).",
      "Field takeaway: In Florida sandy soil, a Ufer electrode beats driven ground rods by 5× in surge impedance — always schedule the Ufer inspection BEFORE the concrete truck pours."
    ]
  },
  {
    "id": "nec-38",
    "topic": "Grounding & Bonding",
    "section": "250.50",
    "citation": "NEC 2023 · 250.50",
    "prompt": "On a new commercial warehouse in Lakeland, the site has a concrete-encased footing rebar electrode (250.52(A)(3)), an incoming 2-in. underground metal water pipe with 25 ft of earth contact (250.52(A)(1)), and grounded structural building steel (250.52(A)(2)). Your foreman asks if driving two 8-ft ground rods lets you skip bonding the water pipe and steel. What does NEC 2023 250.50 mandate?",
    "options": [
      "Yes — two 8-ft driven ground rods satisfy 250.50 without bonding other electrodes",
      "Bond only the water pipe and driven rods; structural steel bonding is optional",
      "All present 250.52(A)(1)–(7) electrodes MUST be bonded together into one GES",
      "Bond only the concrete-encased electrode because it has the lowest earth resistance"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 250.50 requires ALL grounding electrodes described in 250.52(A)(1) through (A)(7) that are present at a building to be bonded together to form a single grounding electrode system (GES).",
    "examTrap": "You cannot cherry-pick electrodes! Driving ground rods does NOT excuse you from bonding an existing underground metal water pipe, Ufer, or building steel — unbonded electrodes create deadly step/touch voltage differences during lightning strikes.",
    "walkthrough": [
      "Rule lookup: NEC 2023 250.50 states: 'All grounding electrodes as described in 250.52(A)(1) through (A)(7) that are present at each building or structure served shall be bonded together to form the grounding electrode system.'",
      "Identify present electrodes: Underground metal water pipe (250.52(A)(1)), metal in-ground support structure/steel (250.52(A)(2)), and concrete-encased electrode (250.52(A)(3)) are all present.",
      "Exception note: Only in EXISTING buildings where rebar is already buried in poured concrete are you excused from jackhammering to reach a Ufer.",
      "Field takeaway: Bonding all present electrodes puts the entire building's earth references at the same equipotential plane during a Florida lightning strike, protecting both people and electronics."
    ]
  },
  {
    "id": "nec-39",
    "topic": "Grounding & Bonding",
    "section": "250.104(A)(1)",
    "citation": "NEC 2023 · 250.104(A)(1) & Table 250.102(C)(1)",
    "prompt": "On a 200A residential service in Tampa fed with 2/0 AWG copper service-entrance conductors, the house has an incoming plastic PEX water main from the street, but all interior plumbing manifolds and hot/cold risers are copper tubing. What does NEC 2023 250.104(A)(1) require for the interior metal water piping?",
    "options": [
      "Bond interior copper water piping to the service with a #4 AWG copper bonding jumper",
      "No bonding required because the incoming street water main is nonmetallic PEX",
      "Bond interior copper water piping with a #8 AWG copper jumper from the nearest outlet",
      "Drive a separate 8-ft ground rod at the water heater to earth the copper plumbing"
    ],
    "correctIndex": 0,
    "takeaway": "Even when the underground main is PEX/PVC (not a grounding electrode), interior metal water piping MUST be bonded to the service per 250.104(A)(1) using Table 250.102(C)(1) — #4 AWG Cu for 2/0 Cu service conductors.",
    "examTrap": "Do NOT drive a separate ground rod to 'ground' plumbing (earth doesn't clear faults!) and do NOT skip bonding just because the underground water main is plastic.",
    "walkthrough": [
      "Rule lookup: NEC 2023 250.104(A)(1) requires any interior metal water piping system(s) installed in or attached to a building to be bonded to the service equipment enclosure, grounded conductor, or GES.",
      "Size the jumper: Per 250.104(A)(1), size the bonding jumper from Table 250.102(C)(1) based on the largest ungrounded service-entrance conductor (2/0 AWG copper).",
      "Table lookup: In Table 250.102(C)(1), the row for '2/0 or 3/0' copper specifies a minimum #4 AWG copper bonding jumper (plus jumper across dielectric unions/water heater if non-continuous).",
      "Field takeaway: Bonding interior copper plumbing to the service guarantees that if a live wire ever touches a copper pipe, fault current returns directly to the service neutral and trips the breaker instantly."
    ]
  },
  {
    "id": "nec-40",
    "topic": "Grounding & Bonding",
    "section": "250.104(B)",
    "citation": "NEC 2023 · 250.104(B)",
    "prompt": "In a Florida home with a 120V 15A gas-fired tankless water heater and a 120V 20A gas-range ignition outlet, black iron gas piping enters the house and supplies both appliances (no CSST present). How is the black iron gas piping permitted to be bonded under NEC 2023 250.104(B)?",
    "options": [
      "Must be bonded directly to the exterior ground rod with a #4 AWG bare copper wire",
      "The EGC of the branch circuit likely to energize the piping is permitted to bond it",
      "Must be bonded back to the main service panel with a dedicated #6 AWG copper jumper",
      "Metal gas piping is prohibited from being bonded to any electrical grounding system"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 250.104(B), other metal piping (such as black iron gas pipe) likely to become energized is permitted to be bonded by the EGC of the circuit likely to energize it (note: yellow CSST manufacturers/FL FBC require #6 Cu direct bonding).",
    "examTrap": "Watch the distinction: black iron gas pipe is bonded by the appliance EGC per 250.104(B), whereas corrugated stainless steel tubing (CSST) typically requires a dedicated #6 Cu bonding jumper per manufacturer listing (110.3(B)) and FL Fuel Gas Code.",
    "walkthrough": [
      "Rule lookup: NEC 2023 250.104(B) covers metal piping systems (including gas piping) installed in or attached to a building that are likely to become energized.",
      "Sizing & method: 250.104(B) explicitly permits the equipment grounding conductor for the circuit that is likely to energize the piping to serve as the bonding means (sized per Table 250.122).",
      "CSST note: Yellow-jacketed CSST has a thin wall vulnerable to lightning arcing, so Florida Fuel Gas Code and CSST listings (110.3(B)) mandate a dedicated #6 Cu bond at the manifold — not applicable to standard black iron here.",
      "Field takeaway: Never use underground metal gas piping as a grounding electrode (250.52(B)(1) strictly forbids it!), but always verify black iron is bonded via the appliance EGC and CSST has its #6 Cu manifold bond."
    ]
  },
  {
    "id": "nec-41",
    "topic": "Grounding & Bonding",
    "section": "Table 250.66",
    "citation": "NEC 2023 · Table 250.66",
    "prompt": "You are installing a 400A 120/240V service for a custom Florida home using two parallel sets of 3/0 AWG THWN-2 copper service-entrance conductors (each 3/0 Cu = 167.8 kcmil) in dual 2-in. PVC risers. The service connects to an incoming underground metal water pipe electrode (250.52(A)(1)). What minimum copper GEC size does Table 250.66 require?",
    "options": [
      "#4 AWG copper (sized for a single 3/0 AWG copper conductor)",
      "#2 AWG copper (sized for 335.6 kcmil total parallel copper)",
      "#1/0 AWG copper (sized for 400 A residential service rating)",
      "#6 AWG copper (maximum GEC size required for any service)"
    ],
    "correctIndex": 1,
    "takeaway": "For parallel service-entrance conductors, add the circular-mil area of all parallel ungrounded conductors per phase (2 × 167.8 = 335.6 kcmil Cu); Table 250.66 ('Over 3/0 through 350 kcmil') requires #2 AWG copper.",
    "examTrap": "Sizing off a single 3/0 Cu conductor (#4 Cu) is a classic parallel-service failure — Table 250.66 Note 1 requires summing the total equivalent circular-mil area per phase.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Table 250.66 Note 1 requires sizing the GEC from the sum of the cross-sectional areas of the largest parallel ungrounded service-entrance conductors per phase.",
      "Area calculation: One 3/0 AWG copper conductor = 167.8 kcmil (Ch. 9 Table 8). Two parallel sets = 2 × 167.8 kcmil = 335.6 kcmil copper.",
      "Table lookup: In Table 250.66, 335.6 kcmil falls in the row 'Over 3/0 through 350 kcmil' copper, which requires a minimum #2 AWG copper GEC (water pipe is NOT capped like rods or Ufers).",
      "Field takeaway: Pull #2 Cu to the underground metal water pipe, and tap #6 Cu to the driven rods / #4 Cu to the Ufer if those are sole connections."
    ]
  },
  {
    "id": "nec-42",
    "topic": "Grounding & Bonding",
    "section": "250.122(B)",
    "citation": "NEC 2023 · 250.122(B) & Table 250.122",
    "prompt": "You are pulling a 60A 240V feeder 220 ft in Schedule 40 PVC to a detached barn in Ocala. Standard minimum 75°C copper for 60A is #6 AWG (26,240 cmil) with a #10 Cu EGC (10,380 cmil), but you upsize the ungrounded conductors to #3 AWG Cu (52,620 cmil) for voltage drop. Per NEC 2023 250.122(B), what minimum copper EGC size is now required?",
    "options": [
      "#10 AWG copper (10,380 cmil) — EGC stays tied to the 60 A breaker",
      "#8 AWG copper (16,510 cmil) — upsized one standard wire size",
      "#6 AWG copper (26,240 cmil) — proportional to 52,620 / 26,240 ratio",
      "#4 AWG copper (41,740 cmil) — must match one size below #3 phase wire"
    ],
    "correctIndex": 2,
    "takeaway": "When ungrounded conductors are increased in size for voltage drop, NEC 250.122(B) requires increasing the wire-type EGC proportionally by circular-mil ratio: 10,380 × (52,620 / 26,240) = 20,815 cmil -> #6 AWG copper (26,240 cmil).",
    "examTrap": "Leaving the EGC at #10 Cu or only bumping it one size to #8 Cu (16,510 cmil < 20,815 cmil) fails 250.122(B) — a long run with high EGC impedance can prevent instantaneous breaker tripping!",
    "walkthrough": [
      "Rule lookup: NEC 2023 250.122(B) requires increasing the EGC proportionally in circular-mil area whenever ungrounded conductors are increased above the minimum size required for the load/OCPD.",
      "Calculate ratio: Upsized #3 Cu (52,620 cmil) ÷ standard #6 Cu (26,240 cmil) = 2.0053× increase.",
      "Calculate EGC cmil: Base #10 Cu EGC (10,380 cmil per Table 250.122 for 60A) × 2.0053 = 20,815 cmil minimum required EGC area.",
      "Select conductor: From Ch. 9 Table 8, #8 Cu (16,510 cmil) is too small, so select #6 AWG copper (26,240 cmil) — keeping fault-loop impedance low across the 220-ft run."
    ]
  },
  {
    "id": "nec-43",
    "topic": "Grounding & Bonding",
    "section": "250.122(F)(1)",
    "citation": "NEC 2023 · 250.122(F)(1) & Table 250.122",
    "prompt": "On a commercial TI in Tampa, you feed a 600A 480Y/277V distribution panel from a 600A main breaker using three parallel sets of 3/0 AWG THWN-2 copper conductors installed in three separate 2-1/2-in. Schedule 40 PVC conduits. What minimum copper EGC must be pulled per NEC 2023 250.122(F)(1)?",
    "options": [
      "One #1 AWG copper EGC pulled in ONLY the center conduit, bonded at both ends",
      "One #6 AWG copper EGC in each of the three conduits (600 A ÷ 3 = 200 A each)",
      "One #1 AWG copper EGC pulled in EACH of the three separate PVC conduits",
      "One #1/0 AWG copper EGC pulled in each of the three separate PVC conduits"
    ],
    "correctIndex": 2,
    "takeaway": "When parallel conductors are run in multiple raceways, NEC 250.122(F)(1)(a) requires a FULL-SIZE EGC (based on the 600A OCPD = #1 AWG Cu) installed inside EACH raceway.",
    "examTrap": "Never divide the 600A breaker by 3 conduits (200A -> #6 Cu)! If a ground fault occurs inside Conduit #2, the full 600A breaker must clear through Conduit #2's EGC alone.",
    "walkthrough": [
      "Rule lookup: NEC 2023 250.122(F)(1)(a) mandates that where conductors are installed in parallel in multiple raceways, a wire-type EGC shall be installed in EACH raceway and sized per Table 250.122 based on the OCPD protecting the feeder.",
      "Table lookup: In Table 250.122, the row for a 600 A overcurrent device specifies a minimum #1 AWG copper EGC (or 2/0 AWG aluminum).",
      "Application: Pull one full-size #1 AWG copper EGC inside all three 2-1/2-in. PVC conduits (three #1 Cu EGCs total).",
      "Field takeaway: Keeping a full-size EGC inside each PVC raceway minimizes inductive reactance during a ground fault so the 600A breaker clears cleanly without melting a single undersized ground wire."
    ]
  },
  {
    "id": "nec-44",
    "topic": "Grounding & Bonding",
    "section": "250.30(A)(1) & Table 250.102(C)(1)",
    "citation": "NEC 2023 · 250.30(A)(1) & Table 250.102(C)(1)",
    "prompt": "On a commercial medical clinic build-out in Orlando, you install a 75 kVA, 480V delta to 208Y/120V wye dry-type transformer (separately derived system). The secondary feeds a 225A main-breaker panelboard using single-set 250 kcmil THWN-2 copper conductors in 2-1/2-in. EMT. What minimum copper System Bonding Jumper (SBJ) is required at the transformer?",
    "options": [
      "#4 AWG copper per Table 250.122 for a 225 A secondary breaker",
      "#2 AWG copper per Table 250.102(C)(1) for 250 kcmil copper",
      "#1/0 AWG copper per Table 250.102(C)(1) for 250 kcmil copper",
      "#6 AWG copper per 250.30(A)(1) for transformers <=75 kVA"
    ],
    "correctIndex": 1,
    "takeaway": "A separately derived system's System Bonding Jumper (SBJ) is sized from Table 250.102(C)(1) based on the derived ungrounded secondary conductors — 250 kcmil Cu ('Over 3/0 through 350 kcmil') requires #2 AWG copper.",
    "examTrap": "Do NOT size a transformer's System Bonding Jumper from Table 250.122 (#4 Cu for 225A)! SBJs, MBJs, and SSBJs are ALWAYS sized from Table 250.102(C)(1) by conductor area.",
    "walkthrough": [
      "Rule lookup: NEC 2023 250.30(A)(1) requires an unspliced System Bonding Jumper (SBJ) to connect the grounded (X0) conductor to the equipment grounding terminal at the source OR first disconnecting means (not both!).",
      "Table selection: Size the SBJ using Table 250.102(C)(1) based on the largest ungrounded derived phase conductor (250 kcmil copper).",
      "Table lookup: In Table 250.102(C)(1), 250 kcmil copper falls in 'Over 3/0 through 350 kcmil', specifying a minimum #2 AWG copper SBJ.",
      "Field takeaway: Bond X0 to the transformer enclosure (with the #2 Cu SBJ) and isolate the neutral bar inside the 225A panel — bonding in both places creates parallel neutral current on the EMT."
    ]
  },
  {
    "id": "nec-45",
    "topic": "Grounding & Bonding",
    "section": "Table 250.102(C)(1)",
    "citation": "NEC 2023 · Table 250.102(C)(1) Note 1",
    "prompt": "You are terminating a 1,200A 480Y/277V commercial main switchboard in Jacksonville fed by three parallel sets of 600 kcmil THWN-2 copper service-entrance conductors (total 1,800 kcmil Cu per phase). Per NEC 2023 Table 250.102(C)(1) Note 1 (12.5% rule), what is the minimum copper Main Bonding Jumper (MBJ) size required?",
    "options": [
      "3/0 AWG copper (167.8 kcmil) — maximum row in Table 250.102(C)(1)",
      "4/0 AWG copper (211.6 kcmil) — closest standard size to 12.5%",
      "250 kcmil copper — next standard size >= 225.0 kcmil (12.5% × 1,800)",
      "300 kcmil copper — 16.7% of total parallel service-entrance area"
    ],
    "correctIndex": 2,
    "takeaway": "When total copper service-entrance conductor area exceeds 1,100 kcmil, Table 250.102(C)(1) Note 1 requires an MBJ/SSBJ of at least 12.5% of the total phase area: 1,800 × 0.125 = 225 kcmil -> 250 kcmil copper.",
    "examTrap": "Stopping at 3/0 Cu (which IS the cap for a GEC in Table 250.66!) fails for an MBJ/SSBJ — Table 250.102(C)(1) has NO 3/0 cap because the MBJ carries full bolted ground-fault current!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Table 250.102(C)(1) Note 1 states that where total copper ungrounded service-entrance conductors exceed 1,100 kcmil, the MBJ/SSBJ must be >= 12.5% of the largest phase area.",
      "Total phase area: 3 parallel sets × 600 kcmil = 1,800 kcmil copper (> 1,100 kcmil threshold).",
      "12.5% calculation: 1,800 kcmil × 0.125 = 225.0 kcmil minimum copper cross-sectional area.",
      "Standard wire selection: 4/0 Cu (211.6 kcmil) is too small, so select the next standard size up: 250 kcmil copper (or equivalent copper busbar)."
    ]
  },
  {
    "id": "nec-46",
    "topic": "Conductors & Ampacity",
    "section": "110.14(C)(1)",
    "citation": "NEC 2023 · 110.14(C)(1)",
    "prompt": "On an older commercial retail remodel in Lakeland, you are feeding an 80A 208V 3-phase subpanel using #4 AWG THHN copper conductors (60°C = 70A, 75°C = 85A, 90°C = 95A). The existing main breaker has NO temperature rating marked on its lugs, and the circuit is <=100A. Under NEC 2023 110.14(C)(1)(a), what maximum ampacity column governs?",
    "options": [
      "90°C column (95 A) because THHN copper insulation is listed for 90°C",
      "75°C column (85 A) because commercial breakers default to 75°C lugs",
      "60°C column (70 A) because circuits <=100 A default to 60°C unless marked 75°C",
      "75°C column (85 A) because #4 AWG copper is larger than #6 AWG"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 110.14(C)(1)(a), equipment rated 100A or less (or marked for #14–#1) defaults to the 60°C column UNLESS the terminations are listed and identified for 75°C — making #4 Cu only 70A here!",
    "examTrap": "Never assume 75°C on unmarked <=100A equipment! Circuits OVER 100A (or marked for >#1) default to 75°C per 110.14(C)(1)(b), while <=100A defaults to 60°C unless both ends are marked 75°C.",
    "walkthrough": [
      "Rule lookup: NEC 2023 110.14(C)(1)(a) states that termination provisions for circuits rated 100A or less (or marked for #14–#1) shall be based on the 60°C column unless terminals are listed and identified for 75°C.",
      "Apply to scenario: The 80A breaker is <=100A and has no 75°C lug marking, so the 60°C column of Table 310.16 strictly governs.",
      "Ampacity check: #4 AWG copper is rated only 70A at 60°C — insufficient for an 80A feeder (must upsize to #3 Cu @ 85A at 60°C, or replace the breaker with a listed 75°C-marked breaker).",
      "Field takeaway: Modern Siemens/Square D/Eaton breakers are almost always marked 60°C/75°C, allowing the 75°C column — always inspect the lug stamp on older gear before pulling wire."
    ]
  },
  {
    "id": "nec-47",
    "topic": "Conductors & Ampacity",
    "section": "Table 310.15(B)(1)(1)",
    "citation": "NEC 2023 · Table 310.15(B)(1)(1) & Table 310.16",
    "prompt": "You are pulling three #8 AWG THWN-2 copper conductors (75°C = 50A, 90°C = 55A) in 3/4-in. EMT across a non-conditioned Florida attic in Orlando where measured summer ambient temperature reaches 120°F (49°C). Using Table 310.15(B)(1)(1) (46–50°C / 114–122°F: 75°C factor = 0.75, 90°C factor = 0.82), what is the usable ampacity?",
    "options": [
      "37.5 A (50 A × 0.75 from the 75°C column)",
      "45.1 A (55 A × 0.82 from the 90°C column)",
      "50.0 A (75°C terminal limit governs over attic ambient)",
      "41.0 A (50 A × 0.82 using 75°C ampacity × 90°C factor)"
    ],
    "correctIndex": 1,
    "takeaway": "Because THWN-2 is 90°C-rated, apply the 90°C ambient correction factor (0.82 at 120°F) to the 90°C ampacity (55A × 0.82 = 45.1A), then verify it does not exceed the 75°C terminal rating (50A).",
    "examTrap": "Never mix columns (50A × 0.82 = 41A is wrong!) and never penalize 90°C THWN-2 by starting in the 75°C column (50A × 0.75 = 37.5A) when 110.14(C) allows derating from 90°C.",
    "walkthrough": [
      "Rule lookup: Per 110.14(C), 90°C-insulated conductors (THWN-2) may use the 90°C column of Table 310.16 (55A for #8 Cu) as the starting value for ambient temperature correction.",
      "Factor lookup: In Table 310.15(B)(1)(1) (based on 30°C/86°F ambient), 120°F (49°C) sits in the 46–50°C (114–122°F) row, giving a 90°C correction factor of 0.82.",
      "Calculation: 55 A × 0.82 = 45.1 A corrected ampacity. Compare with 75°C terminal rating (50 A): 45.1 A <= 50 A, so usable ampacity is 45.1 A.",
      "Field takeaway: Florida attics routinely hit 120°F–135°F in July; always derate attic home-runs and remember NM-B can also start derating at 90°C as long as final ampacity never exceeds its 60°C rating."
    ]
  },
  {
    "id": "nec-48",
    "topic": "Conductors & Ampacity",
    "section": "Table 310.15(C)(1)",
    "citation": "NEC 2023 · Table 310.15(C)(1) & Table 310.16",
    "prompt": "On a commercial warehouse TI in Tampa, you pull six 208V single-phase 2-wire circuits (12 current-carrying #10 AWG THHN copper conductors + one #10 EGC) inside a single 50-ft run of 1-in. EMT in an 80°F conditioned space. Using Table 310.15(C)(1) (10–20 CCCs = 50%), what is the adjusted ampacity of each #10 THHN conductor?",
    "options": [
      "17.5 A (35 A × 0.50 from the 75°C column)",
      "20.0 A (40 A × 0.50 from the 90°C column)",
      "28.0 A (40 A × 0.70 using the 7–9 conductor tier)",
      "30.0 A (capped by 240.4(D)(7) before bundling derating)"
    ],
    "correctIndex": 1,
    "takeaway": "12 current-carrying conductors fall in the 10–20 tier (50% adjustment); derating #10 THHN Cu from 90°C gives 40A × 0.50 = 20.0A — suitable for 20A breakers, NOT 30A!",
    "examTrap": "A common commercial TI mistake is pulling 10–12 #10 THHN conductors into one home-run conduit expecting 30A circuits — at 50% derating, #10 THHN drops all the way down to 20.0A!",
    "walkthrough": [
      "Count CCCs: 6 two-wire circuits = 12 current-carrying conductors (the #10 EGC does not count per 310.15(F)).",
      "Factor lookup: In Table 310.15(C)(1), 10 through 20 current-carrying conductors require a 50% (0.50) adjustment factor.",
      "Calculation: #10 THHN Cu has a 90°C ampacity of 40 A (Table 310.16). 40 A × 0.50 = 20.0 A adjusted ampacity (<= 35 A 75°C limit).",
      "Field takeaway: Split home-runs into separate 3/4-in. EMT conduits keeping <=9 CCCs per raceway (70% factor) so you don't waste copper upsizing #12 to #10 or #10 to #8."
    ]
  },
  {
    "id": "nec-49",
    "topic": "Conductors & Ampacity",
    "section": "310.15(B) & (C)",
    "citation": "NEC 2023 · Table 310.15(B)(1)(1) & Table 310.15(C)(1)",
    "prompt": "On a commercial flat roof in Sarasota, you run six current-carrying #6 AWG THWN-2 copper conductors (90°C = 75A, 75°C = 65A) plus one #8 EGC in 1-1/4-in. EMT supported 3 in. above the roof where ambient temperature is 110°F (43°C). Using 90°C factors (41–45°C = 0.87; 4–6 CCCs = 0.80), what is the final derated ampacity?",
    "options": [
      "45.2 A (65 A × 0.87 × 0.80 from 75°C column)",
      "65.0 A (75°C terminal limit overrides rooftop derating)",
      "60.0 A (75 A × 0.80 — ambient correction applies only >120°F)",
      "52.2 A (75 A × 0.87 × 0.80 from 90°C column)"
    ],
    "correctIndex": 3,
    "takeaway": "Multiply BOTH factors together against the 90°C ampacity: 75A × 0.87 (ambient) × 0.80 (bundling) = 52.2A — which cannot carry a 60A continuous load (would only allow a 50A/60A non-continuous load <=52.2A per 240.4(B)).",
    "examTrap": "Never apply only the worse of the two derating factors! NEC 310.15 requires multiplying ambient temperature correction AND conductor bundling adjustment cumulatively.",
    "walkthrough": [
      "Rule lookup: NEC 2023 310.15 requires applying BOTH Table 310.15(B)(1)(1) ambient correction AND Table 310.15(C)(1) bundling adjustment when both conditions exist.",
      "Factor lookup: At 110°F (43°C), 90°C ambient factor = 0.87 (41–45°C row). For 6 CCCs (EGC excluded), bundling factor = 0.80 (4–6 row). Note: 3 in. above roof exceeds 7/8 in., so no extra 310.15(B)(2) rooftop adder applies.",
      "Calculation: 75 A (90°C #6 Cu) × 0.87 × 0.80 = 65.25 × 0.80 = 52.2 A final ampacity (<= 65 A 75°C limit).",
      "Field takeaway: In Florida, keeping rooftop conduits at least 7/8 in. above the roof deck avoids the harsh 310.15(B)(2) +60°F rooftop temperature adder — always use Dura-Blok or strut sleepers."
    ]
  },
  {
    "id": "nec-50",
    "topic": "Conductors & Ampacity",
    "section": "310.12(A)",
    "citation": "NEC 2023 · 310.12(A) & Table 310.12",
    "prompt": "You are pulling single-phase 120/240V service-entrance conductors in 2-in. Schedule 40 PVC for a new 200A residential service carrying the ENTIRE load of a single-family home in Kissimmee. Applying the NEC 2023 310.12(A) 83% dwelling sizing rule, what minimum copper or aluminum conductor sizes qualify?",
    "options": [
      "3/0 AWG copper (200 A) or 250 kcmil aluminum (205 A)",
      "2/0 AWG copper (175 A) or 4/0 AWG aluminum (180 A)",
      "1/0 AWG copper (150 A) or 3/0 AWG aluminum (155 A)",
      "2/0 AWG copper (175 A) or 3/0 AWG aluminum (155 A)"
    ],
    "correctIndex": 1,
    "takeaway": "For a 120/240V single-phase dwelling service or feeder carrying the ENTIRE dwelling load (100A–400A), NEC 310.12(A) allows sizing conductors at 83% of the service rating: 200A × 0.83 = 166A -> 2/0 Cu or 4/0 Al.",
    "examTrap": "The 83% rule applies ONLY to single-phase 120/240V (or 208Y/120V) dwelling services/feeders carrying the ENTIRE load associated with the dwelling — NEVER use 83% on a commercial service or a partial residential subpanel!",
    "walkthrough": [
      "Rule lookup: NEC 2023 310.12(A) permits one-family dwelling service-entrance conductors rated 100A–400A (120/240V single-phase) to have an ampacity not less than 83% of the service rating.",
      "Calculation: 200 A × 0.83 = 166.0 A minimum required 75°C conductor ampacity.",
      "Table lookup: From Table 310.16 (75°C) / Table 310.12: 2/0 AWG copper = 175 A (>=166A) and 4/0 AWG aluminum = 180 A (>=166A). 3/0 Al (155A) is too small.",
      "Field takeaway: Use 4/0-4/0-2/0 Al SER or 2/0 Cu THWN-2 on 200A Florida residential services — but the moment you wire a 200A commercial TI panel, switch to full 100% sizing (3/0 Cu or 250 kcmil Al)."
    ]
  },
  {
    "id": "nec-51",
    "topic": "Box & Conduit Fill",
    "section": "314.16(B)(5)",
    "citation": "NEC 2023 · 314.16(B)(5) & Table 314.16(B)(1)",
    "prompt": "In an Orlando attic junction, a 4-11/16 in. square metal box with external cable connectors (no internal clamps, no devices) splices six #12/2 NM-B cables (12 insulated #12 conductors and 6 bare #12 EGCs). Applying the NEC 2023 314.16(B)(5) EGC rule (#12 = 2.25 cu in.), what minimum box volume is required?",
    "options": [
      "29.25 cu in. (12 conductors + 1.0 EGC = 13.0 × 2.25)",
      "31.50 cu in. (12 conductors + 2.0 EGCs = 14.0 × 2.25)",
      "40.50 cu in. (12 conductors + 6.0 EGCs = 18.0 × 2.25)",
      "30.38 cu in. (12 conductors + 1.50 EGCs = 13.5 × 2.25)"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 2023 314.16(B)(5), up to four EGCs count as 1.0 allowance, and EACH EGC beyond four adds 0.25 allowance — so 6 EGCs = 1.0 + (2 × 0.25) = 1.50 allowances, totaling 13.5 × 2.25 = 30.375 cu in.",
    "examTrap": "Using the old NEC 2017 'all EGCs = 1 allowance' rule gives 29.25 cu in. (too small!); NEC 2020/2023 added +0.25 allowance for every EGC past the fourth.",
    "walkthrough": [
      "Rule lookup: NEC 2023 314.16(B)(5) assigns 1.0 conductor allowance for up to 4 EGCs, plus 0.25 allowance for each additional EGC entering the box (based on largest EGC).",
      "Count allowances: 12 insulated #12s = 12.0; external clamps = 0; devices = 0; 6 bare #12 EGCs = 1.0 (first four) + 2 × 0.25 (extra two) = 1.50.",
      "Volume calculation: Total allowances = 12.0 + 1.50 = 13.50. Multiply by 2.25 cu in. (#12 AWG) = 30.375 cu in. (30.38 cu in. minimum).",
      "Field takeaway: A standard 4-square × 2-1/8 in. box (30.3 cu in.) fails by 0.075 cu in. here — step up to a 4-11/16 × 2-1/8 in. box (42.0 cu in.) so splices fold cleanly without pinching insulation."
    ]
  },
  {
    "id": "nec-52",
    "topic": "Box & Conduit Fill",
    "section": "Table 314.16(B)",
    "citation": "NEC 2023 · Table 314.16(B)(1)",
    "prompt": "On a commercial office TI in Tampa, a 4-square metal junction box (EMT connectors outside, no clamps, no devices) houses four #10 AWG THHN conductors (2.50 cu in. each), six #12 AWG THHN conductors (2.25 cu in. each), and two #10 AWG copper EGCs. What is the minimum required box volume per Table 314.16(B)(1)?",
    "options": [
      "23.50 cu in. (omitting the two #10 copper EGCs)",
      "25.75 cu in. (sizing EGC allowance from #12 AWG)",
      "28.50 cu in. (counting both #10 EGCs individually)",
      "26.00 cu in. (10.00 + 13.50 + 2.50 for the #10 EGC)"
    ],
    "correctIndex": 3,
    "takeaway": "Multiply each conductor size by its own Table 314.16(B)(1) volume and size the EGC allowance by the largest EGC in the box: (4 × 2.50) + (6 × 2.25) + (1 × 2.50) = 26.00 cu in.",
    "examTrap": "A standard 4×4×1-1/2 in. box is only 21.0 cu in. — you need a deep 4×4×2-1/8 in. box (30.3 cu in.) for 26.00 cu in. of mixed #10 and #12 fill.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Table 314.16(B)(1) assigns 2.50 cu in. per #10 AWG conductor and 2.25 cu in. per #12 AWG conductor.",
      "Conductor volumes: Four #10 THHN = 4 × 2.50 = 10.00 cu in.; six #12 THHN = 6 × 2.25 = 13.50 cu in.",
      "EGC allowance: Two #10 EGCs (<=4) count as 1.0 allowance based on the largest EGC (#10 AWG = 2.50 cu in.).",
      "Total volume: 10.00 + 13.50 + 2.50 = 26.00 cu in. minimum — use a deep 4-square × 2-1/8 in. box (30.3 cu in.) with a flat blank cover."
    ]
  },
  {
    "id": "nec-53",
    "topic": "Box & Conduit Fill",
    "section": "314.16(B)(1) Exception",
    "citation": "NEC 2023 · 314.16(B)(1) Exception",
    "prompt": "On a residential dining-room trim in Winter Park, a ceiling octagon box (external clamp, no stud) contains two #14/2 NM-B cables (4 insulated #14s, 2 bare #14 EGCs) spliced to a chandelier whose domed canopy supplies three #18 AWG fixture wires and one #18 EGC. Under NEC 2023 314.16(B)(1) Exception, what minimum box volume is required?",
    "options": [
      "10.00 cu in. (five #14 allowances; domed-canopy #18 wires omitted)",
      "16.00 cu in. (five #14 plus four #18 counted at 1.50 cu in. each)",
      "14.50 cu in. (five #14 plus three #18 counted at 1.50 cu in. each)",
      "12.00 cu in. (six #14 allowances counting both bare #14 EGCs)"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 314.16(B)(1) Exception omits up to four fixture wires smaller than #14 AWG AND up to four EGCs originating from a domed luminaire canopy — leaving only 5 × 2.00 = 10.00 cu in.",
    "examTrap": "Do NOT count #18 chandelier fixture wires from a domed canopy as full conductors! Up to 4 fixture wires (<#14) + up to 4 EGCs from a domed canopy are excluded from box fill.",
    "walkthrough": [
      "Rule lookup: NEC 2023 314.16(B)(1) Exception allows omitting up to 4 fixture wires smaller than #14 AWG and up to 4 EGCs where they enter a box from a domed luminaire (or similar) canopy.",
      "Check fixture wires: Three #18 fixture wires (<=4) and one #18 EGC (<=4) from the domed canopy are completely omitted from the calculation.",
      "Count branch-circuit allowances: 4 insulated #14s + 1 allowance for the two #14 EGCs = 5 allowances × 2.00 cu in. (#14 AWG) = 10.00 cu in.",
      "Field takeaway: Remember this exception only applies to domed canopies (not flat pancake luminaires with zero canopy volume) and fixture wires smaller than #14 AWG."
    ]
  },
  {
    "id": "nec-54",
    "topic": "Box & Conduit Fill",
    "section": "314.16(B)(4)",
    "citation": "NEC 2023 · 314.16(B)(4) & Table 314.16(B)(1)",
    "prompt": "In a Florida kitchen remodel, a 2-gang box (no internal clamps) holds Circuit A (two #12/2 NM-B cables feeding one 20A GFCI receptacle) and Circuit B (two #14/2 NM-B cables feeding one 15A dimmer switch), with all four EGCs (two #12, two #14) tied together. What is the minimum box volume required per NEC 2023 314.16(B)(4)?",
    "options": [
      "29.25 cu in. (counting both device yokes at #12 AWG volume)",
      "27.75 cu in. (GFCI at 2×#12, dimmer at 2×#14, EGCs at 1×#12)",
      "25.50 cu in. (counting each device yoke as only 1 allowance)",
      "27.50 cu in. (sizing the single EGC allowance from #14 AWG)"
    ],
    "correctIndex": 1,
    "takeaway": "Each yoke counts as 2 allowances sized to the largest conductor connected to THAT specific device (GFCI = 2 × 2.25; dimmer = 2 × 2.00), while the combined EGC allowance uses the largest EGC in the box (#12 = 2.25): total = 27.75 cu in.",
    "examTrap": "Do NOT size the dimmer yoke off the #12 wire on the adjacent circuit! Per 314.16(B)(4), each device yoke is sized strictly from the largest conductor connected to THAT device.",
    "walkthrough": [
      "Rule lookup: NEC 2023 314.16(B)(4) assigns a double volume allowance (2×) for each yoke/strap, based on the largest conductor connected to that equipment.",
      "#12 AWG allowances: 4 insulated #12s + 2 (GFCI yoke on #12) + 1 (4 EGCs <=4, sized by largest EGC = #12) = 7 × 2.25 = 15.75 cu in.",
      "#14 AWG allowances: 4 insulated #14s + 2 (dimmer yoke on #14) = 6 × 2.00 = 12.00 cu in.",
      "Total volume: 15.75 + 12.00 = 27.75 cu in. minimum — use a deep 2-gang 32+ cu in. box so the bulky GFCI and smart dimmer both seat without pinching wires."
    ]
  },
  {
    "id": "nec-55",
    "topic": "Box & Conduit Fill",
    "section": "314.16(B)(1)",
    "citation": "NEC 2023 · 314.16(B)(1)",
    "prompt": "While pulling #10 AWG THHN circuits through a commercial 4-square pass-through junction box in Jacksonville, three unbroken #10 conductors run straight through without a splice, while two unbroken #10 conductors are looped inside with 14 in. of slack for future tapping (plus one straight #10 EGC, external connectors). What minimum box volume is required?",
    "options": [
      "15.00 cu in. (3 straight + 2 looped at 1× + 1 EGC = 6 × 2.50)",
      "17.50 cu in. (3 straight + 2 looped at 2×, omitting EGC = 7 × 2.50)",
      "20.00 cu in. (3 straight + 2 looped at 2× + 1 EGC = 8 × 2.50)",
      "27.50 cu in. (all 5 conductors at 2× + 1 EGC = 11 × 2.50)"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 314.16(B)(1), unbroken conductors passing straight through count as 1 allowance, while unbroken conductors looped >=12 in. (2× the 6-in. 300.14 minimum) count as 2 allowances: (3 + 4 + 1) × 2.50 = 20.00 cu in.",
    "examTrap": "Leaving a 14-in. service loop inside a pass-through box doubles each looped conductor's box-fill count (2× instead of 1×), bumping this box from 15.00 cu in. up to 20.00 cu in.",
    "walkthrough": [
      "Rule lookup: NEC 2023 314.16(B)(1) counts an unbroken conductor without splice as 1 allowance, EXCEPT an unbroken conductor looped with >=12 in. (2 × 6 in. per 300.14) of slack counts as 2 allowances.",
      "Count allowances: 3 straight #10s = 3; 2 looped #10s (14 in. >= 12 in.) = 2 × 2 = 4; 1 straight #10 EGC = 1.",
      "Volume calculation: Total = 3 + 4 + 1 = 8 allowances × 2.50 cu in. (#10 AWG) = 20.00 cu in. minimum.",
      "Field takeaway: Leaving generous future loops is great craftsmanship, just remember every 12-in.+ unbroken loop doubles its box-fill count."
    ]
  },
  {
    "id": "nec-56",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(1)",
    "citation": "NEC 2023 · 314.28(A)(1)",
    "prompt": "On a 480Y/277V commercial feeder pull in Orlando, two 3-in. EMT conduits and one 2-in. EMT conduit (carrying #2/0 AWG THWN-2 copper feeders) enter the left wall of a NEMA 1 sheet-metal pull box and exit straight across the right wall. Per NEC 2023 314.28(A)(1), what is the minimum length between the left and right walls?",
    "options": [
      "18 in. (6 × largest 3-in. raceway trade size)",
      "22 in. (6 × 3 in. + 2 in. + 2 in. for same wall)",
      "29 in. (8 × 3 in. + 3 in. + 2 in. for all conduits)",
      "24 in. (8 × largest 3-in. raceway trade size)"
    ],
    "correctIndex": 3,
    "takeaway": "For straight pulls containing #4 AWG or larger conductors, NEC 314.28(A)(1) requires the length of the box to be at least 8 times the trade size of the LARGEST raceway: 8 × 3 in. = 24 in. (do NOT add the other conduits!).",
    "examTrap": "Do NOT add the smaller conduits on a straight pull (that's the angle/U-pull formula in 314.28(A)(2)!), and do NOT use 6× instead of 8× on a straight pull.",
    "walkthrough": [
      "Rule lookup: NEC 2023 314.28(A)(1) applies to pull/junction boxes containing conductors #4 AWG and larger.",
      "Straight-pull formula: Minimum box length = 8 × trade size of the largest raceway (other raceways in the same row are NOT added).",
      "Calculation: Largest raceway = 3 in. EMT. Minimum length = 8 × 3 in. = 24 in.",
      "Field takeaway: Order a standard 24×12×6 or 24×18×6 NEMA 1 pull box — never let a helper cram #2/0 feeders through an 18-in. straight pull box where conductor bending radii get crushed."
    ]
  },
  {
    "id": "nec-57",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(2)",
    "citation": "NEC 2023 · 314.28(A)(2)",
    "prompt": "On a commercial TI in Tampa, one 3-in. EMT conduit and two 2-in. EMT conduits (carrying #3/0 AWG copper feeders) enter the left wall of a pull box in a single row and make a 90° angle turn to exit out the bottom wall. Per NEC 2023 314.28(A)(2), what is the minimum distance from the left wall to the opposite right wall?",
    "options": [
      "18 in. (6 × largest 3-in. raceway only)",
      "24 in. (8 × largest 3-in. raceway only)",
      "28 in. (8 × 3 in. + 2 in. + 2 in. others)",
      "22 in. (6 × 3 in. + 2 in. + 2 in. others)"
    ],
    "correctIndex": 3,
    "takeaway": "For angle pulls (#4 AWG and larger), NEC 314.28(A)(2) requires 6× the largest raceway PLUS the sum of all other raceway trade sizes in the same row on the same wall: (6 × 3) + 2 + 2 = 22 in.",
    "examTrap": "Remember to add ONLY the OTHER raceways in the same row on the same wall (don't count the 3-in. conduit a second time, and don't use 8× for an angle pull!).",
    "walkthrough": [
      "Rule lookup: NEC 2023 314.28(A)(2) sets the minimum distance from each raceway entry to the opposite wall for angle and U-pulls (#4 AWG and larger).",
      "Angle-pull formula: Minimum distance = (6 × largest raceway in row) + (sum of diameters of all other raceways in the same row on the same wall).",
      "Calculation: (6 × 3 in.) + 2 in. + 2 in. = 18 in. + 4 in. = 22 in. minimum (also 22 in. from bottom wall to top wall since the same conduits exit the bottom).",
      "Field takeaway: A 24×24 NEMA 1 pull box satisfies both the 22-in. left-to-right and 22-in. bottom-to-top minimums — also verify >=6× diagonal spacing between entries enclosing the same conductor."
    ]
  },
  {
    "id": "nec-58",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(2)",
    "citation": "NEC 2023 · 314.28(A)(2)",
    "prompt": "In a commercial electrical room in Sarasota, a U-pull junction box has two 2-1/2-in. EMT conduits entering and exiting the SAME bottom wall (enclosing the same 250 kcmil copper feeder). Under NEC 2023 314.28(A)(2), what are the minimum depth (bottom wall to top wall) AND minimum spacing between the two conduit entries?",
    "options": [
      "17.5 in. bottom-to-top depth and 15.0 in. between conduit entries",
      "15.0 in. bottom-to-top depth and 15.0 in. between conduit entries",
      "20.0 in. bottom-to-top depth and 17.5 in. between conduit entries",
      "17.5 in. bottom-to-top depth and 12.5 in. between conduit entries"
    ],
    "correctIndex": 0,
    "takeaway": "For a U-pull on the same wall, depth = (6 × largest) + sum of others = (6 × 2.5) + 2.5 = 17.5 in., AND spacing between entries enclosing the same conductor must be >= 6 × raceway trade size = 6 × 2.5 = 15.0 in.",
    "examTrap": "Electricians often size the 17.5-in. depth right and then punch the two 2-1/2-in. knockouts 6 in. apart — violating the mandatory 6× (15.0 in.) distance between raceways enclosing the SAME conductor!",
    "walkthrough": [
      "Rule lookup: NEC 2023 314.28(A)(2) imposes TWO separate dimensions on U-pulls: distance to the opposite wall AND distance between raceway entries enclosing the same conductor.",
      "Opposite-wall depth: (6 × 2.5 in.) + 2.5 in. (the second conduit on the same wall) = 15.0 + 2.5 = 17.5 in. minimum.",
      "Entry-to-entry spacing: Distance between raceway entries enclosing the same conductor >= 6 × trade size = 6 × 2.5 in. = 15.0 in. minimum.",
      "Field takeaway: Use a 24×24×8 pull box and lay out the two 2-1/2-in. knockouts at least 15 in. apart edge-to-edge so 250 kcmil copper makes a smooth U-bend without kinking."
    ]
  },
  {
    "id": "nec-59",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(2)",
    "citation": "NEC 2023 · 314.28(A)(1) & (A)(2)",
    "prompt": "On a commercial warehouse distribution rack in Lakeland, a single pull box handles BOTH a straight pull (one 4-in. EMT entering left wall, exiting right wall) AND an angle pull (one 3-in. EMT and one 2-in. EMT entering left wall, turning 90° out the bottom wall). All carry #1/0 Cu or larger. What minimum box length (L–R) × height (T–B) is required?",
    "options": [
      "24 in. (L–R) × 20 in. (T–B) — angle pull governs both axes",
      "37 in. (L–R) × 20 in. (T–B) — adding 3-in. and 2-in. to 8×4",
      "32 in. (L–R) × 24 in. (T–B) — using 8×3 for the bottom wall",
      "32 in. (L–R) × 20 in. (T–B) — larger of 8×4 (32) vs 6×3+2 (20)"
    ],
    "correctIndex": 3,
    "takeaway": "Calculate each axis independently and take the LARGER requirement: Left-to-Right = max(straight 8×4 = 32 in., angle 6×3+2 = 20 in.) = 32 in.; Top-to-Bottom = angle from bottom wall = 6×3+2 = 20 in.",
    "examTrap": "Do NOT combine straight-pull and angle-pull raceways into one giant formula (8×4 + 3 + 2 = 37 in. is wrong!) — evaluate straight vs. angle separately on each wall and use whichever is larger.",
    "walkthrough": [
      "Rule lookup: When a box contains both straight pulls (314.28(A)(1)) and angle pulls (314.28(A)(2)), calculate each requirement per dimension and apply the largest value.",
      "Left-to-Right axis: Straight pull = 8 × 4 in. = 32 in. Angle pull from left wall = (6 × 3 in.) + 2 in. = 20 in. Larger value = 32 in.",
      "Top-to-Bottom axis: Only the 3-in. and 2-in. angle-pull conduits enter/exit the bottom wall: (6 × 3 in.) + 2 in. = 20 in.",
      "Field takeaway: A 36×24×10 NEMA 1 pull box clears both 32 in. × 20 in. minimums with comfortable room to pull parallel commercial feeders."
    ]
  },
  {
    "id": "nec-60",
    "topic": "Box & Conduit Fill",
    "section": "Chapter 9, Table 1 & Note 4",
    "citation": "NEC 2023 · Ch. 9 Table 1, Note 4 & 310.15(C)(1)(b)",
    "prompt": "On a commercial panelbank in Orlando, you install a 20-in. nipple of 2-in. EMT (100% internal cross-sectional area = 3.356 sq in. per Ch. 9 Table 4) between a wireway and a 225A panelboard to carry 14 THHN conductors. Under NEC 2023 Chapter 9 Note 4 and 310.15(C)(1)(b), what maximum total conductor area is permitted, and does bundling derating apply?",
    "options": [
      "2.01 sq in. (60% fill) and NO bundling derating (nipple <=24 in.)",
      "1.34 sq in. (40% fill) and NO bundling derating (nipple <=24 in.)",
      "2.01 sq in. (60% fill) and 50% bundling derating for 14 conductors",
      "1.78 sq in. (53% fill) and 70% bundling derating for <=24 in. nipple"
    ],
    "correctIndex": 0,
    "takeaway": "For conduit nipples not exceeding 24 in. long, Chapter 9 Note 4 permits up to 60% total cross-sectional fill (3.356 × 0.60 = 2.014 sq in.) AND 310.15(C)(1)(b) exempts them from bundling derating.",
    "examTrap": "The moment a nipple hits 25 in. (even 1 in. over 24 in.!), it drops back to 40% fill (1.342 sq in.) AND triggers full Table 310.15(C)(1) bundling derating (50% for 10–20 CCCs)!",
    "walkthrough": [
      "Rule lookup: Chapter 9, Note 4 allows conduit/tubing nipples not exceeding 24 in. in length between boxes, cabinets, and similar enclosures to be filled to 60% of their total cross-sectional area.",
      "Area calculation: 2-in. EMT 100% internal area = 3.356 sq in. (Ch. 9 Table 4). Multiply by 60%: 3.356 × 0.60 = 2.0136 sq in. (2.01 sq in.).",
      "Derating check: Per NEC 2023 310.15(C)(1)(b), adjustment factors for more than 3 current-carrying conductors do NOT apply to conductors in nipples not exceeding 24 in. long.",
      "Field takeaway: Cut gutter-to-panel nipples cleanly at 18–22 in. (never 24-1/2 in.!) so you keep both the 60% fill allowance and 100% conductor ampacity."
    ]
  },
  {
    "id": "nec-61",
    "topic": "Conductors & Ampacity",
    "section": "210.19 Info Note 3",
    "citation": "NEC 2023 · 210.19 Info Note & Ch. 9 Table 8",
    "prompt": "On a Florida residential detached workshop, you run a 240V single-phase 32A branch circuit 150 ft one-way using #8 AWG stranded copper (CM = 16,510, K = 12.9). Using the single-phase voltage drop formula VD = (2 × K × I × L) / CM, what is the voltage drop in volts and percent, and does it meet the 3% recommendation?",
    "options": [
      "3.75 V (1.56%) — meets the 3% branch-circuit recommendation",
      "6.49 V (2.70%) — meets the 3% branch-circuit recommendation",
      "7.50 V (3.13%) — exceeds 3%; upsize to #6 AWG copper",
      "9.38 V (3.91%) — exceeds 3%; upsize to #6 AWG copper"
    ],
    "correctIndex": 2,
    "takeaway": "VD = (2 × 12.9 × 32 × 150) / 16,510 = 123,840 / 16,510 = 7.50 V; 7.50 / 240 = 3.13%, which exceeds the 3% NEC 210.19 Informational Note recommendation (upsize to #6 Cu for 1.97%).",
    "examTrap": "Forgetting the factor of 2 (out-and-back circuit length) gives 3.75 V (1.56%), and mistakenly using the 3-phase factor 1.732 gives 6.49 V (2.70%) — single-phase ALWAYS uses 2!",
    "walkthrough": [
      "Formula lookup: Single-phase voltage drop VD = (2 × K × I × L) / CM, where K = 12.9 (copper), I = 32 A, L = 150 ft one-way, CM = 16,510 (#8 AWG per Ch. 9 Table 8).",
      "Numerator: 2 × 12.9 × 32 × 150 = 123,840.",
      "Divide & percent: 123,840 / 16,510 = 7.50 V. Percent VD = (7.50 V / 240 V) × 100 = 3.125% (3.13%).",
      "Recommendation: 3.13% exceeds the 3% branch-circuit efficiency recommendation in 210.19 Info Note; upsizing to #6 Cu (26,240 cmil) drops VD to 4.72 V (1.97%)."
    ]
  },
  {
    "id": "nec-62",
    "topic": "Conductors & Ampacity",
    "section": "215.2 Info Note 2",
    "citation": "NEC 2023 · 215.2 Info Note & Ch. 9 Table 8",
    "prompt": "On a commercial warehouse TI in Tampa, you pull a 208V 3-phase 80A feeder 180 ft one-way in 1-1/2-in. EMT using #3 AWG stranded copper (CM = 52,620, K = 12.9). Applying the 3-phase voltage drop formula VD = (1.732 × K × I × L) / CM, what is the line-to-line voltage drop and percentage?",
    "options": [
      "7.06 V (3.39%) — exceeds the 3% feeder recommendation",
      "3.53 V (1.70%) — well within the 3% feeder recommendation",
      "8.48 V (4.08%) — exceeds the 3% feeder recommendation",
      "6.11 V (2.94%) — within the 3% feeder recommendation"
    ],
    "correctIndex": 3,
    "takeaway": "For 3-phase feeders, use √3 (1.732) instead of 2: VD = (1.732 × 12.9 × 80 × 180) / 52,620 = 321,736 / 52,620 = 6.11 V, or 6.11 / 208 = 2.94% (passes <=3%!).",
    "examTrap": "Using the single-phase multiplier 2 on a 3-phase feeder gives 7.06 V (3.39%) and falsely forces you to overspend on #2 Cu — balanced 3-phase ALWAYS uses 1.732 (√3)!",
    "walkthrough": [
      "Formula lookup: Three-phase voltage drop VD = (1.732 × K × I × L) / CM, where K = 12.9 (copper), I = 80 A, L = 180 ft one-way, CM = 52,620 (#3 AWG per Ch. 9 Table 8).",
      "Numerator: 1.732 × 12.9 × 80 × 180 = 321,736.32.",
      "Divide & percent: 321,736.32 / 52,620 = 6.114 V (6.11 V). Percent VD = (6.114 / 208) × 100 = 2.94%.",
      "Field takeaway: 2.94% meets the 3% feeder guideline in NEC 215.2 Info Note — and because #3 Cu is standard for an 80A–100A feeder without upsizing, no 250.122(B) EGC upsizing is triggered."
    ]
  },
  {
    "id": "nec-63",
    "topic": "Conductors & Ampacity",
    "section": "Ch. 9 Table 8",
    "citation": "NEC 2023 · Ch. 9 Table 8 & 210.19 Info Note",
    "prompt": "On a commercial parking-lot bollard lighting circuit in Kissimmee, a 120V single-phase 16A continuous LED load sits 160 ft one-way from the lighting panel. To hold voltage drop strictly at or below 3% (3.60 V max) using copper conductors (K = 12.9; #10 = 10,380, #8 = 16,510, #6 = 26,240 cmil), what minimum copper AWG size is required?",
    "options": [
      "#10 AWG copper (10,380 cmil — meets 20 A ampacity)",
      "#8 AWG copper (16,510 cmil — 18,347 cmil required)",
      "#6 AWG copper (26,240 cmil — >= 18,347 cmil required)",
      "#4 AWG copper (41,740 cmil — >= 36,693 cmil required)"
    ],
    "correctIndex": 2,
    "takeaway": "Solve for CM = (2 × K × I × L) / VD_max = (2 × 12.9 × 16 × 160) / 3.60 = 18,347 cmil; #8 Cu (16,510 cmil) falls short, so #6 AWG copper (26,240 cmil) is the minimum size.",
    "examTrap": "Because 16A at 120V is only a 20A circuit, techs often guess #10 or #8 Cu — at 120V (half the voltage of 240V), 3% is only 3.60 V, forcing #6 Cu at 160 ft (and don't forget 250.122(B) EGC upsizing!).",
    "walkthrough": [
      "Formula lookup: Rearrange single-phase VD formula for minimum circular mils: CM = (2 × K × I × L) / VD_max.",
      "Max voltage drop: 3% of 120 V = 0.03 × 120 = 3.60 V.",
      "Calculate CM: (2 × 12.9 × 16 × 160) / 3.60 = 66,048 / 3.60 = 18,346.7 cmil minimum.",
      "Select conductor: From Ch. 9 Table 8, #8 Cu (16,510 cmil) is too small (gives 3.33% VD); select #6 AWG copper (26,240 cmil, giving 2.10% VD) and proportionally upsize the EGC per 250.122(B)."
    ]
  },
  {
    "id": "nec-64",
    "topic": "Conductors & Ampacity",
    "section": "210.19 & 215.2 Info Notes",
    "citation": "NEC 2023 · 210.19 Info Note, 215.2 Info Note & FL FBC-Energy",
    "prompt": "During plan review for a new commercial medical office in Sarasota, the electrical engineer flags a feeder at 2.4% voltage drop feeding a branch circuit at 2.8% voltage drop (5.2% combined). Under NEC 2023 210.19 / 215.2 Informational Notes and Florida Energy Code (FBC-Energy / ASHRAE 90.1), what is the status of this 5.2% combined drop?",
    "options": [
      "Passes NEC and FL Energy Code because both individual circuits are <=3%",
      "Fails NEC mandatory safety code (Art. 210) because >5% causes fire hazards",
      "Recommended <=5% combined in NEC Info Notes, and mandatory <=5% under FL Energy Code",
      "Recommended <=8% combined in NEC Info Notes, and <=6% under FL Energy Code"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 210.19 & 215.2 Informational Notes are non-mandatory recommendations (3% branch/feeder, 5% combined), BUT Florida Energy Conservation Code (ASHRAE 90.1 / IECC) makes the 2%/3%/5% limits legally enforceable on commercial builds!",
    "examTrap": "On the exam, NEC Informational Notes are explanatory, NOT enforceable rules (90.5(C)) — however, on Florida commercial jobs, FBC-Energy enforces 5% max combined voltage drop (2% feeder / 3% branch).",
    "walkthrough": [
      "NEC status: NEC 2023 210.19 Info Note and 215.2 Info Note recommend <=3% for a feeder or branch circuit individually and <=5% maximum total combined voltage drop.",
      "Enforceability (90.5(C)): Informational Notes in the NEC are advisory only and are NOT mandatory NEC requirements (except special articles like 647.4(D) or 695.7 fire pumps).",
      "Florida Energy Code: Commercial buildings under FBC-Energy / ASHRAE 90.1 Section 8.4.1 enforce <=2% feeder and <=3% branch (5% combined max) — so 2.4% + 2.8% = 5.2% fails plan review.",
      "Field takeaway: Upsize either the feeder or the branch circuit one AWG size to bring combined drop below 5.0% before pulling wire."
    ]
  },
  {
    "id": "nec-65",
    "topic": "Conductors & Ampacity",
    "section": "310.10(G)(1)",
    "citation": "NEC 2023 · 310.10(G)(1) & (G)(2)",
    "prompt": "On a 200A commercial feeder in Ocala, a foreman has leftover reels of #2 AWG THWN-2 copper (115A each) and proposes paralleling two #2 AWG copper conductors per phase in 2-in. EMT instead of pulling single 3/0 AWG copper conductors. Why does NEC 2023 310.10(G)(1) prohibit this parallel installation?",
    "options": [
      "Parallel power conductors must be #1/0 AWG and larger — #2 AWG is prohibited",
      "Parallel conductors are prohibited in EMT and allowed only in Schedule 80 PVC",
      "Parallel conductors require a minimum 400 A OCPD before paralleling is allowed",
      "Parallel conductors require at least three sets per phase to balance impedance"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 310.10(G)(1) limits parallel power conductors to sizes 1/0 AWG and larger (plus all paralleled conductors in a phase must have identical length, material, size, insulation, and termination).",
    "examTrap": "Even though two #2 Cu wires theoretically equal 230A (>200A), paralleling smaller than 1/0 AWG is forbidden for normal power feeders because small termination resistance differences severely unbalance current!",
    "walkthrough": [
      "Rule lookup: NEC 2023 310.10(G)(1) permits aluminum, copper-clad aluminum, or copper conductors to be connected in parallel ONLY in sizes 1/0 AWG and larger.",
      "Check conductor size: #2 AWG copper is smaller than 1/0 AWG, so paralleling #2 AWG for a 200A power feeder violates 310.10(G)(1).",
      "Matching rules (310.10(G)(2)): Where 1/0 AWG or larger IS paralleled, all conductors in each phase/neutral must have the same length, material, circular-mil size, insulation type, and termination.",
      "Field takeaway: Pull a single set of 3/0 AWG Cu (200A @ 75°C) or 250 kcmil Al (205A @ 75°C) for a 200A commercial feeder — save paralleling for 400A+ feeders using 1/0 AWG or larger."
    ]
  },
  {
    "id": "nec-66",
    "topic": "Branch Circuits",
    "section": "210.52(C)(2)",
    "citation": "NEC 2023 · 210.52(C)(2)",
    "prompt": "On a luxury custom home in Winter Park, the homeowner wants a clean 9-ft × 4-ft quartz waterfall kitchen island with NO receptacles cut into the quartz side panels and NO pop-up receptacles on top. Under NEC 2023 210.52(C)(2), is omitting receptacles on the kitchen island permitted, and what must you still rough in?",
    "options": [
      "Not permitted — every island >=24 in. × 12 in. still requires at least one side receptacle",
      "Permitted — no island receptacle is required, and zero future rough-in is needed",
      "Permitted only if a listed pop-up receptacle is installed flush in the quartz top",
      "Permitted — no receptacle is required, but provisions must be made for a future outlet"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 2023 210.52(C)(2) eliminated mandatory island/peninsula receptacles (and banned below-countertop side outlets!) — if omitted, you must install provisions (raceway/box) for a future countertop outlet.",
    "examTrap": "Big NEC 2023 change! Side-mounted receptacles below the countertop face are NO LONGER permitted at all (children pulled cords and dumped hot appliances) — either install a listed pop-up/above-countertop outlet OR rough in a capped future provision.",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.52(C)(2) removed the requirement to install a receptacle outlet on kitchen islands and peninsular countertops.",
      "Future-provision mandate: Where a receptacle outlet is NOT provided for an island/peninsula, 210.52(C)(2) requires provisions to be provided at the island/peninsula for future addition of a receptacle outlet.",
      "Location restriction (210.52(C)(3)): If a receptacle IS installed, it must be on or above the countertop (or in a listed countertop pop-up assembly) — never mounted below the countertop face.",
      "Field takeaway: Stub a 3/4-in. PVC or ENT raceway from the panel into an accessible blank-covered junction box inside the island cabinet so the job passes NEC 2023 rough and final effortlessly."
    ]
  },
  {
    "id": "nec-67",
    "topic": "Branch Circuits",
    "section": "210.52(C)(1)",
    "citation": "NEC 2023 · 210.52(C)(1)",
    "prompt": "During kitchen layout on a new single-family home in Lakeland, there is a 15-in.-wide wall countertop section between the refrigerator and the range, plus a continuous 72-in. (6-ft) wall countertop section to the right of the range. Under NEC 2023 210.52(C)(1), what is the minimum number of countertop receptacles required across both sections?",
    "options": [
      "2 receptacles total (0 on the 15-in. section, 2 on the 72-in. section)",
      "3 receptacles total (1 on the 15-in. section, 2 on the 72-in. section)",
      "4 receptacles total (1 on the 15-in. section, 3 on the 72-in. section)",
      "2 receptacles total (1 on the 15-in. section, 1 on the 72-in. section)"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 210.52(C)(1) requires a receptacle on every wall countertop space 12 in. or wider (15 in. needs 1), with no point more than 24 in. horizontally from an outlet (a 72-in. counter needs 2: e.g., at 18 in. and 54 in.).",
    "examTrap": "One receptacle can cover at most 48 in. (24 in. left + 24 in. right) — so a 72-in. (6-ft) counter needs 2 receptacles (not 1, and not 3), and any counter >=12 in. wide needs its own outlet.",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.52(C)(1) requires a receptacle outlet at each wall countertop and work surface that is 12 in. or wider.",
      "Spacing rule: Receptacles must be installed so no point along the wall line is more than 24 in. measured horizontally from a receptacle outlet in that space.",
      "Count both sections: 15-in. counter (>=12 in.) requires 1 receptacle. 72-in. counter (>48 in., <=96 in.) requires 2 receptacles (e.g., placed at 18 in. and 54 in. -> max reach is 18 in. <= 24 in.).",
      "Total & field takeaway: 1 + 2 = 3 GFCI-protected countertop receptacles minimum, mounted not more than 20 in. above the countertop surface per 210.52(C)(3)."
    ]
  },
  {
    "id": "nec-68",
    "topic": "Branch Circuits",
    "section": "210.52(E)(1)",
    "citation": "NEC 2023 · 210.52(E)(1) & 406.9(B)(1)",
    "prompt": "On a new single-family home in Clearwater, your crew installs one 120V 20A WR GFCI receptacle with an extra-duty in-use cover at the front porch (42 in. above grade) and a second one on the back lanai (84 in. above grade to keep it out of kids' reach). Does this comply with NEC 2023 210.52(E)(1)?",
    "options": [
      "Yes — both front and back have WR GFCI outlets with extra-duty covers",
      "Yes — up to 96 in. (8 ft) above grade is permitted on covered lanais",
      "No — outdoor receptacles must be installed within 6 ft 6 in. (78 in.) of grade",
      "No — one-family dwellings require at least four outdoor receptacles (all sides)"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 210.52(E)(1) requires at least one outdoor receptacle at the front AND back of a one-family dwelling, readily accessible from grade and installed NOT MORE than 6 ft 6 in. (78 in.) above grade.",
    "examTrap": "84 in. (7 ft 0 in.) exceeds the strict 6 ft 6 in. (78 in.) maximum height in 210.52(E)(1) — mounting an exterior outlet above 78 in. makes it fail the required front/back outdoor receptacle rule!",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.52(E)(1) mandates at least one receptacle outlet readily accessible from grade at the front and back of a one-family dwelling, located not more than 6 ft 6 in. (78 in.) above grade.",
      "Check heights: Front porch at 42 in. passes (<=78 in.); back lanai at 84 in. (7 ft) fails (>78 in.).",
      "Weatherproofing note: Both outlets also require GFCI (210.8(A)(3)), Weather-Resistant (WR) tamper-resistant receptacles, and extra-duty in-use covers in wet locations (406.9(B)(1)).",
      "Field takeaway: Standardize exterior outlet rough-in height at 18–24 in. above finished floor/lanai slab (or 42 in. by counters) so you stay cleanly below 78 in. and above Florida storm splash."
    ]
  },
  {
    "id": "nec-69",
    "topic": "Branch Circuits",
    "section": "210.52(D)",
    "citation": "NEC 2023 · 210.52(D)",
    "prompt": "In a master bathroom on a custom home in Sarasota, the builder installs a 9-ft dual-sink vanity with two basins spaced 42 in. apart edge-to-edge. To save a cutout in the full-height slab mirror, the designer asks for ONE GFCI receptacle centered between the two sinks (21 in. from each basin edge). Does this comply with NEC 2023 210.52(D)?",
    "options": [
      "Yes — one receptacle centered <=36 in. from the outside edge of each basin complies",
      "No — NEC 210.52(D) strictly requires one dedicated receptacle per individual basin",
      "No — receptacles must be within 24 in. of the outside edge of each bathroom basin",
      "Yes — only if the receptacle is mounted face-up inside the vanity marble top"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 210.52(D) requires at least one receptacle within 3 ft (36 in.) of the outside edge of EACH basin — a single receptacle centered 21 in. from both basins satisfies both basins simultaneously!",
    "examTrap": "Face-up receptacles in countertops are strictly prohibited by 406.5(E) unless listed for countertop assemblies, and the distance rule is 36 in. (3 ft) from the outside edge of each basin (not 24 in.).",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.52(D) requires at least one receptacle outlet in bathrooms within 3 ft (36 in.) of the outside edge of each basin.",
      "Check spacing: A receptacle centered between basins spaced 42 in. apart is 21 in. from the left basin edge and 21 in. from the right basin edge — both <= 36 in.",
      "Mounting rules: Must be on a wall or partition adjacent to the basin/countertop, or on the side/face of the basin cabinet not more than 12 in. below the top of the basin or countertop (never face-up unless listed).",
      "Field takeaway: Code allows one centered outlet here, though on high-end custom homes it's smart to offer two outlets (one per sink) as a design upgrade so couples aren't fighting over one duplex."
    ]
  },
  {
    "id": "nec-70",
    "topic": "Branch Circuits",
    "section": "210.70(A)(2)(3)",
    "citation": "NEC 2023 · 210.70(A)(2)(3)",
    "prompt": "On a 2-story residential home in Clermont, an interior carpeted staircase has 14 risers connecting the first-floor foyer to the second-floor hallway, with an intermediate half-landing that has no doors or entryways. What lighting control does NEC 2023 210.70(A)(2)(3) mandate for this interior stairway?",
    "options": [
      "Wall switches at the top, bottom, AND the intermediate half-landing",
      "A single wall switch at the bottom floor level is sufficient for residential stairs",
      "Wall switches at both the first-floor and second-floor levels (3-way control)",
      "A motion-sensor occupancy switch only — manual wall switches are prohibited"
    ],
    "correctIndex": 2,
    "takeaway": "Interior stairways with 6 or more risers require a wall switch at EACH floor level (and any landing that includes an entryway) to control the stairway lighting — 3-way switches at bottom and top here.",
    "examTrap": "The trigger is 6 or more risers (not 8 or 10), and an intermediate landing needs a switch ONLY if that landing includes an entryway (door).",
    "walkthrough": [
      "Rule lookup: NEC 2023 210.70(A)(2)(3) requires a wall switch at each floor level and landing level that includes an entryway where interior stairways have six or more risers between floor levels.",
      "Check risers & landing: 14 risers >= 6 risers (triggers multi-level switching); the intermediate half-landing has NO entryway, so no switch is required on the landing.",
      "Control solution: Install 3-way wall switches at the first-floor bottom and second-floor top (or listed dimmers/automatic controls with manual override).",
      "Field takeaway: Rough in 14/3 travelers between top and bottom stair boxes — and don't forget a neutral at both switch boxes per 404.2(C) if using smart dimmers."
    ]
  },
  {
    "id": "nec-71",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.42 & 220.52",
    "citation": "NEC 2023 · 220.45, Table 220.45 & 220.52",
    "prompt": "Using the Standard Dwelling Load Calculation for a 2,600 sq ft single-family home in Ocala (3 VA/sq ft general lighting, two 20A kitchen SABCs at 1,500 VA each, and one 20A laundry circuit at 1,500 VA), apply Table 220.45 (first 3,000 VA @ 100%, remainder up to 120,000 VA @ 35%). What is the net general lighting/SABC/laundry demand load?",
    "options": [
      "4,305 VA (35% applied to the entire 12,300 VA subtotal)",
      "6,255 VA (3,000 VA @ 100% + 9,300 VA @ 35%)",
      "7,800 VA (2,600 sq ft × 3 VA/sq ft before SABC addition)",
      "9,180 VA (general lighting at 35% + SABC/laundry at 100%)"
    ],
    "correctIndex": 1,
    "takeaway": "Combine general lighting (7,800 VA) + two SABCs (3,000 VA) + laundry (1,500 VA) = 12,300 VA gross; take first 3,000 VA at 100% + remaining 9,300 VA at 35% (3,255 VA) = 6,255 VA net demand.",
    "examTrap": "Do NOT apply 35% to the entire 12,300 VA (forgetting the first 3,000 VA @ 100%), and do NOT keep the SABCs/laundry at 100% separately — 220.52 explicitly permits lumping them into the lighting demand table!",
    "walkthrough": [
      "Gross subtotal: General lighting = 2,600 sq ft × 3 VA/sq ft = 7,800 VA. Two SABCs (220.52(A)) = 2 × 1,500 = 3,000 VA. One laundry (220.52(B)) = 1,500 VA. Total = 12,300 VA.",
      "Apply Table 220.45 (formerly 220.42): First 3,000 VA @ 100% = 3,000 VA.",
      "Remainder calculation: 12,300 VA - 3,000 VA = 9,300 VA @ 35% = 3,255 VA.",
      "Final demand: 3,000 VA + 3,255 VA = 6,255 VA net general lighting, small-appliance, and laundry demand load."
    ]
  },
  {
    "id": "nec-72",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.53",
    "citation": "NEC 2023 · 220.53",
    "prompt": "Under the Standard Dwelling Load Calculation (NEC 2023 220.53) for a new home in Kissimmee, the fastened-in-place appliances are: a 1,200 VA dishwasher, a 900 VA garbage disposal, a 1,100 VA built-in microwave, and a 4,500 VA electric tank water heater (no range, dryer, or HVAC included in this group). What is the net appliance demand VA?",
    "options": [
      "7,700 VA (100% of all four fastened-in-place appliances)",
      "5,775 VA (75% demand factor applied to 7,700 VA total)",
      "6,900 VA (75% on small appliances + 100% on water heater)",
      "4,620 VA (60% demand factor applied to 7,700 VA total)"
    ],
    "correctIndex": 1,
    "takeaway": "When 4 or more fastened-in-place appliances (excluding ranges, dryers, space heating, A/C, and EVSE) are served by the same dwelling feeder/service, NEC 220.53 allows a 75% demand factor: 7,700 × 0.75 = 5,775 VA.",
    "examTrap": "If there are only 3 fastened-in-place appliances, you MUST use 100% (no 75% factor!); the 75% factor kicks in at 4 or more qualifying appliances, and water heaters DO qualify as fastened-in-place!",
    "walkthrough": [
      "Rule lookup: NEC 2023 220.53 permits a 75% demand factor for the nameplate rating load of 4 or more fastened-in-place appliances (excluding ranges, dryers, space heating, A/C, and EVSE).",
      "Count & sum qualifying loads: Dishwasher (1,200) + disposal (900) + built-in microwave (1,100) + electric water heater (4,500) = 4 qualifying appliances = 7,700 VA total.",
      "Apply 75% factor: 7,700 VA × 0.75 = 5,775 VA net fastened-in-place appliance demand.",
      "Field takeaway: Under NEC 2023, EVSE (Article 625) is explicitly excluded from the 220.53 75% appliance discount — always carry EV chargers at 100% (or 7,200 VA minimum / nameplate) unless EMS-managed."
    ]
  },
  {
    "id": "nec-73",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.54",
    "citation": "NEC 2023 · 220.54",
    "prompt": "On a standard dwelling service calculation in Tampa, the builder's appliance schedule lists a 240V electric clothes dryer with a nameplate rating of 4,200 VA (and a second duplex unit next door has a 5,800 VA nameplate dryer). Per NEC 2023 220.54, what VA must be used for the 4,200 VA unit and the 5,800 VA unit respectively?",
    "options": [
      "4,200 VA for the first unit and 5,800 VA for the second unit",
      "5,000 VA for the first unit and 5,000 VA for the second unit",
      "5,000 VA for the first unit and 5,800 VA for the second unit",
      "5,250 VA for the first unit and 7,250 VA for the second unit"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 220.54 requires using 5,000 VA (watts) OR the nameplate rating, WHICHEVER IS LARGER, for each household electric clothes dryer — so 4,200 VA bumps up to 5,000 VA, while 5,800 VA stays at 5,800 VA.",
    "examTrap": "Don't cap a 5,800 VA dryer at 5,000 VA, and don't enter 4,200 VA below the 5,000 VA code floor — also note 220.54 applies to the Standard method (Optional method 220.82 uses actual nameplate VA).",
    "walkthrough": [
      "Rule lookup: NEC 2023 220.54 states the load for household electric clothes dryers in a dwelling unit shall be either 5,000 VA (watts) or the nameplate rating, whichever is larger, for each dryer served.",
      "Unit 1 check: Nameplate = 4,200 VA < 5,000 VA floor -> must enter 5,000 VA.",
      "Unit 2 check: Nameplate = 5,800 VA > 5,000 VA floor -> must enter 5,800 VA.",
      "Field takeaway: On multifamily apartment buildings with 5+ dryers, Table 220.54 demand factors kick in (e.g., 5 dryers = 85%), always applied to the larger of 5,000 VA or nameplate."
    ]
  },
  {
    "id": "nec-74",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "Table 220.55 Note 1",
    "citation": "NEC 2023 · Table 220.55 Column C & Note 1",
    "prompt": "You are calculating the Standard Method service demand for a single-family custom home in Sarasota featuring one 15 kW (15,000 VA), 240V household electric range. Using NEC 2023 Table 220.55 Column C (1 range = 8 kW) and Note 1 (+5% per kW over 12 kW), what is the calculated range demand load?",
    "options": [
      "8,000 VA (Column C base for one household electric range)",
      "12,000 VA (80% demand factor applied to 15,000 VA nameplate)",
      "15,000 VA (full nameplate required for ranges above 12 kW)",
      "9,200 VA (8 kW increased by 15% for 3 kW over 12 kW)"
    ],
    "correctIndex": 3,
    "takeaway": "For a single range rated >12 kW through 27 kW, Table 220.55 Note 1 increases Column C (8 kW) by 5% for each kW (or major fraction) above 12 kW: 15 - 12 = 3 kW -> +15% -> 8 kW × 1.15 = 9.2 kW (9,200 VA).",
    "examTrap": "Do NOT add 3 kW directly to 8 kW (11 kW is wrong!) — Note 1 adds 5% PER kW over 12 kW to Column C: 3 × 5% = 15%, and 8,000 × 1.15 = 9,200 VA.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Table 220.55 Column C lists 8 kW maximum demand for one household electric range rated not over 12 kW.",
      "Apply Note 1: For ranges individually rated over 12 kW through 27 kW, increase Column C by 5% for each additional kW (or major fraction >=0.5 kW) above 12 kW.",
      "Calculation: 15 kW - 12 kW = 3 kW excess. Percentage increase = 3 × 5% = 15%. Demand = 8,000 VA × 1.15 = 9,200 VA.",
      "Field takeaway: For a 15 kW range branch circuit (Note 4), 9,200 VA / 240 V = 38.3 A -> a 40A breaker with #8 Cu THHN (or 50A with #6 Cu) cleanly handles this 15 kW range."
    ]
  },
  {
    "id": "nec-75",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.60",
    "citation": "NEC 2023 · 220.60",
    "prompt": "On a Standard Method dwelling load calculation in Lakeland, a home has a 240V 4-ton central air conditioner drawing 25A (6,000 VA) and a 10 kW (10,000 VA) central electric furnace wired through a thermostat interlock so heating and cooling can never operate simultaneously. Under NEC 2023 220.60, what HVAC load is entered?",
    "options": [
      "10,000 VA (omit the smaller 6,000 VA noncoincident A/C load)",
      "16,000 VA (include both 6,000 VA A/C and 10,000 VA furnace)",
      "11,500 VA (100% of A/C + 55% of electric furnace)",
      "6,000 VA (air conditioning governs in Florida climate zones)"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 220.60 (Noncoincident Loads), where it is unlikely that two or more noncoincident loads will be used simultaneously, omit the smaller load (6,000 VA A/C) and include only the larger (10,000 VA heat).",
    "examTrap": "Only omit the smaller load when they truly cannot run together! If a heat pump compressor CAN run simultaneously with 10 kW defrost strip heat (no interlock), they ARE coincident and both count (100% + 100% in Standard, or 100% + 65% in Optional 220.82(C)(4)).",
    "walkthrough": [
      "Rule lookup: NEC 2023 220.60 permits omitting the smaller of two noncoincident loads when it is unlikely they will be used simultaneously.",
      "Compare loads: Central A/C = 25 A × 240 V = 6,000 VA. Electric furnace = 10,000 VA (larger).",
      "Determine load: Because the thermostat interlock prevents simultaneous A/C and furnace operation, omit 6,000 VA and enter 10,000 VA.",
      "Field takeaway: In the Standard method, don't forget to also check 220.50 (largest motor +25%) if A/C is the larger load — here 10,000 VA resistive heat beats 6,000 VA A/C (even with 125% = 7,500 VA)."
    ]
  },
  {
    "id": "nec-76",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.82(B)",
    "citation": "NEC 2023 · 220.82(B)",
    "prompt": "On an Optional Dwelling Load Calculation (NEC 2023 220.82(B)) for a 3,000 sq ft Florida home in Winter Garden, your general loads subtotal (general lighting at 3 VA/sq ft, two SABCs, laundry, range, dryer, water heater, and fixed appliances at nameplate) equals 42,000 VA. Applying 220.82(B), what is the net general load before adding HVAC?",
    "options": [
      "16,800 VA (40% applied to the entire 42,000 VA subtotal)",
      "21,800 VA (8,000 VA @ 100% + 34,000 VA @ 40%)",
      "24,400 VA (10,000 VA @ 100% + 32,000 VA @ 45%)",
      "22,800 VA (10,000 VA @ 100% + 32,000 VA @ 40%)"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 220.82(B) (New Dwelling Optional Method), take the first 10,000 VA of general loads at 100% and the remainder at 40%: 10,000 + (32,000 × 0.40) = 22,800 VA.",
    "examTrap": "Do NOT confuse 220.82(B) (new dwelling: first 10,000 VA @ 100%) with 220.83(A) (existing dwelling: first 8,000 VA @ 100%) — using 8,000 VA here wrongly yields 21,800 VA!",
    "walkthrough": [
      "Rule lookup: NEC 2023 220.82(B) requires summing general lighting (3 VA/sq ft), 1,500 VA per SABC/laundry, and nameplate VA of all fastened-in-place appliances, ranges, and dryers (42,000 VA here).",
      "Tier 1 demand: First 10,000 VA at 100% = 10,000 VA.",
      "Tier 2 demand: Remainder = 42,000 VA - 10,000 VA = 32,000 VA × 40% (0.40) = 12,800 VA.",
      "Total general demand: 10,000 VA + 12,800 VA = 22,800 VA (next add the largest HVAC load from 220.82(C) and divide by 240 V to size the service)."
    ]
  },
  {
    "id": "nec-77",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.82(C)(4)",
    "citation": "NEC 2023 · 220.82(C)(4)",
    "prompt": "On a 240V single-family home in Ocala using the Optional Method (NEC 2023 220.82(C)), the mechanical schedule specifies a 5-ton heat pump with a 23A compressor (5,520 VA) and a 15 kW (15,000 VA) auxiliary electric heat strip kit with NO interlock preventing simultaneous operation during defrost. What HVAC VA must be added under 220.82(C)(4)?",
    "options": [
      "20,520 VA (100% of compressor + 100% of 15 kW heat strip)",
      "15,000 VA (100% of 15 kW strip heat; omit compressor)",
      "13,338 VA (65% applied to combined 20,520 VA total)",
      "15,270 VA (100% of 5,520 VA compressor + 65% of 15 kW heat)"
    ],
    "correctIndex": 3,
    "takeaway": "Under 220.82(C)(4), when a heat pump compressor can run simultaneously with supplemental electric heat, calculate 100% of the compressor (5,520 VA) + 65% of the supplemental strip heat (9,750 VA) = 15,270 VA.",
    "examTrap": "Even though 15 kW strip heat is large, omitting the compressor (15,000 VA) under-sizes the load by 270 VA, and taking 100% of both (20,520 VA) over-sizes the service by over 5 kVA!",
    "walkthrough": [
      "Rule lookup: NEC 2023 220.82(C) requires taking the largest of items (1) through (6); item (4) governs heat pumps with supplemental electric heating without an interlock.",
      "Compressor portion: 100% of 23 A × 240 V = 5,520 VA.",
      "Supplemental heat portion: 65% of 15,000 VA = 0.65 × 15,000 = 9,750 VA.",
      "Total HVAC demand: 5,520 VA + 9,750 VA = 15,270 VA (larger than 100% A/C alone [5,520 VA] or 65% heat alone [9,750 VA], so 15,270 VA governs)."
    ]
  },
  {
    "id": "nec-78",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "625.41 & 625.42",
    "citation": "NEC 2023 · 625.41, 625.42(A) & 220.57",
    "prompt": "A homeowner in Tampa with an existing 200A service (calculated load already at 178A) wants to install a hardwired 240V, 48A Level 2 EV charger (11,520 VA). Without upgrading the 200A service, what branch-circuit rating is required by 625.41, and how can NEC 2023 625.42(A) allow this charger on the existing 200A service?",
    "options": [
      "60 A branch circuit; install a listed EMS (750.30) to limit feeder/service demand",
      "50 A branch circuit; apply a 40% EVSE demand factor under 220.82(B)",
      "60 A branch circuit; apply the 75% appliance demand factor under 220.53",
      "50 A branch circuit; mark the charger 'Nighttime Charging Only' at the panel"
    ],
    "correctIndex": 0,
    "takeaway": "EVSE is a continuous load requiring a 125% branch circuit (48A × 1.25 = 60A per 625.41), and NEC 625.42(A) permits using a listed Energy Management System (EMS per 750.30) to dynamically cap service demand without a 400A service upgrade.",
    "examTrap": "A sticker saying 'Charge at Night Only' is NOT code-compliant, and NEC 2023 220.57 requires carrying EVSE at 100% (7,200 VA or nameplate) UNLESS a listed EMS (625.42(A)) or adjustable-current setting (625.42(B)) limits the load.",
    "walkthrough": [
      "Branch-circuit sizing (625.41): EVSE is a continuous load: 48 A × 1.25 = 60 A minimum OCPD and conductor ampacity (#6 Cu THWN-2 in conduit).",
      "Service capacity check: 178 A existing + 48 A EVSE = 226 A > 200 A service — without load management, a 400A service upgrade would be required.",
      "EMS solution (625.42(A)): A listed Energy Management System (Art. 750) monitors service current and automatically pauses or throttles the EVSE so total service load stays <= 200 A.",
      "Field takeaway: Offering a listed EV load-management controller (like DCC/Span/Wallbox Power Boost) saves Florida homeowners $5,000+ over a utility service upgrade while staying 100% NEC 2023 compliant."
    ]
  },
  {
    "id": "nec-79",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.83(A)",
    "citation": "NEC 2023 · 220.83(A)",
    "prompt": "You are adding a 240V hot tub and kitchen remodel to an existing 1998 single-family home in Clearwater with a 150A service, adding NO new A/C or electric space heating. Under NEC 2023 220.83(A) (Existing Dwelling Optional Method), total existing + new general loads equal 38,000 VA. What is the calculated demand load?",
    "options": [
      "21,200 VA (10,000 VA @ 100% + 28,000 VA @ 40%)",
      "15,200 VA (40% applied to the entire 38,000 VA total)",
      "20,000 VA (8,000 VA @ 100% + 30,000 VA @ 40%)",
      "19,000 VA (8,000 VA @ 100% + 30,000 VA @ 36.7%)"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 220.83(A) (Existing Dwelling — no new A/C or space heat) takes the first 8,000 VA at 100% and the remainder at 40%: 8,000 + (30,000 × 0.40) = 20,000 VA.",
    "examTrap": "Watch the 8,000 VA vs. 10,000 VA split! New dwellings (220.82) use 10,000 VA @ 100%, whereas existing dwellings (220.83) use 8,000 VA @ 100% + 40% of the remainder.",
    "walkthrough": [
      "Rule lookup: NEC 2023 220.83(A) applies to existing dwelling units where additional air-conditioning or electric space-heating equipment is NOT being installed.",
      "Tier 1 demand: First 8,000 VA at 100% = 8,000 VA.",
      "Tier 2 demand: Remainder = 38,000 VA - 8,000 VA = 30,000 VA × 40% (0.40) = 12,000 VA.",
      "Total demand: 8,000 VA + 12,000 VA = 20,000 VA (20,000 / 240 V = 83.3 A, well within the existing 150 A service)."
    ]
  },
  {
    "id": "nec-80",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "702.4(A)(2)",
    "citation": "NEC 2023 · 702.4(A)(2)(a) & (b)",
    "prompt": "A homeowner in Sarasota installs a 22 kW (91.7A @ 240V) whole-house natural-gas standby generator with a 200A Automatic Transfer Switch (ATS) ahead of their main panel, whose NEC Art. 220 calculated load is 138A (33.1 kVA). Without adding load-shedding modules, does this installation comply with NEC 2023 702.4(A)(2)(b)?",
    "options": [
      "Yes — homeowners can manually shut off A/C breakers during a Florida hurricane outage",
      "Yes — a 22 kW generator covers any 200 A residential panel using a 65% standby factor",
      "No — an ATS requires generator capacity >= full calculated load OR automatic load management",
      "No — residential standby generators over 15 kW require a 400 A manual transfer switch"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 702.4(A)(2)(b), when automatic transfer equipment (ATS) is used, the optional standby generator must be sized to carry the FULL calculated load of all connected circuits, UNLESS automatic load management (load shedding) sheds excess loads.",
    "examTrap": "Manual load selection by the homeowner is allowed ONLY with a MANUAL transfer switch (702.4(A)(2)(a)) — with an ATS, the generator could auto-start while the homeowner is out of town and overload immediately!",
    "walkthrough": [
      "Rule lookup: NEC 2023 702.4(A)(2)(b) governs optional standby systems with Automatic Transfer Equipment (ATS).",
      "Capacity comparison: Generator output = 22 kW (91.7 A @ 240 V) vs. full Art. 220 calculated load = 33.1 kVA (138 A). The generator is 11.1 kVA short of full load.",
      "Compliance options: Either (1) upsize the generator >= 33.1 kVA, (2) move selected loads to a smaller critical-loads subpanel, OR (3) install listed automatic load-management (HVAC/range/EV shed) modules.",
      "Field takeaway: On Florida Generac/Kohler 22–26 kW whole-home ATS installs, always include Smart Management Modules (SMMs) for A/C units, electric water heaters, and EV chargers so the job passes permit review."
    ]
  },
  {
    "id": "nec-81",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "Table 220.12",
    "citation": "NEC 2023 · Table 220.12 & Note a",
    "prompt": "You are calculating the commercial service general lighting demand for a new 12,000 sq ft corporate office building in Orlando (208Y/120V 3-phase). NEC 2023 Table 220.12 lists Office Buildings at 1.3 VA/sq ft (with Note a). What total general lighting VA must be entered into the commercial service load calculation?",
    "options": [
      "19,500 VA (12,000 × 1.3 VA/sq ft × 1.25 continuous factor)",
      "12,000 VA (1.0 VA/sq ft for modern commercial LED offices)",
      "42,000 VA (3.5 VA/sq ft using legacy NEC 2017 office rate)",
      "15,600 VA (12,000 × 1.3 VA/sq ft; 125% already included)"
    ],
    "correctIndex": 3,
    "takeaway": "Per NEC 2023 Table 220.12, Office Buildings use 1.3 VA/sq ft AND Note a explicitly states the 125% continuous-load multiplier is ALREADY included: 12,000 × 1.3 = 15,600 VA (do NOT multiply by 1.25 again!).",
    "examTrap": "Multiplying Table 220.12 by 1.25 a second time (19,500 VA) is one of the top NEC 2020/2023 commercial exam traps — Note a confirms the 125% continuous factor is baked right into the unit load!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Table 220.12 specifies a general lighting unit load of 1.3 VA/sq ft for Office Buildings (reduced from 3.5 VA/sq ft in older editions to reflect LED energy codes).",
      "Check Note a: Table 220.12 Note a explicitly states that the 125% multiplier for continuous loads (215.2 / 230.42) is ALREADY included in the Table 220.12 unit loads.",
      "Calculation: 12,000 sq ft × 1.3 VA/sq ft = 15,600 VA (no extra 1.25× multiplier).",
      "Field takeaway: Remember Note a applies ONLY to the non-dwelling values in Table 220.12 — actual connected sign lighting, show-window lighting, and track lighting still get their own 125% continuous multiplier."
    ]
  },
  {
    "id": "nec-82",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.14(I) & Table 220.44",
    "citation": "NEC 2023 · 220.14(I) & Table 220.47 (formerly 220.44)",
    "prompt": "On a commercial office TI in Tampa, the floor plan calls for 110 general-purpose 120V duplex receptacles (non-continuous). Using NEC 2023 220.14(I) (180 VA per yoke) and the non-dwelling receptacle demand table (first 10,000 VA @ 100%, remainder @ 50%), what is the net receptacle demand load for the feeder?",
    "options": [
      "19,800 VA (110 receptacles × 180 VA at 100% demand)",
      "9,900 VA (50% applied to the entire 19,800 VA subtotal)",
      "14,900 VA (10,000 VA @ 100% + 9,800 VA @ 50%)",
      "17,350 VA (10,000 VA @ 100% + 9,800 VA @ 75%)"
    ],
    "correctIndex": 2,
    "takeaway": "Calculate gross load at 180 VA per duplex yoke (110 × 180 = 19,800 VA), then apply the non-dwelling receptacle demand table: first 10,000 VA @ 100% + remaining 9,800 VA @ 50% (4,900 VA) = 14,900 VA.",
    "examTrap": "Forgetting the 10,000 VA @ 100% tier (9,900 VA) under-sizes the feeder, while counting each plug-in slot separately instead of per yoke (1 duplex = 180 VA) doubles the load!",
    "walkthrough": [
      "Rule lookup: NEC 2023 220.14(I) calculates each single or multiple receptacle on one strap (duplex yoke) at not less than 180 VA.",
      "Gross receptacle load: 110 duplex yokes × 180 VA = 19,800 VA.",
      "Apply demand table (NEC 2023 Table 220.47 / formerly 220.44): First 10,000 VA @ 100% = 10,000 VA; remainder (19,800 - 10,000 = 9,800 VA) @ 50% = 4,900 VA.",
      "Net demand: 10,000 VA + 4,900 VA = 14,900 VA (note: on a 120V 20A commercial branch circuit, 2,400 VA ÷ 180 VA = 13 duplex receptacles max per circuit)."
    ]
  },
  {
    "id": "nec-83",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.14(H)",
    "citation": "NEC 2023 · 220.14(H)(1) & (H)(2)",
    "prompt": "On a commercial electronics testing lab build-out in Jacksonville, you install 40 linear feet of heavy-duty multioutlet assembly (Wiremold plugmold) along workbenches where test instruments are likely to be used SIMULTANEOUSLY. Under NEC 2023 220.14(H)(2), what minimum VA load must be calculated for this 40-ft assembly?",
    "options": [
      "1,440 VA (180 VA per 5 ft of assembly: 8 × 180 VA)",
      "3,600 VA (90 VA per 1 ft of assembly: 40 × 90 VA)",
      "7,200 VA (180 VA per 1 ft of assembly: 40 × 180 VA)",
      "9,000 VA (180 VA per 1 ft × 1.25 continuous factor)"
    ],
    "correctIndex": 2,
    "takeaway": "For fixed multioutlet assemblies in non-dwelling occupancies, NEC 220.14(H)(2) requires 180 VA for EACH 1 foot (or fraction) where appliances are likely to be used simultaneously: 40 × 180 = 7,200 VA.",
    "examTrap": "Watch the word 'simultaneously'! Non-simultaneous use (220.14(H)(1)) is 180 VA per 5 ft (1,440 VA here), whereas simultaneous bench use (220.14(H)(2)) is 5× higher — 180 VA per 1 ft (7,200 VA)!",
    "walkthrough": [
      "Rule lookup: NEC 2023 220.14(H) splits fixed multioutlet assemblies into two categories based on simultaneous appliance use.",
      "Select rule: Because test instruments on the lab benches are likely to operate simultaneously, 220.14(H)(2) governs: 180 VA for each 1 ft (300 mm) or fraction thereof.",
      "Calculation: 40 ft × 180 VA/ft = 7,200 VA minimum load (no extra 1.25× unless specifically designated continuous).",
      "Field takeaway: At 2,400 VA per 20A 120V circuit, 7,200 VA requires at least three dedicated 20A branch circuits feeding this 40-ft workbench plugmold (13 ft max per circuit)."
    ]
  },
  {
    "id": "nec-84",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "Table 220.56",
    "citation": "NEC 2023 · Table 220.56",
    "prompt": "You are sizing the 208Y/120V 3-phase service for a new restaurant TI in Orlando with 6 pieces of thermostatically controlled commercial kitchen equipment totaling 64,000 VA (largest two pieces are 16 kVA and 14 kVA). Using NEC 2023 Table 220.56 (6 or more units = 65%), what is the calculated commercial kitchen demand load?",
    "options": [
      "44,800 VA (70% demand factor applied to 64,000 VA)",
      "64,000 VA (100% required for all commercial kitchen loads)",
      "30,000 VA (sum of the two largest kitchen equipment loads)",
      "41,600 VA (65% × 64,000 VA, verified >= 30,000 VA floor)"
    ],
    "correctIndex": 3,
    "takeaway": "For 6 or more commercial kitchen units, Table 220.56 applies a 65% demand factor (64,000 × 0.65 = 41,600 VA), and 220.56 requires checking that the result is never less than the sum of the two largest loads (30,000 VA).",
    "examTrap": "Always check the 220.56 floor rule! The calculated kitchen feeder demand can NEVER be less than the sum of the largest two kitchen equipment loads (16 + 14 = 30 kVA here; 41.6 kVA passes cleanly).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Table 220.56 provides demand factors for commercial kitchen equipment: 1–2 units = 100%, 3 = 90%, 4 = 80%, 5 = 70%, 6 and over = 65%.",
      "Apply demand factor: 6 qualifying units -> 65% × 64,000 VA = 41,600 VA.",
      "Verify minimum floor (220.56): Sum of the two largest pieces = 16,000 VA + 14,000 VA = 30,000 VA. Since 41,600 VA >= 30,000 VA, 41,600 VA is compliant.",
      "Field takeaway: Do NOT include kitchen space heating, exhaust hood makeup air, or dishroom lighting inside Table 220.56 — only thermostatically controlled or intermittently used commercial kitchen equipment qualifies."
    ]
  },
  {
    "id": "nec-85",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.14(F) & 600.5(A)",
    "citation": "NEC 2023 · 220.14(F) & 600.5(A)",
    "prompt": "On a new 3-suite retail strip center shell build in Kissimmee (each ground-floor suite has its own pedestrian entrance accessible to customers), no tenant signs have been ordered yet. Under NEC 2023 600.5(A) and 220.14(F), what branch-circuit rough-in and total service load VA must be included for the three suites?",
    "options": [
      "One shared 20 A sign circuit for the building, calculated at 1,200 VA total",
      "One dedicated 20 A sign circuit per suite, calculated at 1,800 VA each (5,400 VA)",
      "One dedicated 15 A sign circuit per suite, calculated at 1,200 VA each (3,600 VA)",
      "One dedicated 20 A sign circuit per suite, calculated at 1,200 VA each (3,600 VA)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 600.5(A) requires at least one dedicated 20A sign branch circuit for EACH commercial occupancy with a ground-floor pedestrian entrance, and 220.14(F) requires calculating at least 1,200 VA per required sign outlet (3 × 1,200 = 3,600 VA).",
    "examTrap": "A single shared house-panel sign circuit fails 600.5(A) — EACH tenant occupancy with a pedestrian entrance needs its own dedicated 20A circuit (with no other loads) and 1,200 VA minimum in the load calc!",
    "walkthrough": [
      "Rule lookup: NEC 2023 600.5(A) mandates at least one outlet supplied by a dedicated 20A branch circuit (serving no other load) for sign and outline lighting at each commercial building and each commercial occupancy accessible to pedestrians.",
      "Load rule: NEC 2023 220.14(F) requires sign and outline lighting outlets to be calculated at a minimum of 1,200 VA for each required branch circuit specified in 600.5(A).",
      "Calculation: 3 retail suites × 1,200 VA = 3,600 VA total minimum sign load (also verify whether continuous 125% applies if actual connected sign load exceeds 1,200 VA).",
      "Field takeaway: Stub a 3/4-in. EMT conduit with a 20A circuit and weatherproof j-box through the parapet fascia above every retail suite on vanilla-shell bids so you never cut finished stucco later."
    ]
  },
  {
    "id": "nec-86",
    "topic": "Services & Working Space",
    "section": "230.24(B)",
    "citation": "NEC 2023 · 230.24(B)(1)–(4)",
    "prompt": "You are setting a 2-in. rigid steel weatherhead mast for a 200A 120/240V overhead service drop on a commercial retail building in Lakeland. The utility drop crosses directly over a commercial parking lot and delivery driveway subject to box-truck traffic. What minimum vertical clearance above finished grade does NEC 2023 230.24(B) require?",
    "options": [
      "10 ft minimum clearance (standard for 120/240 V services)",
      "12 ft minimum clearance (driveways up to 300 V to ground)",
      "15 ft minimum clearance (commercial driveways <=300 V)",
      "18 ft minimum clearance (areas subject to truck traffic)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 230.24(B)(4) mandates at least 18 ft vertical clearance over public streets, alleys, roads, parking areas subject to truck traffic, and driveways on other than residential property.",
    "examTrap": "Do NOT use the 12-ft residential driveway clearance (230.24(B)(2)) on a commercial parking lot or delivery lane — commercial areas subject to truck traffic ALWAYS require 18 ft minimum!",
    "walkthrough": [
      "Rule lookup: NEC 2023 230.24(B)(1)–(4) sets vertical clearances for overhead service-drop conductors not exceeding 600V.",
      "Compare tiers: 10 ft = sidewalks/pedestrians only (<=150V to ground); 12 ft = residential property & driveways (<=300V to ground); 15 ft = same >300V to ground; 18 ft = public streets, parking areas subject to truck traffic, and commercial driveways.",
      "Apply to scenario: Commercial parking lot & delivery driveway with box-truck traffic falls squarely under 230.24(B)(4) -> 18 ft minimum.",
      "Field takeaway: Account for mid-span wire sag and utility attachment height before cutting the rigid mast — Duke Energy and FPL will refuse to energize a drop that sags even 6 in. below 18 ft."
    ]
  },
  {
    "id": "nec-87",
    "topic": "Services & Working Space",
    "section": "230.71(B)",
    "citation": "NEC 2023 · 230.71(B)",
    "prompt": "On a commercial warehouse service upgrade in Orlando, a supplier quotes a 400A main-lug-only (MLO) split-bus style panelboard with six 2-pole/3-pole breakers inside ONE single panelboard enclosure acting as the six service disconnects (no single main breaker). Why does NEC 2023 230.71(B) reject this panelboard?",
    "options": [
      "Commercial services are limited to a maximum of four service disconnects total",
      "Two to six service disconnects require separate enclosures or isolated compartments",
      "Service disconnects over 200 A must be fusible switches rather than circuit breakers",
      "Six service disconnects are permitted only on 480Y/277 V commercial switchboards"
    ],
    "correctIndex": 1,
    "takeaway": "Since NEC 2020/2023, 230.71(B) prohibits putting 2 to 6 service disconnects inside ONE single panelboard — multiple service disconnects must be in separate enclosures, separate vertical switchboard sections, or separate switchgear compartments.",
    "examTrap": "The classic '6-throw rule inside one MLO panel' is DEAD under NEC 2023! A single panelboard can only have ONE service disconnect (main breaker) so a tech shutting off the main isn't exposed to live line-side busbars.",
    "walkthrough": [
      "Rule lookup: NEC 2023 230.71(B) allows up to six service disconnects ONLY when installed in: (1) separate enclosures, (2) a meter center, (3) separate vertical switchboard sections with barriers, or (4) separate switchgear compartments.",
      "Safety reason: With 6 breakers inside one MLO panelboard, turning off one breaker leaves live unfused service busbars exposed across the entire enclosure.",
      "Violation: Putting six service disconnects inside one single panelboard enclosure violates 230.71(B).",
      "Field takeaway: On 400A services, either order a single 400A main-breaker panel/switchboard OR split out of a wireway into two separate 200A enclosed main disconnects mounted side-by-side."
    ]
  },
  {
    "id": "nec-88",
    "topic": "Services & Working Space",
    "section": "230.67",
    "citation": "NEC 2023 · 230.67(A)–(D)",
    "prompt": "You are replacing a corroded 200A main panel and meter base on a 1988 single-family home in St. Petersburg (same 200A rating, exact same location). Your helper says a Surge-Protective Device (SPD) is only required on brand-new homes. What does NEC 2023 230.67(A)–(D) actually require?",
    "options": [
      "No SPD required — 230.67 applies strictly to newly constructed dwelling services",
      "A Type 3 plug-in surge strip at the homeowner's TV satisfies 230.67 on replacements",
      "A Type 1 or Type 2 SPD is mandatory on both new AND replaced dwelling services",
      "A Type 1 SPD is required only when the home has a standby generator installed"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 2023 230.67(A)–(D) requires a Type 1 or Type 2 Surge-Protective Device (SPD) at the service equipment for all dwelling units (plus dorms, hotel guest rooms, and nursing homes) — explicitly including service equipment REPLACEMENTS!",
    "examTrap": "A Type 3 point-of-use power strip does NOT comply (must be Type 1 or Type 2 integral to or immediately adjacent to the service equipment), and 230.67(D) expressly covers panel/service replacements!",
    "walkthrough": [
      "Rule lookup: NEC 2023 230.67(A) requires all services supplying dwelling units to be provided with a Surge-Protective Device (SPD).",
      "Type & location (230.67(B)–(C)): The SPD must be a Type 1 or Type 2 device, installed as an integral part of the service equipment or located immediately adjacent thereto.",
      "Replacement rule (230.67(D)): Where service equipment is replaced, ALL requirements of 230.67 apply — no grandfathering for existing homes.",
      "Field takeaway: In Florida (the lightning capital of the US), budget a Siemens Boltshield or Square D QO/Homeline plug-on Type 2 SPD on every single residential service changeout — short, straight leads give the lowest clamping voltage."
    ]
  },
  {
    "id": "nec-89",
    "topic": "Services & Working Space",
    "section": "230.95",
    "citation": "NEC 2023 · 230.95",
    "prompt": "On a commercial warehouse complex in Tampa, you are reviewing four proposed electrical services: (A) 800A 480Y/277V wye, (B) 1,200A 208Y/120V wye, (C) 1,200A 480V ungrounded delta, and (D) 1,200A 480Y/277V solidly grounded wye. Under NEC 2023 230.95, which service requires Ground-Fault Protection of Equipment (GFPE)?",
    "options": [
      "Service D only — solidly grounded wye, >150 V to ground, rated >=1,000 A",
      "Services B and D — every commercial service rated >=1,000 A requires GFPE",
      "Services A and D — every 480Y/277 V commercial service requires GFPE",
      "Services C and D — every 480 V service rated >=1,000 A requires GFPE"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 230.95 requires GFPE (max 1,200A setting, max 1-sec delay >=3,000A) ONLY when ALL three conditions are met: (1) solidly grounded wye, (2) >150V to ground (<=1,000V phase-to-phase), AND (3) service disconnect rated >=1,000A.",
    "examTrap": "Test all 3 triggers! Service A is <1,000A (800A), Service B is only 120V to ground (<=150V), and Service C is ungrounded delta — ONLY Service D triggers 230.95!",
    "walkthrough": [
      "Rule lookup: NEC 2023 230.95 requires GFPE for solidly grounded wye electrical services of more than 150 volts to ground (but not exceeding 1,000V phase-to-phase) for each service disconnect rated 1,000 amperes or more.",
      "Eliminate A, B, C: (A) 800A < 1,000A threshold; (B) 208Y/120V is 120V to ground (not >150V); (C) ungrounded delta is not solidly grounded wye.",
      "Confirm D: 1,200A (>=1,000A), 480Y/277V (277V to ground >150V), solidly grounded wye -> GFPE is mandatory (and must be performance-tested on site when first installed per 230.95(C)).",
      "Field takeaway: High-amp 277V arcing ground faults don't draw enough current to trip a 1,200A thermal-magnetic main instantaneously and will vaporize switchgear — GFPE trips within 1 second to save the gear."
    ]
  },
  {
    "id": "nec-90",
    "topic": "Services & Working Space",
    "section": "408.36 & 408.41",
    "citation": "NEC 2023 · 408.41",
    "prompt": "While making up a 200A 40-circuit Siemens residential panelboard in Clermont, your apprentice lands two #12 white neutral conductors under a single screw terminal on the neutral busbar, arguing that the panel label permits two #12 conductors per hole on that bar. Why does NEC 2023 408.41 fail this termination?",
    "options": [
      "Each grounded (neutral) conductor must terminate in its own individual terminal",
      "Two neutrals may share a terminal only if they belong to the same phase leg",
      "Two neutrals may share a terminal only in residential panels rated <=200 A",
      "Neutral conductors #12 AWG and smaller may be double-lugged if twisted together"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 408.41 strictly mandates that EACH grounded (neutral) conductor inside a panelboard terminate in an INDIVIDUAL terminal that is not also used for another conductor — even if the bar is listed for two EGCs per hole!",
    "examTrap": "Panel labels frequently allow 2 or 3 EGCs (bare/green grounds) under one lug, which tricks apprentices into double-lugging white neutrals! Removing one double-lugged neutral during live troubleshooting can open the other circuit's neutral and float it to 120V!",
    "walkthrough": [
      "Rule lookup: NEC 2023 408.41 states: 'Each grounded conductor shall terminate within the panelboard in an individual terminal that is not also used for another conductor.'",
      "Safety physics: If two neutrals share one screw, loosening that screw to troubleshoot Circuit A accidentally opens Circuit B's return path, energizing Circuit B's neutral wire to 120V and risking shock or equipment damage.",
      "Compare to EGCs: Equipment grounding conductors (green/bare) carry zero normal current and MAY be doubled/tripled under one screw ONLY when the panelboard listing/label specifically allows it (110.14(A)).",
      "Field takeaway: One white wire per hole, every time — no exceptions in any residential or commercial panelboard."
    ]
  },
  {
    "id": "nec-91",
    "topic": "Services & Working Space",
    "section": "Table 110.26(A)(1)",
    "citation": "NEC 2023 · Table 110.26(A)(1)",
    "prompt": "In a commercial electrical room in Orlando, you are mounting a 400A 480Y/277V panelboard directly across a narrow aisle from an unpainted concrete masonry (CBS) block wall (no electrical equipment on the block wall). Under NEC 2023 Table 110.26(A)(1), which Condition applies and what minimum clear working depth is required?",
    "options": [
      "Condition 1 — 3 ft 0 in. (36 in.) minimum clear working depth",
      "Condition 3 — 4 ft 0 in. (48 in.) minimum clear working depth",
      "Condition 2 — 3 ft 0 in. (36 in.) minimum clear working depth",
      "Condition 2 — 3 ft 6 in. (42 in.) minimum clear working depth"
    ],
    "correctIndex": 3,
    "takeaway": "Concrete, brick, and tile walls are considered GROUNDED surfaces (Condition 2); for 480Y/277V (277V to ground -> 151–600V row), Table 110.26(A)(1) Condition 2 requires 3 ft 6 in. (42 in.) minimum depth.",
    "examTrap": "Two classic exam traps: (1) CBS block/concrete/tile walls are GROUNDED (Condition 2, NOT Condition 1 drywall!), and (2) use nominal voltage TO GROUND (277V -> 151–600V row), where Condition 2 jumps to 3.5 ft!",
    "walkthrough": [
      "Voltage-to-ground row: 480Y/277V has 277V nominal to ground, placing it in the 151–600V row of Table 110.26(A)(1).",
      "Identify Condition: Table 110.26(A)(1) explicitly notes that concrete, brick, or tile walls shall be considered as grounded — exposed live parts on one side and grounded parts on the other = Condition 2.",
      "Table lookup: Row '151–600V', Column 'Condition 2' = 3 ft 6 in. (42 in.) minimum clear working depth.",
      "Field takeaway: On Florida CBS block commercial rooms, framing a 480V closet with only 36 in. aisle width is an expensive tear-out — always verify >=42 in. against block walls and >=48 in. face-to-face (Condition 3)."
    ]
  },
  {
    "id": "nec-92",
    "topic": "Services & Working Space",
    "section": "110.26(C)(2) & (C)(3)",
    "citation": "NEC 2023 · 110.26(C)(2) & (C)(3)",
    "prompt": "A commercial electrical room in Tampa contains a 1,600A 480Y/277V main switchboard that is 8 ft wide, with only 4 ft of clear working depth in front of the gear. Under NEC 2023 110.26(C)(2) and (C)(3), what egress and personnel door hardware requirements apply to this electrical room?",
    "options": [
      "One 36-in. door opening inward with a standard commercial lever lockset",
      "Two entrances (>=24 in. × 6.5 ft) with outward-opening doors and panic hardware",
      "One 36-in. door at either end because the switchboard is under 2,000 A",
      "Two entrances required, but panic hardware applies only above 2,000 A"
    ],
    "correctIndex": 1,
    "takeaway": "Equipment rated >=1,200A AND >6 ft wide requires TWO entrances (>=24 in. wide × 6.5 ft high, one at each end) unless unobstructed egress or double working depth applies, AND doors for >=800A rooms must open outward with listed panic hardware (110.26(C)(3)).",
    "examTrap": "Watch both thresholds! Two entrances trigger at >=1,200A AND >6 ft wide (110.26(C)(2)), while outward-swinging doors with listed panic hardware trigger earlier at >=800A (110.26(C)(3))!",
    "walkthrough": [
      "Large equipment check (110.26(C)(2)): 1,600A (>=1,200A) AND 8 ft wide (>6 ft) triggers the two-entrance rule (each >=24 in. wide × 6.5 ft high, one at each end of the working space).",
      "Exception check: Double working depth (2 × 3.5 ft = 7 ft or 2 × 4 ft = 8 ft) is NOT met with only 4 ft of depth, so both entrances are mandatory.",
      "Door hardware (110.26(C)(3)): For equipment rated 800A or more, personnel doors within 25 ft of the working space MUST open in the direction of egress (outward) and be equipped with listed panic hardware.",
      "Field takeaway: An arc-flash victim with burned hands cannot turn a doorknob — outward-swinging doors with crash bars let them push straight out to safety."
    ]
  },
  {
    "id": "nec-93",
    "topic": "Services & Working Space",
    "section": "110.26(E)(1)(a)",
    "citation": "NEC 2023 · 110.26(E)(1)(a) & (b)",
    "prompt": "During commercial rough-in on a medical office TI in Sarasota, the mechanical contractor routes a 2-in. insulated copper chilled-water pipe horizontally 3 ft directly above your 225A 208Y/120V flush panelboard (below the 11-ft structural concrete deck). Does this violate NEC 2023 110.26(E)(1)(a), and how high does dedicated space extend?",
    "options": [
      "Compliant — insulated chilled-water piping is permitted above panels if wrapped",
      "Compliant — dedicated electrical space extends only 3 ft above the top of the panel",
      "Violation — dedicated space extends 6 ft above the panel (or to structural ceiling)",
      "Violation — no piping of any kind is permitted even above 6 ft with a drip pan"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 110.26(E)(1)(a) reserves dedicated space equal to the width and depth of the panelboard from the floor to 6 ft above the panelboard (or to the structural ceiling, whichever is lower) — ZERO foreign piping or ducts allowed!",
    "examTrap": "Foreign piping (chilled water, sanitary, storm drains) IS allowed ABOVE the 6-ft dedicated zone (between 6 ft above the panel and the structural deck) ONLY if drip-pan leak protection is installed per 110.26(E)(1)(b) — NEVER inside the 6-ft zone!",
    "walkthrough": [
      "Rule lookup: NEC 2023 110.26(E)(1)(a) establishes dedicated electrical space equal to the width and depth of the equipment, extending from the floor to a height of 6 ft above the equipment or to the structural ceiling, whichever is lower.",
      "Check violation: The structural deck is 11 ft (panel top ~6 ft -> 6 ft above = 12 ft, capped at 11-ft structural ceiling). Piping 3 ft above the panel sits squarely inside the prohibited dedicated zone.",
      "Foreign-systems rule (110.26(E)(1)(b)): Foreign piping/ducts are permitted ONLY ABOVE the dedicated space AND must have protection against condensation, leaks, or breaks (drip pan).",
      "Field takeaway: Walk the electrical room with the plumber and HVAC foreman before anyone hangs pipe — moving a 2-in. chilled-water line before insulation takes 20 minutes; moving it after rough-in is a war."
    ]
  },
  {
    "id": "nec-94",
    "topic": "Services & Working Space",
    "section": "110.24(A)",
    "citation": "NEC 2023 · 110.24(A) & (B)",
    "prompt": "Before final inspection on a new 400A 208Y/120V commercial tenant improvement in Jacksonville, the county electrical inspector asks for the NEC 2023 110.24(A) label on the service disconnect. What two pieces of information must be legibly field-marked on non-dwelling service equipment?",
    "options": [
      "The utility transformer kVA rating and the electrical contractor's license number",
      "The panelboard's maximum AIC rating and the name of the gear manufacturer",
      "The maximum available fault current AND the date the calculation was performed",
      "The calculated service demand load in amperes AND the utility meter serial number"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 110.24(A) requires non-dwelling service equipment to be legibly marked in the field with BOTH the maximum available fault current (AFC) AND the date the fault-current calculation was performed.",
    "examTrap": "Do NOT confuse the equipment's AIC rating (printed by the factory, e.g., 65 kAIC) with the site's Available Fault Current (field-calculated and labeled with the date per 110.24(A), e.g., '24,800 A RMS Sym — 12/29/2026')!",
    "walkthrough": [
      "Rule lookup: NEC 2023 110.24(A) requires service equipment at other than dwelling units to be legibly marked in the field with the maximum available fault current.",
      "Date requirement: The field marking MUST include the date the fault-current calculation was performed and be of sufficient durability to withstand the environment.",
      "Modification rule (110.24(B)): Whenever modifications to the electrical installation occur that affect the maximum available fault current, it must be recalculated and the field label updated.",
      "Field takeaway: Request the utility transformer fault-current letter early on every commercial TI so you can engrave a clean phenolic AFC + date placard before final inspection."
    ]
  },
  {
    "id": "nec-95",
    "topic": "Services & Working Space",
    "section": "110.16(B)",
    "citation": "NEC 2023 · 110.16(B)",
    "prompt": "Under NEC 2023 Section 110.16(B) (which lowered the threshold from NEC 2020's 1,200A), which commercial equipment must receive a permanent field- or factory-applied arc-flash hazard warning label conforming to NFPA 70E / IEEE 1584?",
    "options": [
      "Service equipment and feeder-supplied equipment rated 1,000 A or more",
      "Service equipment only (excluding feeder panels) rated 1,200 A or more",
      "All commercial panelboards and disconnects rated 200 A or more",
      "Only 480Y/277 V commercial switchboards rated 1,600 A or more"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 2023 110.16(B) lowered the threshold from 1,200A to 1,000A AND expanded it beyond services to cover BOTH service equipment AND feeder-supplied equipment rated 1,000A or more in non-dwelling occupancies.",
    "examTrap": "Big NEC 2023 update! Anyone quoting the old NEC 2020 rule ('1,200A service equipment only') misses both 2023 changes: lowered to 1,000A AND expanded to include feeder-supplied equipment!",
    "walkthrough": [
      "Rule lookup: NEC 2023 110.16(B) mandates a permanent arc-flash hazard warning label on service equipment and feeder-supplied equipment rated 1,000 amperes or more in other than dwelling units.",
      "Label content: Must conform to applicable industry practice (NFPA 70E / ANSI Z535.4) showing nominal system voltage, arc-flash boundary, available incident energy (or PPE level), and date of assessment.",
      "Compare to 110.16(A): Smaller commercial equipment (<1,000A) still requires the general 110.16(A) arc-flash warning label, while >=1,000A requires the detailed 110.16(B) engineered label.",
      "Field takeaway: Include an arc-flash study and 110.16(B) labeling allowance on every commercial bid with 1,000A+ main gear or distribution panels so it doesn't stall occupancy."
    ]
  },
  {
    "id": "nec-96",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.4(B) & 240.4(C)",
    "citation": "NEC 2023 · 240.4(B) & (C)",
    "prompt": "On a commercial warehouse in Tampa, Feeder A uses single 350 kcmil THHN copper (310A @ 75°C) for a 305A load, while Feeder B uses three parallel sets of 350 kcmil THHN copper (930A total @ 75°C) for a 920A load. Applying NEC 2023 240.4(B) and 240.4(C), what are the maximum standard OCPD ratings for Feeder A and Feeder B?",
    "options": [
      "350 A for Feeder A (next size up) and 1,000 A for Feeder B (next size up)",
      "300 A for Feeder A (no round-up) and 800 A for Feeder B (no round-up)",
      "350 A for Feeder A (<=800 A allows round-up) and 800 A for Feeder B (>800 A forbids round-up)",
      "350 A for Feeder A (next size up) and 900 A for Feeder B (standard breaker size)"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 240.4(B) allows rounding UP to the next standard OCPD ONLY at 800A or less (310A -> 350A); above 800A, 240.4(C) strictly FORBIDS rounding up (930A cannot use 1,000A — must drop to 800A or upsize wire to >=1,000A!).",
    "examTrap": "900A is NOT a standard OCPD rating in Table 240.6(A) (it jumps straight from 800A to 1,000A!), AND above 800A you CANNOT round up — Feeder B must either upsize wire (e.g., 3 × 400 kcmil Cu = 1,005A) or stay at 800A!",
    "walkthrough": [
      "Feeder A (240.4(B)): 350 kcmil Cu = 310A (non-standard rating, <=800A, not multioutlet receptacle branch circuit). Next standard rating up in Table 240.6(A) = 350 A (permitted).",
      "Feeder B (240.4(C)): Three parallel 350 kcmil Cu = 3 × 310A = 930A (>800A). Per 240.4(C), where OCPD exceeds 800A, conductor ampacity MUST equal or exceed the OCPD rating — NO next-size-up allowed!",
      "Standard rating check: Table 240.6(A) jumps from 800 A to 1,000 A (no 900 A standard breaker). Thus 930A wire CANNOT sit on a 1,000A breaker — max standard OCPD is 800 A (and for a 920A load, upsize to 3 × 400 kcmil Cu = 1,005A on a 1,000A breaker).",
      "Field takeaway: Never round up above 800A — always check parallel ampacity against 1,000A, 1,200A, and 1,600A breaker frames before ordering big commercial copper."
    ]
  },
  {
    "id": "nec-97",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.6(A)",
    "citation": "NEC 2023 · Table 240.6(A)",
    "prompt": "While ordering inverse-time molded-case circuit breakers for a commercial TI panelboard schedule in Orlando, you check NEC 2023 Table 240.6(A) to verify which ampere ratings are official NEC standard OCPD sizes for applying the 240.4(B) next-size-up rule. Which of the following IS a standard ampere rating in Table 240.6(A)?",
    "options": [
      "65 A (between 60 A and 70 A)",
      "75 A (between 70 A and 80 A)",
      "130 A (between 125 A and 150 A)",
      "110 A (between 100 A and 125 A)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC Table 240.6(A) jumps 100A -> 110A -> 125A -> 150A -> 175A -> 200A -> 225A -> 250A -> 300A; 110 A IS a standard rating, whereas 65 A, 75 A, and 130 A are NOT standard ratings.",
    "examTrap": "Everyone forgets 110 A! If a conductor has an ampacity of 105 A (e.g., derated #2 Cu) and you apply 240.4(B) next-size-up, the next standard breaker is 110 A — NOT 125 A!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Table 240.6(A) lists standard ampere ratings for fuses and inverse-time circuit breakers: 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 110, 125, 150, 175, 200, 225, 250, 300, 350, 400...",
      "Check options: 65 A (not listed — 60 jumps to 70), 75 A (not listed — 70 jumps to 80), 130 A (not listed — 125 jumps to 150).",
      "Confirm answer: 110 A IS explicitly listed between 100 A and 125 A in Table 240.6(A).",
      "Field takeaway: Memorize the 'weird' standard ratings (110A, 175A, 225A) and the missing ones (55A, 65A, 75A, 85A, 95A, 130A, 900A) — they show up constantly on Florida Master & Journeyman exams."
    ]
  },
  {
    "id": "nec-98",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.21(B)(1)",
    "citation": "NEC 2023 · 240.21(B)(1)",
    "prompt": "On a 480Y/277V commercial warehouse TI in Orlando, you make an 8-ft feeder tap in 1-1/2-in. EMT leaving a gutter off an 800A main feeder to supply a 100A main-breaker subpanel carrying an 85A calculated load. Under the 10-ft Feeder Tap Rule (NEC 2023 240.21(B)(1)), what minimum tap conductor ampacity and 75°C copper AWG size are required?",
    "options": [
      "80 A minimum (10% of 800 A) — #4 AWG THHN copper (85 A)",
      "85 A minimum (calculated load) — #4 AWG THHN copper (85 A)",
      "267 A minimum (1/3 of 800 A) — 300 kcmil THHN copper (285 A)",
      "100 A minimum (meets 10% rule, load, AND 100 A OCPD) — #3 AWG copper"
    ],
    "correctIndex": 3,
    "takeaway": "Under 240.21(B)(1), a <=10-ft tap leaving the enclosure must have ampacity >= ALL three: (1) calculated load (85A), (2) rating of the terminating device/OCPD (100A), AND (3) 10% of the feeder OCPD (80A) — 100A governs -> #3 AWG Cu!",
    "examTrap": "Stopping at 10% of 800A (80A -> #4 Cu) or the 85A load (#4 Cu) violates 240.21(B)(1)(1)(b)! Tap conductor ampacity must ALSO be not less than the rating of the 100A main breaker at the termination — and 240.4(B) next-size-up is NEVER allowed on tap conductors!",
    "walkthrough": [
      "Rule lookup: NEC 2023 240.21(B)(1) (Taps Not Over 10 ft Long) requires tap conductor ampacity to meet THREE minimums when leaving the enclosure.",
      "Check all three minimums: (a) >= calculated load = 85 A; (b) >= rating of device/OCPD at tap termination = 100 A; (c) >= 10% of feeder OCPD = 0.10 × 800 A = 80 A.",
      "Governing minimum: Max(85 A, 100 A, 80 A) = 100 A minimum (240.4(B) next-size-up does NOT apply to tap conductors per 240.21).",
      "Select conductor: From Table 310.16 (75°C), #4 Cu is only 85 A (fails), so pull #3 AWG THHN copper (100 A @ 75°C) enclosed in EMT."
    ]
  },
  {
    "id": "nec-99",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.21(B)(2)",
    "citation": "NEC 2023 · 240.21(B)(2)",
    "prompt": "On a 480Y/277V commercial manufacturing plant in Lakeland, you make a 22-ft feeder tap in 2-in. EMT off a 600A main feeder to supply a single main-breaker panelboard carrying a 140A calculated load. Under the 25-ft Feeder Tap Rule (NEC 2023 240.21(B)(2)), what minimum tap conductor ampacity and 75°C copper size are required?",
    "options": [
      "150 A minimum (140 A load -> 150 A breaker) — #1/0 AWG copper (150 A)",
      "60 A minimum (10% of 600 A feeder OCPD) — #6 AWG copper (65 A)",
      "300 A minimum (50% of 600 A feeder OCPD) — 350 kcmil copper (310 A)",
      "200 A minimum (1/3 of 600 A feeder OCPD) — 3/0 AWG copper (200 A)"
    ],
    "correctIndex": 3,
    "takeaway": "Under 240.21(B)(2) (Taps Not Over 25 ft Long), tap conductor ampacity must be at least 1/3 (33.33%) of the feeder OCPD rating: 600A ÷ 3 = 200A minimum -> 3/0 AWG Cu (200A @ 75°C), terminating in a single <=200A OCPD.",
    "examTrap": "Even though the load is only 140A (which fits on #1/0 Cu), a 22-ft tap exceeds 10 ft and triggers the 25-ft 1/3 rule (600 / 3 = 200A minimum!) — you MUST pull 3/0 Cu and protect it with a single breaker <=200A!",
    "walkthrough": [
      "Rule lookup: NEC 2023 240.21(B)(2) governs feeder taps over 10 ft and not over 25 ft long.",
      "One-third calculation: Minimum tap ampacity >= 1/3 × rating of OCPD protecting the feeder = 600 A ÷ 3 = 200 A.",
      "Termination & protection: Tap conductors must terminate in a single circuit breaker or set of fuses that limits the load to the tap ampacity (<=200 A), and be protected from physical damage in a raceway (EMT).",
      "Select conductor: From Table 310.16 (75°C), 3/0 AWG THHN copper = 200 A (satisfies >=200 A and >=140 A load)."
    ]
  },
  {
    "id": "nec-100",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "110.9 & 240.86",
    "citation": "NEC 2023 · 110.9, 110.10 & 240.86",
    "prompt": "On a commercial medical TI in Sarasota, the utility fault-current study shows 27,500 A RMS symmetrical Available Fault Current (AFC) at the 400A 208Y/120V main panelboard. A bidder proposes installing standard 10 kAIC branch breakers inside that panel without a listed series combination. Why does this violate NEC 2023 110.9?",
    "options": [
      "Every OCPD must have an interrupting rating >= 27,500 A (or listed 240.86 series rating)",
      "10 kAIC branch breakers are permitted anywhere downstream of a 400 A main breaker",
      "Only the main breaker requires >= 27.5 kAIC; branch breakers default to 10 kAIC",
      "Standard 10 kAIC breakers comply whenever the panel has a 110.24 AFC label posted"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 110.9 requires every overcurrent device to have an interrupting rating (AIC) at least equal to the Available Fault Current (27.5 kA -> use >=35/42/65 kAIC fully rated breakers) UNLESS a UL-listed tested series-rated combination is applied per 240.86.",
    "examTrap": "Putting 10 kAIC branch breakers on a 27.5 kA bus without a verified UL-listed series rating (240.86 + 110.22(C) field label) turns a bolted short circuit into a catastrophic breaker explosion!",
    "walkthrough": [
      "Rule lookup: NEC 2023 110.9 mandates that equipment intended to interrupt current at fault levels shall have an interrupting rating at nominal circuit voltage at least equal to the current available at the line terminals (27,500 A).",
      "Violation: 10,000 A (10 kAIC) is far below 27,500 A AFC — a bolted fault could weld contacts or violently rupture the breaker case.",
      "Two legal solutions: (1) Fully rated system: specify >=35 kAIC / 42 kAIC / 65 kAIC branch breakers; OR (2) Series-rated system (240.86): use a manufacturer-tested UL-listed main + branch series combination with mandatory 110.22(C) labeling (and verify <1% motor contribution).",
      "Field takeaway: Check the AFC on commercial TI bids BEFORE pricing Siemens/Square D panels — jumping from 10 kAIC to 65 kAIC branch breakers can double panelboard material cost!"
    ]
  },
  {
    "id": "nec-101",
    "topic": "Wiring Methods & Plenums",
    "section": "300.22(C)(1)",
    "citation": "NEC 2023 · 300.22(C)(1)",
    "prompt": "On an Orlando commercial office TI build-out, the 3-foot cavity above the T-bar suspended ceiling serves as a return-air plenum for a 15-ton rooftop unit. You need to route four 20A, 120V circuits from a 208Y/120V panel to office receptacles and troffers. Which wiring method is permitted in this environmental air space?",
    "options": [
      "Standard Type NM-B cable secured to structural bar joists",
      "Standard PVC-jacketed Type MC cable rated for wet spaces",
      "EMT with compression fittings or standard bare-armor MC",
      "Schedule 40 rigid PVC conduit with listed solvent joints"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 300.22(C)(1) restricts wiring in other spaces used for environmental air (return-air plenums) to metallic raceways like EMT, IMC, RMC, or metallic-sheathed cables without a nonmetallic outer jacket such as standard bare-armor Type MC.",
    "examTrap": "PVC-jacketed MC cable and Schedule 40 PVC conduit emit toxic smoke and corrosive gases during a fire and are prohibited in air-handling plenums even though they are listed for wet locations.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 300.22(C)(1) governs wiring methods in other spaces used for environmental air, including suspended-ceiling return-air plenums.",
      "Evaluate allowed methods: Permitted methods include EMT, IMC, RMC, FMC (limited lengths), Type MI, and Type MC cable without an overall nonmetallic covering.",
      "Eliminate prohibited methods: Type NM-B, Schedule 40 PVC conduit, and PVC-jacketed MC cable have combustible nonmetallic jackets that release smoke into the return airstream.",
      "Field takeaway: Use EMT or bare aluminum-interlocked MC cable above commercial return-air ceilings so smoke and toxic fumes cannot be circulated throughout the occupied building."
    ]
  },
  {
    "id": "nec-102",
    "topic": "Wiring Methods & Plenums",
    "section": "352.44",
    "citation": "NEC 2023 · 352.44 & Table 352.44",
    "prompt": "CALCULATION: On a Tampa commercial strip-center roof, you run a straight 150-foot exposed run of 2-inch Schedule 40 PVC conduit feeding a rooftop make-up air unit. Expected surface temperature swing from winter night to summer sun is 90°F (Table 352.44 lists 3.65 inches per 100 feet for a 90°F change). What is the total thermal length change, and is an expansion fitting required?",
    "options": [
      "5.48 inches total; expansion fitting is required",
      "3.65 inches total; expansion fitting is required",
      "2.43 inches total; expansion fitting not required",
      "5.48 inches total; expansion fitting not required"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 352.44 requires expansion fittings for rigid PVC conduit whenever calculated length change equals or exceeds 0.25 inch; at 150 feet and a 90°F swing, Schedule 40 PVC expands 5.475 inches (~5.48 inches).",
    "examTrap": "Forgetting to scale the Table 352.44 per-100-foot value by 1.5 for a 150-foot run yields 3.65 inches instead of 5.48 inches.",
    "walkthrough": [
      "Table lookup: NEC 2023 Table 352.44 gives 3.65 inches of thermal expansion per 100 feet of Schedule 40 PVC conduit for a 90°F temperature change.",
      "Scale to run length: 3.65 in × (150 ft ÷ 100 ft) = 3.65 × 1.5 = 5.475 inches (rounds to 5.48 inches).",
      "Apply NEC 352.44 threshold: Because 5.48 inches vastly exceeds the 0.25-inch trigger, at least one expansion fitting (or two 4-inch-travel fittings) is mandatory.",
      "Field takeaway: On Florida rooftops exposed to intense UV and heat swings, omit expansion fittings and the PVC will snake off its straps or rip straight out of the RTU hub."
    ]
  },
  {
    "id": "nec-103",
    "topic": "Wiring Methods & Plenums",
    "section": "300.20(A)",
    "citation": "NEC 2023 · 300.20(A)",
    "prompt": "While roughing in a 400A, 208Y/120V feeder using parallel 3/0 AWG THHN copper sets in two 2-inch EMT conduits for a Sarasota retail build-out, an apprentice proposes pulling all Phase A and B conductors in Conduit 1 and all Phase C and Neutral conductors in Conduit 2 to ease pulling tension. What does NEC 300.20(A) require?",
    "options": [
      "Permitted if both EMT conduits are bonded with a #4 jumper",
      "Prohibited unless the conduits are spaced 6 inches apart",
      "Permitted if the feeder operates at 60 Hz under 300 volts",
      "Prohibited; each conduit must contain A, B, C, and Neutral"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 300.20(A) requires all phase conductors, the grounded conductor, and all equipment grounding conductors of an AC circuit to be grouped in the same ferrous raceway to cancel electromagnetic fields and prevent inductive heating.",
    "examTrap": "Bonding two separate conduits with a jumper does not cancel the unbalanced magnetic flux around each steel pipe; the EMT walls will still heat up like an induction coil.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 300.20(A) mandates grouping all conductors of the same AC circuit—including all phases, neutral, and EGC—within the same raceway or cable.",
      "Analyze parallel sets: For two parallel sets of a 3-phase, 4-wire feeder, Conduit 1 must carry one complete set (A, B, C, N, EGC) and Conduit 2 must carry the second complete set.",
      "Evaluate physics: Separating phases into different steel EMT pipes prevents magnetic field cancellation, inducing eddy currents and hysteresis heating in the steel conduit walls and enclosure knockouts.",
      "Field takeaway: Grouping every phase and neutral together in each parallel pipe keeps net magnetic flux near zero, preventing hot pipes, excessive voltage drop, and nuisance trips."
    ]
  },
  {
    "id": "nec-104",
    "topic": "Wiring Methods & Plenums",
    "section": "330.30(B) & (C)",
    "citation": "NEC 2023 · 330.30(B) & (C)",
    "prompt": "On a Jacksonville commercial office TI, your crew is pulling 12/2 aluminum-interlocked Type MC cable (containing four or fewer #10 AWG and smaller conductors) horizontally through metal stud framing to 20A receptacle boxes. What are the NEC 2023 maximum securing intervals from boxes and along the run?",
    "options": [
      "Within 12 inches of each box and every 4.5 feet along run",
      "Within 12 inches of each box and every 6 feet along run",
      "Within 18 inches of each box and every 6 feet along run",
      "Within 8 inches of each box and every 4.5 feet along run"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 330.30(B) and (C), Type MC cable with four or fewer conductors sized #10 AWG and smaller must be secured within 12 inches of every box, cabinet, or fitting and at intervals not exceeding 6 feet.",
    "examTrap": "Many electricians mix up Type MC (12 inches / 6 feet) with Type NM-B (12 inches / 4.5 feet) or Type AC cable (12 inches / 4.5 feet).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 330.30(B) sets the general securing interval for Type MC cable at intervals not exceeding 6 feet.",
      "Check box termination distance: Section 330.30(C) requires cables containing four or fewer conductors #10 AWG or smaller to be secured within 12 inches of every box, cabinet, or fitting.",
      "Compare with similar cables: Unlike NM-B (334.30) and AC cable (320.30) which require 4.5-foot intervals, Type MC allows 6-foot spacing between supports.",
      "Field takeaway: Metal framing punch-outs count as horizontal support every 6 feet, but you still need a listed clip within 12 inches of each 4-square box to pass rough inspection."
    ]
  },
  {
    "id": "nec-105",
    "topic": "Wiring Methods & Plenums",
    "section": "300.14",
    "citation": "NEC 2023 · 300.14",
    "prompt": "During trim-out of a 200A custom residence in Naples, an inspector measures the #12 AWG THHN branch-circuit conductors inside a 3-inch × 2-inch single-gang switch box (opening less than 8 inches in any dimension). What minimum free conductor length from the point of entry and minimum projection outside the box face are required?",
    "options": [
      "6 inches from entry and at least 3 inches past box face",
      "6 inches from entry and at least 2 inches past box face",
      "8 inches from entry and at least 3 inches past box face",
      "4 inches from entry and at least 2 inches past box face"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 300.14 requires at least 6 inches of free conductor measured from the point in the box where it emerges from its raceway or cable sheath, plus at least 3 inches extending outside the box opening when any opening dimension is less than 8 inches.",
    "examTrap": "Leaving 6 inches from the back connector of a deep box can leave less than 3 inches sticking out past the drywall mud ring, causing an immediate trim-out correction.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 300.14 governs minimum length of free conductors at outlets, junctions, and switch points.",
      "Check total free length: At least 6 inches of free conductor must be left from the point where the conductor emerges from the raceway or cable clamp inside the box.",
      "Check box-opening projection: Because the single-gang opening is less than 8 inches in any dimension, conductors must extend at least 3 inches outside the finished opening.",
      "Field takeaway: Deep boxes with 3/4-inch mud rings eat up wire fast—cut rough-in tails at 8 inches from the back so trim crews have a clean 3+ inches outside the wall for safe device terminations."
    ]
  },
  {
    "id": "nec-106",
    "topic": "Wiring Methods & Plenums",
    "section": "Table 300.5",
    "citation": "NEC 2023 · Table 300.5 Column 4",
    "prompt": "At a Clearwater single-family home, you are trenching across a sodded residential backyard (not under a driveway or sidewalk) to feed a 120V, 20A GFCI-protected landscape lighting and outdoor receptacle circuit using direct-burial 12/2 Type UF-B cable. Under NEC 2023 Table 300.5, what is the minimum cover depth required?",
    "options": [
      "6 inches minimum cover under residential lawn area",
      "12 inches minimum cover under residential lawn area",
      "18 inches minimum cover under residential lawn area",
      "24 inches minimum cover under residential lawn area"
    ],
    "correctIndex": 1,
    "takeaway": "NEC Table 300.5 Column 4 permits a reduced 12-inch minimum cover for residential branch circuits rated 120 volts or less with GFCI protection and maximum 20A overcurrent protection, even for direct-burial UF-B cable.",
    "examTrap": "Standard direct-burial UF-B requires 24 inches (Column 1), and PVC conduit requires 18 inches (Column 3), but Column 4 drops the cover to 12 inches specifically for 120V, ≤20A GFCI-protected residential branch circuits.",
    "walkthrough": [
      "Table lookup: Open NEC 2023 Table 300.5 and locate Column 4: Residential Branch Circuits Rated 120 Volts or Less with GFCI Protection and Maximum Overcurrent Protection of 20 Amperes.",
      "Check circuit eligibility: The circuit is 120V, 20A max OCPD, GFCI-protected at the source, and installed in a residential yard (not under a driveway).",
      "Read minimum cover: Column 4 specifies 12 inches of cover in all general soil locations for direct burial or raceway.",
      "Field takeaway: Remember that 'cover' is measured from finished grade to the TOP of the cable or conduit—dig the trench at least 14 inches deep so settling and sodding never leave you shallow at inspection."
    ]
  },
  {
    "id": "nec-107",
    "topic": "Wiring Methods & Plenums",
    "section": "300.5(D)(3)",
    "citation": "NEC 2023 · 300.5(D)(3)",
    "prompt": "On a Fort Myers commercial plaza build-out, your crew has laid two 4-inch Schedule 40 PVC conduits carrying 480Y/277V underground service conductors (not encased in concrete) at 36 inches below finished grade. Before completing backfill, what warning ribbon installation is required by NEC 300.5(D)(3)?",
    "options": [
      "Warning ribbon placed directly on top of the PVC conduits",
      "Warning ribbon omitted because conductors are inside PVC",
      "Warning ribbon placed exactly 6 inches below finished grade",
      "Warning ribbon placed at least 12 inches above the conduits"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 300.5(D)(3) mandates an underground warning ribbon installed at least 12 inches above all underground service conductors that are not encased in concrete.",
    "examTrap": "Laying the warning tape directly on top of the conduits gives an excavator zero warning before the bucket tears straight into live unfused utility service conductors.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 300.5(D)(3) applies to all underground service conductors that are not encased in concrete and buried 18 inches or more below grade.",
      "Check concrete exception: Because these Schedule 40 PVC service conduits are direct-backfilled in soil rather than concrete-encased, warning ribbon is mandatory.",
      "Verify placement height: The warning ribbon must be placed in the trench at least 12 inches above the underground installation (e.g., 18 to 24 inches below finished grade for a 36-inch trench).",
      "Field takeaway: Backfill and compact the first 12+ inches of clean fill over the service conduits, lay red detectable electric warning tape across the full trench width, then finish backfilling."
    ]
  },
  {
    "id": "nec-108",
    "topic": "Wiring Methods & Plenums",
    "section": "314.27(C)",
    "citation": "NEC 2023 · 314.27(C)",
    "prompt": "While roughing in a new 2,800 sq ft single-family residence in Lakeland, you install a ceiling outlet box centered in the master bedroom where the plans only show a lightweight flush-mount LED fixture. Under NEC 2023 Section 314.27(C), what box support requirement applies at this habitable-room ceiling location?",
    "options": [
      "Standard 50-lb luminaire box since no ceiling fan is shown",
      "Standard plastic nail-on box if a 14/2 switch leg is pulled",
      "Fan-rated outlet box listed for ceiling-suspended fan support",
      "Fan-rated box only if the bedroom exceeds 150 square feet"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 314.27(C) requires ceiling outlet boxes in habitable rooms of dwellings located where a ceiling-suspended paddle fan could be installed to be listed for sole support of a ceiling fan (or installed with access for structural framing support).",
    "examTrap": "Even when the builder's plan only calls for a $25 dome light, homeowners routinely swap in a 35-pound ceiling fan later—standard plastic luminaire boxes will shear right off the stud.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 314.27(C) covers outlet boxes mounted in ceilings of habitable rooms of dwelling occupancies where a ceiling-suspended (paddle) fan is likely to be installed.",
      "Check exceptions: Unless the box is installed so structural framing provides independent fan support or it is clearly not a fan location (e.g., recessed can or perimeter sconce), a fan-rated box is required.",
      "Verify listing: The box must be explicitly listed and marked for ceiling-suspended (paddle) fan support (minimum 35 lb standard, or up to 70 lb if marked).",
      "Field takeaway: Use fan-rated brace boxes in every bedroom, living room, and lanai center ceiling location on Florida homes—it costs a few dollars more and prevents both inspection fails and falling fans."
    ]
  },
  {
    "id": "nec-109",
    "topic": "Wiring Methods & Plenums",
    "section": "406.9(B)(1)",
    "citation": "NEC 2023 · 406.9(B)(1)",
    "prompt": "On an exposed stucco exterior wall of a coastal Cocoa Beach single-family home (subject to driving rain), you are installing a 125V, 20A GFCI duplex receptacle for patio use. What combination of receptacle type and enclosure cover is mandated by NEC 2023 Section 406.9(B)(1)?",
    "options": [
      "WR-listed GFCI receptacle with an extra-duty in-use cover",
      "Standard GFCI receptacle with a flat lift-lid cover",
      "Standard GFCI receptacle with a standard-duty in-use cover",
      "WR-listed GFCI receptacle with a flat gasketed cover"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 406.9(B)(1) requires all 15A and 20A, 125V and 250V receptacles in wet locations to be listed Weather-Resistant (WR) and housed in a weatherproof enclosure that remains weatherproof whether or not an attachment plug cap is inserted, with the hood identified as 'extra-duty'.",
    "examTrap": "Using a standard-duty clear plastic bubble cover or a flat flip-lid cover on an exposed exterior wall fails NEC 406.9(B)(1)—it must be marked 'extra-duty' and stay weatherproof while a cord is plugged in.",
    "walkthrough": [
      "Classify location: An exposed stucco exterior wall subject to rain is a wet location under NEC Article 100.",
      "Check receptacle rating: NEC 406.9(B)(1) requires all 15A and 20A, 125V and 250V receptacles in wet locations to be listed Weather-Resistant (marked 'WR') and Tamper-Resistant if dwelling.",
      "Check cover rating: The enclosure must be weatherproof whether or not an attachment plug cap is inserted (in-use bubble cover), and the outlet box hood must be listed and identified as 'extra-duty'.",
      "Field takeaway: In Florida coastal salt air and sun, die-cast aluminum extra-duty in-use covers outlast brittle polycarbonate hoods and keep water out of GFCI electronics."
    ]
  },
  {
    "id": "nec-110",
    "topic": "Wiring Methods & Plenums",
    "section": "406.12",
    "citation": "NEC 2023 · 406.12",
    "prompt": "On a mixed-use Florida commercial project, your crew is trimming out 125V, 15A and 20A receptacles across four spaces: a pediatric clinic waiting room, a private law-office conference room, a warehouse shipping dock, and a dedicated rooftop mechanical platform. Which area specifically requires Tamper-Resistant (TR) receptacles under NEC 2023 Section 406.12?",
    "options": [
      "Rooftop mechanical platform service receptacles",
      "Private law-office conference room wall outlets",
      "Warehouse shipping dock 20A loading receptacles",
      "Pediatric clinic waiting room and exam spaces"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 406.12 requires Tamper-Resistant (TR) 125V and 250V, 15A and 20A nonlocking receptacles in clinics, medical and dental offices, outpatient facilities, child care facilities, preschools, business offices waiting areas open to the public, and dwelling units.",
    "examTrap": "Many commercial electricians assume TR receptacles are residential-only, missing NEC 406.12(4) and (5) which mandate TR receptacles in clinics, medical/dental offices, and waiting areas.",
    "walkthrough": [
      "Rule lookup: Review NEC 2023 Section 406.12 list of occupancies requiring listed Tamper-Resistant (TR) receptacles.",
      "Match commercial categories: Section 406.12 explicitly includes clinics, medical and dental offices, outpatient facilities, child care facilities, guest rooms, and waiting areas.",
      "Eliminate exempt areas: Private industrial/warehouse shipping docks, rooftop mechanical platforms, and non-public private conference rooms are not on the 406.12 mandatory TR list.",
      "Field takeaway: On every Florida urgent-care, dental, or pediatric TI build-out, order TR hospital-grade or commercial-grade receptacles up front so you never have to re-trim an entire clinic."
    ]
  },
  {
    "id": "nec-111",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.6(A)(1) & (A)(2)",
    "citation": "NEC 2023 · 430.6(A)(1) & (A)(2)",
    "prompt": "On an Orlando commercial warehouse build-out, you are wiring a 15 HP, 230V three-phase continuous-duty squirrel-cage induction motor (Service Factor 1.15). The motor nameplate lists 39A Full-Load Amps (FLA), while NEC Table 430.250 lists 42A Full-Load Current (FLC). Which current values govern conductor/OCPD sizing versus overload relay sizing?",
    "options": [
      "Use 39A nameplate for wire/OCPD and 42A table for overloads",
      "Use 42A table for wire/OCPD and 39A nameplate for overloads",
      "Use 42A table value for wire, OCPD, and motor overloads",
      "Use 39A nameplate value for wire, OCPD, and motor overloads"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 430.6(A)(1) and (A)(2), Table 430.250 FLC (42A) is used to size branch-circuit conductors, disconnects, and short-circuit/ground-fault OCPD, whereas the motor nameplate FLA (39A) is used to size separate motor overload protection.",
    "examTrap": "Reversing these two numbers is the #1 Article 430 exam trap—using nameplate 39A undersizes the permanent wiring if a replacement 15 HP motor draws 42A, while using table 42A over-protects the actual 39A windings.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 430.6(A)(1) directs using Tables 430.247–430.250 FLC (not nameplate FLA) to determine ampacity of conductors, ampere ratings of switches, and branch-circuit short-circuit/ground-fault protection.",
      "Overload rule: Section 430.6(A)(2) requires separate motor overload protection to be based on the motor nameplate current rating (FLA).",
      "Apply numbers: Size the #6 AWG Cu wire, disconnect, and breaker from Table 430.250 (42A), and set the thermal overload heaters/relay from the 39A nameplate rating (39A × 1.25 = 48.75A max).",
      "Field takeaway: Wire stays in the conduit for 30 years while motors get swapped out—that is why NEC sizes the infrastructure to the table and protects the specific motor winding from its nameplate."
    ]
  },
  {
    "id": "nec-112",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.22 & Table 430.250",
    "citation": "NEC 2023 · 430.22 & Table 430.250",
    "prompt": "CALCULATION: At a Miami commercial cold-storage facility, you are pulling a dedicated branch circuit in EMT (ambient 30°C, 75°C terminals) to a 20 HP, 230V three-phase continuous-duty induction motor. Using NEC Table 430.250 (FLC = 54A) and Table 310.16, what is the minimum required conductor ampacity and minimum 75°C THHN copper conductor size?",
    "options": [
      "54.0A minimum ampacity; #6 AWG copper conductor",
      "67.5A minimum ampacity; #6 AWG copper conductor",
      "67.5A minimum ampacity; #4 AWG copper conductor",
      "81.0A minimum ampacity; #4 AWG copper conductor"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 430.22 requires single-motor branch-circuit conductors to have an ampacity not less than 125% of Table 430.250 FLC: 54A × 1.25 = 67.5A, which exceeds #6 Cu (65A at 75°C) and requires #4 AWG copper (85A at 75°C).",
    "examTrap": "Grabbing #6 AWG THHN copper because its 90°C column reads 75A violates NEC 110.14(C)(1), which limits equipment terminations ≤100A to the 75°C column (65A for #6 Cu, which is under 67.5A).",
    "walkthrough": [
      "Table lookup: NEC 2023 Table 430.250 gives an FLC of 54A for a 20 HP, 230V three-phase induction motor.",
      "Apply NEC 430.22 multiplier: Minimum branch-circuit conductor ampacity = 54A × 1.25 = 67.5A.",
      "Select conductor from Table 310.16 (75°C column per 110.14(C)): #6 AWG copper is rated 65A (too small for 67.5A), so you must step up to #4 AWG copper rated 85A.",
      "Field takeaway: Never use the 90°C column for final conductor sizing on standard motor disconnects and breakers—use 90°C only as a starting point for ambient or bundling derating."
    ]
  },
  {
    "id": "nec-113",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.24",
    "citation": "NEC 2023 · 430.24 & Table 430.250",
    "prompt": "CALCULATION: A 230V three-phase commercial feeder in a Tampa machine shop supplies three continuous-duty induction motors with no other loads: one 15 HP (Table 430.250 FLC = 42A), one 10 HP (FLC = 28A), and one 5 HP (FLC = 15.2A). Under NEC 430.24, what is the minimum feeder conductor ampacity and minimum 75°C copper conductor size?",
    "options": [
      "95.7A minimum ampacity; #3 AWG copper conductor",
      "106.5A minimum ampacity; #2 AWG copper conductor",
      "85.2A minimum ampacity; #4 AWG copper conductor",
      "95.7A minimum ampacity; #2 AWG copper conductor"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 430.24 sizes multi-motor feeder conductors at 125% of the highest-rated motor FLC plus 100% of the remaining motors: (42A × 1.25) + 28A + 15.2A = 52.5A + 43.2A = 95.7A, requiring #3 AWG copper (100A at 75°C).",
    "examTrap": "Applying the 125% multiplier to all three motors instead of only the largest motor inflates the result to 106.5A and unnecessarily forces #2 AWG copper.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 430.24 requires motor feeder conductors to have ampacity not less than 125% of the largest motor FLC plus 100% of the FLCs of all other motors in the group.",
      "Compute largest motor at 125%: 42A × 1.25 = 52.5A.",
      "Add remaining motors at 100%: 52.5A + 28A + 15.2A = 95.7A minimum feeder ampacity.",
      "Select conductor from Table 310.16 (75°C): #4 Cu is 85A (too small); #3 AWG copper is rated 100A and satisfies 95.7A cleanly."
    ]
  },
  {
    "id": "nec-114",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.32(A)(1)",
    "citation": "NEC 2023 · 430.32(A)(1)",
    "prompt": "CALCULATION: You are commissioning a 10 HP, 230V three-phase commercial booster pump motor in Orlando. Its nameplate lists Full-Load Amps (FLA) = 26A, Service Factor (SF) = 1.15, and ambient 40°C (Table 430.250 FLC is 28A). Under NEC 430.32(A)(1), what is the maximum standard overload relay setting before applying any 430.32(C) modification?",
    "options": [
      "29.9A maximum overload setting (115% of nameplate)",
      "36.4A maximum overload setting (140% of nameplate)",
      "35.0A maximum overload setting (125% of table FLC)",
      "32.5A maximum overload setting (125% of nameplate)"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 430.32(A)(1), motors with a marked Service Factor ≥1.15 or marked temperature rise ≤40°C permit overload protection up to 125% of the nameplate FLA: 26A × 1.25 = 32.5A.",
    "examTrap": "Using Table 430.250 (28A × 1.25 = 35.0A) violates 430.6(A)(2), while using 115% (29.9A) applies only to motors with SF < 1.15 and temperature rise > 40°C.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 430.6(A)(2) mandates using the motor nameplate FLA (26A), not Table 430.250 (28A), to size separate motor overload protection.",
      "Select multiplier from 430.32(A)(1): Because the motor has a marked Service Factor of 1.15 (≥1.15), the maximum standard overload factor is 125% (all other motors use 115%).",
      "Calculate setting: 26A × 1.25 = 32.5A maximum standard overload setting (430.32(C) up to 140% applies only if 32.5A will not start the load).",
      "Field takeaway: Dialing an electronic overload relay to 32.5A protects the copper windings from locked-rotor and single-phasing burnouts without nuisance tripping during normal startup."
    ]
  },
  {
    "id": "nec-115",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.102(B)",
    "citation": "NEC 2023 · 430.102(B)(1) & (B)(2)",
    "prompt": "At a commercial restaurant in Fort Lauderdale, a 3 HP, 208V three-phase kitchen hood exhaust fan sits on the roof 70 feet away and out of sight from its VFD controller in the interior electric room. Under NEC 2023 Section 430.102(B), what disconnecting means is required at the motor?",
    "options": [
      "No roof disconnect needed if the VFD has a lockable switch",
      "A disconnecting means within sight of the roof exhaust motor",
      "A push-button stop station mounted within 50 feet of motor",
      "A lockable breaker in the electric room within 100 feet"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 430.102(B)(1) requires a disconnecting means located in sight from the motor location (visible and not more than 50 feet away); omitting it via a lockable controller disconnect is only permitted under narrow industrial/impracticable exceptions in 430.102(B)(2).",
    "examTrap": "A standard restaurant roof is not a qualifying industrial continuous-process facility under 430.102(B)(2) Exception, so relying on a lockable breaker downstairs fails inspection.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 430.102(B)(1) requires a disconnecting means to be located in sight from the motor location and the driven machinery location.",
      "Define 'In Sight From' (Article 100): Visible and not more than 50 feet distant from the other equipment.",
      "Check Exception 430.102(B)(2): Omitting the in-sight disconnect with a lockable controller disconnect is allowed only where an in-sight disconnect introduces additional/increased hazards or is impracticable—not on a standard accessible commercial roof.",
      "Field takeaway: Always mount a NEMA 3R horsepower-rated disconnect switch right next to the rooftop exhaust fan so service technicians can physically isolate and see the open blades."
    ]
  },
  {
    "id": "nec-116",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "Table 430.52",
    "citation": "NEC 2023 · Table 430.52 & 430.52(C)(1)",
    "prompt": "CALCULATION: On a Jacksonville industrial warehouse project, you are installing a dedicated branch circuit for a 15 HP, 230V three-phase Design B induction motor (Table 430.250 FLC = 42A). Using NEC Table 430.52 (250% maximum for an Inverse-Time Circuit Breaker) and the next-size-up rule in 430.52(C)(1) Exception 1, what is the maximum standard breaker rating?",
    "options": [
      "90A inverse-time circuit breaker (round down)",
      "100A inverse-time circuit breaker (round down)",
      "110A inverse-time circuit breaker (next size up)",
      "125A inverse-time circuit breaker (next size up)"
    ],
    "correctIndex": 2,
    "takeaway": "For an Inverse-Time Circuit Breaker, Table 430.52 allows 250% of FLC: 42A × 2.50 = 105A; since 105A is not a standard rating in Table 240.6(A), 430.52(C)(1) Exception 1 permits stepping up to the next standard size, 110A.",
    "examTrap": "Jumping straight from 100A to 125A skips the standard 110A breaker size listed in NEC Table 240.6(A)—a classic Master Electrician exam trap.",
    "walkthrough": [
      "Table lookup: NEC 2023 Table 430.250 gives FLC = 42A for a 15 HP, 230V three-phase motor; Table 430.52 gives 250% max for an Inverse-Time Circuit Breaker.",
      "Calculate base limit: 42A × 2.50 = 105A.",
      "Apply Table 240.6(A) & 430.52(C)(1) Ex. 1: 105A is not a standard OCPD rating; the next higher standard rating in Table 240.6(A) is 110A (not 125A!).",
      "Field takeaway: Motor breakers look huge compared to #6/#4 wire because they only clear short circuits and ground faults while the overload relay protects the wire and windings against sustained overloads."
    ]
  },
  {
    "id": "nec-117",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "Table 430.52 & 430.52(C)(1) Ex. 1",
    "citation": "NEC 2023 · Table 430.52 & 430.52(C)(1) Ex. 1",
    "prompt": "CALCULATION: A 10 HP, 230V three-phase commercial air compressor motor (Table 430.250 FLC = 28A) in a Bradenton auto shop is protected by Dual-Element (Time-Delay) Fuses in a heavy-duty fusible disconnect. Applying Table 430.52 (175% maximum) and 430.52(C)(1) Exception 1, what is the maximum standard dual-element fuse rating permitted?",
    "options": [
      "45A dual-element time-delay fuse rating",
      "70A dual-element time-delay fuse rating",
      "60A dual-element time-delay fuse rating",
      "50A dual-element time-delay fuse rating"
    ],
    "correctIndex": 3,
    "takeaway": "Table 430.52 sets the maximum Dual-Element (Time-Delay) Fuse rating at 175% of FLC: 28A × 1.75 = 49A; because 49A is not a standard rating in Table 240.6(A), 430.52(C)(1) Exception 1 permits the next standard fuse size, 50A.",
    "examTrap": "Confusing Dual-Element Time-Delay Fuses (175%) with Inverse-Time Breakers (250% → 70A) or Non-Time-Delay Fuses (300% → 90A) leads to oversizing the fuse clip.",
    "walkthrough": [
      "Table lookup: NEC 2023 Table 430.250 gives FLC = 28A for a 10 HP, 230V three-phase motor; Table 430.52 lists 175% for Dual-Element (Time-Delay) Fuses.",
      "Calculate base value: 28A × 1.75 = 49.0A.",
      "Apply Table 240.6(A) & 430.52(C)(1) Ex. 1: Since 49A is not a standard fuse size, round UP to the next standard rating in Table 240.6(A), which is 50A.",
      "Field takeaway: Time-delay fuses ride through 6× locked-rotor starting inrush smoothly at 175% while giving tighter short-circuit current limitation than a 250% breaker."
    ]
  },
  {
    "id": "nec-118",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.62(A)",
    "citation": "NEC 2023 · 430.62(A)",
    "prompt": "CALCULATION: A 230V three-phase motor feeder in a Tampa fabrication shop feeds three motors: a 10 HP motor (FLC 28A, protected by a 70A inverse-time breaker), a 7.5 HP motor (FLC 22A, 50A breaker), and a 5 HP motor (FLC 15.2A, 35A breaker). Under NEC 430.62(A), what is the MAXIMUM standard feeder breaker rating?",
    "options": [
      "100A standard feeder circuit breaker (round down)",
      "110A standard feeder circuit breaker (round up)",
      "125A standard feeder circuit breaker (round up)",
      "150A standard feeder circuit breaker (sum breakers)"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 430.62(A) caps motor feeder OCPD at the largest branch-circuit OCPD plus the sum of the FLCs of the other motors: 70A + 22A + 15.2A = 107.2A; because 430.62(A) says 'not greater than', you must round DOWN to 100A.",
    "examTrap": "Rounding UP from 107.2A to 110A is the single most common motor feeder error—unlike 430.52 branch circuits, 430.62(A) motor feeders NEVER allow rounding up to the next standard size.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 430.62(A) limits motor feeder short-circuit/ground-fault OCPD to a rating NOT GREATER THAN the largest branch-circuit OCPD plus the sum of the FLCs of all other motors.",
      "Sum the values: 70A (largest motor breaker) + 22A (7.5 HP FLC) + 15.2A (5 HP FLC) = 107.2A.",
      "Select standard OCPD from Table 240.6(A): Because 430.62(A) prohibits exceeding 107.2A, you must round DOWN from 107.2A to 100A (110A exceeds 107.2A and is illegal).",
      "Field takeaway: Memorize the direction of rounding—branch-circuit motor OCPD (430.52) can round UP, while motor feeder OCPD (430.62) must strictly round DOWN."
    ]
  },
  {
    "id": "nec-119",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.52(C)(1) Ex. 2",
    "citation": "NEC 2023 · 430.52(C)(1) Ex. 2",
    "prompt": "CALCULATION: A 10 HP, 230V three-phase motor (Table 430.250 FLC = 28A) drives a heavy high-inertia commercial dust-collector blower that repeatedly trips its 70A inverse-time circuit breaker (250% base) during 8-second startups. Under NEC 430.52(C)(1) Exception 2(c), what is the absolute maximum inverse-time breaker rating allowed for this motor?",
    "options": [
      "80A maximum breaker rating (300% cap, round down)",
      "110A maximum breaker rating (400% cap, round down)",
      "90A maximum breaker rating (300% cap, round up)",
      "125A maximum breaker rating (400% cap, round up)"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 430.52(C)(1) Exception 2(c) permits increasing an inverse-time circuit breaker for motors with FLC ≤100A up to 400% of FLC when needed to start the load: 28A × 4.00 = 112A, and because Exception 2 is a hard ceiling, you round DOWN to 110A.",
    "examTrap": "Rounding UP from 112A to 125A violates Exception 2, which states 'shall in no case exceed 400 percent'—you must stay at or below 112A (110A standard breaker).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 430.52(C)(1) Exception 2(c) permits increasing an inverse-time circuit breaker above 250% when the base size cannot carry motor starting current.",
      "Check FLC tier: For motors with FLC of 100A or less (28A ≤ 100A), the absolute ceiling is 400% of FLC (for FLC > 100A, the ceiling is 300%).",
      "Calculate ceiling: 28A × 4.00 = 112.0A; because this is a hard 'shall not exceed' cap, select the next LOWER standard rating in Table 240.6(A), which is 110A.",
      "Field takeaway: Before jumping a breaker to 400%, verify motor alignment, belt tension, and voltage drop during startup—a weak feeder causes sluggish acceleration and unnecessary breaker trips."
    ]
  },
  {
    "id": "nec-120",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.110(A)",
    "citation": "NEC 2023 · 430.110(A)",
    "prompt": "CALCULATION: You are ordering a NEMA 3R non-fusible horsepower-rated disconnect switch for a 15 HP, 230V three-phase commercial chilled-water pump motor (Table 430.250 FLC = 42A, nameplate FLA = 39A). Under NEC 430.110(A), what is the minimum required ampere rating of the motor disconnecting means, and which standard switch size must you install?",
    "options": [
      "44.9A minimum rating; install a 60A disconnect switch",
      "52.5A minimum rating; install a 60A disconnect switch",
      "48.3A minimum rating; install a 60A disconnect switch",
      "42.0A minimum rating; install a 60A disconnect switch"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 430.110(A) requires a motor disconnecting means for circuits rated 1000V or less to have an ampere rating of at least 115% of the Table 430.250 FLC: 42A × 1.15 = 48.3A, requiring a standard 60A horsepower-rated switch.",
    "examTrap": "Using 125% (52.5A) confuses conductor sizing (430.22) with disconnect sizing (430.110(A) = 115%), while using nameplate 39A × 1.15 = 44.9A violates 430.6(A)(1).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 430.110(A) mandates that the disconnecting means for motor circuits rated 1000V nominal or less have an ampere rating at least 115% of the motor full-load current rating.",
      "Select FLC per 430.6(A)(1): Use Table 430.250 FLC = 42A for a 15 HP, 230V three-phase motor (not nameplate 39A).",
      "Calculate minimum rating: 42A × 1.15 = 48.3A minimum switch rating, which requires a standard 60A switch (also horsepower-rated for ≥15 HP at 240V 3-phase per 430.109).",
      "Field takeaway: A 30A switch fails both amperage and horsepower ratings here—verify both the 115% ampere rating and the stamped 3-phase HP rating inside the NEMA 3R door before mounting."
    ]
  },
  {
    "id": "nec-121",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.33",
    "citation": "NEC 2023 · 440.33 & 440.4(B)",
    "prompt": "CALCULATION: A 208V three-phase commercial rooftop HVAC unit in Orlando has a damaged nameplate, so you must verify Minimum Circuit Ampacity (MCA) from component ratings: Compressor #1 RLA = 24A, Compressor #2 RLA = 18A, Condenser Fan FLA = 4.2A, and Supply Blower FLA = 6.8A. Under NEC 440.33, what is the minimum branch-circuit conductor ampacity?",
    "options": [
      "53.0A minimum ampacity (sum of all motor loads)",
      "63.5A minimum ampacity (125% both compressors + fans)",
      "59.0A minimum ampacity (125% largest + rest)",
      "66.3A minimum ampacity (125% of all motor loads)"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 440.33 sizes conductors supplying multiple refrigerant motor-compressors and fan motors at 125% of the highest-rated motor plus 100% of all other motors: (24A × 1.25) + 18A + 4.2A + 6.8A = 30A + 29A = 59.0A.",
    "examTrap": "Multiplying BOTH compressors by 125% yields 63.5A, and multiplying all four motors by 125% yields 66.25A—NEC 440.33 applies the extra 25% only to the single largest motor.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 440.33 requires multimotor HVAC conductors to have an ampacity not less than 125% of the highest-rated motor (RLA or FLA) plus 100% of the sum of all other motors.",
      "Apply 125% to largest motor: Compressor #1 is largest at 24A × 1.25 = 30.0A.",
      "Add remaining loads at 100%: 30.0A + 18.0A (Comp #2) + 4.2A (Condenser Fan) + 6.8A (Supply Blower) = 59.0A minimum conductor ampacity (minimum #6 AWG Cu at 75°C = 65A).",
      "Field takeaway: On intact commercial RTUs, the manufacturer pre-calculates this exact formula as 'MCA' on the unit nameplate—size your wire to MCA and your breaker to MOCP."
    ]
  },
  {
    "id": "nec-122",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.22(A)",
    "citation": "NEC 2023 · 440.22(A)",
    "prompt": "CALCULATION: You are sizing branch-circuit short-circuit and ground-fault protection for a single hermetic refrigerant motor-compressor on a 240V residential condenser with a Rated-Load Current (RLA) of 22A (and no listed nameplate MOCP). Under NEC 440.22(A), what is the base 175% breaker rating and the absolute 225% maximum if it will not start?",
    "options": [
      "35A base breaker (round down); 45A absolute max",
      "40A base breaker (round up); 50A absolute max",
      "35A base breaker (round down); 50A absolute max",
      "40A base breaker (round up); 45A absolute max"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 440.22(A) caps hermetic compressor OCPD at 175% of RLA (22A × 1.75 = 38.5A → round DOWN to 35A) and allows increasing up to an absolute 225% ceiling if needed to start (22A × 2.25 = 49.5A → round DOWN to 45A).",
    "examTrap": "Unlike Article 430.52 where you round UP to the next standard breaker, NEC 440.22(A) states 'not exceeding 175 percent' and 'shall not exceed 225 percent', so BOTH limits require rounding DOWN.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 440.22(A) limits a hermetic refrigerant motor-compressor's branch-circuit OCPD to a rating NOT EXCEEDING 175% of its RLA (or branch-circuit selection current).",
      "Calculate base 175% limit: 22A × 1.75 = 38.5A; because 440.22(A) prohibits exceeding 175%, round DOWN in Table 240.6(A) to a 35A breaker.",
      "Calculate 225% starting-current ceiling: If 35A cannot carry starting current, 440.22(A) permits up to 225% max: 22A × 2.25 = 49.5A, which again must round DOWN to a 45A breaker (50A exceeds 49.5A).",
      "Field takeaway: Always check the condenser nameplate MOCP first—manufacturers test compressors under UL 60335-2-40 and print the exact legal maximum breaker or HACR fuse size right on the label."
    ]
  },
  {
    "id": "nec-123",
    "topic": "Motors & HVAC Art. 440",
    "section": "210.63(A)",
    "citation": "NEC 2023 · 210.63(A) & 210.8",
    "prompt": "On a new Sarasota commercial medical office with three rooftop HVAC units and an indoor mechanical room air handler, what service receptacle installation is mandated by NEC 2023 Section 210.63(A) for HVAC maintenance technicians?",
    "options": [
      "240V 20A GFCI receptacle within 25 ft of each condenser",
      "125V 15A/20A GFCI receptacle within 50 ft on same level",
      "125V 20A non-GFCI receptacle within 25 ft on same level",
      "125V 15A/20A GFCI receptacle within 25 ft on same level"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 210.63(A) requires a 125V, single-phase, 15A or 20A receptacle outlet at an accessible location within 25 feet of HVAC equipment on the same level, and NEC 210.8 requires GFCI protection on rooftops and outdoors.",
    "examTrap": "Placing the receptacle 40 feet away on the roof (confusing the 50-foot 'in sight' disconnect rule with the 25-foot service receptacle rule) or tying it to the load side of the RTU disconnect violates 210.63(A).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 210.63(A) requires a 125V, single-phase, 15A or 20A receptacle outlet for servicing heating, air-conditioning, and refrigeration equipment.",
      "Check distance and level: The receptacle must be located on the same level and within 25 feet of the HVAC equipment (for both indoor air handlers and rooftop/outdoor condensers).",
      "Check GFCI and power source: Per 210.8(B)(3) and (B)(4), rooftop and outdoor receptacles require GFCI protection; per 210.63(A), the receptacle cannot be connected to the load side of the equipment disconnecting means.",
      "Field takeaway: HVAC techs run vacuum pumps and recovery machines while the RTU disconnect is shut off—wire the rooftop GFCI service outlet on its own 20A circuit so power stays live during service."
    ]
  },
  {
    "id": "nec-124",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.14",
    "citation": "NEC 2023 · 440.14 & 110.26(A)",
    "prompt": "On a commercial strip-center roof in Melbourne, an apprentice mounts a 60A, 240V NEMA 3R fusible disconnect directly onto the removable compressor-access door of a 10-ton packaged RTU, partially covering the unit's permanent MCA/MOCP nameplate. Which NEC 440.14 violations were committed?",
    "options": [
      "Only covering the nameplate; door mounting is permitted",
      "Mounting on a removable access panel and obscuring nameplate",
      "Only mounting on the unit; disconnects must sit on stands",
      "No violation if the disconnect uses flexible liquidtight whip"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 440.14 permits mounting a disconnecting means on or within air-conditioning equipment, EXCEPT it shall NOT be located on panels designed to allow access to the equipment or where it obscures the equipment nameplate.",
    "examTrap": "Some techs think disconnects can never touch an RTU cabinet, while others screw them right onto the removable service door—NEC 440.14 allows mounting on a fixed structural corner post, never a removable access panel or over the nameplate.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 440.14 requires the disconnecting means to be within sight from and readily accessible from the air-conditioning or refrigerating equipment.",
      "Check cabinet mounting rule: Section 440.14 explicitly allows mounting the disconnect on or within the equipment cabinet.",
      "Identify the two prohibitions: It shall NOT be mounted on panels designed to allow access to the equipment, and it shall NOT obscure the equipment nameplate(s).",
      "Field takeaway: Mount the NEMA 3R disconnect on a fixed non-removable structural section of the RTU (with 110.26 working clearance) or on a dedicated unistrut rack clear of coil fins and doors."
    ]
  },
  {
    "id": "nec-125",
    "topic": "Motors & HVAC Art. 440",
    "section": "424.4(B)",
    "citation": "NEC 2023 · 424.4(B)",
    "prompt": "CALCULATION: On a Florida single-family home, you are wiring a 240V single-phase electric air handler containing a 10 kW (10,000W) auxiliary electric heat strip plus a 4.5A blower motor, all supplied by one circuit. Applying NEC 424.4(B) (125% continuous-load sizing for fixed electric space-heating equipment and motors), what is the minimum circuit ampacity, wire size (75°C Cu), and breaker size?",
    "options": [
      "57.7A ampacity; #6 AWG Cu; 60A two-pole breaker",
      "46.2A ampacity; #8 AWG Cu; 50A two-pole breaker",
      "52.1A ampacity; #6 AWG Cu; 60A two-pole breaker",
      "57.7A ampacity; #8 AWG Cu; 60A two-pole breaker"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 424.4(B), fixed electric space-heating equipment and its associated blower motor are treated as a 125% continuous load: (10,000W ÷ 240V + 4.5A) × 1.25 = (41.67A + 4.5A) × 1.25 = 57.7A, requiring #6 AWG copper (65A at 75°C) and a 60A 2-pole breaker.",
    "examTrap": "Forgetting to include the 4.5A blower motor (giving 52.1A) or omitting the 125% continuous factor (giving 46.2A and undersized #8 AWG wire) causes overheated residential air-handler breakers on cold Florida mornings.",
    "walkthrough": [
      "Calculate heat-strip current: I_heat = 10,000W ÷ 240V = 41.67A.",
      "Add blower motor current: Total connected load = 41.67A + 4.5A = 46.17A.",
      "Apply NEC 424.4(B) 125% rule: Minimum branch-circuit conductor and OCPD rating = 46.17A × 1.25 = 57.71A (~57.7A).",
      "Select wire and breaker: Per Table 310.16 (75°C), #8 Cu (50A) is too small—use #6 AWG copper (65A) on a standard 60A 2-pole breaker."
    ]
  },
  {
    "id": "nec-126",
    "topic": "Transformers Art. 450",
    "section": "450.3(B)",
    "citation": "NEC 2023 · 450.3(B) & Three-Phase Formula",
    "prompt": "CALCULATION: On a Tampa commercial medical office build-out, you are installing a 75 kVA, 3-phase dry-type transformer stepping 480V delta primary down to 208Y/120V wye secondary. Before selecting primary and secondary breakers from Table 450.3(B), what are the exact rated primary and secondary Full-Load Currents (FLC)?",
    "options": [
      "Primary 156.3A FLC and Secondary 360.6A FLC",
      "Primary 90.2A FLC and Secondary 208.2A FLC",
      "Primary 90.2A FLC and Secondary 120.2A FLC",
      "Primary 104.2A FLC and Secondary 208.2A FLC"
    ],
    "correctIndex": 1,
    "takeaway": "For a 3-phase transformer, I = (kVA × 1,000) ÷ (V × √3): a 75 kVA, 480V-to-208Y/120V unit has a primary FLC of 90.2A and a secondary FLC of 208.2A.",
    "examTrap": "Forgetting the √3 (1.732) factor in three-phase calculations yields single-phase currents (156.3A primary / 360.6A secondary) that massively oversize every breaker and feeder.",
    "walkthrough": [
      "Formula setup: Three-phase full-load current is I = (kVA × 1,000) ÷ (V_L-L × 1.73205).",
      "Calculate 480V primary FLC: 75,000 ÷ (480 × 1.73205) = 75,000 ÷ 831.38 = 90.21A (~90.2A).",
      "Calculate 208V secondary FLC: 75,000 ÷ (208 × 1.73205) = 75,000 ÷ 360.27 = 208.18A (~208.2A).",
      "Field takeaway: Memorize the 480V-to-208V 75 kVA benchmark (90.2A primary / 208.2A secondary)—it is the most common commercial TI transformer in Florida office and retail build-outs."
    ]
  },
  {
    "id": "nec-127",
    "topic": "Transformers Art. 450",
    "section": "Table 450.3(B)",
    "citation": "NEC 2023 · Table 450.3(B) & Note 1",
    "prompt": "CALCULATION: On an Orlando retail TI, you are protecting a 75 kVA, 480V-to-208Y/120V three-phase dry-type transformer (primary FLC = 90.2A) using Table 450.3(B) 'Primary Protection Only' (meaning no secondary OCPD is required for transformer protection, though secondary conductors still need 240.21(C) protection). What is the maximum standard primary breaker rating?",
    "options": [
      "100A three-pole breaker (round down from 112.8A)",
      "110A three-pole breaker (round down from 112.8A)",
      "150A three-pole breaker (next size up from 125A)",
      "125A three-pole breaker (next size up per Note 1)"
    ],
    "correctIndex": 3,
    "takeaway": "Under Table 450.3(B) Primary-Only Protection (for primary current ≥9A), maximum OCPD is 125% of primary FLC: 90.2A × 1.25 = 112.8A, and Note 1 permits stepping up to the next higher standard rating of 125A.",
    "examTrap": "Rounding down to 110A misses Table 450.3(B) Note 1, which explicitly allows selecting the next higher standard OCPD rating when 125% does not correspond to a standard rating.",
    "walkthrough": [
      "Table lookup: NEC 2023 Table 450.3(B) 'Primary Only' for primary currents of 9A or more specifies a maximum OCPD of 125% (with Note 1).",
      "Calculate 125% limit: 90.21A × 1.25 = 112.76A.",
      "Apply Table 450.3(B) Note 1: Because 112.76A is not a standard OCPD rating in Table 240.6(A), Note 1 permits the next higher standard rating, which is 125A.",
      "Field takeaway: Even with Primary-Only transformer protection (125A primary breaker), a 3-phase 4-wire delta-wye secondary STILL requires a secondary main breaker under 240.21(C) to protect the secondary conductors."
    ]
  },
  {
    "id": "nec-128",
    "topic": "Transformers Art. 450",
    "section": "Table 450.3(B)",
    "citation": "NEC 2023 · Table 450.3(B) & Note 1",
    "prompt": "CALCULATION: Using Table 450.3(B) 'Primary AND Secondary Protection' for a 75 kVA, 480V-to-208Y/120V three-phase dry-type transformer (primary FLC = 90.2A; secondary FLC = 208.2A) in a Jacksonville commercial building, what are the MAXIMUM standard primary (250% max) and secondary (125% + Note 1) breaker ratings?",
    "options": [
      "225A primary breaker and 250A secondary breaker",
      "250A primary breaker and 300A secondary breaker",
      "225A primary breaker and 300A secondary breaker",
      "250A primary breaker and 250A secondary breaker"
    ],
    "correctIndex": 2,
    "takeaway": "Under Table 450.3(B) Primary & Secondary Protection, primary OCPD is capped at 250% with NO Note 1 round-up (90.2A × 2.50 = 225.5A → round DOWN to 225A), while secondary OCPD is 125% WITH Note 1 (208.2A × 1.25 = 260.2A → round UP to 300A).",
    "examTrap": "Applying Note 1 to the 250% primary column (rounding 225.5A up to 250A) is illegal—Note 1 applies ONLY to the 125% columns, not the 250% column.",
    "walkthrough": [
      "Table lookup: NEC 2023 Table 450.3(B) 'Primary and Secondary' (≥9A) allows Primary ≤ 250% (no Note 1) and Secondary ≤ 125% (with Note 1).",
      "Calculate primary max: 90.21A × 2.50 = 225.53A; with no Note 1 round-up allowed, select the next LOWER standard rating from Table 240.6(A), which is 225A.",
      "Calculate secondary max: 208.18A × 1.25 = 260.23A; Note 1 applies to the 125% secondary column, permitting the next HIGHER standard rating in Table 240.6(A), which is 300A.",
      "Field takeaway: In practice, most engineers still land a 225A main-breaker 208Y/120V panel on a 75 kVA transformer, but knowing the 250% down / 125% up distinction is essential for Master exams."
    ]
  },
  {
    "id": "nec-129",
    "topic": "Transformers Art. 450",
    "section": "Table 450.3(B) & 240.21(C)",
    "citation": "NEC 2023 · 240.21(C)(6) & 240.4(B)",
    "prompt": "CALCULATION: A 45 kVA, 480V-to-208Y/120V three-phase transformer (secondary FLC = 124.9A) in a Sarasota warehouse feeds a 208Y/120V panelboard with a 175A main circuit breaker via 18 feet of THHN copper conductors in EMT (75°C terminals, 240.21(C)(6) 25-foot secondary rule). What is the minimum copper secondary conductor size permitted?",
    "options": [
      "2/0 AWG copper (175A rated, matches 175A breaker)",
      "1/0 AWG copper (150A rated, next size up to 175A)",
      "1 AWG copper (130A rated, exceeds 124.9A FLC)",
      "3/0 AWG copper (200A rated, 125% of 150A panel)"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 240.21(C), the next-size-up rule of 240.4(B) is explicitly PROHIBITED for transformer secondary conductors; therefore a 175A secondary main breaker requires conductors rated at least 175A (2/0 AWG Cu at 75°C), not 1/0 AWG Cu (150A).",
    "examTrap": "Applying 240.4(B) to put 1/0 AWG copper (150A) on a 175A main breaker fails inspection because 240.21(C) bars next-size-up rounding on all transformer secondary conductors.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 240.21(C) explicitly states that the provisions of 240.4(B) (next-size-up overcurrent device) shall NOT be permitted for transformer secondary conductors.",
      "Check 25-foot rule (240.21(C)(6)): Secondary conductors ≤25 feet must terminate in a single OCPD whose rating does not exceed the conductor ampacity.",
      "Select conductor from Table 310.16 (75°C): To feed a 175A main breaker without rounding up, 1/0 Cu (150A) is illegal; you must install 2/0 AWG copper rated 175A.",
      "Field takeaway: Remember the same rule applies to feeder taps (240.21(B)) and transformer secondaries (240.21(C))—the wire ampacity must equal or exceed the terminating breaker rating."
    ]
  },
  {
    "id": "nec-130",
    "topic": "Transformers Art. 450",
    "section": "240.21(C)(1)",
    "citation": "NEC 2023 · 240.21(C)(1)",
    "prompt": "On a Fort Myers commercial build-out, a foreman asks whether the 480V primary breaker alone can protect the 208Y/120V secondary conductors of a 75 kVA, 3-phase, 4-wire delta-wye transformer feeding a Main-Lug-Only (MLO) subpanel 15 feet away. What does NEC 240.21(C)(1) dictate?",
    "options": [
      "Permitted if primary breaker is sized at 125% of primary FLC",
      "Prohibited unless the MLO panel has 6 or fewer breakers",
      "Permitted if secondary conductors are upsized to 250 kcmil",
      "Prohibited; delta-wye secondaries require secondary OCPD"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 240.21(C)(1) explicitly prohibits relying on primary overcurrent devices to protect the secondary conductors of a 3-phase, 4-wire delta-wye transformer; a secondary OCPD (such as a main breaker in the 208Y/120V panel) is mandatory.",
    "examTrap": "Even when Table 450.3(B) allows 'Primary Protection Only' for the transformer windings, Article 240.21(C)(1) still requires secondary OCPD to protect the secondary wires on every delta-wye unit.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 240.21(C)(1) permits primary OCPD to protect secondary conductors ONLY for 2-wire single-phase or 3-wire delta-delta transformers—specifically excluding 3-phase, 4-wire delta-wye transformers.",
      "Understand the physics: During a line-to-neutral fault on a 208Y/120V wye secondary, the fault current splits across two primary phases at only ~58% of the reflected per-unit current, preventing the primary breaker from tripping fast enough.",
      "Apply field requirement: You cannot feed an MLO 208Y/120V panel directly from a delta-wye transformer unless a separate secondary main breaker/fused disconnect protects the conductors within the 10-ft or 25-ft rules of 240.21(C).",
      "Field takeaway: Never order an MLO 208Y/120V panelboard for a commercial delta-wye step-down transformer without an upstream secondary disconnect—spec a Main Breaker panel from day one."
    ]
  },
  {
    "id": "nec-131",
    "topic": "Transformers Art. 450",
    "section": "250.30(A)(1)",
    "citation": "NEC 2023 · 250.30(A)(1) & Table 250.102(C)(1)",
    "prompt": "On a Miami commercial TI, you are bonding a new 75 kVA, 480V-to-208Y/120V dry-type transformer (separately derived system) whose secondary uses 3/0 AWG THHN copper conductors to a 200A main-breaker panelboard 12 feet away. Where must the System Bonding Jumper (SBJ) be installed, and what minimum copper size is required per Table 250.102(C)(1)?",
    "options": [
      "At transformer AND panelboard; #6 AWG copper jumper",
      "At transformer OR first disconnect (one spot); #4 AWG Cu",
      "At transformer OR first disconnect (one spot); #6 AWG Cu",
      "At transformer AND panelboard; #4 AWG copper jumper"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 250.30(A)(1), the System Bonding Jumper must be installed at ONE point only (either at the transformer X0 terminal or at the first disconnecting means, never both), and Table 250.102(C)(1) requires a #4 AWG copper SBJ for 3/0 AWG copper derived phase conductors.",
    "examTrap": "Leaving the factory green bonding screw installed inside the 208Y/120V main-breaker panel after already bonding X0 inside the transformer creates a parallel neutral-ground path that puts objectionable current on EMT and building steel.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 250.30(A)(1) mandates an unspliced System Bonding Jumper connecting the grounded conductor (X0) to the supply-side bonding jumper and enclosure at ONE location only.",
      "Verify location options: Install the SBJ either inside the transformer enclosure OR inside the first disconnecting means (208Y/120V main-breaker panel), ensuring neutral and ground remain strictly isolated downstream.",
      "Size SBJ from Table 250.102(C)(1): For 3/0 AWG copper derived phase conductors (range: over 1/0 through 3/0 AWG Cu), the minimum copper System Bonding Jumper is #4 AWG copper.",
      "Field takeaway: Most commercial crews bond X0 right inside the transformer (so the GEC and SBJ land together) and pull the green bonding screw out of the 208V panel—always verify with a meter before energizing."
    ]
  },
  {
    "id": "nec-132",
    "topic": "Transformers Art. 450",
    "section": "250.30(A)(4)",
    "citation": "NEC 2023 · 250.30(A)(4)",
    "prompt": "In an indoor third-floor electrical room of a downtown Orlando office tower, you are grounding a new 75 kVA, 480V-to-208Y/120V dry-type transformer. What is the required first-choice grounding electrode connection under NEC 2023 Section 250.30(A)(4)?",
    "options": [
      "The 480V primary circuit equipment grounding conductor only",
      "A new 8-foot copper ground rod driven outside the ground floor",
      "Nearest effectively grounded structural steel or metal water pipe",
      "The metal casing of the nearest 120V branch-circuit panel"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 250.30(A)(4) requires a separately derived system's grounding electrode to be as near as practicable to and preferably in the same area as the GEC connection, selecting first the nearest effectively grounded structural metal frame of the building or metal water pipe.",
    "examTrap": "Relying solely on the 480V primary EGC without a proper GEC to building structural steel, metal water pipe, or the building grounding electrode system fails 250.30(A)(4) inspection.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 250.30(A)(4) sets the hierarchy of grounding electrodes for separately derived systems (such as 480V-to-208Y/120V transformers).",
      "Identify primary electrodes: The electrode must be the nearest available effectively grounded structural metal frame of the structure (250.52(A)(2)) or effectively grounded metal water pipe (250.52(A)(1), within 5 ft of entry unless industrial).",
      "Check fallback rule: Only if neither structural steel nor a qualifying metal water pipe is available may you connect to other 250.52(A) electrodes (such as ground rods or concrete-encased electrodes).",
      "Field takeaway: On multi-story Florida steel-frame commercial buildings, Cadwelding or using a listed beam clamp to exposed structural column steel right in the 3rd-floor electric room is the cleanest, shortest GEC path."
    ]
  },
  {
    "id": "nec-133",
    "topic": "Transformers Art. 450",
    "section": "450.14",
    "citation": "NEC 2023 · 450.14",
    "prompt": "On a Tampa warehouse mezzanine, you mount a 45 kVA, 480V-to-208Y/120V dry-type transformer fed from a 480V distribution panel located 95 feet away behind a locked electric room door (out of sight). Under NEC 2023 Section 450.14, is this remote primary breaker acceptable as the transformer disconnecting means?",
    "options": [
      "Yes, if breaker is lockable open and location is marked",
      "No; a separate disconnect must sit within 10 ft of unit",
      "No; all transformers over 15 kVA need in-sight disconnects",
      "Yes, with no marking needed if fed by rigid metal conduit"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 450.14 allows a transformer's disconnecting means to be located either in sight of the transformer OR in a remote location, provided the remote disconnect is lockable in accordance with 110.25 and its location is field marked on the transformer.",
    "examTrap": "Forgetting either the permanent 110.25 lockable breaker attachment OR the engraved phenolic placard on the transformer stating the remote panel/breaker location triggers an immediate red tag.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 450.14 requires every transformer (other than Class 2 or Class 3) to have a disconnecting means located either in sight of the transformer or in a remote location.",
      "Check remote-location conditions: When the disconnect is located remotely (out of sight or >50 ft away), it MUST be lockable in the open position per Section 110.25.",
      "Check labeling requirement: The exact location of the remote disconnecting means must be permanently field marked on the transformer (e.g., 'DISCONNECT LOCATED IN ELEC RM 101, PANEL H1, CKT 14-16-18').",
      "Field takeaway: Snap a UL-listed padlock hasp onto the 480V feeder breaker and rivet an engraved placard to the mezzanine transformer front cover before calling the inspector."
    ]
  },
  {
    "id": "nec-134",
    "topic": "Transformers Art. 450",
    "section": "450.9",
    "citation": "NEC 2023 · 450.9 & 110.3(B)",
    "prompt": "While setting a floor-mounted 75 kVA ventilated dry-type transformer inside a tight Fort Lauderdale electrical closet, your apprentice pushes the rear louvered panel flush against the concrete block wall to maximize aisle space. What NEC 450.9 violation does this create?",
    "options": [
      "No violation if the room has an exhaust fan on a thermostat",
      "Violates 450.9 only if the transformer exceeds 112.5 kVA",
      "No violation because concrete block walls are noncombustible",
      "Violates 450.9 ventilation clearance marked on nameplate"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 450.9 requires transformer ventilation openings to remain unobstructed and explicitly mandates maintaining the clearly marked minimum rear/side clearances from walls or obstructions per the transformer nameplate (typically 6 inches).",
    "examTrap": "Assuming a noncombustible CMU block wall allows zero rear clearance ignores thermal airflow—blocking rear cooling louvers traps heat and destroys dry-type winding insulation.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 450.9 requires adequate ventilation to dispose of transformer full-load losses without creating a temperature rise exceeding the transformer rating.",
      "Check clearance mandate: Section 450.9 explicitly requires transformers with ventilating openings to be installed so openings are not blocked by walls or obstructions, with required clearances clearly marked on the transformer.",
      "Verify typical spec: Standard 45–150 kVA dry-type transformers require 6 inches minimum clearance from rear and side walls (plus 110.26 working space in front).",
      "Field takeaway: Anchor floor-mounted dry-type transformers on vibration-isolation pads at least 6 inches off the block wall (verify nameplate!) so convective air circulates freely through the coils."
    ]
  },
  {
    "id": "nec-135",
    "topic": "Transformers Art. 450",
    "section": "450.13(B)",
    "citation": "NEC 2023 · 450.13(B)",
    "prompt": "On a tight Miami Beach boutique retail TI with zero electrical-room floor space, the architect wants you to hang a 45 kVA, 480V-to-208Y/120V dry-type transformer on threaded rod above an accessible lay-in T-bar ceiling grid (not a fire-rated assembly). Under NEC 2023 Section 450.13(B), what is the maximum kVA rating permitted above a hollow-space ceiling?",
    "options": [
      "30 kVA maximum rating (45 kVA is not permitted)",
      "50 kVA maximum rating (45 kVA is permitted if accessible)",
      "75 kVA maximum rating (45 kVA is permitted if accessible)",
      "15 kVA maximum rating (45 kVA is not permitted)"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 450.13(B) permits dry-type transformers rated 50 kVA or less (and 1000V or less) to be installed in hollow spaces of buildings not permanently closed in by structure, provided they meet 450.9 ventilation and 450.21 separation requirements.",
    "examTrap": "Remember the 50 kVA cutoff: a 30 kVA or 45 kVA dry-type transformer MAY be hung above an accessible drop ceiling (check structural support and plenum rules!), whereas a 75 kVA unit CANNOT.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 450.13(B) governs dry-type transformers installed in hollow spaces of buildings (such as above suspended lay-in ceilings).",
      "Verify rating limits: The transformer must be dry-type, rated 1000V nominal or less, and NOT EXCEEDING 50 kVA.",
      "Verify installation conditions: The hollow space must not be permanently closed in by the structure, and the installation must comply with 450.9 ventilation and 450.21 combustible separation (plus 300.22 if a plenum!).",
      "Field takeaway: A 45 kVA unit fits under the 50 kVA ceiling limit, but never hang one in a return-air plenum without checking 300.22(C) and verify the bar joists can handle 400+ pounds of dead load."
    ]
  },
  {
    "id": "nec-136",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "500.5",
    "citation": "NEC 2023 · 500.5(B), (C), & (D)",
    "prompt": "At a Florida commercial port facility, you are classifying three separate industrial areas: Area A has gasoline vapor present during normal fuel transfer; Area B has combustible grain dust suspended only during abnormal equipment rupture; Area C has ignitible cotton lint stored in bales. How does NEC 500.5 classify Areas A, B, and C?",
    "options": [
      "Area A Class II Div 1; Area B Class I Div 2; Area C Class III",
      "Area A Class I Div 2; Area B Class II Div 1; Area C Class III",
      "Area A Class I Div 1; Area B Class II Div 2; Area C Class III",
      "Area A Class I Div 1; Area B Class III Div 2; Area C Class II"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 500.5 defines Class I as flammable gases/vapors, Class II as combustible dusts, and Class III as ignitible fibers/flyings; Division 1 means the hazard exists under normal operating conditions, while Division 2 means it exists only under abnormal conditions.",
    "examTrap": "Swapping Division 1 (normal operations) with Division 2 (abnormal/accidental release) or confusing Class II dusts with Class III fibers causes completely wrong conduit seals and explosionproof gear.",
    "walkthrough": [
      "Classify hazard material (Class): Class I = flammable gases/vapors (gasoline); Class II = combustible dusts (grain dust); Class III = ignitible fibers/flyings (cotton lint).",
      "Classify frequency (Division): Division 1 = ignitible concentrations exist continuously, intermittently, or periodically under NORMAL operating conditions; Division 2 = exist only under ABNORMAL rupture or breakdown.",
      "Match all three areas: Area A (gasoline normal) = Class I, Div 1; Area B (grain dust abnormal) = Class II, Div 2; Area C (cotton fibers) = Class III.",
      "Field takeaway: Memorize 'Gas-Dust-Fiber' for Classes I-II-III and 'Normal = Div 1, Abnormal = Div 2'—every wiring method and seal rule in Articles 501–503 flows directly from this classification."
    ]
  },
  {
    "id": "nec-137",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "501.15(A)(1)",
    "citation": "NEC 2023 · 501.15(A)(1)",
    "prompt": "Inside a Class I, Division 1 paint-mixing room at a Tampa marine boatyard, you run 3/4-inch threaded Rigid Metal Conduit (RMC) into an explosionproof motor starter enclosure containing arcing contacts. Under NEC 2023 Section 501.15(A)(1), what is the MAXIMUM distance from the enclosure where the listed EYS conduit seal must be installed?",
    "options": [
      "Within 12 inches of the explosionproof enclosure",
      "Within 36 inches of the explosionproof enclosure",
      "Within 24 inches of the explosionproof enclosure",
      "Within 18 inches of the explosionproof enclosure"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 501.15(A)(1) requires a conduit seal in each conduit entry to an explosionproof enclosure containing arcing or high-temperature devices to be placed as close as practicable and in no case more than 18 inches from the enclosure.",
    "examTrap": "Allowing a 24-inch or 36-inch run between the arcing enclosure and the seal-off allows 'pressure piling' during an internal explosion, multiplying peak flame-front pressure enough to rupture the conduit.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 501.15(A)(1) governs conduit seals entering enclosures in Class I, Division 1 hazardous locations.",
      "Check trigger: Any enclosure containing switches, circuit breakers, fuses, relays, resistors, or other apparatus that may produce arcs, sparks, or high temperatures requires a conduit seal.",
      "Verify distance: The seal fitting must be installed as close as practicable and in no case more than 18 inches from the enclosure, with only explosionproof unions, couplings, reducers, elbows, or tees between them.",
      "Field takeaway: Pack the damming fiber cleanly and pour the exact listed sealing compound to a depth at least equal to the conduit trade size (minimum 5/8 inch)—never substitute silicone caulk."
    ]
  },
  {
    "id": "nec-138",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "514.9(A)",
    "citation": "NEC 2023 · 514.9(A)",
    "prompt": "At a new Orlando retail motor fuel dispensing station (gas station), you run an underground 1-inch RMC conduit carrying 120V dispenser circuits from the main convenience-store electrical room out to Fuel Island #2. Under NEC 2023 Section 514.9(A), where must the first conduit seal be installed as the conduit emerges inside the dispenser?",
    "options": [
      "As the first fitting after the conduit emerges from grade",
      "Within 18 inches of the top junction box inside dispenser",
      "At the convenience-store panelboard wall entry only",
      "Below grade in the trench before turning up into island"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 514.9(A) requires a listed conduit seal to be installed as the FIRST fitting after the conduit emerges from the earth or concrete at a motor fuel dispenser, with no unions, couplings, boxes, or fittings between the seal and the point of emergence.",
    "examTrap": "Putting a standard union or elbow below the EYS seal at a gas pump island violates 514.9(A)—gasoline vapors heavier than air can enter any threaded joint below the seal and migrate back to the building panel.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 514.9(A) governs conduit sealing at motor fuel dispensers.",
      "Identify exact placement: A listed seal must be installed in each conduit run entering or leaving a dispenser as the FIRST fitting after the conduit emerges from the earth or concrete.",
      "Check prohibited fittings: No unions, couplings, boxes, or fittings are permitted in the conduit between the sealing fitting and the point at which the conduit emerges from the earth or concrete.",
      "Field takeaway: Note that a second boundary seal is also required where the conduit leaves the Class I area back at the building (514.9(B)) so gasoline vapors can never travel through the pipe into the convenience store."
    ]
  },
  {
    "id": "nec-139",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "514.11(A)",
    "citation": "NEC 2023 · 514.11(A)",
    "prompt": "At a commercial fleet fueling station in Jacksonville, you are wiring the emergency shutoff (E-stop) circuit disconnecting means for all 120V/208V fuel dispensers and submersible turbine pumps. What unique NEC 514.11(A) switching requirement applies to every circuit conductor feeding the dispensers?",
    "options": [
      "Must disconnect all ungrounded conductors; neutral stays solid",
      "Must simultaneously disconnect all conductors including neutral",
      "Must disconnect only the submersible pump motor circuits",
      "Must be mounted within 15 feet of the fuel dispenser island"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 514.11(A) requires the emergency circuit disconnecting means for motor fuel dispensers to simultaneously disconnect ALL conductors of the circuit, INCLUDING the grounded (neutral) conductor, from the source of supply.",
    "examTrap": "Using standard single-pole breakers or a 3-pole contactor that leaves the neutral solidly tied to the panel bar fails 514.11(A)—a shared neutral voltage rise during a spill can ignite gasoline vapor.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 514.11(A) mandates clearly identified and readily accessible emergency electrical disconnects for all circuits supplying dispensing equipment.",
      "Check conductor requirement: The disconnect must simultaneously open ALL circuit conductors—both ungrounded (hot) conductors AND the grounded (neutral) conductor.",
      "Check location rule (514.11(B)): For attended stations, the emergency disconnect must be located more than 20 feet and not more than 100 feet from the dispensers (not within 15 feet!).",
      "Field takeaway: Use 2-pole switched-neutral breakers (SWN) or a multi-pole shunt-trip contactor wired to the red mushroom E-stop button so one smack kills every hot and neutral conductor on the canopy."
    ]
  },
  {
    "id": "nec-140",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "511.3(C)",
    "citation": "NEC 2023 · 511.3(C) & Table 511.3(C)",
    "prompt": "You are roughing in wall receptacles and lighting in a major commercial auto repair garage in Lakeland that services gasoline-powered vehicles and does NOT have mechanical ventilation providing 4 air changes per hour. Under NEC 2023 Table 511.3(C), what vertical zone above the shop floor is classified as Class I, Division 2?",
    "options": [
      "Up to 48 inches above the entire shop floor level",
      "Up to 36 inches above the entire shop floor level",
      "Up to 18 inches above the entire shop floor level",
      "Up to 12 inches above the entire shop floor level"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC Table 511.3(C), the floor area of an unventilated major commercial repair garage up to a level of 18 inches above the floor is classified as Class I, Division 2 because gasoline vapors are heavier than air and pool near the slab.",
    "examTrap": "Mounting standard 120V duplex receptacles at 15 inches AFF in an unventilated repair bay puts arcing contacts straight inside the Class I, Division 2 vapor zone—mount all standard devices above 18 inches (typically 48 inches AFF).",
    "walkthrough": [
      "Table lookup: Open NEC 2023 Table 511.3(C) for Major Repair Garages (dispensing/transferring or repairing fuel systems of lighter- or heavier-than-air fuels).",
      "Check ventilation condition: Without continuous mechanical ventilation (minimum 4 air changes per hour), the entire floor area up to 18 inches above the floor is Class I, Division 2.",
      "Note floor pits: Any pit or depression below floor level in an unventilated major repair garage is classified Class I, Division 1 (or Div 2 if properly ventilated).",
      "Field takeaway: Keep all standard wall receptacles, compressor starters, and panelboards well above the 18-inch line (and seal any conduits dropping below 18 inches into floor boxes)."
    ]
  },
  {
    "id": "nec-141",
    "topic": "Healthcare Art. 517",
    "section": "517.13(A) & (B)",
    "citation": "NEC 2023 · 517.13(A) & (B)",
    "prompt": "On a Florida Concentra Urgent Care clinic build-out, you are wiring 120V, 20A receptacle branch circuits inside Category 2 patient care exam rooms. What dual-path equipment grounding system is mandated by NEC 2023 Sections 517.13(A) and (B)?",
    "options": [
      "Standard MC cable with an aluminum armor and bare copper ground",
      "PVC conduit with two separate green insulated copper grounds",
      "Metal raceway/HCF MC qualifying as EGC plus insulated Cu EGC",
      "EMT raceway alone using steel compression connectors as EGC"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 517.13(A) and (B) require TWO independent equipment grounding paths in patient care spaces: (1) a metal raceway or listed Healthcare Facility (HCF) Type MC cable whose outer sheath qualifies as an EGC under 250.118, AND (2) an insulated copper EGC installed inside.",
    "examTrap": "Standard commercial Type MC cable (without the green HCF outer armor/bond wire qualifying under 250.118) fails 517.13(A) even though it has a green insulated ground wire inside.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 517.13(A) requires all branch circuits serving patient care spaces to be installed in a metal raceway system or a cable having a metallic armor/sheath assembly that itself qualifies as an EGC per 250.118.",
      "Check second path (517.13(B)): In addition to the qualifying metal raceway/sheath, an insulated copper equipment grounding conductor must be installed inside the raceway or cable.",
      "Eliminate traps: Standard MC armor does NOT qualify as a 250.118 EGC; PVC conduit fails 517.13(A); EMT without an internal insulated green copper wire fails 517.13(B).",
      "Field takeaway: Use EMT with a pulled green insulated #12 Cu wire OR green-striped HCF-MC cable with listed HCF connectors—redundant grounding protects patients connected to conductive medical probes."
    ]
  },
  {
    "id": "nec-142",
    "topic": "Healthcare Art. 517",
    "section": "517.18(B)",
    "citation": "NEC 2023 · 517.18(B)(1)",
    "prompt": "You are wiring Category 2 (General Care) inpatient bed locations on a hospital wing renovation in Orlando. Under NEC 2023 Section 517.18(B)(1), what is the minimum number of listed 'hospital-grade' receptacles required at each patient bed location, and how must they be fed?",
    "options": [
      "Minimum 8 receptacles supplied by at least two branch circuits",
      "Minimum 6 receptacles supplied by at least one branch circuit",
      "Minimum 14 receptacles supplied by at least two branch circuits",
      "Minimum 4 receptacles supplied by at least two branch circuits"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 517.18(B)(1) requires each Category 2 (General Care) patient bed location to be provided with a minimum of EIGHT listed hospital-grade receptacles (single, duplex, or quadruplex), supplied by at least two branch circuits (one normal, one critical).",
    "examTrap": "Confusing Category 2 General Care (8 receptacles minimum) with Category 1 Critical Care (14 receptacles minimum) or old pre-2014 code (4 receptacles) leads to failed hospital rough-ins.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 517.18(A) and (B)(1) cover Category 2 (General Care) patient bed locations in hospitals.",
      "Check receptacle count: Each patient bed location must have a minimum of 8 receptacles (e.g., four duplex or two quadruplex), all listed 'Hospital Grade' (green dot).",
      "Check circuit diversity (517.18(A)): Each bed location must be supplied by at least TWO branch circuits—one or more from the normal system and one or more from the critical branch.",
      "Field takeaway: Color-code critical-branch hospital-grade receptacles red (or per hospital spec) and verify the green dot on every single yoke before closing up the headwall."
    ]
  },
  {
    "id": "nec-143",
    "topic": "Healthcare Art. 517",
    "section": "517.19(B)",
    "citation": "NEC 2023 · 517.19(B)(1)",
    "prompt": "On a Tampa hospital ICU and ER trauma-bay expansion classified as Category 1 (Critical Care) patient bed locations, what is the minimum number of listed hospital-grade receptacles required at each bed location under NEC 2023 Section 517.19(B)(1)?",
    "options": [
      "Minimum 8 hospital-grade receptacles per patient bed",
      "Minimum 12 hospital-grade receptacles per patient bed",
      "Minimum 18 hospital-grade receptacles per patient bed",
      "Minimum 14 hospital-grade receptacles per patient bed"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 517.19(B)(1) requires each Category 1 (Critical Care) patient bed location to have a minimum of FOURTEEN listed hospital-grade receptacles, with at least one connected to either the normal system branch circuit or a critical branch circuit supplied by a different transfer switch.",
    "examTrap": "Installing only 8 receptacles (the Category 2 General Care count) or 6 receptacles (older code editions) in an ICU or ER trauma bay violates NEC 517.19(B)(1).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 517.19(A) and (B)(1) apply to Category 1 (Critical Care) patient bed locations such as ICUs, trauma bays, and recovery suites.",
      "Check receptacle count: Each patient bed location must be provided with a minimum of 14 listed hospital-grade receptacles.",
      "Check circuit redundancy (517.19(A)): Supply each bed from at least two branch circuits—one or more from the critical branch (at least one dedicated solely to that bed location) and one or more from the normal system (or a second critical ATS).",
      "Field takeaway: Critical-care patients rely on ventilators, IV pumps, and cardiac monitors simultaneously—14 receptacles across redundant circuits eliminate power strips and single-point breaker failures."
    ]
  },
  {
    "id": "nec-144",
    "topic": "Healthcare Art. 517",
    "section": "517.17(B) & (C)",
    "citation": "NEC 2023 · 517.17(B) & (C)",
    "prompt": "On a new 2000A, 480Y/277V hospital service in Jacksonville equipped with NEC 230.95 Ground-Fault Protection of Equipment (GFPE) on the main service disconnect, what additional level of GFPE and minimum time-band separation are mandated by NEC 2023 Sections 517.17(B) and (C)?",
    "options": [
      "Second GFPE level on lighting only; 3 cycles (0.05 s) separation",
      "Second GFPE level on all feeders; 6 cycles (0.1 s) separation",
      "No second GFPE level needed if main is set to 1200A",
      "Second GFPE level on branch circuits; 30 cycles (0.5 s) separation"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 517.17(B) and (C) require a second level of GFPE on the next level of feeder disconnects downstream of a 230.95 service GFPE, selectively coordinated with at least a 6-cycle (0.1 second) separation between feeder clearing and service pickup.",
    "examTrap": "Without a selectively coordinated second level of feeder GFPE, a single 277V ground fault in a hospital laundry feeder can trip the 2000A main service disconnect and black out the entire medical center.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 517.17(B) mandates an additional level of Ground-Fault Protection of Equipment (GFPE) in the next level of feeder disconnecting means downstream when 230.95 GFPE is installed on the service.",
      "Check coordination rule (517.17(C)): The feeder GFPE and service GFPE must be 100% selectively coordinated so a feeder ground fault opens ONLY the feeder device.",
      "Verify time separation: The minimum separation between the maximum clearing time of the feeder GFPE and the pickup time of the main service GFPE is 6 cycles (0.1 second at 60 Hz).",
      "Field takeaway: Never skip the mandatory 517.17(D) primary-injection performance test before hospital occupancy—wrong dip-switch settings can turn a minor fault into a total hospital blackout."
    ]
  },
  {
    "id": "nec-145",
    "topic": "Healthcare Art. 517",
    "section": "517.13(B) Ex. 2",
    "citation": "NEC 2023 · 517.13(B)(1) Exception No. 2",
    "prompt": "On an Orlando outpatient medical clinic TI, you are wiring 2×4 recessed LED troffers mounted at 9 feet above finished floor (AFF) inside Category 2 patient exam rooms using 3/4-inch EMT with steel compression fittings. Under NEC 517.13(B)(1) Exception No. 2, is the insulated copper EGC required for these ceiling luminaires?",
    "options": [
      "No; luminaires above 7.5 ft AFF are exempt from 517.13(B)",
      "Yes; every circuit in an exam room requires insulated EGC",
      "No; luminaires above 10 ft AFF are exempt from 517.13(B)",
      "Yes; exception applies only to 120V lights, not 277V lights"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 517.13(B)(1) Exception No. 2 exempts luminaires located more than 7.5 feet (2.3 m) above the floor and switches located outside the patient care vicinity from requiring the redundant insulated copper EGC—though they STILL must satisfy 517.13(A)'s qualifying metal raceway!",
    "examTrap": "Forgetting that Exception No. 2 waives ONLY 517.13(B) (the internal insulated green wire) and NOT 517.13(A) (the qualifying metal raceway/HCF armor)—you still cannot use standard non-HCF MC whips above 7.5 feet.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 517.13(B)(1) requires an insulated copper EGC in patient care spaces, with specific exceptions.",
      "Check Exception No. 2: Luminaires located more than 7.5 feet (2.3 m) above the floor and switches located outside the patient care vicinity are permitted to be connected to an equipment grounding return path complying with 517.13(A) alone.",
      "Verify mounting height: At 9 feet AFF (>7.5 feet), the troffers qualify for the 517.13(B) exception when fed by EMT (which qualifies under 250.118 and 517.13(A)).",
      "Field takeaway: Even though EMT alone satisfies code above 7.5 feet, many hospital specs still call for a green insulated wire everywhere—always check the project Division 26 spec before pulling."
    ]
  },
  {
    "id": "nec-146",
    "topic": "Swimming Pools Art. 680",
    "section": "680.22(A)(1)",
    "citation": "NEC 2023 · 680.22(A)(1) & (A)(4)",
    "prompt": "On a new single-family residence with a gunite backyard swimming pool in Naples, where MUST the mandatory 125V, 15A or 20A GFCI-protected general-purpose convenience receptacle be located relative to the inside walls of the pool?",
    "options": [
      "At least 5 feet and not more than 15 feet from inside wall",
      "At least 6 feet and not more than 20 feet from inside wall",
      "At least 10 feet and not more than 25 feet from inside wall",
      "At least 6 feet and not more than 12 feet from inside wall"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 680.22(A)(1) requires at least one 125V, 15A or 20A GFCI-protected receptacle on a general-purpose branch circuit located not less than 6 feet and not more than 20 feet from the inside wall of a permanently installed dwelling pool (and ≤6.5 ft above grade/deck).",
    "examTrap": "Mounting the patio receptacle 5 feet from the water violates the 6-foot exclusion zone, while mounting it 22 feet away fails to provide the required convenience outlet (encouraging long extension cords near the pool).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 680.22(A)(1) requires at least one 125V, 15A or 20A receptacle at a permanently installed dwelling-unit pool.",
      "Verify distance band: The receptacle must be located NOT LESS THAN 6 feet (1.83 m) and NOT MORE THAN 20 feet (6.0 m) from the inside wall of the pool, and not more than 6.5 feet above the pool deck/grade.",
      "Verify protection (680.22(A)(4)): All 125V through 250V receptacles rated 60A or less located within 20 feet of the inside walls of a pool must be GFCI-protected.",
      "Field takeaway: Measure horizontally from the inside water-line wall (not the edge of the pavers) and install a WR/TR GFCI receptacle in an extra-duty in-use cover right in the 8-to-15-foot sweet spot."
    ]
  },
  {
    "id": "nec-147",
    "topic": "Swimming Pools Art. 680",
    "section": "680.21(C)",
    "citation": "NEC 2023 · 680.21(C)",
    "prompt": "At a Sarasota single-family home, you are hardwiring a new 240V, 20A variable-speed swimming pool circulation pump motor fed from an outdoor pool subpanel 30 feet from the water. Under NEC 2023 Section 680.21(C), what GFCI protection requirement applies to this hardwired pump motor?",
    "options": [
      "No GFCI needed because the pump is hardwired at 240V",
      "GFCI is required only when the pump is within 10 feet",
      "GFCI is required only for cord-and-plug connected pumps",
      "Class A GFCI protection is required (breaker or device)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 680.21(C) mandates Class A GFCI protection for ALL outlets supplying pool pump motors connected to single-phase, 120V through 240V branch circuits, whether cord-and-plug connected OR hardwired, rated 60A or less.",
    "examTrap": "Assuming hardwired 240V pool pumps are exempt from GFCI (or confusing Florida's residential HVAC GFCI exemption with pool pumps) is a life-safety violation that fails every Florida pool inspection.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 680.21(C) covers GFCI protection for swimming pool pump motors.",
      "Check scope: Applies to outlets supplying all pool pump motors on single-phase, 120V through 240V branch circuits, rated 60A or less, whether by receptacle OR by direct (hardwired) connection.",
      "Check Florida status: Unlike outdoor residential HVAC condensers (exempt under FL FBC-R E3408.1), pool pumps have NO Florida exemption—Class A GFCI protection is strictly enforced.",
      "Field takeaway: Use a manufacturer-compatible 2-pole 20A GFCI breaker (Pentair/Siemens/Square D—match the pump VFD spec to avoid high-frequency nuisance trips) on every residential pool pump."
    ]
  },
  {
    "id": "nec-148",
    "topic": "Swimming Pools Art. 680",
    "section": "680.26(B)",
    "citation": "NEC 2023 · 680.26(B)",
    "prompt": "On a new Florida gunite swimming pool installation, you are building the equipotential bonding grid tying together the rebar pool shell, perimeter paver deck, metal ladder anchors, wet-niche light shells, and pool pump motor bonding lug. What minimum conductor type and size is required by NEC 2023 Section 680.26(B)?",
    "options": [
      "#10 AWG solid copper conductor (bare or tin-plated only)",
      "#6 AWG stranded copper conductor (insulated green jacket)",
      "#8 AWG solid copper conductor (bare, covered, or insulated)",
      "#8 AWG stranded aluminum conductor with listed lugs"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 680.26(B) requires the equipotential bonding grid to be connected with a solid copper conductor, insulated, covered, or bare, NOT SMALLER than #8 AWG, using listed corrosion-resistant direct-burial clamps.",
    "examTrap": "Pulling #8 AWG STRANDED copper instead of #8 AWG SOLID copper, or running the #8 bond wire back to the main panel ground bar (it is NOT required to be extended to the panel!), are classic Art. 680 mistakes.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 680.26(B) governs equipotential bonding around permanently installed swimming pools to eliminate dangerous voltage gradients (step/touch potential).",
      "Verify conductor spec: Must be a SOLID copper conductor (bare, covered, or insulated), not smaller than #8 AWG.",
      "Verify connections: Bond the conductive pool shell at minimum 4 uniformly spaced points, the perimeter surface (18–24 inches from inside wall, 4–6 inches below subgrade), underwater metal parts, metal fittings, and electrical equipment bonding lugs.",
      "Field takeaway: Equipotential bonding puts the water, wet deck, and metal ladders at the exact same electrical potential so a swimmer stepping out of the pool can never bridge a voltage difference."
    ]
  },
  {
    "id": "nec-149",
    "topic": "Swimming Pools Art. 680",
    "section": "680.22(B)(1)",
    "citation": "NEC 2023 · 680.22(B)(1) & (B)(2)",
    "prompt": "On a new Florida screen-enclosed pool lanai in Bradenton, the builder wants to install a 120V wet-location ceiling fan and LED luminaire directly over the swimming pool water surface (no solid roof overhang, just screen cage framing). Under NEC 2023 Section 680.22(B)(1), what is the minimum vertical clearance above the maximum water level?",
    "options": [
      "At least 12 feet above maximum water level (new outdoor)",
      "At least 10 feet above maximum water level (with GFCI)",
      "At least 7.5 feet above maximum water level (with GFCI)",
      "At least 15 feet above maximum water level (new outdoor)"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 680.22(B)(1) prohibits luminaires, lighting outlets, and ceiling-suspended paddle fans from being installed over a new outdoor pool or within 5 feet horizontally from the inside walls unless at least 12 feet above the maximum water level.",
    "examTrap": "Applying the 7.5-foot indoor-pool GFCI exception (680.22(B)(2)) to a screen-enclosed Florida pool fails—screen cages are outdoor pools and strictly require 12 feet clearance above maximum water level.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 680.22(B)(1) governs luminaires, lighting outlets, and ceiling-suspended (paddle) fans over new outdoor swimming pools.",
      "Verify clearance zone: No luminaire or ceiling fan may be installed over the pool or within the area extending 5 feet horizontally from the inside walls unless it is NOT LESS THAN 12 feet above the maximum water level.",
      "Check exceptions: The 7.5-foot height in 680.22(B)(2) applies strictly to INDOOR pools (with GFCI and totally enclosed luminaires), and 680.22(B)(3) applies only to existing pre-pool fixtures.",
      "Field takeaway: Measure from the pool coping/maximum water level—keep standard lanai ceiling fans at least 5 feet horizontally back from the water edge under the covered patio ceiling so they stay outside the 12-foot vertical zone."
    ]
  },
  {
    "id": "nec-150",
    "topic": "Swimming Pools Art. 680",
    "section": "680.21(A)(1) & 680.25(B)",
    "citation": "NEC 2023 · 680.21(A)(1) & 680.25(B)",
    "prompt": "You are pulling a 60A, 120/240V feeder in 1-inch Schedule 40 PVC conduit from a house main panel to an outdoor pool equipment subpanel, and then wiring a 20A pool pump branch circuit in 3/4-inch PVC. Under NEC 2023 Sections 680.25(B) and 680.21(A)(1), what equipment grounding conductor (EGC) rules apply to the feeder and branch circuit?",
    "options": [
      "Bare copper EGC allowed in PVC; minimum #14 AWG Cu",
      "Insulated copper EGC for pump only; bare Cu for feeder",
      "Aluminum EGC allowed for feeder; bare #12 Cu for pump",
      "Insulated copper EGC required; minimum #12 AWG Cu"
    ],
    "correctIndex": 3,
    "takeaway": "Both NEC 680.25(B) (pool panelboard feeders) and 680.21(A)(1) (pool pump branch circuits) require an INSULATED COPPER equipment grounding conductor installed with the circuit conductors, sized per Table 250.122 and in no case smaller than #12 AWG copper.",
    "examTrap": "Pulling a bare copper ground wire (or aluminum SER/URD feeder with a bare aluminum ground) to a pool subpanel fails NEC 680.25(B) because chlorine fumes and wet soil corrode bare copper and aluminum grounds rapidly.",
    "walkthrough": [
      "Rule lookup (Feeder): NEC 2023 Section 680.25(B) requires an INSULATED COPPER EGC installed with feeder conductors to a pool panelboard, sized per Table 250.122 (for 60A = #10 AWG insulated green Cu) and never smaller than #12 AWG.",
      "Rule lookup (Branch circuit): NEC 2023 Section 680.21(A)(1) requires an INSULATED COPPER EGC installed in the raceway with pool motor branch-circuit conductors, not smaller than #12 AWG.",
      "Eliminate traps: Bare copper grounds and aluminum grounds are prohibited in outdoor pool PVC raceways—only inside a one-family dwelling interior can NM-B/SER exceptions apply under specific conditions.",
      "Field takeaway: Pull green insulated THWN-2 copper EGC all the way from the house main panel to the pool subpanel (#10 Cu for 60A) and out to every pool motor (#12 Cu min) so salt and chlorine never eat your fault path."
    ]
  },
  {
    "id": "nec-151",
    "topic": "Solar PV Art. 690",
    "section": "705.12(B)(3)(2)",
    "citation": "NEC 2023 · 705.12(B)(3)(2) & 690.8(B)",
    "prompt": "CALCULATION: On a Tampa residential solar PV retrofit, the existing Siemens main service panel has a 200A-rated busbar and a 200A main circuit breaker. Installing the backfed PV inverter breaker at the opposite end of the busbar under NEC 705.12(B)(3)(2) (120% rule), what is the maximum backfed PV breaker rating and maximum continuous inverter output current?",
    "options": [
      "50A max PV breaker; 40A max continuous inverter output",
      "40A max PV breaker; 32A max continuous inverter output",
      "60A max PV breaker; 48A max continuous inverter output",
      "40A max PV breaker; 40A max continuous inverter output"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 705.12(B)(3)(2), the sum of 125% of the power source output circuit current plus the main OCPD cannot exceed 120% of the busbar rating: (200A × 1.20) − 200A = 40A max PV breaker, which supports 40A ÷ 1.25 = 32A continuous inverter output.",
    "examTrap": "Forgetting to divide the 40A breaker by 1.25 (690.8(B) continuous load rule) yields 40A inverter output instead of 32A, or installing a 50A PV breaker without derating the main breaker to 175A violates the 240A busbar limit.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 705.12(B)(3)(2) permits the sum of the main breaker and backfed PV breaker (at opposite ends of the busbar) to reach 120% of the busbar ampere rating.",
      "Calculate maximum PV breaker: (200A busbar × 1.20) − 200A main breaker = 240A − 200A = 40A maximum backfed PV circuit breaker.",
      "Calculate maximum continuous inverter output (690.8(B)): Inverter output is a 125% continuous load, so max continuous AC current = 40A ÷ 1.25 = 32.0A.",
      "Field takeaway: To interconnect a larger 48A solar inverter (requiring a 60A breaker) on a 200A busbar, either swap the main breaker down to 175A (if load calc allows) or use a 225A-busbar panel."
    ]
  },
  {
    "id": "nec-152",
    "topic": "Solar PV Art. 690",
    "section": "690.12(B)(2)",
    "citation": "NEC 2023 · 690.12(B)(1) & (B)(2)",
    "prompt": "On an Orlando residential roof-mounted 10 kW DC solar PV system, firefighters must be able to de-energize rooftop DC conductors rapidly before cutting ventilation holes. Under NEC 2023 Section 690.12(B), what voltage limits must be reached within 30 seconds of rapid shutdown initiation OUTSIDE versus INSIDE the 1-foot array boundary?",
    "options": [
      "30V max outside boundary and 120V max inside boundary",
      "80V max outside boundary and 30V max inside boundary",
      "30V max outside boundary and 80V max inside boundary",
      "50V max outside boundary and 80V max inside boundary"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 690.12(B)(1) and (B)(2) require controlled conductors OUTSIDE the 1-foot array boundary to drop to 30V or less within 30 seconds, and conductors INSIDE the array boundary to drop to 80V or less within 30 seconds (using module-level MLPE or listed PV hazard control).",
    "examTrap": "Reversing 30V (outside boundary) and 80V (inside boundary) or assuming an inverter AC disconnect alone drops rooftop string voltage fails inspection—exposed sunlit strings stay at 450V+ DC without module-level rapid shutdown.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 690.12 requires Rapid Shutdown for PV system circuits installed on or in buildings to protect first responders.",
      "Check outside-boundary limit (690.12(B)(1)): Controlled conductors located more than 1 foot (305 mm) outside the array boundary must be limited to not more than 30 volts within 30 seconds of initiation.",
      "Check inside-boundary limit (690.12(B)(2)): Controlled conductors inside the 1-foot array boundary must be limited to not more than 80 volts within 30 seconds (or use a listed PV Hazard Control System).",
      "Field takeaway: Microinverters and DC optimizers with rapid-shutdown transmitters satisfy both 30V/80V limits automatically when the exterior AC service disconnect or rapid-shutdown button is operated."
    ]
  },
  {
    "id": "nec-153",
    "topic": "Solar PV Art. 690",
    "section": "690.8(A) & (B)",
    "citation": "NEC 2023 · 690.8(A)(1) & (B)(1)",
    "prompt": "CALCULATION: You are sizing conductors and overcurrent protection for a rooftop PV source circuit string in Fort Myers whose solar modules have a nameplate Short-Circuit Current (Isc) of 11.2A. Applying NEC 690.8(A) (125% irradiance multiplier) and 690.8(B) (125% continuous duty multiplier), what is the minimum required conductor ampacity (before temp derating) and minimum standard OCPD size?",
    "options": [
      "17.5A minimum ampacity; 20A standard OCPD rating",
      "14.0A minimum ampacity; 15A standard OCPD rating",
      "11.2A minimum ampacity; 15A standard OCPD rating",
      "21.9A minimum ampacity; 25A standard OCPD rating"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 690.8(A) multiplies module Isc by 125% for cloud-edge irradiance peaks (11.2A × 1.25 = 14.0A), and 690.8(B) multiplies that maximum current by another 125% for continuous duty (14.0A × 1.25 = 17.5A, or 156.25% of Isc), requiring a 20A OCPD.",
    "examTrap": "Applying only ONE 125% factor (getting 14.0A and a 15A fuse) violates 690.8(B) and causes nuisance fuse blowouts during bright midday Florida solar irradiance spikes.",
    "walkthrough": [
      "Step 1 — Maximum PV circuit current (690.8(A)(1)): Multiply module nameplate Isc by 125% for enhanced irradiance: 11.2A × 1.25 = 14.0A.",
      "Step 2 — Continuous-load factor (690.8(B)(1)): Multiply maximum circuit current by 125% for continuous duty: 14.0A × 1.25 = 17.5A (overall factor = 1.25 × 1.25 = 1.5625).",
      "Step 3 — Select OCPD from Table 240.6(A): 17.5A requires the next standard OCPD rating of 20A (and conductors must also handle Florida rooftop ambient temperature derating per 310.15(B)).",
      "Field takeaway: Memorize '156% of Isc' for PV source circuits—then verify the #10 AWG USE-2/PV Wire still clears 14.0A after applying 140°F+ Florida rooftop ambient temperature correction."
    ]
  },
  {
    "id": "nec-154",
    "topic": "Solar PV Art. 690",
    "section": "690.7(A)",
    "citation": "NEC 2023 · 690.7(A) & Table 690.7(A)",
    "prompt": "While reviewing a 12-module residential solar PV string design for a Gainesville, Florida home (inverter max DC input = 600V; STC module Voc = 45.0V, giving 540V at 77°F), why does NEC 690.7(A) require adjusting the string's Open-Circuit Voltage (Voc) UPWARD using the lowest expected ambient temperature?",
    "options": [
      "High summer humidity increases inverter DC bus voltage",
      "Cold temperatures increase conductor resistance and voltage",
      "Hot Florida roof temperatures increase PV string voltage",
      "Cold temperatures increase silicon PV cell voltage above STC"
    ],
    "correctIndex": 3,
    "takeaway": "Silicon PV modules have a negative voltage temperature coefficient: as ambient temperature drops below 25°C (77°F), open-circuit voltage RISES—ignoring Florida's record winter cold snaps can push a 540V STC string past a 600V inverter/conductor limit and destroy the inverter.",
    "examTrap": "Assuming hot Florida summers produce the highest solar voltage is backward—heat lowers PV voltage and raises current, while a crisp 25°F North Florida January sunrise produces peak Voc.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 690.7(A) requires calculating maximum PV system DC voltage by multiplying the sum of rated module Voc by the temperature correction factor for the lowest expected ambient temperature.",
      "Understand silicon physics: PV cells have a negative temperature coefficient of voltage (typically −0.28% to −0.35% per °C), so cold temperatures push Voc sharply UPWARD above Standard Test Conditions (25°C).",
      "Check North Florida math: At 25°F (−4°C), Table 690.7(A) applies a 1.12 correction factor: 540V × 1.12 = 604.8V, which EXCEEDS the 600V dwelling maximum (690.7(C)) and voids the inverter warranty!",
      "Field takeaway: Always check ASHRAE extreme annual minimum dry-bulb temperatures for the Florida county (especially North/Central FL)—dropping one module per string saves a $3,000 inverter blowout."
    ]
  },
  {
    "id": "nec-155",
    "topic": "Solar PV Art. 690",
    "section": "690.31(D)",
    "citation": "NEC 2023 · 690.31(D)(1)",
    "prompt": "On a residential solar PV installation in Clearwater, you are routing 380V DC PV source circuits from a roof junction box through the residential attic down an interior drywall chase to an inverter in the garage. Under NEC 2023 Section 690.31(D)(1), what wiring method is required for DC PV circuits >30V inside a building?",
    "options": [
      "Exposed PV Wire clipped along the roof trusses in the attic",
      "Metallic raceway, Type MC cable, or metallic enclosures",
      "Schedule 40 rigid PVC conduit concealed inside the framing",
      "Standard Type NM-B cable labeled 'SOLAR DC' every 10 feet"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 690.31(D)(1) requires PV system DC circuits operating above 30 volts (or 8A) installed inside a building to be contained in a metallic raceway (such as EMT, IMC, RMC), Type MC cable meeting 250.118(A)(10), or metallic enclosures from the point of penetration to the first readily accessible disconnect.",
    "examTrap": "Running exposed PV Wire or Schedule 40 PVC conduit through a residential attic violates 690.31(D)(1) because DC arcs do not self-extinguish at zero-crossings and need grounded metal containment against nails and rodents.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 690.31(D)(1) governs DC PV system circuits operating at greater than 30 volts or 8 amperes installed inside a building.",
      "Verify permitted wiring methods: Conductors must be enclosed in metallic raceways (EMT, RMC, IMC), listed Type MC cable complying with 250.118(A)(10), or metal enclosures.",
      "Verify labeling (690.31(D)(2)): Exposed metallic raceways and enclosures containing PV DC circuits must be permanently marked 'PHOTOVOLTAIC POWER SOURCE' every 10 feet.",
      "Field takeaway: Unlike 60 Hz AC which crosses zero 120 times per second, a sustained 380V DC arc in an attic will burn straight through wood trusses—metal EMT with red PV labels is non-negotiable."
    ]
  },
  {
    "id": "nec-156",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "700.12 & 701.12",
    "citation": "NEC 2023 · 700.12 & 701.12",
    "prompt": "On a new commercial assisted-living facility in Sarasota, a diesel standby generator backs up both Article 700 Emergency egress lighting (via ATS #1) and Article 701 Legally Required Standby smoke-control fans (via ATS #2). What are the MAXIMUM automatic transfer times to restore power after a utility outage for Article 700 versus Article 701?",
    "options": [
      "10 seconds max for Art. 700; 30 seconds max for Art. 701",
      "60 seconds max for Art. 700; 10 seconds max for Art. 701",
      "10 seconds max for Art. 700; 60 seconds max for Art. 701",
      "15 seconds max for Art. 700; 60 seconds max for Art. 701"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 700.12 requires Article 700 Emergency Systems to restore power within 10 seconds maximum, whereas NEC 701.12 requires Article 701 Legally Required Standby Systems to restore power within 60 seconds maximum (Article 702 Optional Standby has no transfer time limit).",
    "examTrap": "Confusing Article 700 (10 seconds—immediate life safety like exit/egress lighting) with Article 701 (60 seconds—smoke exhaust, elevators, sewage pumps) leads to wrong generator start-time and ATS commissioning specs.",
    "walkthrough": [
      "Rule lookup (Art. 700): NEC 2023 Section 700.12 mandates that emergency power be available within the time required for the application, but NOT TO EXCEED 10 seconds.",
      "Rule lookup (Art. 701): NEC 2023 Section 701.12 mandates that legally required standby power be available within the time required, but NOT TO EXCEED 60 seconds.",
      "Compare Art. 702: Optional standby systems (residential whole-home generators or commercial convenience backup) have no NEC maximum transfer time.",
      "Field takeaway: During fire-marshal acceptance testing, time the generator crank-to-transfer with a stopwatch—if ATS #1 closes at 11.5 seconds, the Article 700 emergency system fails."
    ]
  },
  {
    "id": "nec-157",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "700.10(B)",
    "citation": "NEC 2023 · 700.10(B)",
    "prompt": "During rough-in of a Jacksonville commercial office TI, an apprentice wants to pull a 277V Article 700 Emergency Egress Lighting circuit inside the same 3/4-inch EMT home run and 4-square junction box as normal 277V office lighting circuits to save pipe and labor. What does NEC 2023 Section 700.10(B) mandate?",
    "options": [
      "Permitted if emergency wires use yellow/red striped jacket",
      "Prohibited only when the box also contains 120V circuits",
      "Permitted if both circuits share the same 277V voltage rating",
      "Prohibited; emergency wiring must be completely independent"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 700.10(B) strictly requires Article 700 emergency circuit wiring to be kept entirely independent of all other wiring and equipment—never in the same raceway, cable, box, or cabinet as normal circuits (except inside transfer switches or dual-fed exit fixtures).",
    "examTrap": "Sharing even ONE 4-square junction box or pull trough between normal lighting and Article 700 emergency lighting violates 700.10(B) and fails final commercial inspection.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 700.10(B) requires wiring from an emergency source to emergency loads to be kept entirely independent of all other wiring and equipment.",
      "Check prohibited mixing: Emergency circuits shall NOT enter the same raceway, cable, box, or cabinet with normal wiring (narrow exceptions exist only for transfer equipment, dual-source exit/emergency luminaires, or listed unit equipment).",
      "Check identification (700.10(A)): All boxes and enclosures (including transfer switches, generators, and power panels) for emergency circuits must be permanently marked so they are readily identified as emergency system components.",
      "Field takeaway: Run dedicated red-painted or red-labeled EMT and junction boxes exclusively for Article 700 emergency circuits so a fault in normal wiring can never burn through life-safety lighting."
    ]
  },
  {
    "id": "nec-158",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "700.32",
    "citation": "NEC 2023 · 700.32(A) & Art. 100",
    "prompt": "You are reviewing the switchgear and panelboard submittal for a new Tampa outpatient surgical center's Article 700 Emergency distribution system. What does NEC 2023 Section 700.32 'Selective Coordination' require across all emergency overcurrent protective devices (OCPDs)?",
    "options": [
      "Only the branch breaker nearest a fault opens across all currents",
      "All breakers must share the same frame size and interrupt rating",
      "Main and branch breakers trip together to clear faults faster",
      "Selective coordination applies only to overload currents under 6×"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 700.32 requires emergency system OCPDs to be selectively coordinated with all supply-side OCPDs so that for the FULL range of available overcurrents (overloads through maximum available short-circuit current), ONLY the OCPD immediately upstream of the fault opens.",
    "examTrap": "Series-rated breakers or partial coordination (coordinating only overloads, not bolted short circuits) fail NEC 700.32—a single shorted exit sign must never trip the emergency feeder or generator main breaker.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 700.32(A) mandates that emergency system overcurrent devices be selectively coordinated with all supply-side overcurrent protective devices.",
      "Check Article 100 definition: Selective coordination means localization of an overcurrent condition to restrict outages to the circuit or equipment affected, accomplished by selecting OCPDs so ONLY the device nearest the fault opens.",
      "Check full-fault range: Coordination must hold across the entire spectrum from low-level overloads up to the maximum available short-circuit current (0.01 seconds and below), documented by a Florida PE or licensed professional.",
      "Field takeaway: Never swap out a fuse or breaker brand/trip-unit on an Article 700 emergency panel during construction without engineer sign-off—one mismatched instantaneous trip curve can fail final AHJ commissioning."
    ]
  },
  {
    "id": "nec-159",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "702.7(A)",
    "citation": "NEC 2023 · 702.7(A) & (B)",
    "prompt": "You finish installing a 22 kW whole-home natural-gas standby generator with a 200A automatic transfer switch on a Naples residence (Article 702 Optional Standby System). Before calling the Collier County inspector, what permanent signage is required by NEC 2023 Section 702.7(A)?",
    "options": [
      "A sign only inside the generator cabinet noting oil change intervals",
      "A sign at the service entrance stating standby source type/location",
      "No signage is required for residential Article 702 standby units",
      "A sign only on the main breaker handle stating 'DO NOT TOUCH'"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 702.7(A) requires a permanent sign placed at the service-entrance equipment indicating the type and location of each on-site optional standby power source (and 702.7(B) requires a grounding sign if the neutral is switched as a separately derived system).",
    "examTrap": "Skipping the weatherproof engraved placard at the exterior service disconnect/meter is one of the most common Florida residential generator final-inspection punch items.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 702.7(A) mandates a permanent sign at the service-entrance equipment for every Article 702 optional standby system.",
      "Verify required sign text: The sign must clearly indicate the TYPE (e.g., '22 kW Natural Gas Standby Generator') and LOCATION (e.g., 'East Side of Residence') of the on-site optional standby power source.",
      "Check grounding sign (702.7(B)): If the transfer switch also switches the grounded (neutral) conductor (separately derived system), an additional sign must indicate where the neutral is bonded.",
      "Field takeaway: First responders and utility linemen arriving during a hurricane outage look at the meter/main disconnect first—an engraved phenolic placard tells them immediately there is a live second power source on site."
    ]
  },
  {
    "id": "nec-160",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "702.5",
    "citation": "NEC 2023 · 702.5 & 406.7(B)",
    "prompt": "After a Florida hurricane, a homeowner asks you to wire a 30A portable generator into their 200A main panel by backfeeding a 30A breaker with a double-ended male cord ('suicide cord') plugged into a 30A garage receptacle. Why do NEC 702.5 and 406.7(B) strictly prohibit this setup?",
    "options": [
      "Only because portable generators lack 240V split-phase output",
      "Only because 30A circuits cannot feed a 200A panel busbar",
      "Exposed live male prongs and lethal utility line backfeed",
      "Permitted if the homeowner remembers to turn off the main"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 702.5 requires listed transfer equipment (transfer switch or listed mechanical panel interlock kit) to prevent inadvertent interconnection of utility and generator sources—and NEC 406.7(B) prohibits exposed energized male plug blades.",
    "examTrap": "Relying on a homeowner to 'remember to shut off the main breaker' violates NEC 702.5; if the main stays closed, 240V backfeeds through the utility pole transformer and steps up to 7,620V+, killing utility linemen.",
    "walkthrough": [
      "Rule lookup (Transfer Equipment): NEC 2023 Section 702.5 requires transfer equipment suitable for the intended use and designed to prevent inadvertent interconnection of normal and alternate power sources.",
      "Rule lookup (Exposed Blades): NEC 406.7(B) requires attachment plugs to be installed so that prongs/blades are NOT energized when disconnected—a male-to-male cord exposes lethal 240V blades.",
      "Understand step-up physics: Utility transformers work identically in reverse—backfeeding 240V onto a dead secondary steps up by ~30:1 to 7,200V–13,200V on the overhead distribution lines where linemen are working.",
      "Field takeaway: Install a listed 30A/50A flanged male power INLET box outdoors (NEMA L14-30P or CS6375) paired with a UL-listed mechanical breaker interlock kit on the panel cover—safe, legal, and code-compliant."
    ]
  },
  {
    "id": "nec-161",
    "topic": "Commercial Lighting & Controls",
    "section": "410.116(A)",
    "citation": "NEC 2023 · 410.116(A)(1) & (B)",
    "prompt": "While remodeling a Florida office reception ceiling insulated with blown-in fiberglass, your crew installs a recessed luminaire that is NOT listed for Insulation Contact (Non-IC). Under NEC 2023 Section 410.116, what minimum clearances must be maintained from combustible framing and thermal insulation?",
    "options": [
      "0.5 inch from combustibles; 1 inch from thermal insulation",
      "1.0 inch from combustibles; 6 inches from thermal insulation",
      "0.5 inch from combustibles; 3 inches from thermal insulation",
      "3.0 inches from combustibles; 0.5 inch from thermal insulation"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 410.116(A)(1) requires Non-IC recessed luminaires to maintain at least 1/2 inch (0.5 in) clearance from combustible material (except at points of support), and 410.116(B) requires thermal insulation to be kept at least 3 inches away from the luminaire.",
    "examTrap": "Burying a Non-IC recessed can under blown-in attic insulation traps heat until the thermal cutout cycles relentlessly—or ignites surrounding wood trusses if the cutout fails.",
    "walkthrough": [
      "Rule lookup (Combustibles): NEC 2023 Section 410.116(A)(1) mandates a minimum 1/2-inch (13 mm) clearance between a Non-IC recessed luminaire and combustible materials, except at points of support.",
      "Rule lookup (Thermal Insulation): NEC 2023 Section 410.116(B) requires thermal insulation NOT to be installed above a recessed luminaire or within 3 inches (75 mm) of the recessed luminaire's enclosure, wiring compartment, ballast, or driver (unless IC-rated).",
      "Check IC-rated alternative: Listed Type IC (Insulation Contact) LED recessed housings and wafer lights are permitted to directly contact both combustible framing and thermal insulation.",
      "Field takeaway: On Florida insulated ceilings, always specify IC-rated airtight (ICAT) LED fixtures—they eliminate thermal fire hazards and stop humid Florida attic air from leaking into conditioned spaces."
    ]
  },
  {
    "id": "nec-162",
    "topic": "Commercial Lighting & Controls",
    "section": "410.36(B)",
    "citation": "NEC 2023 · 410.36(B)",
    "prompt": "On an Orlando commercial office TI, your crew is dropping 2×4 LED lay-in troffer luminaires into a 15/16-inch suspended T-bar grid ceiling. Under NEC 2023 Section 410.36(B), how must each lay-in luminaire be mechanically secured to the ceiling framing members?",
    "options": [
      "Securely fastened to framing by bolts, screws, rivets, or clips",
      "Simply rest by gravity inside the T-bar grid without clips",
      "Secured only by its flexible 3/8-inch MC luminaire whip",
      "Fastened only in buildings exceeding 3 stories in height"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 410.36(B) requires luminaires installed in suspended ceiling framing members to be securely fastened to the framing member by mechanical means such as bolts, screws, rivets, or listed clips identified for use with the type of ceiling framing member and luminaire.",
    "examTrap": "Forgetting to bend down the integral T-bar hold-down clips (or add listed earthquake/hurricane clips on two opposite corners) lets troffers pop out and fall on firefighters during a fire or storm.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 410.36(B) governs luminaires supported by framing members of suspended ceilings.",
      "Verify fastening method: Each luminaire must be securely fastened to the ceiling framing member by mechanical means—bolts, screws, rivets, or listed clips identified for that framing and luminaire.",
      "Verify ceiling grid support: The suspended ceiling framing members themselves must be securely fastened to each other and to the building structure at appropriate intervals (and many Florida AHJs also require two independent #12 support wires to structure on opposite corners).",
      "Field takeaway: Snap or bend the listed hold-down clips on every single 2×4 troffer before you close the ceiling—inspectors check for clipped troffers from the floor with a flashlight."
    ]
  },
  {
    "id": "nec-163",
    "topic": "Commercial Lighting & Controls",
    "section": "410.130(G)",
    "citation": "NEC 2023 · 410.130(G)(1)",
    "prompt": "In a Tampa commercial warehouse and office build-out with 277V LED luminaires utilizing double-ended lamps (or integral drivers serviced live from a ladder), what disconnecting means is mandated inside or accessible at each luminaire by NEC 2023 Section 410.130(G)(1)?",
    "options": [
      "No disconnect is required for LED luminaires operating at 277V",
      "Only the 277V wall toggle switch located near the room door",
      "Only the 20A circuit breaker inside the 480Y/277V panelboard",
      "A listed internal/external luminaire disconnect plug (orange/yellow)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 410.130(G)(1) requires a listed luminaire disconnecting means (such as an internal quick-disconnect plug) for indoor commercial luminaires utilizing double-ended lamps or non-dwelling LED luminaires with accessible drivers so technicians can isolate 277V safely at the fixture.",
    "examTrap": "Assuming 277V LED troffers are exempt from 410.130(G) (which historically applied to fluorescent ballasts) fails inspection—277V shocks are lethal, and NEC expanded 410.130(G) to cover LED drivers as well.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 410.130(G)(1) mandates a disconnecting means for indoor commercial/non-dwelling luminaires with double-ended lamps or accessible ballasts/LED drivers.",
      "Check exceptions: Applies unless the luminaire is in a hazardous location, emergency lighting (700), or cord-and-plug connected where the plug is accessible.",
      "Verify device type: A listed two-pole/single-pole snap-apart luminaire disconnect (like an Ideal PowerPlug) wired in series with the line and neutral conductors inside the driver compartment lets maintenance open the circuit safely before touching leads.",
      "Field takeaway: 277V to ground is one of the leading killers of commercial maintenance electricians—verify every 277V commercial luminaire arrives from the supply house with its factory luminaire disconnect installed."
    ]
  },
  {
    "id": "nec-164",
    "topic": "Commercial Lighting & Controls",
    "section": "725.136(A) & (D)",
    "citation": "NEC 2023 · 725.136(A), (D), & 725.130(A)",
    "prompt": "On a Fort Lauderdale commercial office TI with 277V LED troffers controlled by 0–10V dimming (purple/pink Class 2 control leads), an electrician wants to pull standard 18/2 CL2 thermostat wire inside the same 3/4-inch EMT conduit as the 277V lighting power conductors. Under NEC 725.136, is this permitted?",
    "options": [
      "Permitted if the CL2 cable has a 300V-rated outer PVC jacket",
      "Prohibited; Class 2 wire cannot share raceways with 277V power",
      "Permitted as long as the 0–10V dimming circuit is under 10V DC",
      "Prohibited unless the EMT conduit is grounded with bonding bushings"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 725.136(A) prohibits Class 2 and Class 3 control conductors from sharing any raceway, cable, or enclosure with electric light or power conductors unless reclassified as Class 1 (using 600V-rated conductors/methods like MC-PCS) or separated by a listed barrier.",
    "examTrap": "Pulling standard 300V CL2 dimming wire inside a 277V lighting conduit violates 725.136(A); if you want power and 0–10V dimming in one cable, you MUST use listed MC-PCS (Power & Control/Signal) cable or 600V-rated THHN wired as Class 1.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 725.136(A) prohibits Class 2 and Class 3 circuits from being placed in any cable, cable tray, compartment, enclosure, or raceway with conductors of electric light, power, or Class 1 circuits.",
      "Check 725.136(D) enclosure exception: Inside the luminaire wiring compartment or junction box, Class 2 leads may enter ONLY where separated by at least 0.25 inch from power conductors or solely to connect to the associated equipment.",
      "Check legal workarounds: Either run the 0–10V CL2 cable in a separate J-hook/plenum pathway, use listed MC-PCS cable (which has a jacketed/separated control pair), or reclassify the 0–10V circuit as Class 1 per 725.130(A) using 600V THHN.",
      "Field takeaway: Using MC-PCS (Power + Control) luminaire whips saves hours of labor on commercial TIs while staying 100% compliant with Article 725 separation rules."
    ]
  },
  {
    "id": "nec-165",
    "topic": "Commercial Lighting & Controls",
    "section": "600.6(A)(1)",
    "citation": "NEC 2023 · 600.6(A)(1)",
    "prompt": "On a Sarasota retail strip-center storefront, you are wiring a 120V, 20A dedicated sign circuit feeding exterior LED channel letters mounted on the parapet wall 16 feet above the sidewalk. Under NEC 2023 Section 600.6(A)(1), where must the sign disconnecting means be located?",
    "options": [
      "Within sight of the sign or sign body (visible and ≤50 ft)",
      "Inside the rear electrical room up to 150 feet away if labeled",
      "At least 10 feet above finished grade to prevent tampering",
      "Only at the panelboard if a timeclock controls the sign circuit"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 600.6(A)(1) requires the disconnecting means for an electric sign to be located at the point the feeder or branch circuit enters the sign enclosure/pole, OR within sight of the sign (visible and ≤50 ft away), opening all ungrounded conductors.",
    "examTrap": "Putting the sign disconnect inside a back storage room out of sight without meeting the narrow remote lockable-controller rules (600.6(A)(1) Ex. 2) fails sign final inspection.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 600.6(A)(1) governs disconnecting means for electric signs and outline lighting.",
      "Check primary location: The disconnect must be at the point the feeder/branch circuit enters the sign enclosure or sign body, OR located within sight of the sign (Article 100: visible and not more than 50 feet away).",
      "Check remote exception: Only where a sign is controlled by an electronic/electromechanical controller located external to the sign may the disconnect be within sight of the controller (and lockable open per 110.25).",
      "Field takeaway: Most commercial sign builders include a weatherproof toggle disconnect right on the bottom of the raceway—otherwise mount a NEMA 3R switch on the parapet or storefront fascia within sight of the letters."
    ]
  },
  {
    "id": "nec-166",
    "topic": "Branch Circuits",
    "section": "625.54",
    "citation": "NEC 2023 · 625.54 & 210.8(A)",
    "prompt": "At a Clearwater single-family home, you are installing a 240V, 50A NEMA 14-50R receptacle inside the attached residential garage specifically for a plug-in Level 2 electric vehicle (EV) charger (continuous 40A charging load). Under NEC 2023 Section 625.54, what personnel protection is required?",
    "options": [
      "No GFCI needed because the EVSE cord has internal protection",
      "Class A GFCI protection for personnel (2-pole 50A GFCI breaker)",
      "GFCI protection only if the receptacle is mounted outdoors",
      "AFCI protection only; GFCI applies strictly to 120V circuits"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 625.54 mandates Class A GFCI protection for personnel for ALL receptacles installed for the connection of electric vehicle charging (not exceeding 150V to ground, 50A or less), even though the plug-in EVSE itself has a CCID inside.",
    "examTrap": "Installing a standard non-GFCI 50A 2-pole breaker on a garage NEMA 14-50 EV receptacle violates BOTH NEC 625.54 and NEC 210.8(A)(2)—the only way to omit the GFCI breaker is to HARDWIRE the EVSE wall connector!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 625.54 requires ALL receptacles installed for the connection of electric vehicle charging to have Ground-Fault Circuit-Interrupter (GFCI) protection for personnel.",
      "Check voltage & ampacity: A 120/240V, 50A NEMA 14-50R receptacle is 120V to ground (≤150V) and rated 50A, squarely covered by both 625.54 and 210.8(A)(2) (residential garages).",
      "Check hardwire alternative: If you hardwire a listed Level 2 EVSE wall box (which has built-in UL 2231 CCID20 personnel protection) with no receptacle, NEC 625.54 does NOT require an upstream GFCI breaker.",
      "Field takeaway: Recommend hardwiring 48A EV wall connectors to Florida homeowners—it avoids nuisance double-GFCI tripping, eliminates melting cheap NEMA 14-50 receptacles, and saves $150 on a 2-pole GFCI breaker."
    ]
  },
  {
    "id": "nec-167",
    "topic": "Branch Circuits",
    "section": "625.42(A)",
    "citation": "NEC 2023 · 625.42(A) & 750.30",
    "prompt": "A Naples homeowner with a 200A residential service (existing calculated load = 148A) wants to install TWO hardwired 48A Level 2 EV chargers (60A circuits each; 96A combined) without paying $8,000 for a 400A service upgrade. Under NEC 2023 Section 625.42(A), how can this be legally engineered?",
    "options": [
      "Install both on 60A breakers and tell the owner not to overlap",
      "Put both 48A EV chargers on a single shared 60A branch circuit",
      "Size both EV chargers at 40% demand factor under Table 220.55",
      "Install a listed Energy Management System (EMS) capping total load"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 625.42(A) permits using an Energy Management System (EMS) complying with Section 750.30 to dynamically share and cap total EVSE current so the maximum combined load matches the available service capacity without a service upgrade.",
    "examTrap": "Applying a 40% demand factor to EV chargers is illegal (EVSE is a 125% continuous load under 625.41, NEVER reduced without an EMS), and verbal instructions to 'charge one car at a time' carry zero code weight.",
    "walkthrough": [
      "Check available service capacity: 200A service − 148A existing calculated load = 52A remaining capacity (not enough for two unmanaged 48A chargers = 96A).",
      "Rule lookup: NEC 2023 Section 625.42(A) allows the EVSE load in feeder/service calculations to be set equal to the maximum current setpoint of a listed Energy Management System (EMS) per Article 750.",
      "Verify EMS behavior: Two communicating EVSEs (or a CT-monitored load-management controller) configured to cap combined charging at ≤40A (50A calculated) automatically throttle down when both cars plug in or when the range/AC turns on.",
      "Field takeaway: An approved EMS (like Tesla Group Power Management or DCC/Stepwise load controllers) is the #1 revenue-saving solution for Florida homeowners adding dual EVs to 200A panels."
    ]
  },
  {
    "id": "nec-168",
    "topic": "Wiring Methods & Plenums",
    "section": "590.6(A)(1)",
    "citation": "NEC 2023 · 590.6(A)(1)",
    "prompt": "On a Florida residential new-construction site, you set a 100A temporary power pole (T-pole) containing two 125V, 20A duplex receptacles for saws/chargers and one 125/250V, 30A locking receptacle for a stucco mixer. Under NEC 2023 Section 590.6(A)(1), which receptacles on this construction T-pole require GFCI protection?",
    "options": [
      "Only the 125V, 20A duplex receptacles; 250V is exempt",
      "Only receptacles used outdoors; indoor cords are exempt",
      "All 125V 15/20/30A AND 125/250V receptacles (all three)",
      "None, if an Assured Equipment Grounding Program is posted"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 590.6(A)(1) requires GFCI protection for ALL 125V, single-phase, 15A, 20A, and 30A receptacles—and ALL 125/250V single-phase receptacles rated 50A or less—used for temporary power during construction, remodeling, or demolition.",
    "examTrap": "Leaving the 125/250V, 30A locking receptacle on a construction T-pole without a 2-pole GFCI breaker violates NEC 590.6(A)(1) (expanded in NEC 2020/2023 to cover 250V jobsite receptacles too).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 590.6(A)(1) mandates GFCI protection for personnel on all temporary construction receptacles.",
      "Check covered ratings: Includes all 125V, 15A, 20A, and 30A single-phase receptacles AND all single-phase 125/250V receptacles (such as 30A/50A temp spider-box or mixer outlets).",
      "Check AEGCP myth: The Assured Equipment Grounding Conductor Program (590.6(B)) is ONLY an alternative for receptacles OTHER than those covered in 590.6(A)(1) (e.g., 480V 3-phase crane outlets)—it cannot replace GFCI on 125V/250V T-pole outlets!",
      "Field takeaway: Build every Florida T-pole with WR GFCI breakers/receptacles in extra-duty in-use covers and test the trip button before calling for your T-pole release."
    ]
  },
  {
    "id": "nec-169",
    "topic": "Wiring Methods & Plenums",
    "section": "590.3(B)",
    "citation": "NEC 2023 · 590.3(B)",
    "prompt": "A Winter Park commercial plaza manager asks your crew to install temporary decorative string lighting and holiday displays wrapped around courtyard palm trees using outdoor-rated extension cords and temporary receptacles. Under NEC 2023 Section 590.3(B), what is the MAXIMUM period of time this temporary decorative installation may remain in place?",
    "options": [
      "Not to exceed 90 days per calendar installation",
      "Not to exceed 60 days per calendar installation",
      "Not to exceed 30 days per calendar installation",
      "Not to exceed 180 days per calendar installation"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 590.3(B) restricts temporary electric power and lighting installations for holiday decorative lighting and similar purposes to a period NOT TO EXCEED 90 days.",
    "examTrap": "Leaving 'temporary' bistro or palm-tree string lighting plugged into extension cords year-round violates NEC 590.3(B) and 400.12—permanent patio lighting requires permanent Chapter 3 wiring methods.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 590.3(B) sets strict time constraints on temporary wiring used for holiday decorative lighting and similar seasonal purposes.",
      "Verify duration limit: Such installations are permitted for a period NOT TO EXCEED 90 days.",
      "Verify removal rule (590.3(D)): Temporary wiring must be removed immediately upon completion of the purpose for which it was installed.",
      "Field takeaway: When Florida restaurants or shopping plazas ask for year-round courtyard bistro lights, bid permanent UF/PVC/EMT circuits with weatherproof GFCI outlets and listed permanent festoon wiring—not temporary cords."
    ]
  },
  {
    "id": "nec-170",
    "topic": "Commercial Lighting & Controls",
    "section": "620.51(A) & (B)",
    "citation": "NEC 2023 · 620.51(A), (B), & (C)",
    "prompt": "You are wiring the 480V three-phase main power feeder to a new commercial hydraulic elevator machine room in a Fort Myers 4-story medical office. Under NEC 2023 Section 620.51, what type of main power disconnecting means is required, and where must it be located?",
    "options": [
      "A 3-pole contactor controlled only by the elevator controller",
      "Non-lockable toggle switch mounted inside the elevator shaft",
      "Remote circuit breaker in the ground-floor main electric room",
      "Lockable-open fused switch/breaker readily accessible at entry"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 620.51(A)–(C) requires a single, externally operable, lockable-in-the-open-position fused motor-circuit switch or circuit breaker located where it is readily accessible to qualified persons (typically on the lock-jamb side of the elevator machine room entry door).",
    "examTrap": "Locating the elevator main disconnect inside a separate ground-floor electric room out of sight of the machine room—or omitting the auxiliary shunt-trip/battery-lowering interlock if sprinklered—fails Florida elevator inspection.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 620.51(A) requires a single means for disconnecting all ungrounded main power supply conductors for each elevator unit.",
      "Verify type & lockability: Must be an enclosed, externally operable fused motor-circuit switch or circuit breaker capable of being locked in the OPEN position per Section 110.25 (and never automatically closed from outside).",
      "Verify location (620.51(C)): Must be located where it is readily accessible to qualified persons—in a machine room, mounted on the lock-jamb side of the entrance door within easy reach upon entering.",
      "Field takeaway: Coordinate early with the elevator contractor and fire-sprinkler sub on shunt-trip requirements (NFPA 13/72)—a fused elevator disconnect with factory shunt-trip coil and auxiliary contact saves weeks of rework."
    ]
  },
  {
    "id": "nec-171",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 489.505(12)",
    "citation": "FL Stat. Ch. 489 Part II · 489.505(12) & 489.513",
    "prompt": "A growing electrical contracting firm based in Orlando holds a Florida DBPR state-certified 'EC' license and is bidding a commercial TI build-out in Miami-Dade County and a custom home in Citrus County. How does a state-certified 'EC' license differ from a locally registered 'ER' electrical license under Florida Statutes Chapter 489 Part II?",
    "options": [
      "ER is valid statewide in Florida; EC is limited to residential",
      "EC is valid statewide in Florida; ER is limited to local counties",
      "EC covers only commercial work; ER covers only residential work",
      "Both EC and ER are valid statewide without local registration"
    ],
    "correctIndex": 1,
    "takeaway": "Under Florida Statutes Chapter 489 Part II, a state-certified 'EC' (Electrical Contractor) license authorizes unlimited electrical contracting statewide across all 67 Florida counties, whereas a registered 'ER' license is valid ONLY in the specific county/municipality where the contractor holds local competency.",
    "examTrap": "Confusing EC (statewide certified) with ER (locally registered)—an ER contractor pulling permits or bidding outside their registered jurisdiction commits unlicensed contracting under FL Stat. 489.531.",
    "walkthrough": [
      "Statutory lookup: Florida Statutes Chapter 489 Part II (Sections 489.505(12), 489.511, and 489.513) governs Electrical and Alarm System Contracting.",
      "Define EC (Certified Electrical Contractor): Passes the statewide DBPR exam and holds full unlimited electrical contracting authority (residential, commercial, industrial) in EVERY Florida jurisdiction.",
      "Define ER (Registered Electrical Contractor): Holds a local competency card registered with DBPR; legal scope is strictly restricted to the specific local county/municipality that issued the competency.",
      "Field takeaway: An EC license still requires registering your license/COI with each city/county building portal before pulling permits, but you never have to re-test to expand from Orlando to Miami or Homosassa."
    ]
  },
  {
    "id": "nec-172",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 489.522(1)",
    "citation": "FL Stat. Ch. 489 · 489.522(1)(a)",
    "prompt": "Under Florida Statutes Section 489.522(1), when a state-certified Master Electrician acts as the primary Qualifying Agent (license holder) for an electrical contracting corporation in Florida, what legal responsibility does the Qualifying Agent carry for the company's permitted jobs?",
    "options": [
      "Only jobs where the qualifier physically pulls wire on site",
      "Only technical code review; owners hold all financial liability",
      "Full supervision of field work plus financial and business control",
      "Zero personal license risk if the company forms an LLC entity"
    ],
    "correctIndex": 2,
    "takeaway": "FL Stat. 489.522(1) makes the Primary Qualifying Agent legally responsible for BOTH direct supervision of all field operations AND financial/administrative control of the business—'renting' a license without active control is a felony/revocation offense.",
    "examTrap": "Believing an LLC shields a Qualifying Agent's EC license from financial mismanagement or unsupervised permits is a career-ending misconception—DBPR disciplines the individual license holder directly.",
    "walkthrough": [
      "Statutory lookup: Florida Statutes Section 489.522(1)(a) establishes the statutory duties of a Primary Qualifying Agent for a business organization.",
      "Verify dual scope: The qualifier is legally responsible for supervising, directing, managing, and controlling BOTH the contracting/field activities AND the financial/business affairs of the company (unless a separate Financially Responsible Officer is formally approved by the ECLB).",
      "Verify permit accountability: Every permit pulled under the EC license carries the qualifier's personal professional liability—regardless of whether the company is an LLC or corporation.",
      "Field takeaway: Never lend your EC license number or pull permits for an unsupervised third party—Florida's ECLB aggressively revokes licenses and levies heavy fines for 'aiding and abetting' unlicensed contracting."
    ]
  },
  {
    "id": "nec-173",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 713.06 & 713.08",
    "citation": "FL Stat. Ch. 713 · 713.06(2)(a) & 713.08(5)",
    "prompt": "Your electrical subcontracting company (not in direct contract/privity with the property owner) starts rough-in work for a General Contractor on a commercial build-out in Tampa on March 1 and completes final trim-out on June 15. Under Florida Construction Lien Law (Chapter 713), what are the strict statutory deadlines to serve a Notice to Owner (NTO) and record a Claim of Lien?",
    "options": [
      "NTO within 45 days of first work; Lien within 90 days of last work",
      "NTO within 30 days of first work; Lien within 60 days of last work",
      "NTO within 60 days of first work; Lien within 90 days of last work",
      "NTO within 45 days of last work; Lien within 120 days of last work"
    ],
    "correctIndex": 0,
    "takeaway": "Under FL Stat. 713.06(2)(a) and 713.08(5), a subcontractor not in privity with the owner MUST serve a Notice to Owner (NTO) within 45 days of FIRST furnishing labor/materials (and before owner's final payment), and record a Claim of Lien within 90 days of LAST furnishing labor/materials.",
    "examTrap": "Missing the 45-day NTO deadline by even ONE day permanently extinguishes your statutory Florida lien rights on that project—warranty/punch callbacks do NOT extend the 90-day last-furnishing clock.",
    "walkthrough": [
      "Statutory lookup (NTO): FL Stat. 713.06(2)(a) requires a lienor not in privity with the owner to serve a Notice to Owner NO LATER THAN 45 days after commencing to furnish services or materials (and prior to the owner disbursing final payment).",
      "Statutory lookup (Claim of Lien): FL Stat. 713.08(5) requires recording a Claim of Lien in the county clerk's office NO LATER THAN 90 days after the final furnishing of labor, services, or materials.",
      "Check foreclosure deadline: Once recorded, a Florida Claim of Lien is valid for 1 year (shortened to 60 days if the owner records a Notice of Contest of Lien).",
      "Field takeaway: Send every NTO by certified mail within 10–15 days of mobilizing—waiting until day 43 risks mail delays and forfeits your only real leverage if a GC goes broke."
    ]
  },
  {
    "id": "nec-174",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 713.13",
    "citation": "FL Stat. Ch. 713 · 713.13 & 713.135(1)(d)",
    "prompt": "Before mobilizing on a private residential service upgrade and kitchen remodel in Orange County, Florida, your office checks whether the property owner must record and post a Notice of Commencement (NOC) at the jobsite. Under current Florida Statutes Section 713.135(1)(d), what is the direct-contract price threshold requiring an NOC for general electrical work versus HVAC repair/replacement?",
    "options": [
      "Over $2,500 for electrical; over $7,500 for HVAC replacement",
      "Over $5,000 for electrical; over $5,000 for HVAC replacement",
      "Over $10,000 for electrical; over $25,000 for HVAC replacement",
      "Over $5,000 for electrical; over $15,000 for HVAC replacement"
    ],
    "correctIndex": 3,
    "takeaway": "Following Florida's 2023 statutory update (HB 331 / FL Stat. 713.135(1)(d)), a recorded Notice of Commencement (NOC) is required when the direct contract price exceeds $5,000 for general/electrical improvements (raised from $2,500) and exceeds $15,000 for repair or replacement of an existing HVAC system (raised from $7,500).",
    "examTrap": "Quoting the outdated $2,500 / $7,500 thresholds on a current Florida exam or jobsite checklist misses the statutory increase to $5,000 (general/electrical) and $15,000 (existing HVAC repair/replacement).",
    "walkthrough": [
      "Statutory lookup: Florida Statutes Section 713.135(1)(d) governs when a building permit applicant must file a certified copy of a recorded Notice of Commencement (NOC) before the first inspection.",
      "Verify general/electrical threshold: Direct contract price greater than $5,000 requires a recorded NOC posted visibly on the jobsite.",
      "Verify HVAC exception threshold: Direct contracts solely for the repair or replacement of an existing heating or air-conditioning system require an NOC only when the contract exceeds $15,000.",
      "Field takeaway: Pull the recorded NOC from the county clerk before starting rough-in—it gives you the exact legal property description, owner address, and surety bond info needed to serve an accurate NTO."
    ]
  },
  {
    "id": "nec-175",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FBC 8th/9th Ed. & E3408.1",
    "citation": "FL FBC 9th Ed. (2026) & FBC-R E3408.1",
    "prompt": "As a Florida Master Electrician estimating new residential and commercial projects permitted on or after December 31, 2026, which edition of the NEC is adopted by the Florida Building Code (FBC) 9th Edition (2026), and how does Florida Section E3408.1 treat outdoor residential HVAC condensers?",
    "options": [
      "Adopts NEC 2020; requires GFCI on all outdoor HVAC units",
      "Adopts NEC 2023; exempts outdoor residential HVAC from GFCI",
      "Adopts NEC 2023; requires GFCI on all outdoor HVAC units",
      "Adopts NEC 2026; exempts outdoor residential HVAC from GFCI"
    ],
    "correctIndex": 1,
    "takeaway": "The Florida Building Code 9th Edition (effective December 31, 2026) adopts NEC 2023 (NFPA 70-2023) statewide while preserving Florida's residential amendment (FBC-R E3408.1) exempting outdoor residential HVAC equipment from NEC 210.8(F) GFCI requirements.",
    "examTrap": "Assuming Florida jumps straight to NEC 2026 or drops the residential HVAC GFCI exemption on Dec 31, 2026 leads to mispriced 2-pole GFCI breakers on every new Florida home bid.",
    "walkthrough": [
      "Code cycle check: The FBC 8th Edition (2023) adopted NEC 2020; the FBC 9th Edition (2026, effective Dec 31, 2026) advances Florida statewide to NEC 2023.",
      "Key NEC 2023 changes now active in FL: Expanded GFCI in dwellings (210.8(A) all kitchen receptacles, 210.8(D) specific appliances), mandatory exterior emergency disconnects (230.85), and surge protection (230.67).",
      "Check Florida HVAC amendment: Florida FBC-Residential Section E3408.1 explicitly retains the exemption removing outdoor residential HVAC equipment from 210.8(F) GFCI requirements.",
      "Field takeaway: Use standard 2-pole thermal-magnetic breakers sized to nameplate MOCP on Florida residential condensers, while applying full NEC 2023 GFCI/AFCI/SPD rules everywhere else."
    ]
  },
  {
    "id": "nec-176",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "215.2(A)(1) & 215.3",
    "citation": "NEC 2023 · 215.2(A)(1)(a) & 215.3",
    "prompt": "CAPSTONE CALCULATION: On an Orlando retail TI, a 208Y/120V three-phase commercial feeder (75°C terminals, 30°C ambient, 3 current-carrying THHN copper conductors in EMT) supplies 80A of continuous LED store lighting plus 60A of noncontinuous receptacle load. Under NEC 215.2(A)(1) and 215.3, what is the minimum feeder ampacity, copper wire size, and standard breaker rating?",
    "options": [
      "140A ampacity; 1/0 AWG copper; 150A feeder breaker",
      "175A ampacity; 2/0 AWG copper; 175A feeder breaker",
      "160A ampacity; 2/0 AWG copper; 175A feeder breaker",
      "160A ampacity; 1/0 AWG copper; 175A feeder breaker"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 215.2(A)(1)(a) and 215.3 require feeder conductors and OCPD to handle 125% of continuous loads plus 100% of noncontinuous loads: (80A × 1.25) + 60A = 160A, requiring 2/0 AWG Cu (175A at 75°C) and a 175A breaker.",
    "examTrap": "Applying 125% to BOTH loads (175A) or omitting 125% altogether (140A / 1/0 Cu) mis-sizes the commercial feeder; also note 1/0 Cu (150A) cannot carry a 160A calculated load even with 240.4(B).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Sections 215.2(A)(1)(a) and 215.3 require feeder conductors and OCPD to be sized not less than 125% of the continuous load plus 100% of the noncontinuous load.",
      "Calculate required ampacity: (80A continuous × 1.25) + 60A noncontinuous = 100A + 60A = 160.0A.",
      "Select conductor from Table 310.16 (75°C Cu): 1/0 AWG Cu is rated 150A (fails because 150A < 160A); step up to 2/0 AWG copper rated 175A.",
      "Select OCPD from Table 240.6(A): The next standard breaker ≥160A is a 175A 3-pole breaker, which properly protects 2/0 AWG copper (175A)."
    ]
  },
  {
    "id": "nec-177",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.24",
    "citation": "NEC 2023 · 430.24 & Table 430.250",
    "prompt": "CAPSTONE CALCULATION: A 480Y/277V three-phase commercial feeder in a Tampa distribution warehouse (75°C terminals, 30°C ambient) supplies a 25 HP motor (Table 430.250 460V FLC = 34A), a 15 HP motor (FLC = 21A), and 40A of continuous 277V LED high-bay lighting. Under NEC 430.24, what is the minimum feeder ampacity and 75°C copper conductor size?",
    "options": [
      "103.5A minimum ampacity; #2 AWG copper conductor",
      "95.0A minimum ampacity; #3 AWG copper conductor",
      "118.8A minimum ampacity; #1 AWG copper conductor",
      "113.5A minimum ampacity; #2 AWG copper conductor"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 430.24 sizes mixed motor-and-lighting feeders at 125% of the largest motor FLC + 100% of other motors + 125% of continuous non-motor loads: (34A × 1.25) + 21A + (40A × 1.25) = 42.5A + 21A + 50A = 113.5A, requiring #2 AWG copper (115A at 75°C).",
    "examTrap": "Forgetting the 125% continuous factor on the 40A warehouse lighting gives 103.5A, while applying 125% to the second motor as well gives 118.8A (#1 Cu).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 430.24 sums 125% of the highest-rated motor FLC, 100% of remaining motor FLCs, 100% of noncontinuous other loads, and 125% of continuous other loads.",
      "Compute motor portion: (34A × 1.25) + 21A = 42.5A + 21.0A = 63.5A.",
      "Add continuous lighting portion: 40A × 1.25 = 50.0A; total minimum feeder ampacity = 63.5A + 50.0A = 113.5A.",
      "Select conductor from Table 310.16 (75°C Cu): #3 Cu is 100A (too small); #2 AWG copper is rated 115A, satisfying 113.5A."
    ]
  },
  {
    "id": "nec-178",
    "topic": "Grounding & Bonding",
    "section": "Table 250.66 & 240.4(B)",
    "citation": "NEC 2023 · Table 250.66 & 240.4(B)",
    "prompt": "CAPSTONE CALCULATION: A new 800A, 208Y/120V commercial service in Jacksonville uses TWO parallel sets of 500 kcmil THHN copper conductors per phase (Table 310.16 75°C rating = 380A each; calculated building load = 720A). What is the total parallel conductor ampacity (is an 800A main breaker permitted per 240.4(B)?), and what minimum copper GEC to building steel is required per Table 250.66?",
    "options": [
      "760A total (800A main OK); #2/0 AWG copper GEC",
      "760A total (800A main illegal); #2/0 AWG copper GEC",
      "760A total (800A main OK); #1/0 AWG copper GEC",
      "860A total (800A main OK); #3/0 AWG copper GEC"
    ],
    "correctIndex": 0,
    "takeaway": "Two parallel 500 kcmil Cu conductors provide 760A at 75°C—per 240.4(B), an 800A main breaker IS permitted when calculated load ≤760A (800A is the upper cutoff of 240.4(B))—and Table 250.66 sizes the copper GEC on the combined 1,000 kcmil area (over 600 to 1,100 kcmil = #2/0 AWG Cu).",
    "examTrap": "Sizing the GEC on a single 500 kcmil wire (#1/0 Cu) instead of the combined 1,000 kcmil parallel area (#2/0 Cu) violates Table 250.66 Note 1.",
    "walkthrough": [
      "Calculate parallel ampacity: Table 310.16 (75°C Cu) lists 500 kcmil at 380A; two parallel sets = 2 × 380A = 760A.",
      "Verify 240.4(B) next-size-up rule: Because 760A ≥ 720A calculated load and the next standard OCPD rating (800A) does NOT exceed 800A, an 800A main breaker is legally permitted.",
      "Calculate equivalent service area (Table 250.66 Note 1): Two parallel 500 kcmil conductors = 2 × 500 = 1,000 kcmil copper per phase.",
      "Lookup copper GEC in Table 250.66: For 'Over 600 through 1,100 kcmil' copper service-entrance conductors, the minimum copper Grounding Electrode Conductor is #2/0 AWG copper."
    ]
  },
  {
    "id": "nec-179",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.82",
    "citation": "NEC 2023 · 220.82(B) & (C)",
    "prompt": "CAPSTONE CALCULATION: Using the NEC 220.82 Dwelling Unit Optional Calculation for a 2,400 sq ft, 120/240V Florida single-family home with two 20A kitchen small-appliance circuits, one 20A laundry circuit, 12 kW range, 5 kW dryer, 4.5 kW water heater, 1.2 kW dishwasher, 0.9 kW disposal, and 6,000 VA central AC (largest HVAC load), what is the calculated service ampacity?",
    "options": [
      "147.1A calculated load (150A minimum standard service)",
      "108.8A calculated load (125A minimum standard service)",
      "172.1A calculated load (200A minimum standard service)",
      "95.5A calculated load (100A minimum standard service)"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 220.82, sum all general loads (7,200 + 4,500 + 23,600 = 35,300 VA), take 10,000 VA at 100% + 25,300 VA at 40% = 20,120 VA, add 100% of the 6,000 VA AC = 26,120 VA, and divide by 240V = 108.8A (minimum 125A service).",
    "examTrap": "Adding the 6,000 VA central air conditioner into the 40% general-load bucket (giving 95.5A) violates 220.82(C)(1), which mandates taking cooling at 100%.",
    "walkthrough": [
      "Sum 220.82(B) general loads: Lighting (2,400 × 3 = 7,200 VA) + 2 small-appliance & 1 laundry (3 × 1,500 = 4,500 VA) + appliances (12,000 + 5,000 + 4,500 + 1,200 + 900 = 23,600 VA) = 35,300 VA.",
      "Apply 220.82(B) demand factor: First 10,000 VA @ 100% (10,000 VA) + remainder 25,300 VA @ 40% (10,120 VA) = 20,120 VA.",
      "Add 220.82(C)(1) HVAC load at 100%: 20,120 VA + 6,000 VA central AC = 26,120 VA total calculated load.",
      "Convert to 240V amperes: 26,120 VA ÷ 240V = 108.83A (~108.8A), which requires at least a 125A standard service (200A is typical Florida builder spec)."
    ]
  },
  {
    "id": "nec-180",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(1) & (A)(2)",
    "citation": "NEC 2023 · 314.28(A)(1) & (A)(2)",
    "prompt": "CAPSTONE CALCULATION: A commercial pull box containing #3/0 AWG copper feeders has TWO separate rows: Row 1 is a straight pull through a 3-inch EMT; Row 2 is a 90° angle pull where TWO 3-inch EMTs and ONE 2-inch EMT enter the bottom and exit the right side. Under NEC 314.28(A), what are the minimum straight-pull length, angle-pull distance, and spacing between same-circuit raceways?",
    "options": [
      "18 in straight; 23 in angle pull; 12 in between same-circuit",
      "24 in straight; 20 in angle pull; 18 in between same-circuit",
      "24 in straight; 23 in angle pull; 18 in between same-circuit",
      "24 in straight; 26 in angle pull; 24 in between same-circuit"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 314.28(A)(1), straight pulls require 8 × largest raceway (8 × 3\" = 24\"); under 314.28(A)(2), angle pulls require 6 × largest raceway + sum of other raceways in the same row (6 × 3\" + 3\" + 2\" = 23\"), and same-conductor raceway spacing requires 6 × largest raceway (18\").",
    "examTrap": "Forgetting to include the SECOND 3-inch conduit in the 'sum of other raceways' for the angle pull gives 20 inches instead of 23 inches—a classic Master Electrician pull-box error.",
    "walkthrough": [
      "Straight pull (314.28(A)(1)): Multiply largest raceway trade size by 8: 8 × 3 inches = 24 inches minimum length.",
      "Angle pull (314.28(A)(2)): Multiply largest raceway in the row by 6, then add the diameters of ALL OTHER raceways in that same row: (6 × 3\") + 3\" + 2\" = 18\" + 5\" = 23 inches.",
      "Same-conductor raceway spacing (314.28(A)(2)): Distance between raceway entries enclosing the same conductors must be at least 6 × largest trade size: 6 × 3\" = 18 inches.",
      "Field takeaway: Pull-box dimensions for #4 AWG and larger conductors are governed strictly by conduit trade size (314.28), not cubic-inch wire volume (314.16)—order a 24\" × 24\" NEMA 1/3R box to clear both rows."
    ]
  },
  {
    "id": "nec-181",
    "topic": "Wiring Methods & Plenums",
    "section": "300.22(C)(1)",
    "citation": "NEC 2023 · 300.22(C)(1)",
    "prompt": "On a 120/208V 3Ø medical office TI in Tampa, the drop-ceiling cavity serves as the return-air plenum for the rooftop VAV unit. You need to route 12 AWG copper THHN-2 branch circuits for 277V/120V lighting and power across 60 ft of that plenum. Which wiring method is permitted without additional plenum-rated listing?",
    "options": [
      "EMT with steel compression fittings and solid-metal boxes",
      "Schedule 40 PVC conduit with glued solvent-weld couplings",
      "Liquidtight flexible nonmetallic conduit (LFNC-B) in 6-ft whips",
      "Type NM-B cable stapled tightly to the structural deck above"
    ],
    "correctIndex": 0,
    "takeaway": "In other spaces used for environmental air (return-air plenums), NEC 300.22(C)(1) permits metallic raceways such as EMT, RMC, IMC, and Type MC cable without an overall nonmetallic jacket.",
    "examTrap": "PVC, LFNC, ENT, and NM-B are prohibited in return-air plenums because burning PVC/nylon jackets release toxic smoke directly into the occupied HVAC air stream.",
    "walkthrough": [
      "Identify the space under NEC 300.22(C): a suspended ceiling cavity used for HVAC return air is 'Other Spaces Used for Environmental Air' (a plenum).",
      "Check permitted wiring methods in 300.22(C)(1): metallic raceways (EMT, IMC, RMC, FMC) and Type MI, MC (without overall nonmetallic jacket), or AC cable are permitted.",
      "Eliminate prohibited methods: PVC, LFNC-B, and NM-B expose nonmetallic jacketing to the air stream and fail the flame-spread/smoke-developed plenum requirement.",
      "Field takeaway: Use EMT or bare-armor MC cable in Florida commercial return-air plenums, and verify steel fittings and listed plenum-rated cable ties."
    ]
  },
  {
    "id": "nec-182",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.56",
    "citation": "NEC 2023 · Table 220.56",
    "prompt": "You are sizing the 120/208V 3Ø feeder for a new Orlando quick-service restaurant TI. The kitchen has 5 thermostatically controlled commercial appliances: a 12 kVA fryer, 10 kVA convection oven, 8 kVA griddle, 6 kVA booster heater, and 4 kVA steam table (40 kVA total). What is the minimum calculated kitchen demand load under Table 220.56?",
    "options": [
      "26.0 kVA (65% demand factor)",
      "30.0 kVA (75% demand factor)",
      "28.0 kVA (70% demand factor)",
      "32.0 kVA (80% demand factor)"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC Table 220.56, 5 units of commercial kitchen equipment take a 70% demand factor (40 × 0.70 = 28.0 kVA), and the result cannot be less than the sum of the two largest loads (12 + 10 = 22.0 kVA).",
    "examTrap": "Forgetting the Table 220.56 floor rule—if the demand-factored total drops below the sum of the two largest appliances, you must use the sum of the two largest instead.",
    "walkthrough": [
      "Sum all 5 commercial kitchen loads: 12 + 10 + 8 + 6 + 4 = 40.0 kVA connected load.",
      "Look up 5 units in NEC Table 220.56: 1–2 units = 100%, 3 = 90%, 4 = 80%, 5 = 70%, 6+ = 65%.",
      "Apply the 70% demand factor: 40.0 kVA × 0.70 = 28.0 kVA.",
      "Verify the 220.56 floor: sum of two largest = 12 + 10 = 22.0 kVA. Since 28.0 kVA > 22.0 kVA, 28.0 kVA governs."
    ]
  },
  {
    "id": "nec-183",
    "topic": "Commercial Lighting & Controls",
    "section": "404.2(C)",
    "citation": "NEC 2023 · 404.2(C)",
    "prompt": "On a 277/480V 3Ø office TI in Jacksonville, you are roughing in a 3/4-inch EMT switch leg to a single-gang wall box controlling 277V LED troffers in an enclosed conference room. The EMT runs straight down from an accessible lay-in ceiling above the partition. Under 404.2(C), must you pull a grounded (neutral) conductor to the switch box right now?",
    "options": [
      "Yes — all 277V switch boxes require a neutral pulled at rough-in",
      "No — EMT with accessible ceiling allows adding a neutral later",
      "Yes — occupancy sensors are prohibited from sharing an EMT path",
      "No — 277V commercial lighting circuits are exempt from 404.2(C)"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 404.2(C)(1) exempts pulling a grounded (neutral) conductor at initial rough-in when conductors enter the switch box through a raceway sized to permit adding a neutral later without removing finish materials.",
    "examTrap": "Assuming 404.2(C) has no exceptions—while cable methods in enclosed walls require the neutral at rough-in, EMT/conduit with an accessible ceiling satisfies Exception (1).",
    "walkthrough": [
      "Review NEC 404.2(C): switches controlling lighting loads supplied by a grounded general-purpose branch circuit must have a grounded conductor at the switch location.",
      "Check 404.2(C)(1) raceway exception: a neutral is not required at rough-in if conductors enter via a raceway with sufficient cross-sectional area to add a neutral later.",
      "Verify the jobsite condition: 3/4-inch EMT stubbed into an accessible lay-in ceiling lets a future tech pull a 12 AWG gray neutral without opening drywall.",
      "Field takeaway: Even though EMT meets the exception, pulling a gray neutral up front takes seconds and saves a return trip when smart dimmers or sensors are installed."
    ]
  },
  {
    "id": "nec-184",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.21(B)(1)",
    "citation": "NEC 2023 · 240.21(B)(1)",
    "prompt": "In a Miami retail TI electrical room, a 400A, 120/208V 3Ø main distribution panel feeds an 8-ft feeder tap in 1-1/2-inch EMT to a new 100A main-breaker subpanel (75°C terminations). The calculated continuous-adjusted load on the subpanel is 82A. Using copper THHN-2 conductors, what is the minimum tap conductor size under the 10-ft tap rule?",
    "options": [
      "1 AWG copper (130A at 75°C)",
      "4 AWG copper (85A at 75°C)",
      "2 AWG copper (115A at 75°C)",
      "3 AWG copper (100A at 75°C)"
    ],
    "correctIndex": 3,
    "takeaway": "Under the 10-ft tap rule (240.21(B)(1)), tap conductors enclosed in a raceway must have an ampacity not less than the calculated load, not less than the OCPD rating of the device supplied (100A), and at least 1/10 of the feeder OCPD (40A).",
    "examTrap": "Picking 4 AWG copper (85A) because it covers the 82A load and exceeds 1/10 of 400A (40A), forgetting 240.21(B)(1)(1)(b) requires ampacity >= the 100A subpanel OCPD.",
    "walkthrough": [
      "Check 240.21(B)(1) length limit: 8 ft <= 10 ft, enclosed in EMT, and terminates in a 100A main-breaker subpanel.",
      "Verify all three ampacity floors: (a) >= calculated load (82A); (b) >= rating of OCPD at termination (100A); (c) >= 1/10 of 400A feeder OCPD (40A).",
      "Select the governing minimum: max(82A, 100A, 40A) = 100A. Under Table 310.16 at 75°C (110.14(C)), 3 AWG copper = 100A.",
      "Field takeaway: Remember 240.4(B) next-size-up does NOT apply to tap conductors—3 AWG copper (100A) is mandatory for a 100A breaker termination."
    ]
  },
  {
    "id": "nec-185",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.21(B)(2)",
    "citation": "NEC 2023 · 240.21(B)(2)",
    "prompt": "On a Fort Lauderdale warehouse TI, you tap a 600A, 277/480V 3Ø busway feeder to supply a 200A main-breaker lighting panel located 22 ft away via 2-inch EMT. All terminations are rated 75°C and ambient is 30°C. Under the 25-ft tap rule (240.21(B)(2)), what is the minimum copper THHN-2 tap conductor size?",
    "options": [
      "4/0 AWG copper (230A at 75°C)",
      "2/0 AWG copper (175A at 75°C)",
      "3/0 AWG copper (200A at 75°C)",
      "1/0 AWG copper (150A at 75°C)"
    ],
    "correctIndex": 2,
    "takeaway": "The 25-ft feeder tap rule (240.21(B)(2)) requires tap conductor ampacity to be at least one-third of the feeder OCPD (600A / 3 = 200A) AND to terminate in a single OCPD rated no more than the tap conductor ampacity.",
    "examTrap": "Using 2/0 AWG copper (175A) and assuming 240.4(B) allows rounding up to a 200A breaker—tap rules explicitly prohibit next-size-up rounding.",
    "walkthrough": [
      "Verify 240.21(B)(2) conditions: tap length is 22 ft (<= 25 ft), protected from physical damage in 2-inch EMT, and terminates in a single 200A main breaker.",
      "Compute the 1/3 feeder OCPD minimum: 600A ÷ 3 = 200A minimum tap conductor ampacity.",
      "Check Table 310.16 at 75°C (110.14(C)(1)(b)): 2/0 AWG Cu = 175A (too small); 3/0 AWG Cu = 200A (meets both 200A 1/3 rule and 200A OCPD).",
      "Field takeaway: For a 25-ft tap off a 600A feeder, 3/0 AWG copper (200A) is the exact minimum, with no next-size-up exception allowed."
    ]
  },
  {
    "id": "nec-186",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.24",
    "citation": "NEC 2023 · 430.24 & Table 430.250",
    "prompt": "A Sarasota commercial chiller plant has a 480V 3Ø feeder supplying three continuous-duty Design B squirrel-cage induction motors: one 30 HP (40A FLC), one 15 HP (21A FLC), and one 10 HP (14A FLC) per Table 430.250. All lugs are rated 75°C at 30°C ambient. What is the minimum feeder conductor ampacity under 430.24?",
    "options": [
      "85.0 A (4 AWG copper at 75°C)",
      "75.0 A (4 AWG copper at 75°C)",
      "93.8 A (3 AWG copper at 75°C)",
      "80.0 A (4 AWG copper at 75°C)"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 430.24 requires multi-motor feeder conductors to have an ampacity of 125% of the highest-rated motor FLC plus 100% of the FLC of all other motors in the group.",
    "examTrap": "Multiplying the entire sum of all three motors by 125% (75 × 1.25 = 93.75A) instead of applying 125% only to the single largest motor.",
    "walkthrough": [
      "Confirm 460V/480V 3Ø FLCs from Table 430.250: 30 HP = 40A, 15 HP = 21A, 10 HP = 14A.",
      "Apply NEC 430.24 formula: (1.25 × largest motor) + sum of remaining motors = (1.25 × 40A) + 21A + 14A.",
      "Calculate the total: 50A + 21A + 14A = 85.0 A minimum feeder ampacity.",
      "Field takeaway: From Table 310.16 at 75°C, 4 AWG copper is rated exactly 85A—always size motor feeders using Table 430.250 FLC, never the motor nameplate FLA."
    ]
  },
  {
    "id": "nec-187",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.62(A)",
    "citation": "NEC 2023 · 430.62(A) & Table 430.52",
    "prompt": "Using the same 480V 3Ø commercial feeder supplying a 30 HP (40A FLC), 15 HP (21A FLC), and 10 HP (14A FLC) Design B squirrel-cage motor group, each motor branch circuit is protected by an inverse-time circuit breaker sized per Table 430.52 (250%). What is the MAXIMUM standard inverse-time circuit breaker allowed for the feeder under 430.62(A)?",
    "options": [
      "175 A (250% of total 75 A)",
      "150 A (round UP from 135 A)",
      "110 A (round DOWN from 120 A)",
      "125 A (round DOWN from 135 A)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 430.62(A) caps a multi-motor feeder OCPD at the largest branch-circuit OCPD plus the sum of the FLCs of all other motors, and you must NEVER round up to the next standard size.",
    "examTrap": "Rounding 135A UP to a 150A breaker—while 430.52 allows rounding up for a single motor branch circuit, 430.62(A) strictly prohibits rounding up for a motor feeder.",
    "walkthrough": [
      "Size the largest motor branch-circuit inverse-time breaker per Table 430.52: 40A × 250% = 100A (exact standard breaker size).",
      "Add 100% of the remaining motor FLCs per 430.62(A): 100A + 21A + 14A = 135A maximum feeder OCPD.",
      "Select the standard breaker from 240.6(A) without exceeding 135A: 125A is the largest standard size <= 135A (150A exceeds 135A).",
      "Field takeaway: Branch circuit OCPD (430.52) may round UP; feeder OCPD (430.62) must round DOWN to the next lower standard rating."
    ]
  },
  {
    "id": "nec-188",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.122(A)",
    "citation": "NEC 2023 · 430.122(A)",
    "prompt": "You are wiring the 480V 3Ø line-side input feeder to a variable-frequency drive (VFD) serving a 25 HP commercial AHU fan motor in Boca Raton. Table 430.250 lists 34A for a 25 HP 460V motor, while the VFD nameplate states a rated input current of 38A. What is the minimum ampacity of the line-side copper conductors feeding the VFD?",
    "options": [
      "42.5 A (125% of 34A Table FLC)",
      "47.5 A (125% of 38A VFD input)",
      "38.0 A (100% of 38A VFD input)",
      "57.0 A (150% of 38A VFD input)"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 430.122(A) requires branch-circuit/feeder conductors supplying power conversion equipment (VFDs) to have an ampacity of at least 125% of the VFD's rated input current—not the motor's Table 430.250 FLC.",
    "examTrap": "Sizing VFD line-side wires from Table 430.250 (34A × 1.25 = 42.5A) instead of the VFD's own rated input current (38A × 1.25 = 47.5A), which accounts for rectifier harmonics and losses.",
    "walkthrough": [
      "Locate the VFD conductor sizing rule in NEC 430.122(A): conductors supplying power conversion equipment must be sized >= 125% of the rated input current of the conversion equipment.",
      "Identify the VFD nameplate rated input current: 38A (ignore the 34A motor Table 430.250 FLC for the line side).",
      "Compute minimum ampacity: 38A × 1.25 = 47.5A (requires 8 AWG copper at 75°C, rated 50A).",
      "Field takeaway: Always read the VFD nameplate input current for line-side wire sizing; use Table 430.250 FLC only on the load side between the VFD and the motor."
    ]
  },
  {
    "id": "nec-189",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.32(A)(1)",
    "citation": "NEC 2023 · 430.32(A)(1)",
    "prompt": "In a Tampa industrial bakery, you are setting the separate thermal overload relay for a continuous-duty 20 HP, 480V 3Ø mixer motor. Table 430.250 gives 27A FLC, while the motor nameplate reads 25.6A FLA, Service Factor 1.15, and 40°C temperature rise. What is the maximum standard overload setting under 430.32(A)(1) before using the 430.32(C) exception?",
    "options": [
      "33.8 A (125% of 27.0A FLC)",
      "32.0 A (125% of 25.6A FLA)",
      "29.4 A (115% of 25.6A FLA)",
      "35.8 A (140% of 25.6A FLA)"
    ],
    "correctIndex": 1,
    "takeaway": "Motor overload protection (430.32) is ALWAYS based on the motor nameplate FLA (never Table 430.250 FLC), at 125% for motors with Service Factor >= 1.15 or temperature rise <= 40°C.",
    "examTrap": "Using Table 430.250 FLC (27A) for overload sizing—430.6(A)(2) explicitly mandates using nameplate FLA for separate overload devices.",
    "walkthrough": [
      "Apply NEC 430.6(A)(2): separate motor overload protection is calculated from the motor nameplate full-load current (25.6A), not Table 430.250.",
      "Check NEC 430.32(A)(1) multiplier: Service Factor >= 1.15 (or temp rise <= 40°C) permits up to 125% (all other motors are limited to 115%).",
      "Multiply nameplate FLA by 125%: 25.6A × 1.25 = 32.0A maximum overload relay setting.",
      "Field takeaway: Only if 125% fails to start the load may you invoke 430.32(C) up to 140% (35.84A)—never jump straight to 140% on initial setup."
    ]
  },
  {
    "id": "nec-190",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.52(C)(1)",
    "citation": "NEC 2023 · 430.52(C)(1) Ex. 2",
    "prompt": "A 40 HP, 480V 3Ø Design B rock-crusher conveyor motor (52A FLC per Table 430.250) trips its standard 150A inverse-time circuit breaker on high-inertia startup. Under NEC 430.52(C)(1) Exception No. 2(c), what is the absolute MAXIMUM inverse-time breaker rating permitted if a lower size cannot carry the starting current?",
    "options": [
      "225 A (next size over 208A)",
      "175 A (up to 350% of 52A)",
      "150 A (capped at 300% of 52A)",
      "200 A (up to 400% of 52A)"
    ],
    "correctIndex": 3,
    "takeaway": "Under 430.52(C)(1) Exception No. 2(c), an inverse-time breaker for a motor with FLC <= 100A may be increased up to 400% of FLC (52A × 4.0 = 208A), capped at the standard size not exceeding 400% (200A).",
    "examTrap": "Rounding 208A UP to a 225A breaker—Exception No. 2 sets an absolute ceiling ('shall in no case exceed 400%'), so you cannot round up above 208A.",
    "walkthrough": [
      "Verify base Table 430.52 sizing: 52A × 250% = 130A, which rounded up to a 150A breaker per Exception No. 1.",
      "Apply 430.52(C)(1) Exception No. 2(c) for FLC <= 100A: maximum inverse-time breaker is 400% of FLC (for FLC > 100A, the cap drops to 300%).",
      "Compute the hard ceiling: 52A × 4.00 = 208A. Since Exception No. 2 prohibits exceeding 400%, select the largest standard breaker <= 208A, which is 200A.",
      "Field takeaway: On high-inertia loads, stepping up to 200A is legal only after confirming 150A/175A cannot hold the starting inrush, and never exceed 400%."
    ]
  },
  {
    "id": "nec-191",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "110.10 / 440.4(B)",
    "citation": "NEC 2023 · 110.10 & 440.4(B)",
    "prompt": "On a Coral Gables retail TI, the available fault current (AFC) at the 480V 3Ø rooftop disconnect is 22,000 A (22 kA), while the 10-ton RTU nameplate lists a Short-Circuit Current Rating (SCCR) of 5 kA and MOCP of 45A. You install a standard 45A thermal-magnetic circuit breaker rated 25 kAIC. Does this pass inspection?",
    "options": [
      "No — breaker kAIC does not raise the 5 kA RTU SCCR",
      "Yes — a 25 kAIC breaker exceeds the 22 kA available fault",
      "Yes — HVAC units under 50A MOCP are exempt from 110.10",
      "No — only a 65 kAIC breaker can protect a 5 kA RTU"
    ],
    "correctIndex": 0,
    "takeaway": "A standard circuit breaker's interrupting rating (kAIC) only protects the breaker itself—it does NOT protect downstream 5 kA SCCR HVAC equipment against 22 kA fault current unless a listed series rating or current-limiting Class J/RK1 fuse is used.",
    "examTrap": "Confusing breaker AIC (interrupting rating) with equipment SCCR—putting a 25 kAIC or 65 kAIC breaker ahead of a 5 kA RTU still fails NEC 110.10 and 440.4(B) without current-limitation or a series-rated listing.",
    "walkthrough": [
      "Compare available fault current (22 kA) to equipment SCCR (5 kA): 22 kA > 5 kA, creating an immediate NEC 110.10 and 440.4(B) violation.",
      "Evaluate the 25 kAIC breaker: the breaker won't explode at 22 kA, but it still lets destructive fault energy pass into the RTU's 5 kA control panel.",
      "Identify compliant field fixes: install a fusible disconnect with current-limiting Class J or RK1 fuses (verify let-through current <= 5 kA), add conductor impedance, or order a factory 65 kA SCCR RTU option.",
      "Field takeaway: Florida commercial inspectors routinely red-tag 5 kA RTUs fed from high-AFC 480V services—check SCCR before ordering disconnects."
    ]
  },
  {
    "id": "nec-192",
    "topic": "Grounding & Bonding",
    "section": "250.30(A)(1) / 250.102(C)(1)",
    "citation": "NEC 2023 · Table 250.102(C)(1)",
    "prompt": "In a Jacksonville commercial office TI, you install a 150 kVA, 480V-to-208Y/120V 3Ø separately derived dry-type transformer. The secondary ungrounded conductors are two parallel sets of 250 kcmil copper THHN-2 per phase (500 kcmil total per phase). What is the minimum copper System Bonding Jumper (SBJ) size under Table 250.102(C)(1)?",
    "options": [
      "2/0 AWG copper",
      "2 AWG copper",
      "1/0 AWG copper",
      "4 AWG copper"
    ],
    "correctIndex": 2,
    "takeaway": "For parallel secondary conductors, Table 250.102(C)(1) sizes the System Bonding Jumper based on the SUM of the circular-mil area of the ungrounded conductors in one phase (2 × 250 kcmil = 500 kcmil -> 1/0 AWG copper).",
    "examTrap": "Sizing the SBJ from a single 250 kcmil conductor (2 AWG copper) instead of summing both parallel conductors per phase (500 kcmil -> 1/0 AWG copper).",
    "walkthrough": [
      "Sum the ungrounded secondary conductor area per phase per Table 250.102(C)(1) Note 1: 2 parallel sets × 250 kcmil = 500 kcmil copper equivalent.",
      "Enter NEC Table 250.102(C)(1) in the Copper column: 'Over 350 kcmil through 600 kcmil' requires a minimum 1/0 AWG copper bonding jumper.",
      "Verify that 500 kcmil falls squarely in the 350–600 kcmil row (not >600 kcmil which jumps to 2/0 AWG).",
      "Field takeaway: Always sum parallel phase conductors before entering Table 250.102(C)(1) or Table 250.66—undersized SBJs are a top commercial rough-in failure."
    ]
  },
  {
    "id": "nec-193",
    "topic": "Grounding & Bonding",
    "section": "250.66",
    "citation": "NEC 2023 · Table 250.66",
    "prompt": "You are roughing in a 1200A, 277/480V 3Ø commercial service in West Palm Beach using three parallel sets of 600 kcmil copper XHHW-2 per phase in PVC-coated RMC. The grounding electrode system includes building structural steel and a metallic underground water pipe. What is the minimum copper Grounding Electrode Conductor (GEC) size to the water pipe?",
    "options": [
      "1/0 AWG copper",
      "2/0 AWG copper",
      "4/0 AWG copper",
      "3/0 AWG copper"
    ],
    "correctIndex": 3,
    "takeaway": "Under Table 250.66, when the summed ungrounded service-entrance conductor area per phase exceeds 1100 kcmil copper (3 × 600 = 1800 kcmil), the maximum required copper GEC is 3/0 AWG.",
    "examTrap": "Applying the 12.5% supply-side bonding jumper rule from Table 250.102(C)(1) (which would yield 225 kcmil / 4/0 AWG) instead of Table 250.66, which caps the GEC at 3/0 AWG copper.",
    "walkthrough": [
      "Sum the parallel service-entrance conductors in one phase: 3 × 600 kcmil = 1800 kcmil copper equivalent.",
      "Open NEC Table 250.66 (Grounding Electrode Conductor): the top row is 'Over 1100 kcmil copper', which specifies a 3/0 AWG copper GEC.",
      "Distinguish GEC from SSBJ: Table 250.66 caps copper GEC at 3/0 AWG regardless of how far above 1100 kcmil the service goes (unlike Table 250.102(C)(1) which uses 12.5%).",
      "Field takeaway: Remember 3/0 AWG copper is the ceiling for any GEC under Table 250.66, while rods/pipes alone cap at 6 AWG and concrete-encased electrodes cap at 4 AWG."
    ]
  },
  {
    "id": "nec-194",
    "topic": "Grounding & Bonding",
    "section": "250.122(B)",
    "citation": "NEC 2023 · 250.122(B) & Ch. 9 Table 8",
    "prompt": "On an Orlando commercial warehouse feeder protected by a 100A breaker (75°C lugs), you upsize the 3 AWG copper phase conductors (52,620 cmil) to 1/0 AWG copper (105,600 cmil) to hold voltage drop under 3% on a 350-ft run. Table 250.122 calls for an 8 AWG copper EGC (16,510 cmil) for a 100A OCPD. What is the minimum upsized copper EGC?",
    "options": [
      "6 AWG copper (26,240 cmil)",
      "4 AWG copper (41,740 cmil)",
      "8 AWG copper (16,510 cmil)",
      "3 AWG copper (52,620 cmil)"
    ],
    "correctIndex": 1,
    "takeaway": "Under 250.122(B), when ungrounded conductors are increased in size for voltage drop, the wire-type EGC must be increased proportionally by the exact circular-mil ratio (105,600 / 52,620 = 2.007× -> 33,132 cmil -> 4 AWG Cu).",
    "examTrap": "Bumping the EGC up by just one trade size (8 AWG -> 6 AWG = 26,240 cmil) instead of calculating the actual cmil ratio, which falls short of the 33,132 cmil minimum.",
    "walkthrough": [
      "Find the ungrounded conductor upsize ratio from Ch. 9 Table 8: 1/0 AWG (105,600 cmil) ÷ 3 AWG (52,620 cmil) = 2.0068.",
      "Multiply the base Table 250.122 EGC area (8 AWG = 16,510 cmil) by that ratio: 16,510 × 2.0068 = 33,133 cmil.",
      "Select the next standard copper size >= 33,133 cmil from Ch. 9 Table 8: 6 AWG is 26,240 cmil (too small); 4 AWG is 41,740 cmil (compliant).",
      "Field takeaway: Whenever you jump 3 AWG sizes for voltage drop, do the exact cmil ratio—guessing 'one or two sizes up' fails 250.122(B) plan review."
    ]
  },
  {
    "id": "nec-195",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 471.003(2)(h)",
    "citation": "Florida Statutes · §471.003(2)(h)",
    "prompt": "You are bidding a commercial retail TI in Miami-Dade County where the electrical system is a 208Y/120V 3Ø service rated at 400A with a total electrical contract value of $148,000. The general contractor asks whether you (an unlimited Florida EC) can sign and submit the electrical permit drawings without a Florida Professional Engineer (PE) seal. What is the statutory rule?",
    "options": [
      "No PE seal needed — unlimited EC license covers all commercial TI",
      "No PE seal needed — service is under the 600A threshold",
      "PE seal required — contract value exceeds the $125,000 limit",
      "PE seal required — all 3-phase commercial TI jobs need a PE"
    ],
    "correctIndex": 2,
    "takeaway": "Under Florida Statutes §471.003(2)(h), a Florida-licensed electrical contractor may design commercial electrical systems without a PE seal ONLY if BOTH the service is <= 600A (or <= 240V/800A residential) AND the electrical system value does not exceed $125,000.",
    "examTrap": "Thinking the 600A cap alone exempts the job—both triggers (amperage AND $125,000 aggregate electrical value) are independent ceilings; exceeding either one mandates a Florida PE seal.",
    "walkthrough": [
      "Check Florida Statutes §471.003(2)(h) commercial electrical contractor design exemption limits.",
      "Test Trigger 1 (Service size): 400A <= 600A commercial limit (passes Trigger 1).",
      "Test Trigger 2 (Aggregate electrical value): $148,000 > $125,000 statutory cap (fails Trigger 2).",
      "Field takeaway: Because the electrical scope exceeds $125,000, budget for a Florida PE-sealed electrical drawing set before permit submission."
    ]
  },
  {
    "id": "nec-196",
    "topic": "Box & Conduit Fill",
    "section": "314.16(B)",
    "citation": "NEC 2023 · 314.16(B) & Table 314.16(B)",
    "prompt": "A 2-gang commercial wall box in Naples contains: four 12 AWG insulated conductors, two 14 AWG insulated conductors, two internal cable clamps, one 20A duplex receptacle yoke, one 15A toggle switch yoke, and three 12 AWG bare equipment grounding conductors. What is the minimum box volume required in cubic inches under NEC 2023 314.16(B)?",
    "options": [
      "26.00 cu in",
      "23.75 cu in",
      "28.25 cu in",
      "24.00 cu in"
    ],
    "correctIndex": 0,
    "takeaway": "Under 314.16(B): 4×12 AWG (9.00) + 2×14 AWG (4.00) + clamps (2.25) + 20A yoke (4.50) + 15A yoke (4.00) + 3 EGCs (2.25) = 26.00 cu in minimum box volume.",
    "examTrap": "Counting both yokes at 12 AWG (26.50 cu in) or counting each EGC separately instead of applying 314.16(B)(5) (1 allowance for up to 4 EGCs).",
    "walkthrough": [
      "Conductors (Table 314.16(B): 12 AWG = 2.25 cu in, 14 AWG = 2.00 cu in): 4 × 2.25 = 9.00; 2 × 2.00 = 4.00 (subtotal 13.00 cu in).",
      "Clamps (314.16(B)(2)): 1 allowance based on largest conductor (12 AWG) = 2.25 cu in. EGCs (314.16(B)(5)): 3 EGCs (<=4) = 1 allowance at largest EGC (12 AWG) = 2.25 cu in.",
      "Device yokes (314.16(B)(4)): 20A receptacle on 12 AWG = 2 × 2.25 = 4.50 cu in; 15A switch on 14 AWG = 2 × 2.00 = 4.00 cu in.",
      "Total volume: 13.00 + 2.25 + 2.25 + 4.50 + 4.00 = 26.00 cu in minimum (use a deep 2-gang box >= 26.0 cu in)."
    ]
  },
  {
    "id": "nec-197",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(2)",
    "citation": "NEC 2023 · 314.28(A)(2)",
    "prompt": "On a Tampa commercial feeder pull, a NEMA 1 junction box has one 3-inch EMT and two 2-inch EMT conduits entering the left wall, making a 90-degree angle pull and exiting the bottom wall. All conduits carry 4 AWG and larger THHN-2 conductors. What is the minimum distance from the left wall to the opposite (right) wall under 314.28(A)(2)?",
    "options": [
      "22 inches",
      "24 inches",
      "28 inches",
      "18 inches"
    ],
    "correctIndex": 0,
    "takeaway": "For an angle pull (314.28(A)(2)), the minimum distance to the opposite wall is 6× the largest raceway in the row plus the sum of the diameters of all other raceways in the same row: (6 × 3) + 2 + 2 = 22 inches.",
    "examTrap": "Using the 8× straight-pull multiplier (8 × 3 = 24 in) instead of the 6× angle-pull multiplier plus the other conduits in the row.",
    "walkthrough": [
      "Identify the pull type: 90-degree turn from left wall to bottom wall is an angle pull governed by NEC 314.28(A)(2).",
      "Apply the angle-pull formula for the row on the left wall: (6 × largest trade size) + sum of all other raceways in the same row.",
      "Calculate: (6 × 3 in) + 2 in + 2 in = 18 + 4 = 22 inches minimum to the opposite wall.",
      "Field takeaway: Also verify that the distance between the left-wall entry and bottom-wall exit of the 3-inch conduit is at least 6 × 3 = 18 inches."
    ]
  },
  {
    "id": "nec-198",
    "topic": "Conductors & Ampacity",
    "section": "310.15(B)(1) / 310.15(C)(1)",
    "citation": "NEC 2023 · 310.15(B)(1), 310.15(C)(1) & 110.14(C)",
    "prompt": "You pull 6 current-carrying 6 AWG copper THHN-2 conductors (90°C insulation) through a single 1-inch EMT conduit routed across a 50°C (122°F) Florida commercial attic to 75°C-rated panel lugs. Table 310.16 lists 6 AWG Cu at 65A (75°C) and 75A (90°C). What is the maximum allowable adjusted ampacity of each conductor?",
    "options": [
      "60.0 A (60A breaker via 240.4(B))",
      "42.6 A (45A breaker via 240.4(B))",
      "49.2 A (50A breaker via 240.4(B))",
      "52.0 A (60A breaker via 240.4(B))"
    ],
    "correctIndex": 2,
    "takeaway": "Start derating from the 90°C column (75A): multiply by 0.82 (50°C ambient, Table 310.15(B)(1)(1)) and 0.80 (4–6 CCCs, Table 310.15(C)(1)) = 49.2A, then compare against the 75°C terminal limit (65A) -> 49.2A governs.",
    "examTrap": "Starting the derating from the 75°C column (65A × 0.82 × 0.80 = 42.64A) instead of the 90°C insulation column (75A), which unnecessarily oversizes the wire.",
    "walkthrough": [
      "Start with the 90°C ampacity of 6 AWG copper THHN-2 from Table 310.16: 75A (permitted for derating per 110.14(C)).",
      "Look up adjustment factors: 50°C ambient at 90°C = 0.82 (Table 310.15(B)(1)(1)); 6 current-carrying conductors (4–6) = 0.80 (Table 310.15(C)(1)).",
      "Compute adjusted ampacity: 75A × 0.82 × 0.80 = 49.2A. Compare to the 75°C terminal rating (65A): min(49.2A, 65A) = 49.2A.",
      "Field takeaway: For a non-motor feeder/branch circuit <= 800A, 240.4(B) allows a 50A breaker provided the calculated load does not exceed 49.2A."
    ]
  },
  {
    "id": "nec-199",
    "topic": "Conductors & Ampacity",
    "section": "215.2 / Ch. 9 Table 8",
    "citation": "NEC 2023 · 215.2(A)(1) Info. Note 2",
    "prompt": "A 208V 3Ø commercial feeder runs 220 ft one-way from a Miami main switchboard to a subpanel carrying a balanced 95A load using 2 AWG uncoated copper conductors (K = 12.9, area = 66,360 cmil per Ch. 9 Table 8). Using the 3Ø voltage-drop formula VD = (1.732 × K × I × L) / CM, what is the voltage drop and percent drop?",
    "options": [
      "8.13 V (3.91% drop)",
      "7.04 V (3.38% drop)",
      "4.06 V (1.95% drop)",
      "5.82 V (2.80% drop)"
    ],
    "correctIndex": 1,
    "takeaway": "Using VD = (1.732 × 12.9 × 95 × 220) / 66,360 = 466,982 / 66,360 = 7.04V, which is 7.04 / 208 = 3.38%—exceeding the recommended 3% feeder voltage-drop limit.",
    "examTrap": "Using the single-phase factor of 2 instead of 1.732 (which gives 8.13V / 3.91%) or forgetting 1.732 altogether (4.06V / 1.95%).",
    "walkthrough": [
      "Write the 3-phase voltage-drop formula: VD = (1.732 × K × I × L) / CM, with K = 12.9, I = 95A, L = 220 ft, CM = 66,360.",
      "Calculate the numerator: 1.732 × 12.9 × 95 × 220 = 466,981.6.",
      "Divide by circular mils: 466,981.6 ÷ 66,360 = 7.04V. Percent drop = (7.04 ÷ 208) × 100 = 3.38%.",
      "Field takeaway: Because 3.38% exceeds the 3% feeder guideline, upsize to 1 AWG copper (83,690 cmil -> 2.68%) and check 250.122(B) for EGC upsizing."
    ]
  },
  {
    "id": "nec-200",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.55",
    "citation": "NEC 2023 · Table 220.55 Note 1",
    "prompt": "On a custom luxury residence in Naples (120/240V 1Ø), you are performing a Standard Method service calculation (Art. 220 Part III) for a single 16 kW freestanding electric range. Under NEC Table 220.55 Column C and Note 1, what is the required demand load in kW for this 16 kW range?",
    "options": [
      "10.0 kW (8 kW + 25% for 5 kW over 12)",
      "8.0 kW (Column C base without Note 1)",
      "12.8 kW (80% of 16 kW nameplate)",
      "9.6 kW (8 kW + 20% for 4 kW over 12)"
    ],
    "correctIndex": 3,
    "takeaway": "For a single range rated over 12 kW through 27 kW, Table 220.55 Note 1 increases the Column C base demand (8 kW) by 5% for each additional kW (or major fraction) above 12 kW: 4 × 5% = 20% -> 8 × 1.20 = 9.6 kW.",
    "examTrap": "Using 8 kW directly from Column C without applying Note 1, or adding 5% per kW directly as kW instead of multiplying 8 kW by 1.20.",
    "walkthrough": [
      "Start with NEC Table 220.55 Column C for 1 appliance: base demand load is 8 kW (covers ranges up to 12 kW).",
      "Apply Note 1 for ratings over 12 kW: 16 kW − 12 kW = 4 kW over 12 kW. Increase Column C by 5% per kW: 4 × 5% = 20%.",
      "Calculate adjusted demand: 8 kW × 1.20 = 9.6 kW (9,600 VA).",
      "Field takeaway: For a 16 kW range, the Standard Method adds 9,600 VA to the service calc, whereas the Optional Method (220.82) adds the full 16,000 VA before the 40% tier."
    ]
  }
];
