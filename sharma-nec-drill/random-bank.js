// Separate Random Practice bank — 120 dedicated NEC 2023 + FL FBC questions.
// Must not overlap scheduled daily questions (Days 1–36).
window.NEC_RANDOM_QUESTIONS = [
  {
    "id": "rand-001",
    "topic": "GFCI & AFCI",
    "section": "210.8(A)(5)",
    "citation": "NEC 2023 · 210.8(A)(5)",
    "prompt": "Under NEC 2023 Section 210.8(A)(5), which receptacles in a dwelling unit basement require GFCI protection?",
    "options": [
      "All 125V through 250V receptacles installed in BOTH finished and unfinished basements",
      "Only receptacles in unfinished portions of the basement",
      "Only receptacles within 6 feet of a sump pump or laundry sink",
      "Only 120V receptacles; 240V basement receptacles are exempt"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 2020/2023 removed the word 'unfinished' from 210.8(A)(5). ALL 125V–250V receptacles in dwelling basements — finished media rooms, home gyms, AND unfinished utility rooms — require GFCI protection because below-grade concrete slabs are always moisture-prone.",
    "examTrap": "Older editions only required GFCI in unfinished basements. Under NEC 2023, even a fully carpeted finished basement bedroom or theater needs GFCI (plus AFCI = Dual-Function breaker!).",
    "walkthrough": [
      "Open NEC 2023 210.8(A)(5): Simply reads 'Basements' (finished or unfinished).",
      "Check voltage range in 210.8(A): 125V through 250V, ≤150V to ground.",
      "Safety physics: Concrete slabs in contact with earth stay conductive due to ground moisture.",
      "Field rule: Protect finished basement 120V circuits with Dual-Function (AFCI+GFCI) breakers."
    ]
  },
  {
    "id": "rand-002",
    "topic": "GFCI & AFCI",
    "section": "210.8(A)(8)",
    "citation": "NEC 2023 · 210.8(A)(8)",
    "prompt": "You are wiring a private residential boathouse and dock lift on a Florida canal. Which receptacles in the boathouse require GFCI protection under NEC 2023?",
    "options": [
      "Only 120V convenience outlets within 6 feet of the water",
      "None if the boat lift motor is hardwired",
      "All 125V through 250V receptacles (≤150V to ground) in the boathouse — AND remember 555.35(A) also requires GFPE/GFCI on boat hoists and dock feeders!",
      "Only receptacles mounted below 4 feet above the dock"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 210.8(A)(8) mandates GFCI protection for ALL 125V–250V receptacles in dwelling boathouses, and Article 555 (555.35) adds strict ground-fault protection for boat hoists (Class A GFCI for ≤240V) and dock feeders (max 30 mA GFPE) to prevent Electric Shock Drowning (ESD)!",
    "examTrap": "Electric Shock Drowning in freshwater canals/lakes kills swimmers at just milliamps! Never skip GFCI on a Florida boat lift or dock receptacle.",
    "walkthrough": [
      "Check NEC 2023 210.8(A)(8): Boathouses require GFCI on all 125V–250V receptacles.",
      "Check NEC 2023 555.35(A): Boat hoists ≤240V require Class A GFCI protection; dock feeders require ≤30 mA GFPE.",
      "Physics: Stray fault current leaking into freshwater paralyzes a swimmer's muscles silently.",
      "Field rule: Use a 2-pole Class A GFCI breaker for every 240V residential boat lift in Florida."
    ]
  },
  {
    "id": "rand-003",
    "topic": "GFCI & AFCI",
    "section": "210.8(B)(4)",
    "citation": "NEC 2023 · 210.8(B)(4)",
    "prompt": "On a commercial warehouse loading dock, you install a 208V, 30A three-phase outdoor receptacle for a portable pressure washer. Does NEC 2023 Section 210.8(B)(4) require GFCI protection?",
    "options": [
      "No — commercial outdoor GFCI only covers 120V 15A/20A outlets",
      "No — three-phase receptacles never require GFCI",
      "Only if the receptacle is within 6 feet of a hose bib",
      "Yes — NEC 2023 210.8(B) covers commercial outdoor three-phase receptacles rated 150V or less to ground, 100A or less (208Y/120V is 120V to ground!)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 2023 210.8(B) covers ALL commercial outdoor receptacles rated ≤150V to ground, single-phase ≤50A AND three-phase ≤100A! Since 208Y/120V is only 120V to ground, a 208V 30A 3-phase outdoor outlet MUST have a 3-pole GFCI breaker.",
    "examTrap": "480Y/277V is 277V to ground (>150V), so 210.8(B) doesn't cover 480V outlets — but 208Y/120V IS 120V to ground (≤150V), so it IS covered up to 100A!",
    "walkthrough": [
      "Check system voltage to ground: 208Y/120V = 120V to ground (≤ 150V threshold).",
      "Check NEC 2023 210.8(B): Three-phase receptacles ≤ 150V to ground, ≤ 100A.",
      "Check item (4): Outdoors.",
      "Result: 3-pole 30A Class A GFCI breaker required."
    ]
  },
  {
    "id": "rand-004",
    "topic": "GFCI & AFCI",
    "section": "210.8(B)(10)",
    "citation": "NEC 2023 · 210.8(B)(10)",
    "prompt": "In a commercial car wash bay or commercial walk-in cooler washdown area (indoor damp/wet location), which receptacles require GFCI protection under NEC 2023?",
    "options": [
      "All receptacles covered by 210.8(B) (single-phase ≤50A, 3-phase ≤100A, ≤150V to ground) installed in indoor damp and wet locations",
      "Only receptacles mounted below 48 inches",
      "Only cord-reel receptacles",
      "None if the receptacles have weatherproof covers"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 2023 210.8(B)(10) explicitly requires GFCI protection in ALL commercial indoor damp and wet locations (car washes, food-processing washdowns, commercial laundry rooms, damp mechanical vaults). A weatherproof cover protects the outlet from spray, NOT the worker from shock!",
    "examTrap": "Never think an 'Extra-Duty weatherproof cover' replaces GFCI protection — you need BOTH in wet locations!",
    "walkthrough": [
      "Open NEC 2023 210.8(B) — Other Than Dwelling Units.",
      "Locate item (10): Indoor damp and wet locations.",
      "Verify coverage: 1-phase ≤50A and 3-phase ≤100A, ≤150V to ground.",
      "Field rule: Always pair GFCI protection with WR receptacles and Extra-Duty covers in wet commercial bays."
    ]
  },
  {
    "id": "rand-005",
    "topic": "GFCI & AFCI",
    "section": "210.8(A)(11)",
    "citation": "NEC 2023 · 210.8(A)(11)",
    "prompt": "Under NEC 2023 Section 210.8(A)(11), does a 120V receptacle inside a residential indoor damp or wet location (such as a mudroom dog-wash station or indoor greenhouse) require GFCI protection?",
    "options": [
      "No — 210.8(A) only lists kitchens, baths, and garages",
      "Only if it is within 3 feet of a floor drain",
      "Yes — NEC 2023 210.8(A)(11) explicitly requires GFCI protection for all 125V–250V receptacles in dwelling indoor damp and wet locations",
      "Only if the receptacle is ungrounded"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 2020/2023 added item (11) 'Indoor damp and wet locations' to 210.8(A) so residential dog-wash stations, indoor greenhouses, and wet mudrooms are unambiguously covered by GFCI protection.",
    "examTrap": "Even if a dog-wash bay doesn't have a 'standard sink,' it is an indoor wet location and requires GFCI under 210.8(A)(11)!",
    "walkthrough": [
      "Open NEC 2023 210.8(A) — Dwelling Units.",
      "Read item (11): Indoor damp and wet locations.",
      "Confirm 120V receptacle falls within 125V–250V (≤150V to ground).",
      "Field rule: Install GFCI + WR/TR receptacle (and in-use cover if subject to direct spray)."
    ]
  },
  {
    "id": "rand-006",
    "topic": "GFCI & AFCI",
    "section": "210.12(C)",
    "citation": "NEC 2023 · 210.12(C) & (D)",
    "prompt": "You are wiring a new Florida boutique hotel (guest rooms and guest suites) and a college dormitory. Do the 120V, 15A and 20A branch circuits supplying those sleeping/living areas require AFCI protection under NEC 2023?",
    "options": [
      "No — AFCI only applies to single-family houses",
      "Only in hotel bathrooms",
      "Only if the hotel uses NM-B Romex instead of EMT",
      "Yes — NEC 2023 210.12(C) requires AFCI for dormitory units AND 210.12(D) requires AFCI for hotel/motel guest rooms, guest suites, and nursing home/assisted-living patient sleeping rooms!"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 2023 210.12(C) & (D) mandate AFCI protection for 120V 15A/20A circuits in dormitory units, hotel and motel guest rooms/suites, and patient sleeping rooms in nursing homes and limited-care facilities — regardless of whether you wire them in EMT, MC cable, or NM-B!",
    "examTrap": "Commercial electricians often assume 'we're using EMT/MC cable, so no AFCI needed.' Wrong! 210.12(C)/(D) requires AFCI in hotel guest rooms and dorms EVEN IN EMT because damaged guest lamp/charger cords start fires!",
    "walkthrough": [
      "Open NEC 2023 210.12(C) (Dormitory Units) and 210.12(D) (Other Occupancies — Guest Rooms/Suites & Patient Sleeping Rooms).",
      "Check wiring method: AFCI is required regardless of EMT, MC, or NM-B.",
      "Why? Most fires in hotels and dorms start in pinched extension cords and space-heater cords outside the wall.",
      "Field rule: Always price combination AFCI breakers on hotel, motel, dorm, and assisted-living bids."
    ]
  },
  {
    "id": "rand-007",
    "topic": "GFCI & AFCI",
    "section": "210.8(D)(9)",
    "citation": "NEC 2023 · 210.8(D)",
    "prompt": "Under NEC 2023 Section 210.8(D), does a hardwired 120V residential sump pump or sewage ejector pump require GFCI protection?",
    "options": [
      "Yes — NEC 2023 210.8(D) lists sump pumps (as well as dishwashers, microwaves, ranges, ovens, and dryers) as requiring GFCI protection whether cord-and-plug or hardwired!",
      "No — hardwired sump pumps are exempt to prevent flooding",
      "Only if plugged into a receptacle",
      "Only in commercial buildings"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 2023 210.8(D) explicitly includes sump pumps (whether hardwired or cord-and-plug connected) in the mandatory GFCI appliance list! Sump pits are wet, conductive locations where a motor winding fault can energize standing water.",
    "examTrap": "The old NEC 2005 'single dedicated sump-pump outlet GFCI exemption' has been GONE for over 15 years — and NEC 2023 210.8(D) closed the hardwiring loophole too!",
    "walkthrough": [
      "Open NEC 2023 210.8(D) — Specific Appliances.",
      "Verify sump pumps are explicitly covered for ≤150V to ground, ≤60A.",
      "Applies whether hardwired or cord-and-plug connected.",
      "Field rule: Put the sump pump on its own dedicated 20A GFCI breaker (not shared with basement lights) and recommend a battery backup alarm."
    ]
  },
  {
    "id": "rand-008",
    "topic": "Grounding & Bonding",
    "section": "250.53(G)",
    "citation": "NEC 2023 · 250.53(G)",
    "prompt": "While driving an 8-foot ground rod in South Florida coral rock, you hit solid limestone at 4 feet deep and cannot drive it straight down. What are the TWO code-compliant installation methods under NEC 2023 Section 250.53(G)?",
    "options": [
      "Cut the rod in half to 4 feet and drive it vertically",
      "Bend the top 4 feet sideways on top of the mulch",
      "Drive the 8-foot rod at an oblique angle not to exceed 45 degrees from the vertical, OR bury the full 8-foot rod horizontally in a trench at least 30 inches deep",
      "Skip the ground rod completely when rock is encountered"
    ],
    "correctIndex": 2,
    "takeaway": "NEVER cut a ground rod! NEC 250.53(G) gives two legal alternatives when rock bottom is encountered: (1) drive the full 8-ft rod at an angle not exceeding 45° from vertical, OR (2) bury the full 8-ft rod horizontally in a trench at least 30 inches deep.",
    "examTrap": "Cutting an 8-ft ground rod in half is an instant red tag (and a favorite inspector check when they see fresh saw marks on top of a rod!).",
    "walkthrough": [
      "Open NEC 2023 250.53(G) — Rod and Pipe Electrodes.",
      "Standard rule: Minimum 8 feet of length in direct contact with soil.",
      "Rock-bottom option 1: Drive at an oblique angle ≤ 45° from vertical.",
      "Rock-bottom option 2: Bury in a trench at least 30 inches deep."
    ]
  },
  {
    "id": "rand-009",
    "topic": "Grounding & Bonding",
    "section": "250.53(D)(2)",
    "citation": "NEC 2023 · 250.53(D)(2)",
    "prompt": "A building has a qualifying metal underground water pipe electrode (20 feet of copper pipe in direct earth contact). Can this metal water pipe serve as the ONLY grounding electrode for the electrical service?",
    "options": [
      "Yes — a copper water pipe is the best electrode and needs no supplement",
      "Yes — if it is 1 inch or larger",
      "Only on residential services under 200A",
      "No — NEC 250.53(D)(2) ALWAYS requires a metal underground water pipe electrode to be supplemented by at least one additional grounding electrode (such as a Ufer ground, structural steel, or ground rod(s))"
    ],
    "correctIndex": 3,
    "takeaway": "Because plumbers routinely replace leaking metal water mains with PVC or PEX years later, NEC 250.53(D)(2) NEVER allows a metal underground water pipe to stand alone — it MUST always be supplemented by an additional electrode from 250.52(A)(2)–(A)(8)!",
    "examTrap": "If the supplemental electrode is a single ground rod (and you don't test ≤25Ω), you need TWO ground rods spaced ≥6 ft apart per 250.53(A)(2)!",
    "walkthrough": [
      "Open NEC 2023 250.53(D)(2) — Supplemental Electrode Required.",
      "Rule: A metal underground water pipe SHALL be supplemented by an additional electrode.",
      "Why? Future plastic pipe repairs break the water pipe's earth contact.",
      "Field rule: Always supplement a water pipe electrode with the Ufer ground or two 8-ft ground rods ≥6 ft apart."
    ]
  },
  {
    "id": "rand-010",
    "topic": "Grounding & Bonding",
    "section": "250.64(E)(1)",
    "citation": "NEC 2023 · 250.64(E)(1)",
    "prompt": "You run a #4 AWG bare copper Grounding Electrode Conductor (GEC) down an exterior block wall inside a 10-foot protective sleeve of steel EMT or RMC conduit. What MUST you do at BOTH ends of that steel conduit sleeve?",
    "options": [
      "Electrically bond the steel conduit to the GEC at BOTH ends (using grounding bushings or listed bonding fittings) to prevent the ferrous sleeve from acting as an inductive choke during a lightning surge!",
      "Leave the steel sleeve completely unbonded so it stays isolated",
      "Bond only the top end inside the panel",
      "Fill the steel sleeve with silicone"
    ],
    "correctIndex": 0,
    "takeaway": "A single wire carrying high-frequency lightning current inside a steel pipe creates a massive inductive choke (impeding lightning surge flow!) UNLESS the ferrous metal raceway is electrically bonded to the GEC at BOTH ENDS per NEC 250.64(E)(1)! (Using PVC Schedule 80 conduit avoids the choke effect completely!)",
    "examTrap": "Leaving the bottom of a steel GEC sleeve unbonded where the bare copper exits to the ground rod is one of the most common grounding inspection failures in Florida.",
    "walkthrough": [
      "Open NEC 2023 250.64(E)(1) — Ferrous Metal Enclosures (GEC).",
      "Physics: A single conductor inside ferrous steel acts like a high-impedance choke coil during a lightning strike.",
      "Code fix: Bond the ferrous conduit to the GEC at BOTH ends (e.g., grounding bushing at panel + GEC bonding hub/clamp at bottom).",
      "Field pro tip: Use Schedule 80 PVC sleeve instead of steel whenever physical protection is needed — zero choke effect and zero bonding bushings required!"
    ]
  },
  {
    "id": "rand-011",
    "topic": "Grounding & Bonding",
    "section": "250.64(B)(2)",
    "citation": "NEC 2023 · 250.64(B)(1)–(3)",
    "prompt": "When installing an exposed copper Grounding Electrode Conductor (GEC) along the surface of a building wall where it is NOT exposed to severe physical damage, what is the minimum size that can be stapled directly to the wall WITHOUT a protective raceway?",
    "options": [
      "#8 AWG copper",
      "#10 AWG copper",
      "#6 AWG copper (provided it closely follows the surface of the building and is free from exposure to physical damage; #8 AWG MUST always be in a raceway or armor!)",
      "#2 AWG copper"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 250.64(B): #4 AWG and larger needs protection ONLY where exposed to severe physical damage; #6 AWG may be run exposed along the building surface if free from physical damage; #8 AWG and smaller MUST ALWAYS be enclosed in RMC, IMC, PVC, EMT, or cable armor!",
    "examTrap": "Stapling bare #8 AWG copper directly to stucco or wood framing is ALWAYS a code violation under 250.64(B)(3) — even if it's tucked neatly behind a bush!",
    "walkthrough": [
      "Open NEC 2023 250.64(B) — Securing and Protection Against Physical Damage.",
      "#4 AWG and larger: protect only from severe physical damage.",
      "#6 AWG: allowed exposed if closely following the building surface and free from physical damage.",
      "#8 AWG and smaller: ALWAYS requires RMC, IMC, PVC, EMT, or cable armor."
    ]
  },
  {
    "id": "rand-012",
    "topic": "Grounding & Bonding",
    "section": "250.92(B)",
    "citation": "NEC 2023 · 250.92(B)(1)–(4)",
    "prompt": "Why are standard single locknuts and double locknuts NOT permitted as the sole bonding means for metal service-entrance raceways entering a service panel with concentric or eccentric knockouts?",
    "options": [
      "Standard locknuts rust too fast",
      "Double locknuts are only for PVC conduit",
      "Service raceways never require bonding",
      "Line-side service conductors have NO upstream overcurrent protection — fault current is massive, so NEC 250.92(B) requires listed bonding bushings with jumpers, threaded hubs, or bonding locknuts/wedges so concentric KO rings don't blow open!"
    ],
    "correctIndex": 3,
    "takeaway": "Ahead of the main breaker, a fault on a metal service raceway can carry 25,000+ amps directly from the utility transformer! Standard locknuts and flimsy concentric KO tabs vaporize under that current, so NEC 250.92(B) requires bonding bushings + supply-side bonding jumpers (Table 250.102(C)(1)), Meyer hubs, or listed bonding wedges.",
    "examTrap": "Remember: 250.92(B) applies to SERVICE enclosures (line side of main); 250.97 applies to circuits OVER 250V to ground (480Y/277V feeders with concentric KOs)!",
    "walkthrough": [
      "Open NEC 2023 250.92(B) — Method of Bonding at the Service.",
      "Read the explicit prohibition: 'Standard locknuts or bushings shall not be the sole means for the bonding required by this section.'",
      "Permitted methods: threaded bosses/hubs, threadless couplings/connectors, bonding-type locknuts/bushings with bonding jumpers.",
      "Field rule: Always install a grounding bushing + Table 250.102(C)(1) bonding jumper on every metallic service mast or conduit entering a concentric KO."
    ]
  },
  {
    "id": "rand-013",
    "topic": "Grounding & Bonding",
    "section": "250.118(A)(4)",
    "citation": "NEC 2023 · 250.118(A)(4)",
    "prompt": "Under NEC 2023 Section 250.118(A), is properly installed steel Electrical Metallic Tubing (EMT) with listed couplings and connectors recognized as a valid Equipment Grounding Conductor (EGC) by itself on a standard commercial office circuit (non-healthcare)?",
    "options": [
      "Yes — EMT is explicitly listed as a recognized EGC in 250.118(A)(4) (though many engineers and Sharma specs still pull a green copper EGC inside EMT for extra reliability!)",
      "No — EMT can never serve as an EGC",
      "Only for 15A circuits",
      "Only if the EMT is 1 inch or larger"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 250.118(A)(4) recognizes steel EMT (with tight listed fittings) as a valid EGC — in fact, Georgia Tech testing showed steel EMT has LOWER fault impedance than a #12 wire! However, in Healthcare patient care spaces (517.13), pools (680), or where specs/plans require it, you MUST ALSO pull an insulated green copper EGC.",
    "examTrap": "Know BOTH the NEC minimum (EMT qualifies under 250.118(A)(4)) AND where a separate wire EGC is mandatory (PVC conduit, Healthcare 517.13, Pools 680, Flexible conduit >6 ft or >20A per 250.118(A)(5))!",
    "walkthrough": [
      "Open NEC 2023 250.118(A) — Types of Equipment Grounding Conductors.",
      "Check item (4): Electrical metallic tubing (EMT) IS a recognized EGC.",
      "Check exceptions/overlays: Healthcare 517.13, Pools 680, and engineer specs require an additional green insulated copper wire.",
      "Field rule: Pulling a green copper EGC in commercial EMT is great insurance against a loose set-screw coupling years later."
    ]
  },
  {
    "id": "rand-014",
    "topic": "Grounding & Bonding",
    "section": "250.52(A)(5)(b)",
    "citation": "NEC 2023 · 250.52(A)(5)(b)",
    "prompt": "What are the minimum diameter and length requirements for a standard copper-clad steel ground rod electrode under NEC 2023 Section 250.52(A)(5)(b)?",
    "options": [
      "3/8 inch diameter × 6 feet long",
      "1 inch diameter × 10 feet long",
      "5/8 inch diameter (or 1/2 inch if LISTED stainless/copper/zinc-coated) × at least 8 feet in length",
      "1/4 inch diameter × 8 feet long"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 250.52(A)(5)(b) requires rod electrodes to be at least 8 feet long and at least 5/8 inch in diameter (unless listed, in which case nonferrous/stainless/copper-clad rods can be at least 1/2 inch — though Florida AHJs and utilities almost universally standardize on 5/8\" × 8' copper-clad steel rods!).",
    "examTrap": "Read carefully: standard unlisted steel/iron rods = 5/8\" min; listed copper/stainless rods = 1/2\" min — and ALL rods must have at least 8 feet in direct soil contact!",
    "walkthrough": [
      "Open NEC 2023 250.52(A)(5)(b) — Rod and Pipe Electrodes.",
      "Minimum length: 8 feet.",
      "Minimum diameter: 5/8 inch (or 1/2 inch if listed stainless/copper/copper-clad).",
      "Field rule: Stock 5/8\" × 8' UL-listed copper-clad ground rods and acorn clamps listed for direct burial (DB)."
    ]
  },
  {
    "id": "rand-015",
    "topic": "Conductors & Ampacity",
    "section": "310.15(E)(2) & (E)(3)",
    "citation": "NEC 2023 · 310.15(E)(2) & (E)(3)",
    "prompt": "You pull a 3-wire multiwire branch circuit consisting of Phase A, Phase B, and ONE shared neutral from a 208Y/120V three-phase wye panel (only 2 of the 3 phases + neutral). How many CURRENT-CARRYING conductors does this circuit count as for Table 310.15(C)(1) bundling derating?",
    "options": [
      "2 current-carrying conductors (neutrals never count)",
      "4 current-carrying conductors",
      "1 current-carrying conductor",
      "3 current-carrying conductors — under NEC 310.15(E)(2), a neutral shared by ONLY TWO phase wires of a 3-phase 4-wire wye system carries roughly the SAME current as the phases and MUST be counted!"
    ],
    "correctIndex": 3,
    "takeaway": "In a 208Y/120V 3-phase wye system, Phase A and Phase B are 120° apart (NOT 180° like 120/240V split-phase!). Their vector sum equals the phase current! So NEC 310.15(E)(2) requires counting that shared neutral as a CURRENT-CARRYING conductor (3 total, NOT 2) — and 310.15(E)(3) also counts the neutral on 3-phase 4-wire circuits supplying major nonlinear/harmonic loads (LED drivers/computers)!",
    "examTrap": "Two of those 2-phase+neutral circuits in one EMT = 6 current-carrying wires (80% derating), NOT 4! Missing 310.15(E)(2) causes overloaded neutrals and failed commercial inspections.",
    "walkthrough": [
      "Check system type: 208Y/120V 3-phase 4-wire wye (phases 120° apart).",
      "Check conductors pulled: Phase A + Phase B + shared Neutral (2 of 3 phases).",
      "Apply NEC 310.15(E)(2): Neutral carries approximately the same current as the ungrounded conductors → COUNTS as current-carrying.",
      "Total current-carrying conductors = 3 (A, B, and Neutral)."
    ]
  },
  {
    "id": "rand-016",
    "topic": "Conductors & Ampacity",
    "section": "Table 310.15(C)(1)",
    "citation": "NEC 2023 · Table 310.15(C)(1)",
    "prompt": "CALCULATION: An electrician bundles 12 current-carrying #12 AWG THHN copper conductors (six 2-wire 120V circuits) into a single 1-inch EMT conduit at 30°C ambient. What is the adjusted ampacity of each #12 AWG conductor, and can these circuits still be protected by 20A breakers?",
    "options": [
      "15.0A (30A × 50% = 15A) — NO! Because 15A is a standard breaker size, these #12 conductors MUST be protected by 15A breakers (not 20A)!",
      "21.0A (30A × 70% = 21A) — Yes, 20A breakers are fine",
      "12.5A (25A × 50% = 12.5A) — Yes, next size up to 15A",
      "24.0A (30A × 80% = 24A) — Yes, 20A breakers are fine"
    ],
    "correctIndex": 0,
    "takeaway": "From Table 310.16, #12 THHN (90°C) = 30A. From Table 310.15(C)(1), 10 to 20 current-carrying conductors take a 50% (0.50) adjustment factor: 30A × 0.50 = 15.0A! Because 15A IS a standard breaker size, you CANNOT put them on 20A breakers — stuffing 6 circuits in one homerun downgrades your #12 copper to 15A circuits!",
    "examTrap": "Never stuff 10+ current-carrying #12 wires into a single commercial homerun! Splitting them into two 3/4\" EMT pipes (6 wires each = 80% × 30A = 24A) keeps every circuit at a full 20A!",
    "walkthrough": [
      "Base 90°C ampacity of #12 THHN copper (Table 310.16): 30A.",
      "Count current-carrying conductors: 12 (falls in the 10–20 row of Table 310.15(C)(1)).",
      "Adjustment factor for 10–20 conductors: 50% (0.50).",
      "Calculate: 30A × 0.50 = 15.0A → capped at 15A breakers!"
    ]
  },
  {
    "id": "rand-017",
    "topic": "Conductors & Ampacity",
    "section": "Table 310.15(B)(1)(1)",
    "citation": "NEC 2023 · Table 310.15(B)(1)(1)",
    "prompt": "CALCULATION: Three current-carrying #6 AWG THHN copper conductors (90°C = 75A) run in EMT across a hot Florida commercial roof where ambient temperature is 113°F (45°C). What is the temperature-corrected ampacity? (Table 310.15(B)(1)(1) 90°C factor for 41–45°C = 0.87)",
    "options": [
      "56.55A",
      "75.00A",
      "65.25A (75A × 0.87 = 65.25A — capped at 65A by 75°C terminations, so it still handles a full 60A rooftop HVAC circuit!)",
      "47.85A"
    ],
    "correctIndex": 2,
    "takeaway": "Start at the 90°C column of Table 310.16 (#6 THHN = 75A). Multiply by the 41–45°C (105–113°F) correction factor for 90°C insulation (0.87): 75A × 0.87 = 65.25A. Compare against 75°C terminations (65A): final usable ampacity is 65A (easily carries a 60A RTU feeder!).",
    "examTrap": "Remember NEC 310.15(B)(2): if the conduit is within 7/8 inch of the roof surface, you must ALSO add +33°C (+60°F) to ambient! Keeping rooftop EMT on rubber Dura-Blok supports ≥ 7/8\" above the roof membrane completely eliminates that +33°C penalty!",
    "walkthrough": [
      "Base 90°C ampacity of #6 THHN copper: 75A.",
      "41–45°C (105–113°F) correction factor for 90°C column: 0.87.",
      "Multiply: 75A × 0.87 = 65.25A.",
      "Field rule: Always keep rooftop conduit ≥ 7/8\" (23 mm) off the roof membrane on sleeper blocks so you don't trigger the 310.15(B)(2) +33°C rooftop solar adder!"
    ]
  },
  {
    "id": "rand-018",
    "topic": "Conductors & Ampacity",
    "section": "200.6(A) & (B)",
    "citation": "NEC 2023 · 200.6(A) & (B)",
    "prompt": "When pulling a 200A feeder using 3/0 AWG black THHN copper conductors, are you allowed to re-identify one of the black 3/0 AWG wires as the grounded (neutral) conductor using white tape at the terminations? What about on #6 AWG or smaller wire?",
    "options": [
      "No — neutrals can never be re-identified with white tape on any wire size",
      "Yes — white tape is permitted on ALL wire sizes including #12 AWG",
      "Only on aluminum conductors",
      "YES on #4 AWG and LARGER (200.6(B)) using white/gray tape at terminations; NO on #6 AWG and SMALLER (200.6(A)), which MUST have continuous white or gray outer finish along the entire length!"
    ],
    "correctIndex": 3,
    "takeaway": "Memorize the NEC 200.6 cutoff: #6 AWG and SMALLER grounded (neutral) conductors MUST have continuous white or gray insulation (no white tape allowed!). #4 AWG and LARGER (like 3/0 AWG) MAY be black wire re-identified with white or gray tape/marking at every accessible termination!",
    "examTrap": "Same exact #4 AWG cutoff applies to Equipment Grounding Conductors in 250.119(B): #6 AWG and smaller must be continuously green/bare; #4 AWG and larger can be stripped or taped green at terminations!",
    "walkthrough": [
      "Check conductor size: 3/0 AWG is LARGER than #6 AWG (it is ≥ #4 AWG).",
      "Open NEC 2023 200.6(B) — Sizes 4 AWG or Larger: Permitted to re-identify with white or gray marking at terminations.",
      "Open NEC 2023 200.6(A) — Sizes 6 AWG or Smaller: Must be continuous white or gray insulation.",
      "Field rule: Stock continuous white #6, #8, #10, #12 THHN on the truck — never tape a black #6 white!"
    ]
  },
  {
    "id": "rand-019",
    "topic": "Conductors & Ampacity",
    "section": "110.14(D)",
    "citation": "NEC 2023 · 110.14(D)",
    "prompt": "When landing 4/0 AWG aluminum service conductors onto a 200A main breaker lug marked '250 in-lb', what does NEC 2023 Section 110.14(D) require?",
    "options": [
      "A calibrated torque tool MUST be used to achieve the manufacturer's specified tightening torque value (250 in-lb)!",
      "Tightening by feel with a standard hex key is sufficient",
      "Torque wrenches are only required on copper conductors over 500 kcmil",
      "Over-tightening by 50% is recommended to prevent loosening"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 110.14(D) mandates using a CALIBRATED torque tool whenever a tightening torque is indicated on equipment or in manufacturer instructions. Under-torqued lugs arc and burn; over-torqued lugs crush aluminum strands and crack breaker housings!",
    "examTrap": "Florida commercial inspectors increasingly ask to see a calibrated torque wrench (and torque-seal paint marks on main lugs) during gear inspections.",
    "walkthrough": [
      "Open NEC 2023 110.14(D) — Terminal Connection Torque.",
      "Rule: Where a tightening torque is indicated as a numeric value on equipment or in installation instructions, a calibrated torque tool SHALL be used.",
      "Apply proper anti-oxidant compound if required by lug/conductor instructions (check manufacturer spec).",
      "Field rule: Torque every feeder/service lug to spec and stripe it with torque-seal witness paint."
    ]
  },
  {
    "id": "rand-020",
    "topic": "Conductors & Ampacity",
    "section": "Ch. 9 Table 8",
    "citation": "NEC 2023 · Ch. 9 Table 8 (Aluminum Voltage Drop)",
    "prompt": "CALCULATION: A 240V single-phase, 100A detached garage feeder runs 100 feet one-way using 1/0 AWG ALUMINUM conductors (CM = 105,600; K = 21.2 for aluminum). What is the approximate voltage drop in volts and percentage?",
    "options": [
      "2.44V (1.02%)",
      "8.04V (3.35%)",
      "4.02V (1.67%)",
      "2.01V (0.84%)"
    ],
    "correctIndex": 2,
    "takeaway": "Use K = 21.2 for ALUMINUM (not 12.9 for copper!): VD = (2 × 21.2 × 100 × 100) / 105,600 = 424,000 / 105,600 = 4.02V. Percentage: 4.02V / 240V = 1.67% (well under 3%!).",
    "examTrap": "Using copper's K = 12.9 on an aluminum feeder gives 2.44V (wrong!). Memorize both constants: Copper K = 12.9, Aluminum K = 21.2!",
    "walkthrough": [
      "Identify conductor material: Aluminum → K = 21.2.",
      "Write single-phase VD formula: VD = (2 × K × I × L) / CM.",
      "Calculate volts: (2 × 21.2 × 100 × 100) / 105,600 = 424,000 / 105,600 = 4.02V.",
      "Calculate percentage: 4.02V ÷ 240V = 1.67%."
    ]
  },
  {
    "id": "rand-021",
    "topic": "Conductors & Ampacity",
    "section": "300.9 & 310.10(C)",
    "citation": "NEC 2023 · 300.9 & 310.10(C)",
    "prompt": "You are pulling branch-circuit conductors through an ABOVEGROUND outdoor EMT conduit mounted on the exterior wall of a Florida building. Why can you NOT use plain THHN-only wire (without a THWN/THWN-2 dual rating)?",
    "options": [
      "THHN is not rated for 600V",
      "THHN is only for residential use",
      "EMT cannot be installed outdoors",
      "Under NEC 300.9, the INTERIOR of ALL raceways installed in wet locations (including aboveground outdoor conduit!) is considered a WET LOCATION, requiring wet-rated conductors like THWN-2 or XHHW-2 (310.10(C))"
    ],
    "correctIndex": 3,
    "takeaway": "Condensation fills outdoor conduits with water every humid Florida morning! NEC 300.9 classifies the INSIDE of every outdoor/underground raceway as a WET LOCATION, requiring wet-rated insulation (THWN, THWN-2, XHHW-2, USE-2) — never dry-only THHN or NM-B Romex!",
    "examTrap": "Never pull NM-B (Romex) through an outdoor PVC sleeve to a condenser or yard light — NM-B is dry-location ONLY (334.12(B)(4)) and violates 300.9!",
    "walkthrough": [
      "Open NEC 2023 Section 300.9 — Raceways in Wet Locations Abovegrade.",
      "Rule: The interior of enclosures or raceways installed in wet locations shall be considered a WET location.",
      "Check 310.10(C): Conductors in wet locations must be wet-rated (e.g., dual-rated THHN/THWN-2, XHHW-2).",
      "Field rule: Never pull Romex inside outdoor PVC — transition to THWN-2 at an indoor junction box!"
    ]
  },
  {
    "id": "rand-022",
    "topic": "Conductors & Ampacity",
    "section": "310.15(C)(1) Ex. 1",
    "citation": "NEC 2023 · 310.15(C)(1) & 376.22(B)",
    "prompt": "Inside a metal wireway (auxiliary gutter / trough) mounted above a row of commercial disconnects, how many current-carrying conductors can be installed at any cross section BEFORE Table 310.15(C)(1) bundling derating factors apply?",
    "options": [
      "Up to 30 current-carrying conductors at any cross section (376.22(B)) — derating ONLY starts when you exceed 30 current-carrying conductors in a metal wireway!",
      "Up to 3 current-carrying conductors",
      "Up to 6 current-carrying conductors",
      "Up to 9 current-carrying conductors"
    ],
    "correctIndex": 0,
    "takeaway": "Metal wireways (troughs) dissipate heat much better than round conduit! Under NEC 376.22(B), Table 310.15(C)(1) bundling adjustment factors ONLY apply when the number of current-carrying conductors exceeds 30 at any cross section (and fill must stay ≤20% of cross-sectional area per 376.22(A))!",
    "examTrap": "This 30-conductor allowance applies ONLY to METAL wireways (Art. 376) and auxiliary gutters (Art. 366) — NOT to nonmetallic wireways (Art. 378) and NOT to round EMT/PVC conduit!",
    "walkthrough": [
      "Open NEC 2023 376.22(A): Sum of cross-sectional areas of all conductors ≤ 20% of interior wireway area.",
      "Open NEC 2023 376.22(B): Adjustment factors in 310.15(C)(1) apply ONLY where current-carrying conductors exceed 30 at any cross section.",
      "Contrast with conduit: Conduit derating starts at 4+ conductors; metal wireway derating starts at 31+ conductors!",
      "Field rule: Installing a 6\"×6\" metal trough above a bank of commercial panels/disconnects keeps wiring clean and avoids derating."
    ]
  },
  {
    "id": "rand-023",
    "topic": "Box & Conduit Fill",
    "section": "Chapter 9, Table 1",
    "citation": "NEC 2023 · Chapter 9, Table 1",
    "prompt": "Under NEC Chapter 9, Table 1, what are the maximum allowable percent conduit fill limits for (1) ONE conductor, (2) TWO conductors, and (3) OVER TWO (3 or more) conductors in a standard conduit run longer than 24 inches?",
    "options": [
      "40% for 1 wire, 40% for 2 wires, 40% for 3+ wires",
      "60% for 1 wire, 50% for 2 wires, 40% for 3+ wires",
      "53% for 1 conductor, 31% for 2 conductors, and 40% for 3 or more conductors",
      "50% for 1 wire, 35% for 2 wires, 25% for 3+ wires"
    ],
    "correctIndex": 2,
    "takeaway": "Memorize Chapter 9, Table 1: 1 wire = 53%, 2 wires = 31% (lowest because two equal circles jam side-by-side in bends!), and 3+ wires = 40%!",
    "examTrap": "Why is 2 wires (31%) LOWER than 3 wires (40%)? Jam ratio! Two wires wedged side-by-side in a 90° bend have the worst pulling friction and highest risk of stripping insulation.",
    "walkthrough": [
      "Open NEC 2023 Chapter 9, Table 1 — Percent of Cross Section of Conduit and Tubing for Conductors.",
      "1 conductor: 53%.",
      "2 conductors: 31%.",
      "Over 2 conductors (3+): 40% (60% only for nipples ≤ 24\" per Note 4)."
    ]
  },
  {
    "id": "rand-024",
    "topic": "Box & Conduit Fill",
    "section": "Ch. 9 Tables 4 & 5",
    "citation": "NEC 2023 · Ch. 9 Tables 4 & 5",
    "prompt": "CALCULATION: Using Chapter 9, Table 4 (3/4-inch EMT 40% fill area = 0.213 sq in) and Table 5 (#12 AWG THHN area = 0.0133 sq in), what is the MAXIMUM number of #12 AWG THHN conductors permitted in a 3/4-inch EMT conduit?",
    "options": [
      "12 conductors",
      "14 conductors",
      "18 conductors",
      "16 conductors (0.213 ÷ 0.0133 = 16.01 → 16 conductors; Note 7 only rounds UP at 0.8 or higher!)"
    ],
    "correctIndex": 3,
    "takeaway": "Divide the 40% allowable conduit area by the single-wire area: 0.213 ÷ 0.0133 = 16.015 → 16 conductors maximum! (And remember Chapter 9 Note 7: only round UP to the next whole conductor if the decimal is 0.8 or larger — and remember 16 current-carrying wires would take 50% bundling derating!)",
    "examTrap": "Conduit fill (physical space = 16 wires) and ampacity derating (heat = 50% factor at 10–20 wires) are TWO SEPARATE checks — always verify both!",
    "walkthrough": [
      "Look up 3/4\" EMT 40% area in Ch. 9 Table 4: 0.213 in².",
      "Look up #12 AWG THHN area in Ch. 9 Table 5: 0.0133 in².",
      "Divide: 0.213 ÷ 0.0133 = 16.015.",
      "Apply Ch. 9 Note 7 (decimal 0.015 < 0.80, so drop decimal): 16 conductors max (also directly confirmed in Annex C, Table C.1!)."
    ]
  },
  {
    "id": "rand-025",
    "topic": "Box & Conduit Fill",
    "section": "314.16(B) & Table 314.16(B)",
    "citation": "NEC 2023 · 314.16(B) & Table 314.16(B)",
    "prompt": "CALCULATION: A metal box with internal cable clamps contains three #8 AWG conductors, one #10 AWG EGC, and one 40A range receptacle wired with #8 AWG. What is the minimum box volume required? (#8 = 3.00 in³, #10 = 2.50 in³)",
    "options": [
      "20.50 cubic inches ((3 × 3.00) + (1 × 2.50 EGC) + (2 × 3.00 yoke) + (1 × 3.00 clamps) = 9.00 + 2.50 + 6.00 + 3.00)",
      "17.50 cubic inches",
      "23.50 cubic inches",
      "18.00 cubic inches"
    ],
    "correctIndex": 0,
    "takeaway": "Table 314.16(B): #8 AWG = 3.00 in³, #10 AWG = 2.50 in³. Count carefully: 3 × #8 conductors (9.00) + 1 × #10 EGC (2.50, based on largest EGC!) + 2 × #8 for the receptacle yoke (6.00) + 1 × #8 for internal clamps (3.00, based on largest conductor in box!) = 20.50 in³.",
    "examTrap": "Notice which wire size governs each item: EGC allowance uses the largest EGC (#10 = 2.50 in³), whereas clamp allowance uses the largest conductor in the box (#8 = 3.00 in³)!",
    "walkthrough": [
      "Current-carrying conductors: 3 × #8 AWG (3.00 in³) = 9.00 in³.",
      "Device yoke (connected to #8): 2 × 3.00 = 6.00 in³.",
      "Internal clamps (largest conductor in box is #8): 1 × 3.00 = 3.00 in³.",
      "EGC (largest EGC is #10): 1 × 2.50 = 2.50 in³. Total = 9.00 + 6.00 + 3.00 + 2.50 = 20.50 in³."
    ]
  },
  {
    "id": "rand-026",
    "topic": "Box & Conduit Fill",
    "section": "314.20",
    "citation": "NEC 2023 · 314.20",
    "prompt": "On a residential trim-out, how far back from the finished wall surface may a recessed outlet box be set back in (1) noncombustible drywall/tile vs. (2) combustible wood paneling/shiplap?",
    "options": [
      "1/2 inch in drywall; 1/4 inch in wood paneling",
      "Flush in both materials",
      "Not more than 1/4 inch in noncombustible drywall/tile/concrete, and FLUSH with (or projecting from) the finished surface in combustible wood/shiplap!",
      "1/4 inch in wood paneling; 1/2 inch in tile"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 314.20 permits outlet boxes to be set back up to 1/4 inch behind noncombustible surfaces (drywall, tile, plaster, concrete), BUT in walls or ceilings constructed of WOOD or other COMBUSTIBLE surface material, boxes MUST be flush with or project from the finished surface (or use a listed box extender!) so an internal arc cannot ignite the wood edge!",
    "examTrap": "When a homeowner adds 3/4-inch shiplap or wood accent paneling over drywall, every recessed box is now 3/4 inch behind combustible wood — you MUST install listed box extenders (like Arlington BE1/BE2) to pass 314.20!",
    "walkthrough": [
      "Open NEC 2023 Section 314.20 — Flush-Mounted Installations.",
      "Noncombustible surface (drywall, tile, plaster, concrete): max 1/4 inch setback.",
      "Combustible surface (wood paneling, shiplap, cabinetry): FLUSH or projecting (0\" setback).",
      "Field rule: Keep Arlington plastic box extenders on every trim truck for tile backsplashes and wood accent walls."
    ]
  },
  {
    "id": "rand-027",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(1)",
    "citation": "NEC 2023 · 314.28(A)(1)",
    "prompt": "CALCULATION: A 4-inch PVC conduit containing 500 kcmil copper service conductors enters one side of a pull box and exits straight out the opposite side. What is the minimum length of the pull box?",
    "options": [
      "24 inches",
      "40 inches",
      "28 inches",
      "32 inches (8 × 4\" = 32 inches)"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 314.28(A)(1), straight pulls for conductors #4 AWG and larger require a box length at least 8 times the trade diameter of the largest raceway: 8 × 4\" = 32 inches.",
    "examTrap": "Using 6× (24 inches) confuses straight pulls (8×) with angle pulls (6× + others).",
    "walkthrough": [
      "Verify conductor size: 500 kcmil ≥ #4 AWG → 314.28 applies.",
      "Identify pull type: Straight pull.",
      "Formula (314.28(A)(1)): 8 × largest raceway trade size.",
      "Calculate: 8 × 4\" = 32 inches."
    ]
  },
  {
    "id": "rand-028",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(2)",
    "citation": "NEC 2023 · 314.28(A)(2)",
    "prompt": "CALCULATION: Two 2-1/2-inch conduits and one 1-1/2-inch conduit containing 2/0 AWG conductors enter the top of a pull box in a single row and turn 90 degrees exiting the right side. What is the minimum vertical distance from the top wall to the opposite bottom wall?",
    "options": [
      "19.0 inches ((6 × 2.5\") + 2.5\" + 1.5\" = 15.0\" + 4.0\" = 19.0\")",
      "15.0 inches",
      "20.0 inches",
      "17.5 inches"
    ],
    "correctIndex": 0,
    "takeaway": "Angle pull formula (314.28(A)(2)): (6 × largest raceway in the row) + sum of all other raceways in the same row = (6 × 2.5\") + 2.5\" + 1.5\" = 15.0\" + 2.5\" + 1.5\" = 19.0 inches!",
    "examTrap": "Don't forget that when there are TWO identical largest conduits (two 2-1/2\"), ONE is multiplied by 6 and the SECOND 2-1/2\" is added to the 'other raceways' sum!",
    "walkthrough": [
      "List raceways entering the top wall in one row: 2.5\", 2.5\", and 1.5\".",
      "Largest raceway = 2.5\". Other raceways in same row = 2.5\" + 1.5\" = 4.0\".",
      "Apply 314.28(A)(2): (6 × 2.5\") + 4.0\" = 15.0\" + 4.0\" = 19.0 inches.",
      "Select next standard NEMA box size (e.g., 20\" or 24\")."
    ]
  },
  {
    "id": "rand-029",
    "topic": "Box & Conduit Fill",
    "section": "314.29(A)",
    "citation": "NEC 2023 · 314.29(A)",
    "prompt": "During a kitchen remodel, a homeowner wants to cover an existing splice junction box with permanent drywall and tile so no blank cover plate shows on the wall. Why is this a strict NEC violation?",
    "options": [
      "It is allowed if you use Wago lever connectors inside",
      "It is allowed if you mark the hidden box location on the panel directory",
      "NEC 314.29(A) requires all boxes, conduit bodies, and handhole enclosures to be installed so the wiring contained in them is ACCESSIBLE without removing any part of the building or structure (such as drywall or tile)",
      "It is allowed on 120V circuits only"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 314.29(A) strictly prohibits burying ANY junction box behind drywall, plaster, tile, or permanent cabinetry. Every splice must remain accessible without damaging building finish! (If the client hates a blank plate, pull a new unbroken homerun or relocate the J-box into an accessible attic/closet/cabinet back.)",
    "examTrap": "Even a listed 'in-wall NM splice kit' (334.40(B)) is ONLY allowed for repairing existing concealed cable — NEVER for new work or planned remodels!",
    "walkthrough": [
      "Open NEC 2023 314.29(A) — Boxes, Conduit Bodies, and Handhole Enclosures to Be Accessible.",
      "Rule: Wiring must be rendered accessible without removing any part of the building or structure.",
      "A lift-out suspended ceiling tile IS accessible; screwed/taped drywall is NOT.",
      "Field rule: Re-pull the cable or move the J-box into an accessible attic or adjacent closet rather than ever burying a splice."
    ]
  },
  {
    "id": "rand-030",
    "topic": "Box & Conduit Fill",
    "section": "314.16(B)(4)",
    "citation": "NEC 2023 · 314.16(B)(4)",
    "prompt": "Under NEC 2023 Section 314.16(B)(4), if a single-gang box contains a large smart Wi-Fi dimmer or GFCI receptacle that is WIDER than a single standard 2-inch-wide device strap (a multi-gang-width device), how is its box fill counted?",
    "options": [
      "Always 2 allowances regardless of width",
      "1 allowance per wire connected",
      "Zero allowances for smart dimmers",
      "2 conductor allowances for EACH gang space required for mounting the equipment (based on the largest conductor connected to it)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 314.16(B)(4) states that each yoke/strap counts as TWO conductor allowances — AND if a single piece of utilization equipment is wider than a single 2-inch device box (occupying 2 gang spaces), it counts as TWO allowances PER GANG SPACE (4 allowances total)!",
    "examTrap": "Smart dimmers and GFCI/USB combos are physically huge inside the box — always use deep 22.5 in³ single-gang boxes or 4-square deep boxes with mud rings on modern homes!",
    "walkthrough": [
      "Open NEC 2023 314.16(B)(4) — Device or Equipment Fill.",
      "Standard 1-gang yoke: 2 × largest conductor connected to it.",
      "Wider equipment: 2 × largest conductor for EACH gang space required.",
      "Field rule: Standardize on deep 22+ in³ boxes so smart dimmers and GFCIs fold in cleanly without pinching insulation."
    ]
  },
  {
    "id": "rand-031",
    "topic": "Branch Circuits",
    "section": "210.4(B)",
    "citation": "NEC 2023 · 210.4(B)",
    "prompt": "You wire a commercial office Multiwire Branch Circuit (MWBC) using Phase A (black), Phase B (red), and ONE shared white neutral. What does NEC 2023 Section 210.4(B) require at the panelboard where this MWBC originates?",
    "options": [
      "A means to SIMULTANEOUSLY disconnect all ungrounded conductors of the MWBC (a 2-pole/3-pole common-trip breaker OR individual 1-pole breakers joined by a listed handle tie)",
      "Separate untied 1-pole breakers are fine as long as they are labeled",
      "A GFCI breaker is always required on every MWBC",
      "MWBCs are prohibited in commercial buildings"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 210.4(B) mandates a simultaneous disconnecting means (2-pole/3-pole breaker or listed handle tie) on every MWBC so a technician turning off Circuit 1 doesn't get hit with 120V return current from Circuit 3 when opening the shared neutral!",
    "examTrap": "Wait — does 210.4(B) require a COMMON-TRIP breaker or just a listed HANDLE TIE? For line-to-neutral loads only, a listed handle tie (simultaneous manual disconnect) is sufficient! (Common-trip is required only when serving line-to-line loads per 240.15(B)(1).)",
    "walkthrough": [
      "Open NEC 2023 210.4(B) — Disconnecting Means (Multiwire Branch Circuits).",
      "Rule: Each MWBC must have a means to simultaneously disconnect all ungrounded conductors at the point of origin.",
      "Safety physics: Opening the shared neutral while the other phase is still ON puts full load voltage across the open neutral in your hands!",
      "Field rule: Also group the MWBC wires together with a tie-wrap inside the panel per 210.4(D)!"
    ]
  },
  {
    "id": "rand-032",
    "topic": "Branch Circuits",
    "section": "300.13(B)",
    "citation": "NEC 2023 · 300.13(B)",
    "prompt": "When wiring receptacles along a Multiwire Branch Circuit (MWBC) that shares a common neutral, why MUST you pigtail the neutral at every receptacle instead of landing the incoming and outgoing neutrals on the receptacle's side screws?",
    "options": [
      "Side screws are only rated for 15A",
      "Pigtailing is only required for hot wires",
      "NEC 300.13(B) prohibits depending on a device (receptacle/luminaire) for continuity of the grounded (neutral) conductor in an MWBC — removing a receptacle would open the neutral and blast 240V across 120V equipment on the other leg!",
      "Receptacles do not have two neutral screws"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 300.13(B), the continuity of a grounded (neutral) conductor in a multiwire branch circuit shall NOT depend on device connections (receptacles, lampholders). If someone unscrews a receptacle to replace it, an un-pigtailed MWBC neutral opens and puts two 120V legs in series across 240V — frying every computer and TV downstream!",
    "examTrap": "Note that 300.13(B) applies specifically to MULTIWIRE branch circuits (shared neutral) — though pigtailing all commercial receptacles is great workmanship anyway!",
    "walkthrough": [
      "Open NEC 2023 300.13(B) — Device Removal (Multiwire Branch Circuits).",
      "Rule: Continuity of the grounded conductor shall NOT depend on device connections.",
      "Physics: An open shared neutral puts unbalanced 120V loads in series across 240V/208V, spiking voltage up to ~200V on the lightly loaded leg.",
      "Field rule: Always wire-nut/Wago the neutrals together with a single white pigtail to the receptacle on every MWBC."
    ]
  },
  {
    "id": "rand-033",
    "topic": "Branch Circuits",
    "section": "210.11(C)(2) & (C)(4)",
    "citation": "NEC 2023 · 210.11(C)(2) & (C)(4)",
    "prompt": "On a new single-family home in Florida, what are the mandatory dedicated 20A branch circuits required for (1) the laundry area and (2) the attached garage receptacles?",
    "options": [
      "Both can share a single 15A general lighting circuit",
      "Only the laundry needs a 20A circuit; garage outlets can be on a 15A circuit",
      "Both require 30A circuits",
      "At least ONE dedicated 20A branch circuit for laundry receptacle outlet(s) (210.11(C)(2)) AND at least ONE dedicated 20A branch circuit for garage receptacle outlets (210.11(C)(4), with no other outlets except readily accessible outdoor receptacles)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 210.11(C) mandates FOUR residential 20A circuit groups: (1) ≥2 Small-Appliance circuits, (2) ≥1 Laundry circuit (no other outlets), (3) ≥1 Bathroom receptacle circuit, and (4) ≥1 Garage receptacle circuit (no other outlets except readily accessible outdoor receptacles — no garage ceiling lights on the garage receptacle circuit!).",
    "examTrap": "Putting the garage overhead LED lights or garage door opener ceiling outlet on the 20A garage receptacle circuit violates 210.11(C)(4)! Keep garage lighting on a separate general lighting circuit.",
    "walkthrough": [
      "210.11(C)(2) Laundry: Minimum one 20A circuit, no other outlets.",
      "210.11(C)(4) Garage: Minimum one 20A circuit for garage receptacle outlets (210.52(G)(1)); no other outlets except readily accessible outdoor receptacles.",
      "Garage ceiling lights must be fed from a separate circuit.",
      "Field rule: Put laundry on a 20A Dual-Function (AFCI+GFCI) breaker, and garage receptacles on a 20A GFCI circuit."
    ]
  },
  {
    "id": "rand-034",
    "topic": "Branch Circuits",
    "section": "Table 210.21(B)(3) & 210.21(B)(1)",
    "citation": "NEC 2023 · 210.21(B)(1) & Table 210.21(B)(3)",
    "prompt": "On a 20A branch circuit wired with #12 AWG copper, can you install (A) multiple standard 15A duplex receptacles, and (B) a SINGLE (simplex) 15A receptacle as the ONLY outlet on that 20A circuit?",
    "options": [
      "(A) YES — 15A duplex receptacles ARE permitted on a 20A circuit with two or more receptacles (Table 210.21(B)(3)); (B) NO — a SINGLE receptacle on an individual 20A branch circuit MUST be rated at least 20A (210.21(B)(1))!",
      "(A) NO and (B) NO — only 20A receptacles can go on a 20A circuit",
      "(A) YES and (B) YES",
      "(A) NO and (B) YES"
    ],
    "correctIndex": 0,
    "takeaway": "This is a classic NEC nuance: A duplex receptacle counts as TWO receptacles, so Table 210.21(B)(3) permits 15A duplex receptacles on a 20A branch circuit! HOWEVER, under 210.21(B)(1), a SINGLE (simplex) receptacle installed on an individual branch circuit MUST have a rating NOT LESS THAN the branch circuit (so a 20A dedicated simplex outlet MUST be a 20A T-slot receptacle!).",
    "examTrap": "Installing a single 15A simplex receptacle behind a dedicated 20A microwave or freezer fails 210.21(B)(1)! Either use a 20A simplex receptacle OR a standard 15A/20A duplex receptacle.",
    "walkthrough": [
      "Check Table 210.21(B)(3): A 20A branch circuit supplying 2 or more receptacles (including a single duplex!) allows 15A or 20A receptacles.",
      "Check 210.21(B)(1): A SINGLE receptacle on an individual branch circuit must have a rating ≥ branch-circuit rating (20A).",
      "Why? A single 15A outlet on a 20A circuit could be overloaded by a single 18A load without tripping the 20A breaker.",
      "Field rule: On commercial TIs, Sharma spec uses 20A commercial-grade receptacles everywhere on 20A circuits."
    ]
  },
  {
    "id": "rand-035",
    "topic": "Branch Circuits",
    "section": "210.23(B)(2)",
    "citation": "NEC 2023 · 210.23(B)(2)",
    "prompt": "On a 20A residential branch circuit that supplies BOTH general wall receptacles/lighting AND a fastened-in-place appliance (like a built-in bathroom exhaust/heater fan), what is the MAXIMUM ampere rating permitted for that fastened-in-place utilization equipment?",
    "options": [
      "16A (80% of 20A)",
      "20A (100% of 20A)",
      "10A (50% of the 20A branch-circuit rating)",
      "15A (75% of 20A)"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 210.23(B)(2), the total rating of utilization equipment FASTENED IN PLACE (other than luminaires) shall NOT exceed 50% of the branch-circuit ampere rating (50% × 20A = 10A) where lighting units, cord-and-plug equipment not fastened in place, or both are also supplied!",
    "examTrap": "A 1,500W (12.5A) built-in bathroom ceiling heater exceeds 10A (50% of 20A), so it CANNOT share a circuit with the bathroom lights or receptacles — it MUST have its own dedicated 20A branch circuit!",
    "walkthrough": [
      "Open NEC 2023 210.23(B)(2) — Utilization Equipment Fastened in Place (15A & 20A Circuits).",
      "Threshold when shared with lighting or receptacles: 50% of branch-circuit rating.",
      "Calculate for a 20A circuit: 20A × 0.50 = 10A maximum.",
      "Field rule: Always pull a dedicated 20A homerun for any bathroom exhaust fan with a built-in electric heater!"
    ]
  },
  {
    "id": "rand-036",
    "topic": "Branch Circuits",
    "section": "210.23(B)(1)",
    "citation": "NEC 2023 · 210.23(B)(1)",
    "prompt": "What is the MAXIMUM ampere rating permitted for a single CORD-AND-PLUG-CONNECTED appliance (not fastened in place) plugged into a 20A multi-outlet branch circuit under NEC 2023 Section 210.23(B)(1)?",
    "options": [
      "10A (50%)",
      "12A (60%)",
      "20A (100%)",
      "16A (80% of the 20A branch-circuit rating)"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 210.23(B)(1), any single cord-and-plug-connected utilization equipment NOT fastened in place shall not exceed 80% of the branch-circuit ampere rating: 12A max on a 15A circuit, and 16A max on a 20A circuit!",
    "examTrap": "Memorize both 210.23(B) numbers: Cord-and-plug portable = 80% (12A on 15A / 16A on 20A); Fastened-in-place sharing with lights/outlets = 50% (7.5A on 15A / 10A on 20A)!",
    "walkthrough": [
      "Open NEC 2023 210.23(B)(1) — Cord-and-Plug-Connected Equipment Not Fastened in Place.",
      "Maximum rating: 80% of the branch-circuit ampere rating.",
      "Calculate: 20A × 0.80 = 16A.",
      "Check 15A circuit for comparison: 15A × 0.80 = 12A (that's why portable space heaters max out at 1,500W / 12.5A!)."
    ]
  },
  {
    "id": "rand-037",
    "topic": "Branch Circuits",
    "section": "210.52(H)",
    "citation": "NEC 2023 · 210.52(H)",
    "prompt": "In a residential dwelling unit, what is the minimum hallway length that triggers the requirement for at least one 120V receptacle outlet under NEC 2023 Section 210.52(H)?",
    "options": [
      "10 feet or more (measured along the centerline of the hallway without passing through a doorway)",
      "6 feet or more",
      "12 feet or more",
      "Every hallway regardless of length"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 210.52(H) requires at least one receptacle outlet in any dwelling hallway that is 10 feet or more in length, measured along the centerline of the hallway without passing through a doorway.",
    "examTrap": "Hallways do NOT follow the 6-ft / 12-ft bedroom wall-spacing rule — a 25-foot-long hallway only requires ONE receptacle by NEC minimum (though putting two is nice for vacuums).",
    "walkthrough": [
      "Open NEC 2023 210.52(H) — Hallways.",
      "Trigger length: 10 feet or more.",
      "Measurement method: Along the centerline of the hallway without passing through a doorway.",
      "Field rule: Remember hallways require AFCI protection under 210.12(B)."
    ]
  },
  {
    "id": "rand-038",
    "topic": "Branch Circuits",
    "section": "210.62",
    "citation": "NEC 2023 · 210.62",
    "prompt": "On a retail storefront tenant improvement with 32 linear feet of glass show window, how many 125V, 15A or 20A receptacles are required above the show window under NEC 2023 Section 210.62, and what is their maximum distance above the window?",
    "options": [
      "1 receptacle total, within 36 inches of the window",
      "2 receptacles, within 24 inches of the window",
      "At least 3 receptacles (one per 12 linear feet or major fraction thereof: 32 ÷ 12 = 2.67 → 3), installed directly above the show window within 18 inches of the top of the show window",
      "Show windows do not require receptacles"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 210.62 mandates at least one 125V, 15A or 20A receptacle within 18 inches of the top of a commercial show window for each 12 linear feet (or major fraction thereof — more than 6 ft) of show window area. For 32 ft: 32 ÷ 12 = 2.67 (two 12-ft sections + an 8-ft major fraction) → 3 receptacles minimum!",
    "examTrap": "Watch the wording 'major fraction thereof': for 12-ft segments, anything over 6 ft (like 8 ft on a 32-ft window) adds another required receptacle!",
    "walkthrough": [
      "Open NEC 2023 Section 210.62 — Show Windows.",
      "Spacing: At least one 125V 15A/20A receptacle per 12 linear feet (or major fraction thereof).",
      "Mounting location: Directly above the show window within 18 inches of the top.",
      "Load calc tie-in (220.43(A)): Show window lighting is calculated at 200 VA per linear foot!"
    ]
  },
  {
    "id": "rand-039",
    "topic": "Branch Circuits",
    "section": "210.52(F)",
    "citation": "NEC 2023 · 210.52(F)",
    "prompt": "In a new single-family home, what is the minimum receptacle requirement for the designated laundry area under NEC 2023 Section 210.52(F)?",
    "options": [
      "Two 20A duplex receptacles minimum",
      "No receptacle is required if it's a stackable closet",
      "Only a 240V dryer outlet is required",
      "At least ONE 125V, 20A receptacle outlet installed for the laundry (on a dedicated 20A circuit per 210.11(C)(2), protected by BOTH GFCI and AFCI!)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 210.52(F) requires at least one 125V receptacle in the laundry area, supplied by a dedicated 20A branch circuit (210.11(C)(2)) with NO other outlets, protected by BOTH GFCI (210.8(A)(10)) and AFCI (210.12(B)) — i.e., a 20A Dual-Function breaker!",
    "examTrap": "A 240V electric dryer also requires GFCI under NEC 2023 210.8(D) (2-pole 30A GFCI breaker) AND a 4-wire NEMA 14-30R receptacle (250.140)!",
    "walkthrough": [
      "210.52(F): Minimum one receptacle in the laundry area.",
      "210.11(C)(2): Dedicated 20A branch circuit, no other outlets.",
      "210.8(A)(10) + 210.12(B): Requires BOTH GFCI and AFCI → 20A Dual-Function breaker.",
      "Field rule: Remember the laundry room ceiling light goes on a general lighting circuit, NOT on the laundry receptacle circuit!"
    ]
  },
  {
    "id": "rand-040",
    "topic": "Branch Circuits",
    "section": "210.52(A)(2)",
    "citation": "NEC 2023 · 210.52(A)(2)",
    "prompt": "In a residential living room, what is the minimum width of an isolated wall space (such as a short wall section between two doorways or between a sliding glass door and a corner) that requires its own 120V receptacle?",
    "options": [
      "2 feet (24 inches) or wider",
      "12 inches or wider",
      "4 feet or wider",
      "6 feet or wider"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 210.52(A)(2)(1), any wall space 2 feet (24 inches) or more in width (including space measured around corners) and unbroken along the floor line by doorways, fireplaces, or fixed openings requires a receptacle! (Kitchen countertops are 12 inches per 210.52(C)(1).)",
    "examTrap": "Do NOT confuse wall space (2 feet / 24 inches) with kitchen countertop wall space (12 inches)! And remember: FIXED glass panels in a sliding glass door count as WALL SPACE (210.52(A)(2)(2)) — only the sliding door opening itself breaks the wall line!",
    "walkthrough": [
      "Open NEC 2023 210.52(A)(2) — Wall Space.",
      "Item (1): Any space 2 feet (24 inches) or more in width.",
      "Item (2): Space occupied by fixed panels in walls (including fixed glass panels of sliding glass doors) counts as wall space!",
      "Field rule: Install a flush floor box within 18 inches of a long fixed-glass window wall (210.52(A)(3)) to satisfy the 6-ft rule cleanly."
    ]
  },
  {
    "id": "rand-041",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.43(A)",
    "citation": "NEC 2023 · 220.43(A)",
    "prompt": "CALCULATION: A retail store has 24 linear feet of glass show window. Under NEC 2023 Section 220.43(A), what is the minimum show-window lighting load to include in the feeder calculation (before any continuous-load multiplier)?",
    "options": [
      "4,800 VA (200 VA per linear foot × 24 ft)",
      "2,400 VA (100 VA per linear foot)",
      "3,600 VA (150 VA per linear foot)",
      "1,200 VA flat allowance"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 220.43(A), show-window lighting for feeders and services is calculated at NOT LESS THAN 200 VA per linear foot of show window, measured horizontally along its base: 24 ft × 200 VA/ft = 4,800 VA.",
    "examTrap": "Do NOT confuse show-window lighting (200 VA per linear foot, 220.43(A)) with track lighting (150 VA per 2 feet, 220.43(B)) or exterior signs (1,200 VA per circuit, 220.14(F))!",
    "walkthrough": [
      "Open NEC 2023 220.43(A) — Show Windows.",
      "Unit load: 200 VA per linear foot measured horizontally along its base.",
      "Calculate: 24 ft × 200 VA/ft = 4,800 VA.",
      "Note: For branch-circuit/feeder sizing where show-window lighting runs 3+ hours continuously, apply 125% (4,800 × 1.25 = 6,000 VA)."
    ]
  },
  {
    "id": "rand-042",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.43(B)",
    "citation": "NEC 2023 · 220.43(B)",
    "prompt": "CALCULATION: A commercial gallery installs 30 linear feet of standard commercial track lighting (with no current limiter). Under NEC 2023 Section 220.43(B), what is the minimum feeder load calculated for this track lighting (before any 125% continuous multiplier)?",
    "options": [
      "4,500 VA (150 VA per 1 foot)",
      "6,000 VA (200 VA per 1 foot)",
      "2,250 VA (150 VA for every 2 feet of lighting track: (30 ÷ 2) × 150 VA = 2,250 VA)",
      "1,500 VA flat allowance"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 220.43(B) calculates non-dwelling track lighting at 150 VA for every 2 feet (or fraction thereof) of lighting track: (30 ÷ 2) = 15 segments × 150 VA = 2,250 VA. (Note: This 150 VA/2 ft rule does NOT apply to dwelling units or hotel guest rooms!)",
    "examTrap": "Multiplying by 150 VA per 1 foot (4,500 VA) doubles the answer — the code unit is 150 VA per TWO feet!",
    "walkthrough": [
      "Open NEC 2023 220.43(B) — Track Lighting.",
      "Unit load: 150 VA for every 2 feet (or fraction thereof) of track.",
      "Calculate segments: 30 ft ÷ 2 ft = 15 segments.",
      "Multiply: 15 × 150 VA = 2,250 VA."
    ]
  },
  {
    "id": "rand-043",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "Table 220.55",
    "citation": "NEC 2023 · Table 220.55 Column C",
    "prompt": "CALCULATION: A small triplex apartment building has THREE 12 kW household electric ranges fed from a single-phase service. Using Table 220.55 Column C, what is the combined demand load for all three ranges?",
    "options": [
      "36 kW (100%)",
      "24 kW (8 kW × 3)",
      "17 kW",
      "14 kW (14,000 VA — directly from Table 220.55, Column C, Row 3)"
    ],
    "correctIndex": 3,
    "takeaway": "Table 220.55 Column C gives massive diversity for multiple dwelling ranges: 1 range = 8 kW, 2 ranges = 11 kW, 3 ranges = 14 kW, 4 ranges = 17 kW, 5 ranges = 20 kW! Because 3 families rarely run all burners and ovens at 100% simultaneously, 3 × 12 kW = 36 kW drops to just 14 kW!",
    "examTrap": "Do NOT multiply '1 range = 8 kW' by 3 (giving 24 kW)! Always read the exact number-of-appliances row straight out of Column C.",
    "walkthrough": [
      "Open NEC 2023 Table 220.55 — Demand Factors and Loads for Household Electric Ranges.",
      "Verify range rating: 12 kW (does not exceed 12 kW, so use Column C directly without Note 1).",
      "Locate Row '3' in Number of Appliances column.",
      "Read across to Column C: 14 kW (14,000 VA)."
    ]
  },
  {
    "id": "rand-044",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "Table 220.55 Note 4",
    "citation": "NEC 2023 · Table 220.55 Note 4",
    "prompt": "A residential kitchen has a 6 kW counter-mounted cooktop and a 5 kW wall-mounted oven supplied by a SINGLE branch circuit (tap rule 210.19(C) Ex. 1). Under Table 220.55 Note 4, how do you calculate their combined load?",
    "options": [
      "Add their nameplate ratings together (6 kW + 5 kW = 11 kW) and treat them as ONE 11 kW range in Table 220.55 Column C = 8 kW (8,000 VA)!",
      "Calculate each separately at 100% = 11,000 VA",
      "Use 65% of 11 kW = 7.15 kW",
      "A cooktop and wall oven can never share one branch circuit"
    ],
    "correctIndex": 0,
    "takeaway": "Table 220.55 Note 4 explicitly permits adding the nameplate ratings of ONE cooktop and up to TWO wall-mounted ovens supplied by a single branch circuit and treating the sum as a SINGLE range in Table 220.55! Here: 6 + 5 = 11 kW (≤12 kW) → Column C for 1 range = 8 kW (8,000 VA)!",
    "examTrap": "Note 4 ONLY allows combining them into '1 range' when they are in the SAME room on a SINGLE branch circuit — if on separate circuits, apply Column B (80% for 1 unit, 65% for 2 units)!",
    "walkthrough": [
      "Open NEC 2023 Table 220.55, Note 4 — Branch-Circuit Load.",
      "Sum nameplate ratings of 1 cooktop + 1 wall oven: 6 kW + 5 kW = 11 kW.",
      "Treat the 11 kW sum as ONE range in Table 220.55 Column C.",
      "Column C demand for 1 range ≤ 12 kW = 8 kW (8,000 VA) → 8,000 ÷ 240V = 33.3A (fits on a 40A circuit!)."
    ]
  },
  {
    "id": "rand-045",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.57",
    "citation": "NEC 2023 · 220.57 (NEW in 2023)",
    "prompt": "NEW IN NEC 2023: A homeowner installs a 32A, 240V Level 2 EV charger (nameplate = 7,680 VA) — and their neighbor installs a 24A, 240V EV charger (nameplate = 5,760 VA). Under NEC 2023 Section 220.57, what minimum load must be used for the 5,760 VA EV charger in a Standard Method service calculation?",
    "options": [
      "5,760 VA (nameplate only)",
      "4,320 VA (75% demand)",
      "7,200 VA (Section 220.57 requires the LARGER of 7,200 VA or the EVSE nameplate rating!)",
      "9,600 VA"
    ],
    "correctIndex": 2,
    "takeaway": "Brand new in NEC 2023, Section 220.57 sets the service/feeder calculation load for Electric Vehicle Supply Equipment (EVSE) at the LARGER of 7,200 watts (VA) OR the nameplate rating of the equipment — just like the 5,000 VA minimum rule for electric dryers!",
    "examTrap": "If the EVSE nameplate is 5,760 VA (24A), you MUST use 7,200 VA; if the nameplate is 11,520 VA (48A), you use 11,520 VA!",
    "walkthrough": [
      "Open NEC 2023 Section 220.57 — Electric Vehicle Supply Equipment (EVSE) Load.",
      "Read the rule: Calculated at either 7,200 watts (VA) OR the nameplate rating, whichever is LARGER.",
      "Compare 7,200 VA vs. 5,760 VA nameplate.",
      "Use the larger value: 7,200 VA."
    ]
  },
  {
    "id": "rand-046",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "Table 220.84",
    "citation": "NEC 2023 · 220.84 & Table 220.84",
    "prompt": "CALCULATION: Using the Multifamily Dwelling Optional Calculation (220.84), an 8-unit apartment building has a total connected load (lighting, SABC, appliances, ranges, dryers, and A/C) of 200,000 VA across all 8 units. Using Table 220.84 (8 units = 43% demand factor), what is the net service demand load?",
    "options": [
      "200,000 VA",
      "100,000 VA (50%)",
      "70,000 VA (35%)",
      "86,000 VA (200,000 VA × 43% = 86,000 VA)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 220.84 lets qualifying multifamily buildings (≥3 units, each with electric cooking AND space heating/A/C, no unit fed by >1 feeder) apply a single Table 220.84 demand factor to ALL connected loads combined! For 8 units, Table 220.84 = 43%: 200,000 VA × 0.43 = 86,000 VA!",
    "examTrap": "Remember: 220.84 applies ONLY to the dwelling units — house loads (corridor lighting, elevators, parking-lot lights, laundry room) must be calculated separately under Part III and added!",
    "walkthrough": [
      "Verify 220.84 eligibility: 8 units (≥3), 1 feeder per unit, electric cooking + HVAC.",
      "Look up 8 units in Table 220.84: 43% demand factor.",
      "Multiply total connected load by 43%: 200,000 VA × 0.43 = 86,000 VA.",
      "Remember to add any common-area 'house' loads separately."
    ]
  },
  {
    "id": "rand-047",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.87",
    "citation": "NEC 2023 · 220.87",
    "prompt": "CALCULATION: On a commercial TI remodel in an existing strip mall, you pull 30 days of 15-minute peak utility demand data from FPL showing an existing maximum demand of 120A on a 200A service. Under NEC 2023 Section 220.87, what existing load value must you use before adding the new tenant load?",
    "options": [
      "150A (120A peak demand × 125% = 150A, leaving 50A of spare capacity for new loads)",
      "120A (100% of peak demand)",
      "96A (80% of peak demand)",
      "180A (150% of peak demand)"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 220.87 is a commercial estimator's best friend! You can use actual 1-year (or 30-day) 15-minute utility/recorder peak demand data, multiply that peak demand by 125% (120A × 1.25 = 150A), and add the new load — proving an existing 200A service has 50A of legal spare capacity without a $25,000 service upgrade!",
    "examTrap": "Forgetting the 125% multiplier on the 30-day peak reading fails 220.87! Also verify the 30-day recording captured peak seasonal HVAC load (cooling in Florida summer!).",
    "walkthrough": [
      "Open NEC 2023 Section 220.87 — Determining Existing Loads.",
      "Take maximum 15-minute demand over 1 year (or 30-day recording capturing peak HVAC): 120A.",
      "Multiply by 125%: 120A × 1.25 = 150A.",
      "Available capacity on 200A service = 200A - 150A = 50A for new loads."
    ]
  },
  {
    "id": "rand-048",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.61(B)(1)",
    "citation": "NEC 2023 · 220.61(B)(1)",
    "prompt": "When calculating the NEUTRAL (grounded) conductor load for a single-phase dwelling service under NEC 2023 Section 220.61(B)(1), what demand factor may be applied to the calculated demand load of household electric ranges, wall ovens, and electric clothes dryers?",
    "options": [
      "100% (no reduction permitted)",
      "50%",
      "70% of the range/oven/dryer ungrounded demand load (plus 70% of any neutral load exceeding 200A under 220.61(B)(2))",
      "40%"
    ],
    "correctIndex": 2,
    "takeaway": "Electric ranges and dryers run their heating elements at 240V (line-to-line, zero neutral current!) and only use the 120V neutral for clocks, drum motors, and oven lights. So NEC 220.61(B)(1) allows taking the neutral load for household ranges, cooktops, wall ovens, and dryers at 70%!",
    "examTrap": "Remember 220.61(C): You can NEVER apply the 70% neutral reduction over 200A to nonlinear/harmonic loads (like commercial LED lighting or server rooms) — and pure 240V loads with NO neutral (like water heaters and A/C compressors) contribute ZERO amps to the neutral!",
    "walkthrough": [
      "Open NEC 2023 220.61(B)(1) — Permitted Reductions (Feeder or Service Neutral Load).",
      "For household electric ranges, wall ovens, cooktops, and dryers: 70% of the ungrounded demand load.",
      "Example: An 8,000 VA range demand contributes only 8,000 × 0.70 = 5,600 VA to the neutral.",
      "Pure 240V loads (water heater, A/C, heat strips) contribute 0 VA to the neutral."
    ]
  },
  {
    "id": "rand-049",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "Table 220.12",
    "citation": "NEC 2023 · Table 220.12",
    "prompt": "CALCULATION: Under NEC 2023 Table 220.12, what is the minimum calculated general lighting load for a 4,000 sq ft commercial Retail Store (Mercantile)? (Table 220.12 Retail = 1.9 VA/sq ft, 125% continuous already included)",
    "options": [
      "12,000 VA (3.0 VA/sq ft)",
      "9,500 VA (1.9 VA/sq ft × 125%)",
      "5,200 VA (1.3 VA/sq ft)",
      "7,600 VA (4,000 sq ft × 1.9 VA/sq ft = 7,600 VA)"
    ],
    "correctIndex": 3,
    "takeaway": "In NEC 2023 Table 220.12, Retail (Mercantile) is 1.9 VA/sq ft — and Footnote 'a' confirms the 125% continuous-load multiplier is ALREADY included! So 4,000 × 1.9 = 7,600 VA.",
    "examTrap": "Do NOT use the pre-2020 3.0 VA/sq ft number (12,000 VA) and do NOT multiply 7,600 VA by an extra 1.25!",
    "walkthrough": [
      "Open NEC 2023 Table 220.12.",
      "Look up 'Retail': 1.9 VA/sq ft (125% continuous already included per Note a).",
      "Multiply: 4,000 sq ft × 1.9 VA/sq ft = 7,600 VA.",
      "Compare against Office (1.3 VA/sq ft), Warehouse (0.45 VA/sq ft), and Hospitals (1.6 VA/sq ft) in NEC 2023!"
    ]
  },
  {
    "id": "rand-050",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.14(K) / 210.19",
    "citation": "NEC 2023 · 220.14(I) & 210.20(A)",
    "prompt": "CALCULATION: How many 180 VA general-use commercial duplex receptacles can be placed on a SINGLE 20A, 120V commercial branch circuit (assuming noncontinuous general-use receptacles)?",
    "options": [
      "13 receptacles maximum (20A × 120V = 2,400 VA ÷ 180 VA = 13.33 → 13 duplex receptacles)",
      "10 receptacles maximum",
      "16 receptacles maximum",
      "Unlimited — there is no limit on commercial circuits"
    ],
    "correctIndex": 0,
    "takeaway": "A 20A, 120V circuit has 20A × 120V = 2,400 VA capacity. Under NEC 220.14(I), each commercial general-use receptacle yoke is 180 VA: 2,400 ÷ 180 = 13.33 → 13 receptacles MAX on a 20A commercial circuit (and 1,800 ÷ 180 = 10 max on a 15A commercial circuit)! (Note: In DWELLING units, there is NO 180 VA receptacle limit because receptacles are included in the 3 VA/sq ft!)",
    "examTrap": "Always remember the split: Commercial = max 13 duplexes on 20A (10 on 15A) at 180 VA each; Residential = NO NEC count limit per circuit!",
    "walkthrough": [
      "Calculate 20A, 120V branch-circuit capacity: 20A × 120V = 2,400 VA.",
      "Divide by 180 VA per commercial receptacle yoke (220.14(I)): 2,400 ÷ 180 = 13.33.",
      "Round DOWN (cannot exceed 2,400 VA): 13 duplex receptacles max.",
      "Field rule: On commercial TIs, Sharma field practice caps office circuits at 6–8 duplexes so plug-in heaters/printers never nuisance-trip."
    ]
  },
  {
    "id": "rand-051",
    "topic": "Services & Working Space",
    "section": "240.24(D), (E) & (F)",
    "citation": "NEC 2023 · 240.24(D), (E) & (F)",
    "prompt": "Which of the following locations is STRICTLY PROHIBITED for installing a residential panelboard / overcurrent protective devices under NEC 2023 Section 240.24?",
    "options": [
      "Inside an attached garage",
      "Inside a dedicated hallway alcove with 30\" × 36\" clear working space",
      "In the vicinity of easily ignitable material (such as a clothes closet), inside a dwelling bathroom, OR over the steps of a stairway!",
      "In a residential laundry room outside the 3-foot sink zone"
    ],
    "correctIndex": 2,
    "takeaway": "Memorize the THREE big NEC 240.24 'NEVER PUT A PANEL HERE' zones: (1) 240.24(D) clothes closets / easily ignitable materials, (2) 240.24(E) dwelling/dorm/hotel bathrooms, and (3) 240.24(F) over the steps of a stairway!",
    "examTrap": "A hallway linen closet full of towels/sheets counts as 'easily ignitable material' (240.24(D)) too! Always place residential panels in the garage, utility room, or open hallway wall with clean 30\"×36\" working space.",
    "walkthrough": [
      "240.24(D): Not in vicinity of easily ignitable material, such as in clothes closets.",
      "240.24(E): Not located in bathrooms of dwelling units, dormitories, or hotel/motel guest rooms.",
      "240.24(F): Not located over steps of a stairway.",
      "Field rule: Catching a builder's 'hide the panel in the master closet' plan note before rough-in saves a $2,000 relocation later!"
    ]
  },
  {
    "id": "rand-052",
    "topic": "Services & Working Space",
    "section": "240.24(A) & 404.8(A)",
    "citation": "NEC 2023 · 240.24(A) & 404.8(A)",
    "prompt": "What is the MAXIMUM height above the floor or working platform permitted for the center of the grip of the highest circuit breaker or disconnect switch handle when in its highest position?",
    "options": [
      "6 feet 0 inches (72 inches)",
      "7 feet 0 inches (84 inches)",
      "5 feet 6 inches (66 inches)",
      "6 feet 7 inches (79 inches / 2.0 meters)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 240.24(A) and 404.8(A) set the universal maximum handle height at 6 feet 7 inches (79 inches / 2.0 m) above the floor or working platform to the center of the grip of the operating handle in its highest position!",
    "examTrap": "Mount 42-circuit commercial panels carefully! A 42-space Siemens P1/P2 panel is ~44–50 inches tall — if you hang the bottom at 40 inches, the top breaker will hit 82 inches and FAIL 240.24(A)!",
    "walkthrough": [
      "Open NEC 2023 240.24(A) and 404.8(A).",
      "Maximum height to center of grip of highest operating handle: 6 ft 7 in (2.0 m).",
      "Check ADA if in a public/accessible space (48\" max reach when required by building code, though NEC max is 6'7\").",
      "Field rule: Lay out every commercial panelboard from the TOP DOWN (top of tub at 72\" AFF) so the highest breaker is always safely below 6'7\"!"
    ]
  },
  {
    "id": "rand-053",
    "topic": "Services & Working Space",
    "section": "110.26(D)",
    "citation": "NEC 2023 · 110.26(D)",
    "prompt": "What lighting rule applies to the working space around indoor commercial service equipment, switchboards, panelboards, and motor control centers under NEC 2023 Section 110.26(D)?",
    "options": [
      "Illumination MUST be provided for all working spaces, and it shall NOT be controlled by automatic means ONLY (e.g., a wall switch override is required so a motion sensor never turns off the lights while an electrician is working inside a live panel!)",
      "No lighting is required if electricians carry headlamps",
      "Automatic-only occupancy sensors are required to save energy",
      "Only 480V electrical rooms require lighting"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 110.26(D) requires permanent illumination in every indoor electrical room/working space — AND strictly prohibits controlling that lighting by AUTOMATIC MEANS ONLY! Imagine working inside a live 480V panel when a motion sensor times out and plunges the room into pitch darkness!",
    "examTrap": "Florida Energy Code requires occupancy sensors in many rooms, EXCEPT electrical/mechanical rooms where safety dictates a manual toggle switch (or manual-override vacancy switch) per 110.26(D)!",
    "walkthrough": [
      "Open NEC 2023 110.26(D) — Illumination.",
      "Requirement 1: Illumination shall be provided for all working spaces about service equipment, switchboards, switchgear, panelboards, or MCCs installed indoors.",
      "Requirement 2: Shall NOT be controlled by automatic means only.",
      "Field rule: Put a dedicated manual wall switch AND an emergency battery-backup LED wrap light in every commercial electrical room."
    ]
  },
  {
    "id": "rand-054",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.21(B)(5)",
    "citation": "NEC 2023 · 240.21(B)(5)",
    "prompt": "What is the MAXIMUM permitted length of an OUTSIDE feeder tap (located outdoors for its entire length, except at the point of termination) under NEC 2023 Section 240.21(B)(5)?",
    "options": [
      "10 feet",
      "25 feet",
      "UNLIMITED length — provided the conductors are suitably protected from physical damage, terminate in a single circuit breaker or set of fuses limiting load to conductor ampacity, and the disconnect is readily accessible outside or nearest point of entrance!",
      "100 feet"
    ],
    "correctIndex": 2,
    "takeaway": "Memorize the Feeder Tap Lengths in 240.21(B): (1) 10-ft tap, (2) 25-ft tap, (3) 25-ft transformer tap, (4) 100-ft high-bay manufacturing tap (>35 ft ceiling), and (5) OUTSIDE taps of UNLIMITED length!",
    "examTrap": "Outside taps of unlimited length still require termination in a SINGLE OCPD (not an MLO panel!) with conductor ampacity ≥ OCPD rating (no 240.4(B) next-size-up!).",
    "walkthrough": [
      "Open NEC 2023 240.21(B)(5) — Outside Taps of Unlimited Length.",
      "Conditions: Outdoors except at point of termination, protected from physical damage, terminates in a single OCPD.",
      "Disconnect location: Outdoors or inside nearest the point of entrance.",
      "Field rule: Commonly used when tapping an outdoor commercial feeder gutter to feed a detached building or outdoor equipment rack."
    ]
  },
  {
    "id": "rand-055",
    "topic": "Services & Working Space",
    "section": "230.26 & 230.28",
    "citation": "NEC 2023 · 230.26 & 230.28",
    "prompt": "On an overhead residential service mast (riser) penetrating a Florida roof, what is the minimum height of the point of attachment above finished grade, and can the cable TV / fiber company clamp their drop wire to your electrical service mast?",
    "options": [
      "Minimum 8 feet; yes, cable TV can clamp to the mast",
      "Minimum 12 feet; yes, if below the weatherhead",
      "Minimum 10 feet; yes, if using plastic zip ties",
      "Minimum 10 feet above finished grade (230.26), and NO — NEC 230.28(B) strictly prohibits attaching ANY non-power cables (cable TV, phone, fiber) to an electrical service mast!"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 230.26 sets the minimum point of attachment at 10 feet above finished grade (and high enough to maintain 230.24 clearances), and NEC 230.28(B) mandates that ONLY power service-drop or overhead service conductors shall be attached to a service mast!",
    "examTrap": "Cable/internet installers love clamping onto 2-inch rigid service masts — during hurricanes, that extra wind load snaps the mast right off the roof!",
    "walkthrough": [
      "Open NEC 2023 230.26: Point of attachment ≥ 10 feet above finished grade.",
      "Open NEC 2023 230.28(A): Service mast must have adequate strength (typically ≥ 2\" RMC in Florida utilities like FPL/Duke).",
      "Open NEC 2023 230.28(B): ONLY power service-drop conductors permitted to attach to a service mast.",
      "Field rule: Use 2\" Rigid Metal Conduit (RMC) — NEVER EMT — for through-the-roof Florida service masts."
    ]
  },
  {
    "id": "rand-056",
    "topic": "Services & Working Space",
    "section": "230.70(A)(1)",
    "citation": "NEC 2023 · 230.70(A)(1)",
    "prompt": "Where must a building's main service disconnecting means be installed relative to the point where the service conductors enter the building?",
    "options": [
      "At a readily accessible location EITHER outside the building OR inside NEAREST the point of entrance of the service conductors (remember: unprotected service conductors inside a building are a major fire hazard!)",
      "Anywhere inside the building up to 50 feet from the meter",
      "Always in the center of the building to minimize voltage drop",
      "Inside the attic above the garage"
    ],
    "correctIndex": 0,
    "takeaway": "Because service-entrance conductors have NO upstream overcurrent protection (only the utility transformer fuse!), NEC 230.70(A)(1) requires the service disconnect to be outside OR inside NEAREST the point of entrance (many Florida AHJs enforce a strict 5-ft to 10-ft max unfused run inside!).",
    "examTrap": "Want to put the main panel 40 feet inside the house? Put a 200A main-breaker meter-main OUTSIDE (which also satisfies 230.85 emergency disconnect!) and run a protected 4-wire FEEDER inside — unlimited length!",
    "walkthrough": [
      "Open NEC 2023 230.70(A)(1) — Readily Accessible Location.",
      "Rule: Outside the building OR inside nearest the point of entrance of service conductors.",
      "Safety physics: Unfused service conductors inside walls can burn a house down before the utility pole fuse blows.",
      "Field rule: On Florida homes, installing an exterior meter-main combo solves BOTH 230.70(A)(1) AND 230.85 emergency disconnect in one clean box!"
    ]
  },
  {
    "id": "rand-057",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.15(B)(1)",
    "citation": "NEC 2023 · 240.15(B)(1)",
    "prompt": "Can you use TWO individual 1-pole 20A circuit breakers joined by a listed handle tie to feed a 240V single-phase, 2-wire water heater (a line-to-line load with no neutral)?",
    "options": [
      "No — 240V loads can NEVER use handle-tied 1-pole breakers",
      "Yes — any two 1-pole breakers with a nail through the handles",
      "Yes — ONLY if the 1-pole breakers are rated 120/240V (NOT slash-rated 120V-only) AND the circuit is on a grounded 120/240V system (240.15(B)(2)); however, a factory 2-pole common-trip breaker is always best practice and required on ungrounded/3-phase systems!",
      "Only on 15A circuits"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 240.15(B)(2), two 1-pole breakers rated 120/240V with a listed handle tie are technically permitted ONLY on solidly grounded 120/240V systems for line-to-line loads (never 120V-only breakers, never 480V, never homemade ties!). In field practice, always install a true 2-pole common-trip breaker!",
    "examTrap": "A '120V' rated single-pole breaker CANNOT be used on a 240V line-to-line load (240.85) — it must be straight-rated 240V or 120/240V!",
    "walkthrough": [
      "Open NEC 2023 240.15(B)(2) — Grounded Single-Phase and 3-Wire DC Systems.",
      "Check breaker voltage rating (240.85): must be 120/240V rated on a grounded 120/240V system.",
      "Check tie: must be an IDENTIFIED (listed) handle tie — never a nail or piece of #12 copper wire!",
      "Field rule: Always install a genuine 2-pole common-trip breaker on 240V water heaters, ranges, dryers, and condensers."
    ]
  },
  {
    "id": "rand-058",
    "topic": "Services & Working Space",
    "section": "110.26(A)(3)",
    "citation": "NEC 2023 · 110.26(A)(3)",
    "prompt": "What is the minimum required HEADROOM (height of working space) in front of a commercial or residential panelboard that is 5 feet tall?",
    "options": [
      "6 feet 0 inches",
      "7 feet 0 inches",
      "6 feet 7 inches",
      "6 feet 6 inches (or the height of the equipment, whichever is GREATER!)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 110.26(A)(3) requires a minimum working space height (headroom) of 6-1/2 feet (6 ft 6 in / 2.0 m) OR the height of the equipment, whichever is GREATER. (Don't confuse 6'6\" headroom in 110.26(A)(3) with 6'7\" max breaker handle height in 240.24(A)!)",
    "examTrap": "6'6\" = working space headroom (110.26(A)(3)); 6'7\" = max breaker handle height (240.24(A)); 6'0\" above panel = dedicated equipment space (110.26(E)). Know all three!",
    "walkthrough": [
      "Open NEC 2023 110.26(A)(3) — Height of Working Space.",
      "Rule: Minimum 6-1/2 feet (6'6\") or the height of the equipment, whichever is greater.",
      "Compare against panel height (5 ft): 6'6\" governs.",
      "Note exception: Existing dwelling units with services ≤200A are exempt from the 6'6\" headroom rule."
    ]
  },
  {
    "id": "rand-059",
    "topic": "Wiring Methods & Plenums",
    "section": "358.26",
    "citation": "NEC 2023 · 358.26 (and 344.26 / 352.26)",
    "prompt": "What is the MAXIMUM total degrees of bends (including offsets, kicks, and 90s) permitted in a single run of EMT, RMC, or PVC conduit between pull points (boxes, conduit bodies, or panels)?",
    "options": [
      "360 degrees total (the equivalent of four quarter-bends / 90s)",
      "270 degrees total",
      "180 degrees total",
      "450 degrees total"
    ],
    "correctIndex": 0,
    "takeaway": "Every major raceway article (358.26 EMT, 344.26 RMC, 352.26 PVC, 342.26 IMC) caps total bends between pull points at NOT MORE THAN 360 degrees (four 90° bends), including box offsets! Beyond 360°, pulling tension skyrockets and strips conductor insulation.",
    "examTrap": "Count EVERY kick and box offset! Three 90s (270°) + two 30° saddle bends (60°) + two 20° box offsets (40°) = 370° → VIOLATION! Drop an accessible pull box or LB conduit body.",
    "walkthrough": [
      "Open NEC 2023 358.26 — Bends — Number in One Run.",
      "Maximum total bends between pull points: 360 degrees.",
      "Count ALL bends: 90s, 45s, 30° offsets, saddles, and box offsets.",
      "Field rule: Aim for ≤ 270° between pull points on commercial runs so wire pulls glide smoothly."
    ]
  },
  {
    "id": "rand-060",
    "topic": "Wiring Methods & Plenums",
    "section": "Table 352.30",
    "citation": "NEC 2023 · 352.30(A) & Table 352.30",
    "prompt": "When running 1-inch Schedule 40 PVC conduit horizontally along an outdoor wall, what is the MAXIMUM spacing between conduit straps/supports under NEC 2023 Table 352.30?",
    "options": [
      "10 feet",
      "6 feet",
      "3 feet (and within 3 feet of every box, cabinet, or conduit body — PVC sags fast in Florida heat!)",
      "5 feet"
    ],
    "correctIndex": 2,
    "takeaway": "PVC softens in Florida sun! Table 352.30 requires 1/2\" through 1\" PVC conduit to be supported every 3 FEET (1-1/4\" to 2\" = 5 ft; 2-1/2\" to 3\" = 6 ft; 3-1/2\" to 5\" = 7 ft; 6\" = 8 ft), AND within 3 feet of every box!",
    "examTrap": "Strapping 3/4\" or 1\" PVC every 6 feet or 10 feet (like EMT) fails 352.30 immediately and looks like a roller coaster after one Florida summer!",
    "walkthrough": [
      "Open NEC 2023 Table 352.30 — Support of Rigid Polyvinyl Chloride Conduit (PVC).",
      "Read the 1/2\"–1\" row: Maximum spacing = 3 feet.",
      "Check 352.30(A): Secure within 3 feet of every outlet box, junction box, device box, or conduit body.",
      "Field rule: Leave PVC straps snug enough to hold the pipe straight but loose enough to slide axially for thermal expansion (352.44)."
    ]
  },
  {
    "id": "rand-061",
    "topic": "Wiring Methods & Plenums",
    "section": "334.12(A)(2)",
    "citation": "NEC 2023 · 334.12(A)(2)",
    "prompt": "You are bidding a commercial retail tenant improvement (Type V wood-frame strip center) with a suspended T-bar drop ceiling. Can you wire the overhead lighting and receptacles above the drop ceiling using NM-B (Romex) cable?",
    "options": [
      "Yes — Type V wood framing always allows NM-B above drop ceilings",
      "Yes — as long as the drop ceiling is not a return-air plenum",
      "Only for 15A lighting circuits",
      "No — NEC 334.12(A)(2) strictly PROHIBITS Type NM-B cable in dropped or suspended ceilings in OTHER THAN one- and two-family and multifamily dwellings!"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 334.12(A)(2) flatly prohibits NM-B (Romex) cable above dropped or suspended ceilings in ALL commercial/non-dwelling buildings — even if the building is Type V wood-frame AND even if the ceiling is NOT a plenum! Use EMT and Type MC cable on every commercial TI!",
    "examTrap": "Residential guys doing their first commercial TI often try to run Romex above a strip-mall drop ceiling and get forced to rip out the entire rough-in!",
    "walkthrough": [
      "Open NEC 2023 334.12(A)(2) — Uses Not Permitted (Type NM Cable).",
      "Rule: Prohibited in exposed dropped or suspended ceilings in other than one- and two-family and multifamily dwellings.",
      "Even non-plenum commercial drop ceilings prohibit NM-B.",
      "Field rule: Bid EMT homeruns + Type MC cable whips on 100% of commercial TI projects."
    ]
  },
  {
    "id": "rand-062",
    "topic": "Wiring Methods & Plenums",
    "section": "300.4(D)",
    "citation": "NEC 2023 · 300.4(D)",
    "prompt": "When stapling NM-B cable or running ENT parallel along the side of a wood wall stud or ceiling joist, what minimum setback distance must be maintained from the nearest edge of the framing member to protect against drywall screws?",
    "options": [
      "At least 1-1/4 inches from the nearest edge of the framing member (or protected by a 1/16-inch steel nail plate)",
      "At least 1/2 inch from the edge",
      "At least 2 inches from the edge",
      "Flush with the front edge of the stud"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 300.4(D) requires cables and raceways (other than RMC/IMC/EMT) installed parallel to framing members to be kept at least 1-1/4 inches back from the nearest edge of the stud/joist where nails or screws are likely to penetrate — the exact same 1-1/4\" clearance required for bored holes under 300.4(A)(1)!",
    "examTrap": "Watch out for 2×4 walls with stacked NM-B cables: if you stack 3 Romex cables flat against the stud, the outer cable creeps closer than 1-1/4\" to the drywall face! Use listed multi-cable stackers (like 3M/Arlington SI-1) centered on the stud!",
    "walkthrough": [
      "Open NEC 2023 300.4(D) — Cables and Raceways Parallel to Framing Members and Furring Strips.",
      "Minimum setback from nearest edge: 1-1/4 inches.",
      "If 1-1/4\" cannot be maintained (e.g., 1×2 furring strips on Florida concrete block walls!), install a 1/16\" steel plate or use RMC/IMC/EMT.",
      "Field rule: On Florida CMU block walls with 3/4\" furring strips, NEVER run NM-B flat behind drywall without continuous steel protection — use EMT or MC/fittings designed for shallow block walls!"
    ]
  },
  {
    "id": "rand-063",
    "topic": "Wiring Methods & Plenums",
    "section": "300.7(A)",
    "citation": "NEC 2023 · 300.7(A)",
    "prompt": "On a commercial restaurant or Amazon QC build-out, you run an EMT conduit from a warm 78°F kitchen directly through the insulated wall into a 35°F walk-in cooler (or 0°F freezer). What MUST you install inside the conduit under NEC 2023 Section 300.7(A)?",
    "options": [
      "Nothing — EMT is airtight",
      "A 1/4-inch drain hole drilled at the bottom of the cooler light",
      "A conduit seal (such as duct seal putty or listed sealing fitting) to prevent warm humid air from circulating through the raceway and condensing/freezing inside the cold box!",
      "An explosionproof Class I seal-off"
    ],
    "correctIndex": 2,
    "takeaway": "Warm humid Florida air flowing through a conduit into a 35°F walk-in cooler or 0°F freezer condenses into water and solid ice inside the light fixtures and switches, causing rapid shorts and corrosion! NEC 300.7(A) requires sealing the raceway where parts are exposed to widely different temperatures.",
    "examTrap": "Install the duct-seal plug on the WARM side (just outside the cooler/freezer wall) so humid air never even enters the cold section of pipe!",
    "walkthrough": [
      "Open NEC 2023 300.7(A) — Sealing (Raceways Exposed to Different Temperatures).",
      "Rule: Raceway shall be sealed to prevent circulation of warm air to a colder section of the raceway.",
      "Note: A standard explosionproof seal is NOT required — listed duct seal compound at the warm-side J-box/LB complies.",
      "Field rule: Always put a J-box or LB right outside every walk-in cooler/freezer penetration and pack it cleanly with duct seal!"
    ]
  },
  {
    "id": "rand-064",
    "topic": "Wiring Methods & Plenums",
    "section": "350.30(A)",
    "citation": "NEC 2023 · 350.30(A)",
    "prompt": "When installing Liquidtight Flexible Metal Conduit (LFMC / Sealtite) to a commercial rooftop unit or outdoor HVAC condenser, what are the maximum securing intervals along the run and near each connector?",
    "options": [
      "Every 10 feet and within 3 feet of each connector",
      "Every 6 feet and within 18 inches of each connector",
      "LFMC never needs strapping",
      "Within 12 inches of each box/connector and at intervals not exceeding 4-1/2 feet (with an exception for up to 3 feet unsupported where flexibility is necessary, or 6 feet for luminaire whips)"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 350.30(A), LFMC must be secured within 12 inches of every box, cabinet, or fitting and at intervals NOT EXCEEDING 4-1/2 feet! Exception 2 allows up to 3 feet unsupported at terminals where flexibility is needed (like a vibrating A/C compressor whip), and Exception 3 allows up to 6 feet for fixture whips.",
    "examTrap": "A 6-foot-long flapping Sealtite whip from a disconnect to a condenser FAILS 350.30(A)! Keep unsupported vibration whips ≤ 3 feet (or strap every 4-1/2 ft).",
    "walkthrough": [
      "Open NEC 2023 350.30(A) — Securing and Supporting (LFMC).",
      "Standard rule: Within 12 inches of each box/fitting and every 4-1/2 feet.",
      "Vibration/flexibility exception: Up to 3 feet unsupported at terminals.",
      "Field rule: Remember 250.118(A)(6) — always pull a green copper EGC inside LFMC whips (never rely on Sealtite armor for grounding HVAC units!)."
    ]
  },
  {
    "id": "rand-065",
    "topic": "Wiring Methods & Plenums",
    "section": "300.11(C)",
    "citation": "NEC 2023 · 300.11(C)",
    "prompt": "Above a commercial drop ceiling, can a low-voltage data tech zip-tie their Cat6 network cables directly to your 3/4-inch EMT electrical conduit?",
    "options": [
      "No — NEC 300.11(C) prohibits using electrical raceways as a means of support for other raceways, cables, or nonelectric equipment (except narrow listed Class 2 control cables directly associated with equipment supplied by that raceway!)",
      "Yes — Cat6 cables are lightweight so zip-tying to EMT is always allowed",
      "Yes — up to 5 Cat6 cables per EMT",
      "Only if they use red zip ties"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 300.11(C) flatly forbids hanging other cables, conduits, or pipes from electrical raceways! The ONLY narrow exception (300.11(C)(2)) is Class 2/3 control cables directly associated with the equipment powered by that specific raceway (like a thermostat wire strapped to its own A/C whip).",
    "examTrap": "Low-voltage techs constantly zip-tie data bundles to electrical EMT right before ceiling inspection — walk the ceiling before the inspector arrives so THEIR violation doesn't fail YOUR rough-in!",
    "walkthrough": [
      "Open NEC 2023 300.11(C) — Raceways Used as Means of Support.",
      "Rule: Raceways shall NOT be used as a means of support for other raceways, cables, or nonelectric equipment.",
      "Exception (2): Only Class 2/3 cables associated with the equipment power supplied by that raceway (e.g., HVAC control wire on HVAC whip).",
      "Field rule: Keep your EMT clean and tell the GC immediately if other trades tie off to your conduit."
    ]
  },
  {
    "id": "rand-066",
    "topic": "Wiring Methods & Plenums",
    "section": "300.4(G)",
    "citation": "NEC 2023 · 300.4(G)",
    "prompt": "When pulling #4 AWG or larger ungrounded conductors through a metal EMT or RMC conduit connector into a panelboard or pull box, what MUST be installed on the threaded connector?",
    "options": [
      "Nothing if the connector is steel",
      "Duct tape wrapped around the threads",
      "An identified insulating bushing (plastic bushing or insulated-throat connector) to protect the #4 AWG and larger conductor insulation from abrasion!",
      "Only required on conductors 250 kcmil and larger"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 300.4(G) requires a smooth, rounded insulating surface (an insulated-throat connector OR a screw-on plastic insulating bushing) wherever conductors #4 AWG or larger enter a cabinet, box, or raceway!",
    "examTrap": "Inspectors ALWAYS look inside the top of panelboards and disconnects for plastic bushings on #4 AWG and larger feeders — missing a $0.75 bushing fails a $50,000 service inspection!",
    "walkthrough": [
      "Open NEC 2023 300.4(G) — Insulated Fittings.",
      "Trigger size: Ungrounded conductors #4 AWG or larger.",
      "Requirement: Substantially rounded insulating surface (plastic bushing or insulated-throat fitting).",
      "Field rule: Always stock 1\" through 4\" plastic bushings and grounding bushings on every commercial truck."
    ]
  },
  {
    "id": "rand-067",
    "topic": "Wiring Methods & Plenums",
    "section": "344.30(B)(1)",
    "citation": "NEC 2023 · 344.30(A) & (B)(1)",
    "prompt": "What are the standard securing and supporting intervals for Rigid Metal Conduit (RMC) along a straight horizontal run and near every box or enclosure?",
    "options": [
      "Every 4-1/2 feet and within 12 inches of every box",
      "Every 6 feet and within 2 feet of every box",
      "Every 20 feet and within 5 feet of every box",
      "Within 3 feet of every box/enclosure (up to 5 ft where structural members don't permit) and at intervals not exceeding 10 feet along the run (or up to 20 ft for straight threaded runs ≥2-1/2\" per Table 344.30(B)(2))"
    ],
    "correctIndex": 3,
    "takeaway": "Standard RMC (Art. 344) and IMC (Art. 342) support matches EMT: within 3 feet of every box/enclosure and at intervals not exceeding 10 feet (with extended spans in Table 344.30(B)(2) for straight runs with threaded couplings: 12 ft for 1\", 14 ft for 1-1/4\"–1-1/2\", 16 ft for 2\"–2-1/2\", 20 ft for ≥3\").",
    "examTrap": "Remember the 3-ft-from-box / 10-ft-spacing rule for EMT, RMC, and IMC — vs. 3-ft-spacing for 1\" PVC and 4.5-ft-spacing for LFMC!",
    "walkthrough": [
      "Open NEC 2023 344.30(A): Secure within 3 feet of every outlet box, junction box, cabinet, or fitting.",
      "Open NEC 2023 344.30(B)(1): Support at intervals not exceeding 10 feet.",
      "Note Table 344.30(B)(2): Longer spans allowed ONLY for straight runs with threaded couplings.",
      "Field rule: Use galvanized strut straps or malleable iron 1-hole straps on outdoor Florida RMC."
    ]
  },
  {
    "id": "rand-068",
    "topic": "Wiring Methods & Plenums",
    "section": "334.15(B)",
    "citation": "NEC 2023 · 334.15(B)",
    "prompt": "In an unfinished residential garage, an apprentice runs exposed NM-B (Romex) cable vertically down the face of a concrete block wall at 3 feet above the garage floor to feed a receptacle. Why will this fail inspection?",
    "options": [
      "NEC 334.15(B) requires NM-B cable to be protected from physical damage (using EMT, Schedule 80 PVC, RMC, or guard strips) wherever exposed to physical damage such as lower garage walls!",
      "NM-B cable can never be used anywhere in a garage",
      "Only 240V NM-B needs protection",
      "Schedule 40 PVC is required for physical damage"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 334.15(B) requires NM-B cable to be protected from physical damage where necessary using RMC, IMC, EMT, Schedule 80 PVC (NOT Schedule 40!), or listed guard strips. Lower garage walls where cars, lawnmowers, and ladders hit are textbook physical-damage zones!",
    "examTrap": "Notice the PVC schedule! Schedule 40 PVC is NOT listed for severe physical damage — 334.15(B) specifically names SCHEDULE 80 PVC (or EMT/RMC)!",
    "walkthrough": [
      "Open NEC 2023 334.15(B) — Protection from Physical Damage.",
      "Permitted protective sleeves: RMC, IMC, EMT, Schedule 80 PVC, RTRC-XW, or guard strips.",
      "Put a plastic bushing/fitting at the top of the EMT sleeve where NM-B enters (300.15(C)).",
      "Field rule: Sleeve exposed garage drops in 1/2\" or 3/4\" EMT down to a surface-mounted 4-square box with a raised industrial cover."
    ]
  },
  {
    "id": "rand-069",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "Table 430.248 & 430.52",
    "citation": "NEC 2023 · Table 430.248, 430.22 & Table 430.52",
    "prompt": "CALCULATION: A single-phase 230V, 2 HP water booster pump motor has a Table 430.248 FLC of 12A. What are (1) the minimum branch-circuit conductor ampacity (430.22) and (2) the maximum standard Inverse-Time Circuit Breaker (Table 430.52)?",
    "options": [
      "12A conductor and 15A breaker",
      "15A conductor and 20A breaker",
      "15A minimum conductor ampacity (12A × 125% = 15A → #14 AWG Cu) and 30A maximum inverse-time breaker (12A × 250% = 30A)!",
      "20A conductor and 40A breaker"
    ],
    "correctIndex": 2,
    "takeaway": "Under Article 430, #14 AWG copper (15A) on a 30A inverse-time breaker is 100% CODE-COMPLIANT for a 2 HP, 230V single-phase motor! Conductors: 12A × 1.25 = 15A (#14 Cu). Short-circuit/ground-fault breaker: 12A × 2.50 = 30A. Separate motor overloads (430.32) protect the wire and motor from overload!",
    "examTrap": "Non-motor electricians panic seeing #14 wire on a 30A breaker — remember 240.4(G)! Motor breakers ONLY provide short-circuit/ground-fault protection; the motor's thermal overload protects against overload!",
    "walkthrough": [
      "Table 430.248 (2 HP, 230V 1-phase): FLC = 12A.",
      "Conductor ampacity (430.22): 12A × 1.25 = 15.0A → #14 AWG copper (15A minimum; #12 Cu preferred in commercial).",
      "Inverse-time breaker (Table 430.52): 12A × 2.50 = 30.0A → 30A 2-pole breaker.",
      "240.4(G) explicitly exempts motor circuits from 240.4(D) small-conductor OCPD limits."
    ]
  },
  {
    "id": "rand-070",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "Table 430.250 & 430.22",
    "citation": "NEC 2023 · Table 430.250 & 430.22",
    "prompt": "CALCULATION: A 50 HP, 460V three-phase squirrel-cage induction motor has a Table 430.250 FLC of 65A. What is the minimum 75°C THHN copper conductor size (430.22) and maximum standard Inverse-Time Circuit Breaker (Table 430.52)?",
    "options": [
      "#6 AWG copper and 150A breaker",
      "#3 AWG copper and 150A breaker",
      "#2 AWG copper and 200A breaker",
      "#4 AWG THHN copper (65A × 125% = 81.25A → #4 Cu = 85A @ 75°C) and 175A breaker (65A × 250% = 162.5A → next standard size up = 175A)"
    ],
    "correctIndex": 3,
    "takeaway": "Step 1 (Conductors, 430.22): 65A × 1.25 = 81.25A → Table 310.16 (75°C Cu): #4 AWG = 85A! Step 2 (Breaker, Table 430.52 + Ex. 1): 65A × 2.50 = 162.5A → next standard size up in 240.6(A) = 175A!",
    "examTrap": "Rounding 162.5A DOWN to 150A misses Exception 1 to 430.52(C)(1), which explicitly allows rounding UP to 175A!",
    "walkthrough": [
      "Table 430.250 (50 HP, 460V 3-phase): FLC = 65A.",
      "Conductor ampacity (430.22): 65A × 1.25 = 81.25A → #4 AWG THHN Cu (85A @ 75°C).",
      "Inverse-time breaker (Table 430.52): 65A × 2.50 = 162.5A.",
      "Apply 430.52(C)(1) Ex. 1 (next standard size up): 175A 3-pole breaker."
    ]
  },
  {
    "id": "rand-071",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "Table 430.52",
    "citation": "NEC 2023 · Table 430.52 & Table 430.250",
    "prompt": "CALCULATION: What is the maximum standard NON-TIME-DELAY fuse rating permitted by Table 430.52 for a 20 HP, 230V three-phase induction motor (Table 430.250 FLC = 54A)?",
    "options": [
      "175A (300% × 54A = 162A → next standard fuse size up per 430.52(C)(1) Ex. 1 = 175A)",
      "150A",
      "100A (175% × 54A)",
      "125A (250% × 54A)"
    ],
    "correctIndex": 0,
    "takeaway": "Non-time-delay fuses have no built-in motor-starting delay, so Table 430.52 allows 300% of FLC: 54A × 3.00 = 162A → next standard size up in Table 240.6(A) = 175A! (By contrast, dual-element time-delay fuses are 175% → 94.5A → 100A.)",
    "examTrap": "Read the exact OCPD type in the question! Non-time-delay fuse = 300%; Dual-element time-delay fuse = 175%; Inverse-time breaker = 250%!",
    "walkthrough": [
      "Table 430.250 (20 HP, 230V 3-phase): FLC = 54A.",
      "Table 430.52 (Non-Time-Delay Fuse): 300%.",
      "Multiply: 54A × 3.00 = 162A.",
      "Apply 430.52(C)(1) Ex. 1 (next standard size up from 162A): 175A."
    ]
  },
  {
    "id": "rand-072",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.122(A)",
    "citation": "NEC 2023 · 430.122(A)",
    "prompt": "CALCULATION: A Variable Frequency Drive (VFD / adjustable-speed drive) feeds a 20 HP, 460V three-phase motor (motor FLC = 27A). The VFD nameplate lists a rated INPUT current of 40A. Under NEC 2023 Section 430.122(A), what is the minimum ampacity required for the conductors feeding the LINE (input) side of the VFD?",
    "options": [
      "33.75A (125% of the 27A motor FLC)",
      "40.0A (100% of VFD input current)",
      "50.0A (125% of the VFD's rated INPUT current of 40A — NOT the motor FLC!)",
      "60.0A (150% of VFD input current)"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 430.122(A), conductors supplying power conversion equipment (VFDs) MUST have ampacity ≥ 125% of the VFD's RATED INPUT CURRENT (40A × 1.25 = 50.0A → #8 AWG THHN Cu @ 50A), NOT 125% of the motor FLC! VFDs draw harmonic/rectifier input current higher than the motor's output current.",
    "examTrap": "Sizing VFD line-side feeders off Table 430.250 motor FLC (27A × 1.25 = 33.75A) undersizes the feeder and overheats the wires! Always use 125% of the VFD rated INPUT current!",
    "walkthrough": [
      "Open NEC 2023 430.122(A) — Conductors — Minimum Size and Ampacity (Adjustable-Speed Drive Systems).",
      "Rule: ≥ 125% of the rated INPUT current to the power conversion equipment (VFD).",
      "Calculate: 40A × 1.25 = 50.0A.",
      "Select 75°C copper conductor from Table 310.16: #8 AWG THHN copper (50A)."
    ]
  },
  {
    "id": "rand-073",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.32(A)(1)",
    "citation": "NEC 2023 · 430.32(A)(1)",
    "prompt": "CALCULATION: A continuous-duty motor has a nameplate Full-Load Current (FLA) of 20A and a marked Service Factor (SF) of 1.0 (with no temperature rise marked). What is the maximum standard separate overload relay rating under Section 430.32(A)(1)?",
    "options": [
      "25.0A (125%)",
      "28.0A (140%)",
      "20.0A (100%)",
      "23.0A (115% × 20A = 23.0A — because Service Factor is LESS than 1.15!)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 430.32(A)(1) uses 125% ONLY for motors with a marked Service Factor ≥ 1.15 or temperature rise ≤ 40°C. For ALL OTHER motors (like SF = 1.0), the standard overload limit is 115% of nameplate FLA: 20A × 1.15 = 23.0A!",
    "examTrap": "Automatically multiplying by 125% without checking the Service Factor misses the 115% rule for SF = 1.0 motors!",
    "walkthrough": [
      "Check nameplate Service Factor: 1.0 (which is < 1.15).",
      "Open NEC 2023 430.32(A)(1): 'All other motors' → 115% of nameplate FLA.",
      "Calculate: 20A × 1.15 = 23.0A.",
      "Note: If 23.0A won't hold startup, 430.32(C) allows stepping up to a max of 130% (26.0A) for SF = 1.0 motors."
    ]
  },
  {
    "id": "rand-074",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.12(A)(1)",
    "citation": "NEC 2023 · 440.12(A)(1)",
    "prompt": "CALCULATION: A hermetic refrigerant motor-compressor has a Rated-Load Current (RLA) of 27A. What is the minimum ampere rating required for its disconnecting means under NEC 2023 Section 440.12(A)(1)?",
    "options": [
      "At least 115% of RLA (27A × 1.15 = 31.05A → a 30A disconnect is TOO SMALL; you must install a 60A disconnect!)",
      "30A (since 27A < 30A)",
      "100% of RLA (27A)",
      "125% of RLA (33.75A)"
    ],
    "correctIndex": 0,
    "takeaway": "Just like Article 430 motors, NEC 440.12(A)(1) requires HVAC disconnecting means to be rated at least 115% of the compressor's rated-load current (or branch-circuit selection current, whichever is greater): 27A × 1.15 = 31.05A → exceeds 30A, so a 60A disconnect is mandatory!",
    "examTrap": "Putting a cheap 30A pull-out disconnect on a 27A–29A RLA condenser is a super common residential/commercial fail! Always check 115% × RLA (or nameplate MCA ≥ disconnect rating).",
    "walkthrough": [
      "Open NEC 2023 440.12(A)(1) — Ampere Rating and Interrupting Capacity.",
      "Rule: At least 115% of the nameplate rated-load current (or branch-circuit selection current).",
      "Calculate: 27A × 1.15 = 31.05A.",
      "Since 31.05A > 30A, install a 60A disconnect switch."
    ]
  },
  {
    "id": "rand-075",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.62(B) & (C)",
    "citation": "NEC 2023 · 440.62(B) & (C)",
    "prompt": "A homeowner plugs a cord-and-plug-connected 120V window/room air conditioner into a 20A bedroom branch circuit that ALSO feeds bedroom lighting and other receptacles. What is the MAXIMUM ampere rating permitted for that room A/C unit under NEC 440.62(C)?",
    "options": [
      "16A (80% of 20A)",
      "20A (100% of 20A)",
      "10A (50% of the 20A branch-circuit rating — 80% / 16A is ONLY permitted when NO lighting units or other appliances are also supplied!)",
      "12A (60% of 20A)"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 440.62(B) allows a cord-and-plug room A/C up to 80% (16A on 20A) ONLY when it is the SOLE load on the circuit. Where lighting units or other appliances are ALSO supplied (440.62(C)), the room A/C cannot exceed 50% of the branch-circuit rating (10A on a 20A circuit)!",
    "examTrap": "Same 80% / 50% split as 210.23(B) — if a room A/C shares a circuit with bedroom lights, 50% is the hard limit!",
    "walkthrough": [
      "Check whether the circuit is dedicated or shared: shared with bedroom lighting/receptacles.",
      "Open NEC 2023 440.62(C) — Where Lighting Units or Other Appliances Are Also Supplied.",
      "Maximum room A/C rating: 50% of branch-circuit rating.",
      "Calculate: 20A × 0.50 = 10A max."
    ]
  },
  {
    "id": "rand-076",
    "topic": "Branch Circuits",
    "section": "422.31(B)",
    "citation": "NEC 2023 · 422.31(B)",
    "prompt": "You are wiring a 240V, 4,500W hardwired residential electric water heater located in a hallway utility closet around the corner from the garage main panel. Under NEC 2023 Section 422.31(B), do you have to install a separate disconnect switch right next to the water heater?",
    "options": [
      "Yes — a disconnect is always required within 6 feet of every water heater",
      "No — water heaters never need a disconnect",
      "Only if the water heater is over 50 gallons",
      "Not if the garage panel's 30A 2-pole circuit breaker is equipped with a permanent lock-off attachment (capable of being locked in the open position per 110.25) — otherwise a local disconnect within sight IS required!"
    ],
    "correctIndex": 3,
    "takeaway": "For permanently connected appliances rated over 300 VA or >1/8 HP (like a 4,500W water heater), NEC 422.31(B) requires a disconnecting means EITHER within sight of the appliance OR a remote branch-circuit breaker capable of being LOCKED IN THE OPEN POSITION per 110.25 (the lock-off device must remain in place with or without a padlock!).",
    "examTrap": "A clip-on plastic breaker lock that falls off when you remove the padlock does NOT satisfy 110.25! Use a permanent factory-listed Siemens/Square D screw-on breaker lock-off kit — or install a clean 30A 2-pole toggle disconnect right beside the water heater!",
    "walkthrough": [
      "Open NEC 2023 422.31(B) — Appliances Rated Over 300 Volt-Amperes.",
      "Option 1: Disconnect switch within sight of the water heater.",
      "Option 2: Remote branch-circuit breaker capable of being locked in the open position (110.25).",
      "Field rule: Always check if the water heater is in sight of the garage panel — if not, install either a permanent breaker lock-off kit or a local 30A disconnect."
    ]
  },
  {
    "id": "rand-077",
    "topic": "Branch Circuits",
    "section": "422.13",
    "citation": "NEC 2023 · 422.13",
    "prompt": "CALCULATION: A residential storage-type electric water heater (50-gallon tank, ≤120 gallons) has a nameplate rating of 4,500W at 240V (18.75A). Under NEC 2023 Section 422.13, what is the minimum branch-circuit rating required?",
    "options": [
      "25A minimum (422.13 classifies storage water heaters ≤120 gal as CONTINUOUS loads: 18.75A × 125% = 23.44A → standard 25A or 30A breaker with #10 AWG Cu!)",
      "20A (since 18.75A < 20A)",
      "40A",
      "15A"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 422.13 explicitly classifies fixed storage-type water heaters with a capacity of 120 gallons or less as CONTINUOUS LOADS! Calculate: 4,500W ÷ 240V = 18.75A × 1.25 = 23.44A → a 20A circuit is TOO SMALL! Standard field install is a 30A 2-pole breaker with #10 AWG copper.",
    "examTrap": "Putting a 4,500W water heater on #12 AWG wire and a 20A breaker because '18.75A is under 20A' violates 422.13!",
    "walkthrough": [
      "Calculate nameplate current: 4,500W ÷ 240V = 18.75A.",
      "Apply NEC 422.13 (storage water heater ≤ 120 gal = continuous load): 18.75A × 1.25 = 23.44A.",
      "Minimum standard OCPD from Table 240.6(A): 25A (30A with #10 Cu is universal field standard).",
      "Field rule: Always wire 4,500W–5,500W residential tank water heaters with 10/2 NM-B on a 30A 2-pole breaker."
    ]
  },
  {
    "id": "rand-078",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.4(B) & 110.3(B)",
    "citation": "NEC 2023 · 440.4(B) & 110.3(B)",
    "prompt": "On a commercial TI plan set, the electrical schedule (E6.0) shows a 40A breaker for a rooftop heat pump, while the mechanical schedule (M6.0) and factory OEM nameplate specify MCA = 26A and MOCP = 35A ('MAX FUSE OR HACR BREAKER: 35A'). What breaker MUST you install?",
    "options": [
      "40A breaker because E6.0 is the electrical drawing",
      "50A breaker to prevent nuisance tripping",
      "35A breaker — NEC 110.3(B) and 440.4(B) legally mandate following the listed equipment nameplate MOCP (35A) — exceeding nameplate MOCP voids UL listing and fails inspection!",
      "25A breaker"
    ],
    "correctIndex": 2,
    "takeaway": "Whenever an electrical drawing conflicts with the mechanical OEM equipment nameplate, NEC 110.3(B) ('Listed or labeled equipment shall be installed and used in accordance with any instructions included in the listing or labeling') ALWAYS WINS! Never install a breaker larger than nameplate MOCP!",
    "examTrap": "Also check whether the nameplate says 'MAX FUSE ONLY' vs 'MAX FUSE OR CIRCUIT BREAKER (HACR)' — if it says 'MAX FUSE ONLY', a circuit breaker alone violates 110.3(B) and you MUST install a fused disconnect with the exact fuse rating!",
    "walkthrough": [
      "Compare E6.0 (40A) against OEM nameplate MOCP (35A).",
      "Apply NEC 2023 110.3(B) & 440.4(B): Manufacturer listing/nameplate governs.",
      "Install a 35A breaker (and verify wire ampacity ≥ 26A MCA → #10 THHN Cu @ 35A).",
      "Field rule: Flag every E-sheet vs. M-sheet conflict via RFI on commercial bids (just like we do on Amazon and Concentra takeoffs!)."
    ]
  },
  {
    "id": "rand-079",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.7(A)",
    "citation": "NEC 2023 · 430.7(A) & Table 430.7(B)",
    "prompt": "What does the 'Locked-Rotor Indicating Code Letter' (e.g., Code Letter 'G') stamped on an AC induction motor nameplate tell an electrical engineer or master electrician?",
    "options": [
      "The motor's efficiency percentage",
      "The frame mounting bolt pattern",
      "The insulation temperature class",
      "The locked-rotor (inrush/starting) kVA per horsepower from Table 430.7(B) — used to calculate motor starting inrush current and verify breaker/generator sizing!"
    ],
    "correctIndex": 3,
    "takeaway": "Table 430.7(B) maps Code Letters A through V to Locked-Rotor kVA per Horsepower (for example, Code Letter 'G' = 5.6–6.29 kVA/HP). Multiplying kVA/HP × HP gives the starting inrush kVA, which determines whether a standby generator or breaker can start the motor without stalling!",
    "examTrap": "Don't confuse Motor Code Letter (Locked-Rotor kVA/HP, Table 430.7(B)) with Design Letter (Design B/C/D torque/speed characteristics) or Insulation Class (Class B/F/H temperature rating)!",
    "walkthrough": [
      "Open NEC 2023 Table 430.7(B) — Locked-Rotor Indicating Code Letters.",
      "Example: Code Letter G = 5.6 to 6.29 kVA per HP.",
      "Higher letters (e.g., L, M) draw much higher starting inrush current than lower letters (e.g., F, G).",
      "Field rule: Essential when sizing standby generators for large commercial elevators, chillers, or irrigation pumps."
    ]
  },
  {
    "id": "rand-080",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.102(A)",
    "citation": "NEC 2023 · 430.102(A)",
    "prompt": "Where must the disconnecting means for a motor CONTROLLER (magnetic starter or VFD) be located under NEC 2023 Section 430.102(A)?",
    "options": [
      "Within sight from the controller location (visible and not more than 50 feet away) — and it must disconnect the controller from the circuit!",
      "Anywhere in the same building",
      "Within 100 feet of the controller",
      "Controllers under 50 HP do not require a disconnect"
    ],
    "correctIndex": 0,
    "takeaway": "Article 430 has TWO separate disconnect location rules: 430.102(A) requires a disconnect IN SIGHT of the CONTROLLER (starter/VFD), and 430.102(B) requires a disconnect IN SIGHT of the MOTOR! (If the controller and motor are within sight of each other, a single disconnect in sight of both satisfies both rules!)",
    "examTrap": "A combo motor starter (disconnect + starter in one NEMA enclosure) automatically satisfies 430.102(A), leaving only the motor-side 430.102(B) disconnect if the motor is out of sight!",
    "walkthrough": [
      "Open NEC 2023 430.102(A) — Controller Disconnecting Means.",
      "Rule: Individual disconnecting means located in sight from the controller location (visible and ≤50 ft).",
      "Check 430.102(B): Separate motor disconnect required if motor is not in sight from the controller disconnect.",
      "Field rule: Combo starters save wall space and guarantee 430.102(A) compliance."
    ]
  },
  {
    "id": "rand-081",
    "topic": "Transformers Art. 450",
    "section": "Table 450.3(B)",
    "citation": "NEC 2023 · Table 450.3(B) & Note 1",
    "prompt": "CALCULATION: A 30 kVA, three-phase 480V-to-208Y/120V dry-type transformer has a primary FLC of 36.1A. Using Table 450.3(B) 'Primary Protection Only' (125% + Note 1), what is the maximum standard primary circuit breaker rating?",
    "options": [
      "45A",
      "50A (36.1A × 125% = 45.1A → next standard size up per Note 1 = 50A)",
      "40A",
      "90A"
    ],
    "correctIndex": 1,
    "takeaway": "Primary FLC = 30,000 ÷ (1.732 × 480) = 36.09A. Multiply by 125% = 45.11A. Because 45.11A exceeds 45A, Table 450.3(B) Note 1 allows rounding UP to the next standard breaker size in Table 240.6(A): 50A!",
    "examTrap": "45.11A is only 0.11A above 45A — don't lazily round down to 45A when the question asks for the MAXIMUM standard primary OCPD under Note 1!",
    "walkthrough": [
      "Calculate 30 kVA 480V 3-phase primary FLC: 30,000 ÷ (1.732 × 480) = 36.09A.",
      "Apply Table 450.3(B) Primary-Only (≥9A): 125%.",
      "Multiply: 36.09A × 1.25 = 45.11A.",
      "Apply Note 1 (next higher standard rating above 45.11A): 50A."
    ]
  },
  {
    "id": "rand-082",
    "topic": "Transformers Art. 450",
    "section": "450.3(B)",
    "citation": "NEC 2023 · 450.3(B)",
    "prompt": "CALCULATION: What is the rated full-load SECONDARY current of a 112.5 kVA, three-phase 480V-to-208Y/120V commercial transformer?",
    "options": [
      "312.3A (112,500 ÷ (1.732 × 208) = 312.3A — which requires a 400A secondary main breaker!)",
      "540.9A",
      "135.3A",
      "225.0A"
    ],
    "correctIndex": 0,
    "takeaway": "Secondary FLC = (112.5 × 1,000) ÷ (1.732 × 208) = 112,500 ÷ 360.26 = 312.3A. At 125% (390.4A), a 112.5 kVA transformer pairs naturally with a 400A 208Y/120V panelboard!",
    "examTrap": "Forgetting 1.732 gives 540.9A; using 480V instead of 208V gives the primary current (135.3A)!",
    "walkthrough": [
      "Write the 3-phase secondary current formula: I = (kVA × 1,000) ÷ (1.732 × V_sec).",
      "Plug in 112.5 kVA and 208V: 112,500 ÷ (1.732 × 208).",
      "Denominator: 1.732 × 208 = 360.26.",
      "Divide: 112,500 ÷ 360.26 = 312.3A."
    ]
  },
  {
    "id": "rand-083",
    "topic": "Transformers Art. 450",
    "section": "Table 450.3(B)",
    "citation": "NEC 2023 · Table 450.3(B)",
    "prompt": "For a small control transformer rated 1,000V or less whose primary full-load current is LESS than 9A (specifically between 2A and 8.9A), what is the maximum Primary-Only overcurrent protection percentage in Table 450.3(B)?",
    "options": [
      "125%",
      "250%",
      "167% (and for primary currents less than 2A, up to 300%!)",
      "100%"
    ],
    "correctIndex": 2,
    "takeaway": "Small transformers have proportionally higher magnetizing inrush currents! Table 450.3(B) Primary-Only sets three tiers: ≥9A = 125% (next size up); ≥2A to <9A = 167% (NO next size up); <2A = 300% (NO next size up)!",
    "examTrap": "Notice that Note 1 (next size up) ONLY applies to the ≥9A (125%) tier — for 167% and 300%, you NEVER round up!",
    "walkthrough": [
      "Open NEC 2023 Table 450.3(B) — Maximum Rating or Setting of Overcurrent Protection for Transformers 1,000 Volts and Less.",
      "Primary-only ≥ 9A: 125% (Note 1 applies).",
      "Primary-only ≥ 2A and < 9A: 167% (hard max).",
      "Primary-only < 2A: 300% (hard max)."
    ]
  },
  {
    "id": "rand-084",
    "topic": "Transformers Art. 450",
    "section": "240.21(C)(6)",
    "citation": "NEC 2023 · 240.21(C)(6)",
    "prompt": "Under the 25-foot Transformer Secondary Conductor Rule (240.21(C)(6)), what are the TWO key ampacity requirements for secondary conductors running up to 25 feet from a transformer to a single secondary OCPD?",
    "options": [
      "Ampacity ≥ 10% of primary breaker and protected in PVC",
      "Ampacity ≥ 1/3 of primary breaker only",
      "Any size wire works as long as it's under 25 feet",
      "Single-phase or 3-phase secondary conductors must have ampacity ≥ the value of the primary-to-secondary voltage ratio multiplied by ONE-THIRD of the primary OCPD rating, AND terminate in a SINGLE OCPD whose rating does not exceed the secondary conductor ampacity!"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 240.21(C)(6) mirrors the 25-ft feeder tap rule: secondary conductors (≤25 ft, in raceway) must have ampacity ≥ (1/3 × primary OCPD × V_pri / V_sec) AND terminate in a SINGLE circuit breaker or set of fuses rated ≤ the secondary conductor ampacity (no 240.4(B) next-size-up!).",
    "examTrap": "Remember the 10-ft secondary rule (240.21(C)(2)) allows terminating in a panelboard/device, while the 25-ft secondary rule (240.21(C)(6)) strictly requires a SINGLE OCPD + the 1/3 primary-ratio check!",
    "walkthrough": [
      "Open NEC 2023 240.21(C)(6) — Secondary Conductors Not Over 25 ft Long.",
      "Check 1: Ampacity ≥ (Primary OCPD ÷ 3) × (V_primary ÷ V_secondary).",
      "Check 2: Terminates in a SINGLE circuit breaker or set of fuses ≤ secondary conductor ampacity.",
      "Check 3: Enclosed in a raceway/protected from physical damage."
    ]
  },
  {
    "id": "rand-085",
    "topic": "Transformers Art. 450",
    "section": "450.21(B)",
    "citation": "NEC 2023 · 450.21(B)",
    "prompt": "When installing an indoor dry-type transformer rated OVER 112.5 kVA (such as a 150 kVA or 225 kVA unit), what special room or insulation requirement applies under NEC 2023 Section 450.21(B)?",
    "options": [
      "It must be installed in a transformer room of fire-resistant construction (min 1-hour fire rating) — UNLESS it has Class 155 or higher insulation system AND is separated from combustibles by 6 ft horizontally / 12 ft vertically (or fire-resistant barrier)!",
      "No special rules apply indoors for any kVA dry-type transformer",
      "Dry-type transformers over 112.5 kVA are prohibited indoors",
      "Only oil-filled transformers require fire-resistant rooms"
    ],
    "correctIndex": 0,
    "takeaway": "Dry-type transformers ≤112.5 kVA (450.21(A)) only need 12\" separation from combustibles (or Class 155+ insulation). Above 112.5 kVA (450.21(B)), they require a 1-hour fire-resistant room UNLESS listed with Class 155+ (e.g., 220°C) insulation and 6-ft horizontal / 12-ft vertical clearance from combustibles!",
    "examTrap": "That's why 112.5 kVA is such a popular commercial TI transformer size — it's the largest standard dry-type transformer that stays under the 450.21(B) fire-room threshold!",
    "walkthrough": [
      "Check NEC 2023 450.21(A): ≤ 112.5 kVA indoors → 12\" from combustibles (or Class 155+).",
      "Check NEC 2023 450.21(B): > 112.5 kVA indoors → 1-hour fire-resistant transformer room.",
      "Check Exception 1: Class 155 or higher insulation + 6 ft horizontal / 12 ft vertical separation from combustibles.",
      "Field rule: Verify electrical room fire rating whenever a commercial spec calls for a 150 kVA or 225 kVA dry-type transformer."
    ]
  },
  {
    "id": "rand-086",
    "topic": "Transformers Art. 450",
    "section": "450.10(A)",
    "citation": "NEC 2023 · 450.10(A)",
    "prompt": "Inside a dry-type transformer enclosure, where MUST the grounding and bonding terminal bar be bonded?",
    "options": [
      "To the removable front cover panel",
      "To the insulated X0 bushing only",
      "Directly to the transformer enclosure (chassis/frame) — NEVER installed on or over any vented portion of the enclosure!",
      "Outside the transformer on the drywall"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 450.10(A) requires a dedicated terminal bar for all grounding and bonding connections (primary EGC, secondary EGC, GEC, and SBJ) to be bonded directly to the transformer enclosure — never bolted over ventilation louvers or removable covers!",
    "examTrap": "Bolting a ground lug onto a painted removable door or louver panel leaves the transformer chassis unbonded when the cover is removed for servicing!",
    "walkthrough": [
      "Open NEC 2023 450.10(A) — Dry-Type Transformer Enclosures.",
      "Requirement: Terminal bar bonded to the enclosure for grounding/bonding conductors.",
      "Prohibition: Shall NOT be installed on or over any vented portion of the enclosure.",
      "Field rule: Scrape paint under any field-added lug (or use factory ground bar) and torque all bonding lugs to spec."
    ]
  },
  {
    "id": "rand-087",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "501.10(A)(1)",
    "citation": "NEC 2023 · 501.10(A)(1)",
    "prompt": "Which of the following conduit wiring methods is PERMITTED in a Class I, Division 1 hazardous location (such as inside a paint spray booth or gas dispenser island)?",
    "options": [
      "Electrical Metallic Tubing (EMT) with compression fittings",
      "Schedule 40 PVC conduit aboveground",
      "Standard Type MC cable",
      "Threaded Rigid Metal Conduit (RMC) or threaded Intermediate Metal Conduit (IMC) (with 5 full threads engaged), or Type MI cable with listed explosionproof fittings!"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 501.10(A)(1) allows ONLY heavy-wall threaded RMC, threaded IMC, Type MI cable, or listed Type MC-HL/ITC-HL cable in Class I, Division 1! EMT is NEVER permitted in Class I, Division 1 (or Division 2!) because thin-wall EMT cannot contain an internal explosion!",
    "examTrap": "Running EMT into a Class I hazardous location is an automatic fail — Class I Div 1 requires threaded RMC or IMC with 5 full threads engaged (500.8(E))!",
    "walkthrough": [
      "Open NEC 2023 501.10(A)(1) — Wiring Methods: Class I, Division 1.",
      "Permitted raceways: Threaded RMC, threaded steel IMC (and PVC ONLY when encased in ≥2\" concrete underground ≥24\" deep!).",
      "Check 500.8(E): At least 5 full threads fully engaged on threaded joints.",
      "Field rule: Never use EMT, set-screw fittings, or standard MC cable in Class I classified areas."
    ]
  },
  {
    "id": "rand-088",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "501.15(C)(6)",
    "citation": "NEC 2023 · 501.15(C)(6)",
    "prompt": "What is the MAXIMUM conductor cross-sectional area fill permitted inside a standard Class I explosionproof conduit sealing fitting (EYS seal-off) unless the fitting is specifically listed for higher fill?",
    "options": [
      "25% of the cross-sectional area of a rigid metal conduit of the same trade size (so sealing compound completely surrounds every wire!)",
      "40% (same as normal conduit fill)",
      "60% (same as a nipple)",
      "53%"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 501.15(C)(6) caps conductor fill inside a standard Class I sealing fitting at 25% (NOT 40%!) so the poured Chico sealing compound flows completely around every individual wire and leaves zero gas-leak channels! (Certain expanded-body seals are listed for 40%.)",
    "examTrap": "Filling a Class I conduit to 40% and then trying to pour a standard 25%-rated EYS seal-off violates 501.15(C)(6) — either upsize the conduit/seal or order a 40%-listed expanded EYS fitting!",
    "walkthrough": [
      "Open NEC 2023 501.15(C)(6) — Conductor Fill in Seals.",
      "Standard limit: 25% of cross-sectional area of RMC of the same trade size.",
      "Exception: Up to 40% ONLY if the sealing fitting is specifically identified/listed for 40% fill.",
      "Field rule: Check sealing compound thickness too (501.15(C)(3)): depth must be ≥ trade size of conduit and NEVER less than 5/8 inch!"
    ]
  },
  {
    "id": "rand-089",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "500.6(A)",
    "citation": "NEC 2023 · 500.6(A)",
    "prompt": "In NEC Article 500 Class I gas/vapor classifications (Groups A, B, C, and D), which Gas Group covers common gasoline, propane, natural gas (methane), and acetone vapors?",
    "options": [
      "Group A (acetylene)",
      "Group B (hydrogen)",
      "Group D (gasoline, propane, methane, acetone — the most common commercial Class I group!)",
      "Group E (combustible metal dusts)"
    ],
    "correctIndex": 2,
    "takeaway": "Memorize the Class I Gas Groups (500.6(A)): Group A = Acetylene, Group B = Hydrogen, Group C = Ethylene/diethyl ether, Group D = Gasoline, Propane, Methane (Natural Gas), Acetone, Alcohols. (Groups E, F, G are Class II DUSTS!)",
    "examTrap": "Always match the explosionproof equipment label to the exact Gas Group! A Group D-only fixture CANNOT be installed in a Hydrogen battery room (Group B)!",
    "walkthrough": [
      "Class I Gases (500.6(A)): A = Acetylene, B = Hydrogen, C = Ethylene, D = Gasoline/Propane/Methane.",
      "Class II Dusts (500.6(B)): E = Metal dust, F = Coal/carbon dust, G = Flour/grain/wood dust.",
      "Gasoline and propane belong to Class I, Group D.",
      "Field rule: Verify 'Class I, Div 1, Group D' on every fixture, box, and seal-off at fuel dispensing sites."
    ]
  },
  {
    "id": "rand-090",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "516.3(D) & 516.4(B)",
    "citation": "NEC 2023 · 516.3 & 516.4(B)",
    "prompt": "Inside an automotive paint spray booth (Article 516), what is the hazardous classification of the interior of the spray booth and its exhaust ducts, and can standard explosionproof luminaires be mounted INSIDE the spray zone subject to overspray?",
    "options": [
      "Class I, Division 2; any LED fixture is allowed",
      "Unclassified if the exhaust fan runs",
      "Class II, Division 1 only",
      "Class I, Division 1 inside the booth/exhaust duct — and NO electrical wiring or luminaires are permitted inside spray areas subject to paint overspray unless specifically listed for Class I Div 1 AND paint residue (typically luminaires are mounted BEHIND sealed glass panels outside the booth per 516.4(B)!)"
    ],
    "correctIndex": 3,
    "takeaway": "Paint overspray builds up an insulating blanket on hot fixtures and ignites! NEC 516.3 classifies the interior of spray booths as Class I, Div 1 (plus Class II if powder-coating), and 516.4(B) requires illumination either through sealed glass panels from OUTSIDE the spray area or via fixtures specifically listed for Class I, Div 1 AND paint deposits!",
    "examTrap": "Even a standard Class I, Div 1 explosionproof fixture will fail 516.4(B) if it is NOT specifically listed for combustible paint residue accumulation!",
    "walkthrough": [
      "Open NEC 2023 516.3 — Classification of Locations (Spray Application).",
      "Interior of spray booth and exhaust ducts = Class I, Division 1.",
      "Check 516.4(B): Illumination through glass panels or specifically listed paint-spray luminaires.",
      "Field rule: Interlock the spray booth lights and compressed-air spray guns with the exhaust fan airflow switch so painters cannot spray without ventilation!"
    ]
  },
  {
    "id": "rand-091",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "500.8(E)(1)",
    "citation": "NEC 2023 · 500.8(E)(1)",
    "prompt": "When threading Rigid Metal Conduit (RMC) into an explosionproof enclosure or sealing fitting in a Class I hazardous location, how many full wrench-tight NPT threads MUST be engaged?",
    "options": [
      "At least 5 full threads fully engaged (for standard NPT conduit entries; at least 4 full threads for factory-cut NPT where permitted)",
      "At least 2 full threads",
      "At least 3 full threads",
      "At least 8 full threads"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 500.8(E)(1) requires at least 5 FULL WRENCH-TIGHT THREADS engaged on field-threaded NPT conduit joints in Class I locations! Those 5 tight metal threads form the 'flame path' that cools escaping hot gases below ignition temperature during an internal explosion.",
    "examTrap": "Never use running threads (straight pipe threads) on RMC in hazardous locations — always use tapered NPT threads and listed explosionproof unions (UNY/UNF)!",
    "walkthrough": [
      "Open NEC 2023 500.8(E)(1) — Threaded Joints.",
      "Requirement: Tapered NPT threads, wrench-tight, with at least 5 full threads fully engaged.",
      "Physics: Tightly engaged threads cool any internal flame front below the auto-ignition temperature of external vapors.",
      "Field rule: Never use Teflon tape on explosionproof RMC threads (it insulates the grounding path!) — use listed conductive thread lubricant if needed."
    ]
  },
  {
    "id": "rand-092",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "502.15",
    "citation": "NEC 2023 · 502.15",
    "prompt": "In a Class II (Combustible Dust) location such as a commercial wood mill or grain elevator, how can you prevent dust from entering a dust-ignitionproof enclosure through a horizontal raceway WITHOUT pouring a Class I sealing fitting?",
    "options": [
      "Dust can never travel through horizontal conduit",
      "Fill the conduit with foam insulation",
      "By using a permanent and effective dust seal, OR a horizontal raceway at least 10 feet long, OR a vertical raceway at least 5 feet long extending DOWNWARD from the dust-ignitionproof enclosure!",
      "By drilling weep holes in the enclosure"
    ],
    "correctIndex": 2,
    "takeaway": "Combustible dust settles downward by gravity (unlike flammable gas!). So NEC 502.15 allows preventing dust migration into a dust-ignitionproof enclosure via (1) a permanent seal, (2) a ≥10-ft horizontal raceway, OR (3) a ≥5-ft vertical raceway extending DOWNWARD from the enclosure!",
    "examTrap": "Memorize the Class II dust-seal numbers: 10 ft horizontal OR 5 ft vertical DOWNWARD (never 5 ft upward — dust falls DOWN into the box!).",
    "walkthrough": [
      "Open NEC 2023 Section 502.15 — Sealing, Class II, Divisions 1 and 2.",
      "Option 1: Permanent and effective seal.",
      "Option 2: Horizontal raceway not less than 10 feet long.",
      "Option 3: Vertical raceway not less than 5 feet long extending DOWNWARD from the dust-ignitionproof enclosure."
    ]
  },
  {
    "id": "rand-093",
    "topic": "Healthcare Art. 517",
    "section": "517.18(C)",
    "citation": "NEC 2023 · 517.18(C)",
    "prompt": "On a Florida pediatric medical clinic or hospital pediatric wing build-out, what special receptacle requirement applies to ALL 125V, 15A and 20A receptacles in pediatric patient care spaces under NEC 2023 Section 517.18(C)?",
    "options": [
      "Standard commercial duplex receptacles are fine",
      "Receptacles must be mounted 6 feet above the floor",
      "Only GFCI receptacles are required",
      "All 125V, 15A and 20A receptacles in pediatric locations (patient rooms, bathrooms, playrooms, activity rooms, and patient care areas) must be LISTED TAMPER-RESISTANT (or employ a listed tamper-resistant cover)!"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 517.18(C) mandates listed Tamper-Resistant (TR) receptacles (typically Hospital-Grade TR!) in ALL pediatric locations — patient rooms, bathrooms, playrooms, activity rooms, and exam areas — so children cannot stick paperclips or keys into outlets.",
    "examTrap": "And remember 406.12(6) also requires TR receptacles in ALL medical/dental clinic waiting rooms, lobbies, and corridors — even for adult clinics like Concentra!",
    "walkthrough": [
      "Open NEC 2023 517.18(C) — Pediatric Locations.",
      "Requirement: Listed tamper-resistant receptacles (or listed TR covers) on all 125V, 15A and 20A outlets.",
      "Pair with Hospital-Grade rating where required in patient bed locations.",
      "Field rule: Order Hospital-Grade Tamper-Resistant (HG-TR) receptacles on pediatric and urgent-care clinic TIs."
    ]
  },
  {
    "id": "rand-094",
    "topic": "Healthcare Art. 517",
    "section": "517.31(B)",
    "citation": "NEC 2023 · 517.31(B)",
    "prompt": "In a hospital Essential Electrical System (EES), what are the THREE distinct branches that MUST be kept separate?",
    "options": [
      "The Life Safety Branch (egress/alarms), the Critical Branch (patient care/ICU/ORs), and the Equipment System (elevators, medical air/vacuum, HVAC)",
      "Lighting, Receptacles, and HVAC",
      "Normal, Emergency, and Solar",
      "120V, 208V, and 480V branches"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 517.31(B) divides a hospital's Essential Electrical System into THREE branches: (1) Life Safety Branch (exit signs, egress lights, fire alarms — strictly separate raceways!), (2) Critical Branch (patient bed outlets, nurse call, surgical suites — strictly separate raceways!), and (3) Equipment System (elevators, medical vacuum/air pumps, HVAC).",
    "examTrap": "Under 517.31(C)(1), BOTH the Life Safety Branch AND the Critical Branch must be kept ENTIRELY INDEPENDENT of all other wiring and of each other!",
    "walkthrough": [
      "Open NEC 2023 517.31(B) — Branches (Essential Electrical Systems for Hospitals).",
      "Branch 1: Life Safety Branch (517.33).",
      "Branch 2: Critical Branch (517.34).",
      "Branch 3: Equipment System (517.35)."
    ]
  },
  {
    "id": "rand-095",
    "topic": "Healthcare Art. 517",
    "section": "517.10(B)",
    "citation": "NEC 2023 · 517.10(B)",
    "prompt": "In a standalone Florida medical office building, do business offices, administrative corridors, waiting rooms, and staff breakrooms (where NO patient examination or treatment occurs) require 517.13 redundant HCF grounding?",
    "options": [
      "Yes — every room in a medical building requires HCF cable",
      "Only the reception desk requires HCF cable",
      "No — NEC 517.10(B)(1) exempts business offices, corridors, waiting rooms, and similar non-patient-care spaces in clinics and medical offices from Part II (517.13) redundant grounding!",
      "Only if the building has an X-ray room"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 517.10(B)(1) explicitly states that Part II (including 517.13 redundant grounding) does NOT apply to business offices, corridors, waiting rooms, and the like in clinics, medical and dental offices, and outpatient facilities! Standard EMT or MC cable is code-compliant in admin/waiting areas, saving major material cost on clinic bids!",
    "examTrap": "Always check the architectural room schedule! Exam rooms, triage, procedure rooms, phlebotomy/lab draw stations, and X-ray rooms ARE patient care spaces (517.13 REQUIRED); waiting rooms, billing offices, and staff breakrooms are NOT (though 406.12 TR receptacles still apply in waiting rooms/corridors!).",
    "walkthrough": [
      "Open NEC 2023 517.10(B) — Not Covered (Part II).",
      "Item (1): Business offices, corridors, waiting rooms, and the like in clinics, medical and dental offices, and outpatient facilities.",
      "Patient care spaces (exam, treatment, triage, X-ray) STILL require full 517.13(A)&(B) redundant grounding.",
      "Field rule: Split your clinic takeoff cleanly between Patient Care (HCF MC / EMT+green Cu) and Admin/Waiting (standard MC/EMT) to stay sharp and competitive on bids!"
    ]
  },
  {
    "id": "rand-096",
    "topic": "Healthcare Art. 517",
    "section": "517.20(A)",
    "citation": "NEC 2023 · 517.20(A)",
    "prompt": "In a healthcare 'Wet Procedure Location' (such as a hospital operating room or hydrotherapy suite where patients are exposed to standing water or conductive fluids), what special shock protection is required for receptacles and fixed equipment?",
    "options": [
      "Standard 20A breakers with no special protection",
      "Only an isolated ground orange receptacle",
      "Only 277V circuits are allowed",
      "Either an Isolated Power System (IPS with Line Isolation Monitor) where interruption of power cannot be tolerated, OR GFCI protection where interruption of power under fault conditions CAN be tolerated!"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 517.20(A) requires all receptacles and fixed equipment in wet procedure locations to be protected by (1) GFCI if power interruption can be tolerated, OR (2) an Isolated Power System (IPS) with a Line Isolation Monitor if losing power mid-surgery would kill the patient!",
    "examTrap": "An Isolated Power System doesn't trip on a first ground fault — it sounds an alarm on the Line Isolation Monitor while keeping life-support power running safely!",
    "walkthrough": [
      "Open NEC 2023 517.20(A) — Receptacles and Fixed Equipment (Wet Procedure Locations).",
      "If power interruption CAN be tolerated → GFCI protection.",
      "If power interruption CANNOT be tolerated (e.g., operating room) → Isolated Power System (517.160).",
      "Field rule: Always confirm with the healthcare engineer whether a procedure room is designated as a Wet Procedure Location."
    ]
  },
  {
    "id": "rand-097",
    "topic": "Healthcare Art. 517",
    "section": "517.16",
    "citation": "NEC 2023 · 517.16",
    "prompt": "Can you install an orange-triangle Isolated Ground (IG) receptacle inside a patient care vicinity (within 6 feet of a patient bed/exam chair) under NEC 2023 Section 517.16?",
    "options": [
      "No — NEC 517.16 strictly PROHIBITS Isolated Ground (IG) receptacles inside a patient care vicinity (and outside the vicinity, IG circuits must still preserve 517.13(A) metallic raceway grounding)!",
      "Yes — IG receptacles are required at every hospital bed",
      "Yes — as long as the IG wire is green with a yellow stripe",
      "Only on 240V X-ray outlets"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 517.16 flatly prohibits receptacles with insulated grounding terminals (Isolated Ground / orange-triangle receptacles) INSIDE a patient care vicinity because isolating the receptacle ground pin from the local metal box destroys equipotential bonding right beside a vulnerable patient!",
    "examTrap": "Medical IT vendors sometimes ask for orange IG outlets at exam-room computer carts — politely cite NEC 517.16 and install standard Hospital-Grade receptacles instead!",
    "walkthrough": [
      "Open NEC 2023 Section 517.16 — Use of Isolated Ground Receptacles.",
      "Rule: An isolated ground receptacle shall NOT be installed within a patient care vicinity.",
      "Definition of patient care vicinity (517.2): 6 feet horizontally beyond the perimeter of the patient bed/exam chair and 7-1/2 feet vertically above the floor.",
      "Field rule: Keep IG receptacles strictly out of patient care vicinities."
    ]
  },
  {
    "id": "rand-098",
    "topic": "Swimming Pools Art. 680",
    "section": "680.22(C)",
    "citation": "NEC 2023 · 680.22(C)",
    "prompt": "On a Florida backyard pool deck, what is the MINIMUM horizontal distance a wall-mounted light switch or timer switch must be located from the inside walls of the swimming pool (without a solid permanent barrier)?",
    "options": [
      "3 feet",
      "10 feet",
      "At least 5 feet horizontally from the inside walls of the pool (unless separated by a solid fence, wall, or other permanent barrier)",
      "6 feet"
    ],
    "correctIndex": 2,
    "takeaway": "Memorize the Article 680 horizontal clearance numbers: Switching devices = ≥ 5 feet (680.22(C)); Receptacles = ≥ 6 feet (680.22(A)(2)) and at least one within 20 feet (680.22(A)(1))!",
    "examTrap": "Mixing up 5 feet (switches, 680.22(C)) and 6 feet (receptacles, 680.22(A)(2)) is a classic Florida pool exam trick!",
    "walkthrough": [
      "Open NEC 2023 680.22(C) — Switching Devices.",
      "Minimum horizontal distance from inside pool walls: 5 feet.",
      "Exception: Closer than 5 feet ONLY if separated by a solid fence, wall, or permanent barrier.",
      "Compare with receptacles (680.22(A)(2)): minimum 6 feet!"
    ]
  },
  {
    "id": "rand-099",
    "topic": "Swimming Pools Art. 680",
    "section": "680.24(A)(2)",
    "citation": "NEC 2023 · 680.24(A)(2)",
    "prompt": "When installing the deck junction box (pool light J-box) connected directly to the conduit of a 120V underwater wet-niche swimming pool luminaire, what are the MINIMUM height and horizontal clearance requirements?",
    "options": [
      "Flush with the pool deck and 2 feet from the water",
      "At least 12 inches above the deck and 10 feet from the water",
      "At least 2 inches above the deck and 3 feet from the water",
      "At least 4 inches above ground/pool deck (OR at least 8 inches above maximum pool water level, whichever provides the greater elevation) AND at least 4 feet horizontally from the inside wall of the pool!"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 680.24(A)(2) sets three exact numbers for a pool light deck J-box: ≥ 4 inches above ground/pool deck, ≥ 8 inches above maximum water level (whichever is higher!), AND ≥ 4 feet horizontally from the inside pool wall (unless separated by a solid wall/fence) — plus it must be a LISTED pool junction box with brass/copper/nonmetallic corrosion-resistant construction!",
    "examTrap": "Using a standard aluminum Bell box as a pool light J-box fails 680.24(A)(1) — it MUST be a UL-listed swimming pool junction box (like Intermatic PX-series) with a built-in grounding/bonding bar!",
    "walkthrough": [
      "Open NEC 2023 680.24(A)(2) — Installation (Pool Light Junction Box).",
      "Elevation: ≥ 4\" above ground/deck AND ≥ 8\" above maximum pool water level (whichever is greater).",
      "Horizontal distance: ≥ 4 feet from the inside wall of the pool.",
      "Field rule: Today's 12V AC low-voltage LED pool lights (via a listed 680.23(A)(2) pool transformer) are vastly safer than 120V underwater fixtures!"
    ]
  },
  {
    "id": "rand-100",
    "topic": "Swimming Pools Art. 680",
    "section": "680.26(C)",
    "citation": "NEC 2023 · 680.26(C)",
    "prompt": "On a fiberglass or vinyl-lined swimming pool (with no exposed metal ladders or niches touching the water), what is required to bond the POOL WATER ITSELF to the #8 AWG solid copper equipotential bonding grid under NEC 2023 Section 680.26(C)?",
    "options": [
      "An intentional corrosion-resistant conductive water-bonding device (such as a listed skimmer or inline pipe water-bond fitting) having a minimum conductive surface area of 9 square inches in direct contact with the pool water!",
      "Pool water does not need to be bonded",
      "A 1-square-inch stainless steel screw inside the skimmer",
      "A ground rod driven next to the skimmer"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 680.26(C) mandates intentional POOL WATER BONDING via a corrosion-resistant conductive surface of at least 9 SQUARE INCHES in direct contact with the pool water, tied directly into the #8 AWG solid copper equipotential bonding grid — so a swimmer climbing out of the water feels ZERO voltage difference between the water and the wet deck!",
    "examTrap": "Forgetting the 9-square-inch water-bond fitting on a modern saltwater/fiberglass pool with all-plastic PVC plumbing and low-voltage LED lights is a super common Florida pool inspection failure!",
    "walkthrough": [
      "Open NEC 2023 680.26(C) — Pool Water.",
      "Minimum conductive surface area in direct contact with water: 9 square inches.",
      "Must be corrosion-resistant and bonded to the #8 solid copper grid.",
      "Field rule: Install a listed stainless-steel inline water-bond tee (like Burndy BWB680AGR) in the PVC return line or skimmer."
    ]
  },
  {
    "id": "rand-101",
    "topic": "Swimming Pools Art. 680",
    "section": "680.13 & 680.42",
    "citation": "NEC 2023 · 680.13 & 680.42",
    "prompt": "You are wiring a 240V, 50A outdoor residential hot tub (spa) on a Florida patio. Where MUST the maintenance disconnecting means (typically a 50A GFCI spa pack) be located?",
    "options": [
      "Right beside the tub, 2 feet from the water so you can reach it while soaking",
      "Inside the garage around the corner out of sight",
      "Readily accessible, WITHIN SIGHT from the hot tub (≤50 ft), AND at least 5 feet horizontally from the inside walls of the hot tub!",
      "At least 20 feet away from the hot tub"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 680.13 requires a maintenance disconnect for ALL pool/spa utilization equipment to be readily accessible, WITHIN SIGHT of the equipment, AND located AT LEAST 5 FEET horizontally from the inside walls of the pool, spa, or hot tub! Mounting a 50A GFCI spa pack 3 feet from the hot tub lets someone reach out of the water and touch the disconnect — instant red tag!",
    "examTrap": "Two numbers to check with a tape measure before mounting every Florida spa pack: ≥ 5 feet from the inside wall of the hot tub AND ≤ 50 feet in sight!",
    "walkthrough": [
      "Open NEC 2023 680.13 — Maintenance Disconnecting Means.",
      "Location 1: Readily accessible and within sight (visible, ≤50 ft) of the hot tub.",
      "Location 2: At least 5 feet horizontally from the inside walls of the hot tub.",
      "Protection (680.44): 50A 2-pole Class A GFCI protection required (typically built into a NEMA 3R spa panel)."
    ]
  },
  {
    "id": "rand-102",
    "topic": "Swimming Pools Art. 680",
    "section": "Table 680.9(A)",
    "citation": "NEC 2023 · Table 680.9(A)",
    "prompt": "Under NEC 2023 Table 680.9(A), what is the minimum vertical clearance for insulated overhead utility service-drop conductors (0–750V to ground) passing directly over a residential swimming pool water surface?",
    "options": [
      "12 feet",
      "18 feet",
      "15 feet",
      "22.5 feet (22 ft 6 in) in any direction to the water level, edge of water, base of diving platform, or anchored raft!"
    ],
    "correctIndex": 3,
    "takeaway": "Pool skimmers and rescue poles are 16–20 feet long! Table 680.9(A) requires overhead power conductors (0–750V) to maintain at least 22.5 FEET clearance in any direction from the water surface (and 14.5 feet above a diving platform/tower), while communications cables require 10 feet!",
    "examTrap": "Do NOT confuse 22.5 ft (overhead power conductors over a pool, Table 680.9(A)) with 12 ft (luminaires/ceiling fans over a pool, 680.22(B)(1)) or 18 ft (overhead service drop over a street, 230.24(B))!",
    "walkthrough": [
      "Open NEC 2023 Table 680.9(A) — Overhead Conductor Clearances.",
      "Row A (Clearance in any direction to water level/edge of water) for insulated 0–750V supply cables: 22.5 feet.",
      "Row B (Clearance above diving platform/tower): 14.5 feet.",
      "Field rule: Always look UP for overhead utility drops before a builder digs a backyard pool — relocating an overhead service underground is often required!"
    ]
  },
  {
    "id": "rand-103",
    "topic": "Swimming Pools Art. 680",
    "section": "680.23(A)(3)",
    "citation": "NEC 2023 · 680.23(A)(3) & 680.2",
    "prompt": "Above what voltage (known as the 'Low-Voltage Contact Limit' in Article 680) MUST an underwater swimming pool luminaire be protected by a Class A GFCI?",
    "options": [
      "Over 15 volts AC RMS (sinusoidal) — any underwater pool luminaire operating above the 15V AC low-voltage contact limit MUST have GFCI protection!",
      "Over 50 volts AC",
      "Over 120 volts AC only",
      "Over 30 volts AC"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 680.2 defines the Low-Voltage Contact Limit for wet/submerged pool locations as 15V RMS sinusoidal AC (30V DC). Under 680.23(A)(3), EVERY underwater luminaire operating above 15V AC MUST be protected by a Class A GFCI — and even for 12V LED pool lights, the 120V primary of the pool transformer should be GFCI-protected as best practice!",
    "examTrap": "Do not confuse general NEC low voltage (50V) or dry-location contact limit (30V) with the Article 680 pool LOW-VOLTAGE CONTACT LIMIT: 15V AC!",
    "walkthrough": [
      "Open NEC 2023 680.2 — Definition: Low-Voltage Contact Limit (15V RMS sinusoidal AC / 30V continuous DC).",
      "Open NEC 2023 680.23(A)(3) — GFCI Protection for Underwater Luminaires.",
      "Rule: Required for all branch circuits supplying underwater luminaires operating at voltages GREATER than the low-voltage contact limit (15V AC).",
      "Field rule: Always use a listed swimming-pool-rated isolation transformer (680.23(A)(2)) for 12V LED pool lights — never a standard landscape lighting transformer!"
    ]
  },
  {
    "id": "rand-104",
    "topic": "Solar PV Art. 690",
    "section": "705.12(B)(3)(2)",
    "citation": "NEC 2023 · 705.12(B)(3)(2)",
    "prompt": "CALCULATION: A residential 200A-rated panelboard busbar has its main breaker DERATED from 200A down to 175A (because the home's Article 220 load calc is only 155A). Under the 120% Busbar Rule (705.12(B)(3)(2)), what is the MAXIMUM standard solar PV backfeed breaker now permitted at the opposite end of the busbar?",
    "options": [
      "40A",
      "70A",
      "60A ((200A × 120%) - 175A = 240A - 175A = 65A → largest standard breaker ≤ 65A is 60A!)",
      "80A"
    ],
    "correctIndex": 2,
    "takeaway": "Derating a 200A main breaker to 175A on a 200A-rated busbar unlocks 25A more solar backfeed capacity: (200A × 1.20) - 175A = 240A - 175A = 65A max! Because 65A is NOT a standard breaker size (240.6(A)) and you CANNOT exceed 120%, select the largest standard breaker ≤ 65A: 60A!",
    "examTrap": "Do NOT round 65A UP to 70A (175A + 70A = 245A > 240A, which violates the 120% hard ceiling!) — always round DOWN to 60A!",
    "walkthrough": [
      "Formula (705.12(B)(3)(2)): Max PV Breaker = (1.20 × Busbar Rating) - Main Breaker Rating.",
      "Calculate: (1.20 × 200A) - 175A = 240A - 175A = 65A hard ceiling.",
      "Check Table 240.6(A): 65A is not a standard breaker size (60A and 70A are).",
      "Round DOWN to stay ≤ 120%: 60A 2-pole PV backfeed breaker."
    ]
  },
  {
    "id": "rand-105",
    "topic": "Solar PV Art. 690",
    "section": "690.11",
    "citation": "NEC 2023 · 690.11",
    "prompt": "Under NEC 2023 Section 690.11, which solar PV DC circuits on or penetrating a building require listed DC Arc-Fault Circuit Protection (PV AFCI)?",
    "options": [
      "Only commercial solar arrays over 1,000V DC",
      "Only ground-mounted solar arrays",
      "All AC microinverter circuits",
      "PV systems with DC circuits operating at 80 volts DC or greater between any two conductors (typically built right into modern string inverters!)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 690.11 requires listed PV DC Arc-Fault Circuit Protection for all PV systems with DC circuits operating at 80V DC or greater between any two conductors (whether on a roof or ground-mounted!), detecting dangerous series DC arcs in loose MC4 connectors before they ignite a roof fire!",
    "examTrap": "Microinverter systems (like Enphase) keep DC voltage under ~50V per module right at the panel and convert to 240V AC on the roof, so they stay below the 80V DC threshold!",
    "walkthrough": [
      "Open NEC 2023 Section 690.11 — Arc-Fault Circuit Protection (Direct Current).",
      "Threshold: PV system DC circuits operating at 80V DC or greater.",
      "Purpose: Detects and interrupts series DC arcs from corroded/mismatched MC4 connectors or damaged PV wire.",
      "Field rule: NEVER mate MC4 connectors from two different manufacturers (e.g., Staubli to Amphenol) — mismatched connectors are the #1 cause of rooftop PV arc fires!"
    ]
  },
  {
    "id": "rand-106",
    "topic": "Solar PV Art. 690",
    "section": "705.11",
    "citation": "NEC 2023 · 705.11",
    "prompt": "When a large commercial or residential solar PV system exceeds the 120% busbar rule of a main panelboard, how does NEC 2023 Section 705.11 allow connecting the PV system WITHOUT replacing the main panelboard?",
    "options": [
      "Via a Supply-Side (Line-Side) Connection ahead of the service disconnecting means, using listed connectors, with a dedicated service-rated PV disconnect and OCPD located within 10 feet of the tap (and total PV rating not exceeding the service rating!)",
      "By double-tapping the main breaker lugs with a standard wire nut",
      "By bypassing the utility meter",
      "Supply-side connections are prohibited by NEC 2023"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 705.11 permits Supply-Side (Line-Side) Connections ahead of the building's main service disconnect! Because PV current flows directly to the utility meter without passing through the panelboard busbar, the 120% busbar rule doesn't apply — provided you use listed insulation-piercing/tap connectors, service-rated conductors (min #6 Cu), and a service-rated fused PV disconnect within 10 feet!",
    "examTrap": "Never pierce or modify an existing meter-main busbar unless the manufacturer explicitly lists a line-side tap kit (110.3(B))!",
    "walkthrough": [
      "Open NEC 2023 Section 705.11 — Supply-Side Source Connections.",
      "Advantage: Bypasses the 705.12(B)(3)(2) 120% panelboard busbar limit.",
      "Key rules: Min #6 AWG Cu (or #4 Al) conductors, ≤10 ft to service-rated PV disconnect/OCPD, listed tap connectors.",
      "Field rule: Always check local Florida utility (FPL/Duke/TECO) interconnection rules before designing a line-side tap."
    ]
  },
  {
    "id": "rand-107",
    "topic": "Solar PV Art. 690",
    "section": "706.15(A)",
    "citation": "NEC 2023 · 706.15(A)",
    "prompt": "When installing a residential Energy Storage System (ESS, such as a Tesla Powerwall or Enphase IQ Battery) inside a Florida garage, what outdoor emergency disconnect rule does NEC 2023 Section 706.15(A) require for one- and two-family dwellings?",
    "options": [
      "No outdoor disconnect is required for batteries",
      "Only a breaker inside the garage is required",
      "An ESS disconnecting means (or remote emergency shutdown initiation device) MUST be located at a readily accessible OUTDOOR location (grouped with the 230.85 service emergency disconnect!) so firefighters can kill battery power before entering!",
      "Batteries can never be installed inside a garage"
    ],
    "correctIndex": 2,
    "takeaway": "Even after a firefighter throws the main utility disconnect outside a burning home, a garage battery wall keeps the house energized at 240V! NEC 2023 706.15(A) mandates a readily accessible OUTDOOR ESS disconnecting means (or remote-actuated emergency shutdown initiation switch) for all one- and two-family dwellings!",
    "examTrap": "Also check IRC/FBC-R R328 battery spacing and vehicle-impact bollard rules when mounting Powerwalls on a garage wall where a car could hit them!",
    "walkthrough": [
      "Open NEC 2023 706.15(A) — Disconnecting Means (Energy Storage Systems).",
      "For one- and two-family dwellings: Readily accessible outdoor location required.",
      "Can be a lockable disconnect switch or a remote emergency shutdown switch clearly labeled 'ENERGY STORAGE SYSTEM EMERGENCY SHUTDOWN'.",
      "Field rule: Group the PV rapid shutdown, ESS shutdown, and 230.85 main emergency disconnect together on the exterior wall by the meter."
    ]
  },
  {
    "id": "rand-108",
    "topic": "Solar PV Art. 690",
    "section": "690.13(A) & (B)",
    "citation": "NEC 2023 · 690.13(A) & (B)",
    "prompt": "Where must the PV System Disconnecting Means be located, and how must it be marked under NEC 2023 Section 690.13?",
    "options": [
      "In the attic next to the roof penetration",
      "Inside a locked master bedroom closet",
      "Only on the roof beside the panels",
      "In a READILY ACCESSIBLE location (exterior or interior nearest point of entrance), permanently marked 'PV SYSTEM DISCONNECT', and clearly indicating whether it is in the OPEN (OFF) or CLOSED (ON) position!"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 690.13(A) & (B) require the PV system disconnecting means to be readily accessible (never in an attic or bathroom!), permanently marked to identify it as a PV system disconnect, and plainly indicating whether it is OPEN or CLOSED.",
    "examTrap": "If BOTH line and load terminals of a PV disconnect can remain energized in the open position (e.g., utility on one side, PV/battery on the other), 690.13(B) ALSO requires a permanent warning placard: 'WARNING: ELECTRIC SHOCK HAZARD. TERMINALS ON THE LINE AND LOAD SIDES MAY BE ENERGIZED IN THE OPEN POSITION'!",
    "walkthrough": [
      "Open NEC 2023 690.13(A): Readily accessible location.",
      "Open NEC 2023 690.13(B): Permanently marked 'PV SYSTEM DISCONNECT' (plus dual-energized warning if applicable).",
      "Open NEC 2023 690.13(E): Simultaneously disconnects all ungrounded conductors.",
      "Field rule: Order UV-resistant engraved red phenolic solar placard kits for every PV permit."
    ]
  },
  {
    "id": "rand-109",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "700.12(I)",
    "citation": "NEC 2023 · 700.12(I)(2) (Unit Equipment)",
    "prompt": "On a commercial office TI, you wire battery-backup emergency egress lights ('bug-eyes' / unit equipment) in a hallway. Which branch circuit MUST feed those battery-backup emergency lights under NEC 2023 Section 700.12(I)(2)?",
    "options": [
      "The SAME branch circuit that supplies the normal lighting in that area, tapped AHEAD of any local wall switches (so if the hallway lighting breaker trips, the emergency bug-eyes immediately sense loss of power and turn ON — AND flipping the wall switch doesn't drain the battery!)",
      "A completely separate dedicated circuit from a different panel",
      "The load side of the hallway occupancy sensor",
      "A nearby 20A receptacle circuit"
    ],
    "correctIndex": 0,
    "takeaway": "Think about the safety physics! If a hallway lighting breaker trips at night, a battery bug-eye wired to a DIFFERENT circuit wouldn't know the hallway went dark — it would stay OFF while people trip in the dark! NEC 700.12(I)(2) requires unit equipment to be connected to the SAME branch circuit serving the normal lighting in that area, AHEAD of any local switches, with at least 90 minutes of battery runtime!",
    "examTrap": "Wiring emergency bug-eyes to the LOAD side of a wall switch or occupancy sensor drains the battery every night when the office closes — always bring an unswitched constant hot from the same lighting circuit!",
    "walkthrough": [
      "Open NEC 2023 700.12(I)(2) — Unit Equipment (Branch-Circuit Connection).",
      "Rule: Connected to the SAME branch circuit serving the normal lighting in the area, AHEAD of any local switches.",
      "Runtime requirement (700.12(C)): Full rating for at least 1-1/2 hours (90 minutes).",
      "Field rule: Remember the narrow exception: if an area has 3 or more normal lighting circuits, a separate emergency unit-equipment circuit from the same panelboard with a lock-on device is allowed."
    ]
  },
  {
    "id": "rand-110",
    "topic": "Commercial Lighting & Controls",
    "section": "410.10(D)",
    "citation": "NEC 2023 · 410.10(D)",
    "prompt": "In a residential or hotel bathroom, what is the 'Bathtub and Shower Zone' defined by NEC 2023 Section 410.10(D) where cord-connected luminaires, hanging pendants, chandeliers, track lighting, and ceiling-suspended paddle fans are STRICTLY PROHIBITED?",
    "options": [
      "2 feet horizontally and 7 feet vertically from the tub rim",
      "6 feet horizontally and 10 feet vertically from the tub rim",
      "3 feet horizontally and 8 feet vertically from the top of the bathtub rim or shower stall threshold!",
      "Directly over the tub only, up to 6 feet"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 410.10(D) creates a strict 'No-Hang Zone' extending 3 FEET HORIZONTALLY and 8 FEET VERTICALLY from the top of the bathtub rim or shower stall threshold! No hanging chandeliers, pendants, cord-hung lights, track lighting, or ceiling fans are allowed inside that 3'×8' zone! (Recessed wet-location LED cans ARE allowed inside the zone.)",
    "examTrap": "Interior designers LOVE putting low-hanging chandeliers 7 feet above freestanding soaking tubs! Catching that 3'×8' violation on the plans saves a huge argument at final inspection!",
    "walkthrough": [
      "Open NEC 2023 410.10(D) — Bathtub and Shower Areas.",
      "Zone dimensions: 3 feet horizontally × 8 feet vertically from the top of the tub rim or shower threshold.",
      "Prohibited inside zone: Cord-connected luminaires, chain/cable/cord-suspended luminaires (chandeliers/pendants), track lighting, and paddle fans.",
      "Permitted inside zone: Recessed luminaires listed for DAMP locations (or WET locations if subject to shower spray!)."
    ]
  },
  {
    "id": "rand-111",
    "topic": "Commercial Lighting & Controls",
    "section": "404.2(B)",
    "citation": "NEC 2023 · 404.2(B)",
    "prompt": "Why does NEC 2023 Section 404.2(B) strictly prohibit wiring a single-pole wall light switch in the GROUNDED (NEUTRAL) conductor instead of the ungrounded (hot) conductor?",
    "options": [
      "Neutrals carry more amperage than hot wires",
      "White wires don't fit on brass switch screws",
      "Switches only work on black insulation",
      "Switching the neutral leaves the luminaire socket and wiring CONTINUOUSLY ENERGIZED at 120V to ground even when the wall switch is turned OFF — creating a lethal shock trap when changing a bulb!"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 404.2(B) mandates that switches and circuit breakers shall NOT disconnect the grounded (neutral) conductor of a circuit (unless simultaneously opening all ungrounded conductors, like a gas-pump disconnect!). Always break the HOT (ungrounded) wire at every switch!",
    "examTrap": "On old-house troubleshooting calls, if a ceiling fixture still shocks you with the wall switch OFF, immediately test for a 'switched neutral'!",
    "walkthrough": [
      "Open NEC 2023 404.2(B) — Grounded Conductors (Switches).",
      "Rule: Switches shall NOT disconnect the grounded conductor unless simultaneously disconnecting all ungrounded conductors.",
      "Safety physics: Breaking the neutral stops current flow (light turns off), but the hot wire keeps the entire fixture energized at 120V to ground!",
      "Field rule: Always verify hot-to-ground is 0V with a contact voltage tester before touching any fixture."
    ]
  },
  {
    "id": "rand-112",
    "topic": "GFCI & AFCI",
    "section": "406.4(D)(2)",
    "citation": "NEC 2023 · 406.4(D)(2)(b) & (c)",
    "prompt": "During a service call at a 1950s Florida home wired with old 2-wire ungrounded cloth Romex (no EGC in the box), the homeowner wants 3-prong receptacles without rewiring the whole house. How does NEC 2023 Section 406.4(D)(2) legally permit this?",
    "options": [
      "Install a GFCI-type 3-prong receptacle (or protect downstream 3-prong receptacles from the load side of a GFCI) WITHOUT connecting any EGC, and affix the required 'No Equipment Ground' (and 'GFCI Protected' on downstream outlets) labels!",
      "Install a 'bootleg ground' jumper wire from the neutral screw to the green ground screw",
      "Install standard 3-prong receptacles with no GFCI",
      "3-prong receptacles can never be installed on ungrounded circuits"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 406.4(D)(2)(b) & (c) allow replacing old 2-prong ungrounded outlets with GFCI-protected 3-prong receptacles — with NO ground wire connected — provided you apply the 'No Equipment Ground' sticker (and 'GFCI Protected' on downstream outlets)! NEVER install a 'bootleg ground' (neutral-to-ground jumper), which energizes appliance metal frames if the neutral ever opens!",
    "examTrap": "A bootleg ground fools a cheap 3-light outlet tester into showing 'Correct,' but it is a deadly code violation! Always verify GFCI replacement + 'No Equipment Ground' label.",
    "walkthrough": [
      "Open NEC 2023 406.4(D)(2) — Non-Grounding-Type Receptacles (Replacements).",
      "Legal option (b): Replace with a GFCI receptacle marked 'No Equipment Ground'.",
      "Legal option (c): Replace downstream outlets with 3-prong receptacles fed from GFCI load side, marked 'GFCI Protected' AND 'No Equipment Ground'.",
      "Strict prohibition: NEVER jumper neutral to ground inside an outlet box!"
    ]
  },
  {
    "id": "rand-113",
    "topic": "Services & Working Space",
    "section": "408.3(E) & 110.15",
    "citation": "NEC 2023 · 110.15 & 408.3(E)(1)",
    "prompt": "On a 240/120V three-phase 4-wire HIGH-LEG DELTA commercial service (common in older Florida industrial/warehouse bays), which phase MUST the 208V-to-ground 'high leg' be placed on inside the panelboard, and what color MUST it be permanently marked?",
    "options": [
      "Phase A, marked RED",
      "Phase C, marked BLUE",
      "Phase B (center busbar), permanently marked ORANGE (by outer finish, tagging, or other effective means at every point where a connection is made if the neutral is present)!",
      "Any phase, marked YELLOW"
    ],
    "correctIndex": 2,
    "takeaway": "In a 240/120V 4-wire center-tapped delta system, Phases A and C are 120V to neutral, while the 'wild / high leg' is 208V to neutral (120 × √3 = 208V)! NEC 408.3(E)(1) requires the high leg on PHASE B (center) inside panelboards/switchboards, and NEC 110.15 requires it to be durably marked ORANGE!",
    "examTrap": "Accidentally landing a 120V single-pole breaker on the orange Phase B high leg blasts 208V into every 120V computer and light on that circuit! (Note: inside METER SOCKETS, utilities place the high leg on the RIGHT / Phase C, then you swap it to Phase B at the main panel!)",
    "walkthrough": [
      "Check voltage on high-leg delta: A-to-N = 120V, C-to-N = 120V, High-Leg-to-N = 208V.",
      "Open NEC 2023 110.15: High-leg conductor must be durably marked ORANGE.",
      "Open NEC 2023 408.3(E)(1): High leg MUST be on the B-phase (center) bus in switchboards and panelboards.",
      "Field rule: NEVER land a 120V single-pole breaker on Phase B of a 240/120V high-leg delta panel!"
    ]
  },
  {
    "id": "rand-114",
    "topic": "Conductors & Ampacity",
    "section": "Ohm's Law & Power",
    "citation": "Electrical Theory · Ohm's Law (P = E²/R)",
    "prompt": "CALCULATION: You are troubleshooting a 240V, 4,800W electric water heater element with your multimeter (power OFF, element disconnected). What should the heating element's resistance read in ohms, and what current does it draw at 240V?",
    "options": [
      "24 ohms and 10A",
      "6 ohms and 40A",
      "48 ohms and 5A",
      "12 ohms and 20A (I = P / E = 4,800 / 240 = 20A; R = E / I = 240 / 20 = 12 ohms!)"
    ],
    "correctIndex": 3,
    "takeaway": "Every field electrician uses this daily: I = P ÷ E = 4,800W ÷ 240V = 20A. Then R = E ÷ I = 240V ÷ 20A = 12.0 ohms (or directly R = E² ÷ P = 57,600 ÷ 4,800 = 12 ohms). If your meter reads OL (infinite), the element is burned open; if it reads ~12Ω, the element is healthy!",
    "examTrap": "Watch what happens if you feed a 240V 4,800W (12Ω) element at 208V instead of 240V: P = 208² / 12 = 3,605W (25% LESS heat!) — resistance stays constant at 12Ω!",
    "walkthrough": [
      "Find current using Watt's Law: I = P ÷ E = 4,800W ÷ 240V = 20A.",
      "Find resistance using Ohm's Law: R = E ÷ I = 240V ÷ 20A = 12 ohms.",
      "Verify with R = E² ÷ P: (240 × 240) ÷ 4,800 = 57,600 ÷ 4,800 = 12 ohms.",
      "Field rule: Always de-energize, lock out, and disconnect at least one lead before measuring resistance with an ohmmeter!"
    ]
  },
  {
    "id": "rand-115",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "3-Phase Power Formula",
    "citation": "Electrical Theory · 3-Phase AC Power",
    "prompt": "CALCULATION: A balanced 208V three-phase commercial motor load draws 50A per phase at a 0.85 lagging power factor. What is the real power consumed in kilowatts (kW)?",
    "options": [
      "15.31 kW (kW = (1.732 × 208V × 50A × 0.85) ÷ 1,000 = 15.31 kW)",
      "18.01 kW (apparent power kVA — forgot power factor!)",
      "8.84 kW (forgot √3 = 1.732!)",
      "26.52 kW"
    ],
    "correctIndex": 0,
    "takeaway": "Three-phase real power is P (kW) = (√3 × V_L × I_L × PF) ÷ 1,000 = (1.732 × 208 × 50 × 0.85) ÷ 1,000 = 15,310.9 ÷ 1,000 = 15.31 kW! (Without PF, 1.732 × 208 × 50 ÷ 1,000 = 18.01 kVA apparent power.)",
    "examTrap": "Always check whether the exam asks for kVA (apparent power — NO power factor) or kW (real/true power — MULTIPLY by power factor)!",
    "walkthrough": [
      "Write the 3-phase real power formula: kW = (1.732 × V × I × PF) ÷ 1,000.",
      "Plug in values: V = 208V, I = 50A, PF = 0.85.",
      "Calculate numerator: 1.732 × 208 × 50 × 0.85 = 15,310.88 watts.",
      "Divide by 1,000: 15.31 kW."
    ]
  },
  {
    "id": "rand-116",
    "topic": "Commercial Lighting & Controls",
    "section": "210.20(A)",
    "citation": "NEC 2023 · 210.20(A)",
    "prompt": "CALCULATION: On a commercial office TI, you are laying out 120V LED troffers that run 10 hours a day (continuous load) on a standard 20A branch circuit (not 100%-rated). What is the MAXIMUM connected continuous lighting load in amps and VA you can put on ONE 20A, 120V circuit?",
    "options": [
      "20A (2,400 VA)",
      "12A (1,440 VA)",
      "16A (1,920 VA — because 20A ÷ 1.25 = 16A max continuous load, and 16A × 120V = 1,920 VA!)",
      "15A (1,800 VA)"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 210.20(A), a standard circuit breaker must be rated ≥ 125% of continuous loads (which equals an 80% maximum loading limit!): 20A × 0.80 = 16A max continuous load → 16A × 120V = 1,920 VA (or 16A × 277V = 4,432 VA on a 277V commercial lighting circuit!).",
    "examTrap": "Loading a 20A commercial lighting circuit to 2,200 VA (18.3A) trips standard thermal-magnetic breakers after 3–4 hours of continuous heat buildup!",
    "walkthrough": [
      "Identify load type: Runs 10 hours/day (≥ 3 hours) → Continuous Load (Art. 100).",
      "Apply NEC 210.20(A): Max continuous load = 80% of 20A = 16A (check: 16A × 125% = 20A).",
      "Convert to VA at 120V: 16A × 120V = 1,920 VA.",
      "Field rule: On 277V 20A commercial LED circuits, 16A × 277V = 4,432 VA — over 100 modern 40W LED troffers could fit on one circuit, so always split by room/zone for control and maintainability!"
    ]
  },
  {
    "id": "rand-117",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 489.517",
    "citation": "Florida Statutes · 489.517 (ECLB Renewal)",
    "prompt": "Under Florida Statutes Section 489.517, how many hours of board-approved Continuing Education (CE) must a Florida Certified Electrical Contractor (EC) complete every 2-year renewal cycle to keep their license active?",
    "options": [
      "4 hours every 2 years",
      "24 hours every year",
      "No CE is required after passing the EC exam",
      "11 hours every 2 years (including technical/NEC, workers' compensation, workplace safety, business practices, Florida laws/rules, and false-alarm prevention where applicable)"
    ],
    "correctIndex": 3,
    "takeaway": "Florida EC licenses renew biennially (every 2 years, August 31 of even-numbered years) and require 11 hours of ECLB-approved continuing education (7 technical + 1 workers' comp + 1 workplace safety + 1 business practices + 1 FL laws/rules; alarm contractors add false-alarm prevention).",
    "examTrap": "Missing the August 31 renewal deadline puts your EC license in Delinquent status — pulling a permit on a delinquent license is a punishable violation under 489.533!",
    "walkthrough": [
      "Check FL Stat. 489.517(3)(a) — Continuing Education for Electrical Contractors.",
      "Requirement: 11 classroom hours of board-approved CE every 2-year renewal cycle.",
      "Includes: Technical/NEC (min 7 hrs), Workers' Comp, Workplace Safety, Business Practices, and FL Laws/Rules.",
      "Compliance rule: Renew early every even-numbered year before August 31!"
    ]
  },
  {
    "id": "rand-118",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 489.521(7)(b)",
    "citation": "Florida Statutes · 489.521(7)(b)",
    "prompt": "Under Florida Statutes Section 489.521(7)(b), where MUST a Florida electrical contractor display their state EC certification or registration number?",
    "options": [
      "On ALL offers of services, business proposals, bids, contracts, advertisements, websites, and commercial work vehicles (trucks/vans)!",
      "Only on building permit applications",
      "Only on the office wall certificate",
      "Only on residential proposals, not commercial bids"
    ],
    "correctIndex": 0,
    "takeaway": "FL Stat. 489.521(7)(b) mandates displaying your EC license number on EVERY bid, proposal, contract, advertisement, website, business card, and lettered commercial vehicle! DBPR investigators routinely issue fines for unmarked vans or ads missing the EC number.",
    "examTrap": "Even social media ads, yard signs, and email proposals count as 'advertisements / offers of services' under Florida law — always keep our EC license number right in the header/footer!",
    "walkthrough": [
      "Open FL Stat. 489.521(7)(b) — Display of License Number.",
      "Required on: All bids, proposals, contracts, advertisements, and commercial vehicles.",
      "Penalty: DBPR citation and administrative fine per violation.",
      "Compliance rule: Verify every Sharma Electric & HVAC proposal, truck wrap, and website page displays the active FL EC license number."
    ]
  },
  {
    "id": "rand-119",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. Ch. 556 (Sunshine 811)",
    "citation": "Florida Statutes · Ch. 556 (Underground Facility Damage Prevention)",
    "prompt": "Before trenching an underground electrical feeder or driving ground rods on a Florida jobsite, how much advance notice MUST you give Sunshine 811 under Florida Statutes Chapter 556 (excluding weekends and legal holidays)?",
    "options": [
      "24 hours notice",
      "No notice is needed for hand digging or ground rods",
      "At least 2 FULL BUSINESS DAYS before beginning excavation (10 full business days for underwater excavations) — and you must wait for positive response marks before digging!",
      "7 business days notice"
    ],
    "correctIndex": 2,
    "takeaway": "Florida's Underground Facility Damage Prevention and Safety Act (Ch. 556) requires calling 811 (Sunshine 811) at least TWO FULL BUSINESS DAYS (not counting the day you call, weekends, or holidays!) before ANY mechanized digging, trenching, or driving 8-ft ground rods — and hand-digging within the 24-inch tolerance zone of marked utilities!",
    "examTrap": "Driving an 8-foot copper ground rod straight through a buried 2-inch natural gas main or high-pressure fiber trunk line without an 811 ticket makes the contractor 100% liable for massive damages and explosions!",
    "walkthrough": [
      "Open FL Stat. 556.105(1)(a): Notify Sunshine 811 not less than 2 full business days before excavating (not more than 10 business days prior).",
      "Wait for Positive Response from all listed member utilities before breaking ground.",
      "Tolerance zone (556.102(13)): 24 inches on either side of the outer edge of marked facilities — use careful hand/vacuum digging only!",
      "Field rule: Call in 811 tickets 3–4 days ahead of every underground rough-in and service upgrade."
    ]
  },
  {
    "id": "rand-120",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.85",
    "citation": "NEC 2023 · 240.85",
    "prompt": "Why can you NOT install a 'slash-rated' 120/240V 2-pole circuit breaker on a 240V three-phase corner-grounded delta OR across the 208V-to-ground high leg of a 240/120V high-leg delta system?",
    "options": [
      "Slash-rated breakers are only for 15A circuits",
      "Slash-rated breakers are only for residential loadcenters",
      "There is no difference between 120/240V and straight 240V breakers",
      "Under NEC 240.85, a slash-rated '120/240V' breaker can ONLY be used on systems where the nominal voltage TO GROUND does not exceed the LOWER value (120V) — on a corner-grounded or high-leg delta (208V/240V to ground), you MUST install a STRAIGHT-RATED '240V' breaker!"
    ],
    "correctIndex": 3,
    "takeaway": "Memorize NEC 240.85! A slash-rated breaker (like '120/240V' or '480Y/277V') means ONE pole alone is only tested to interrupt the LOWER voltage to ground (120V or 277V). On a 240V high-leg delta (Phase B = 208V to ground!) or 480V ungrounded delta (480V to ground!), a single-pole ground fault exceeds the lower slash rating and can explode the breaker — you MUST use a STRAIGHT-RATED '240V' or '480V' breaker!",
    "examTrap": "Grabbing a standard residential 120/240V 2-pole breaker out of the truck and snapping it onto Phase B (the orange 208V-to-ground high leg!) of a commercial 240/120V delta panel violates 240.85!",
    "walkthrough": [
      "Open NEC 2023 Section 240.85 — Applications (Circuit Breakers).",
      "Slash-rated (e.g., 120/240V): Nominal voltage to ground ≤ lower value (120V), phase-to-phase ≤ higher value (240V).",
      "Straight-rated (e.g., 240V or 480V): Can be applied on ANY system where nominal voltage between any two conductors does not exceed the breaker's rating (including high-leg and corner-grounded delta!).",
      "Field rule: Always order straight-rated 240V breakers for 240/120V high-leg delta panels and straight-rated 480V breakers for ungrounded/corner-grounded 480V delta panels."
    ]
  }
];
