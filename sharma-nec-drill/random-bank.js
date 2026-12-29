// Separate Random Practice bank — 200 dedicated NEC 2023 + FL FBC questions.
// Must not overlap scheduled daily questions (Days 1–40).
window.NEC_RANDOM_QUESTIONS = [
  {
    "id": "rand-001",
    "topic": "GFCI & AFCI",
    "section": "210.8(A)(5)",
    "citation": "NEC 2023 · 210.8(A)(5)",
    "prompt": "While rewiring a rare walk-out basement level of a North Florida hillside custom residence that includes a finished media room, a finished guest bedroom, and an unfinished mechanical storage area, which 125V through 250V receptacles in the basement require Class A GFCI protection under NEC 2023 Section 210.8(A)(5)?",
    "options": [
      "Only receptacles in the unfinished mechanical storage area",
      "Only receptacles within 6 feet of a sump pit or laundry sink",
      "All receptacles in both finished and unfinished basement areas",
      "Only 125V 15A/20A receptacles; 250V receptacles are exempt"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 2023 Section 210.8(A)(5) requires Class A GFCI protection for ALL 125V through 250V receptacles (rated 150V or less to ground) located anywhere in a dwelling basement—both finished and unfinished areas.",
    "examTrap": "Applying the pre-2020 rule ('unfinished basements only') fails NEC 2023 inspection; the word 'unfinished' was removed so EVERY basement receptacle now needs GFCI protection.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 210.8(A)(5) lists 'Basements' without distinguishing between finished habitable rooms and unfinished storage areas.",
      "Check voltage scope: Section 210.8(A) covers all 125V through 250V receptacles supplied by single-phase branch circuits rated 150 volts or less to ground.",
      "Check AFCI interaction: Finished basement media rooms and bedrooms also require AFCI protection per 210.12(B), making dual-function AFCI/GFCI breakers the cleanest solution.",
      "Field takeaway: Concrete foundation slabs below grade hold moisture and stay directly coupled to earth—putting every basement receptacle on GFCI eliminates lethal shock paths."
    ]
  },
  {
    "id": "rand-002",
    "topic": "GFCI & AFCI",
    "section": "210.8(A)(8)",
    "citation": "NEC 2023 · 210.8(A)(8) & 555.35",
    "prompt": "You are wiring a private residential boathouse and covered canal boat-lift platform behind a Cape Coral waterfront home, installing two 120V, 20A convenience receptacles and one 240V, 30A boat-lift motor circuit. Under NEC 2023 Section 210.8(A)(8), which receptacles in the boathouse require GFCI protection?",
    "options": [
      "All 125V–250V receptacles supplied by ≤150V-to-ground circuits",
      "Only 120V receptacles mounted within 6 feet of canal water",
      "Only receptacles mounted below the 100-year flood datum line",
      "Only 120V 15A/20A receptacles; 240V lift outlets are exempt"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 2023 Section 210.8(A)(8) mandates Class A GFCI protection for ALL 125V through 250V receptacles supplied by single-phase branch circuits rated 150V or less to ground located in residential boathouses—and 210.8(C) extends GFCI to boat hoists up to 240V!",
    "examTrap": "Leaving a 240V boat-lift receptacle or hardwired hoist off GFCI protection creates a deadly Electric Shock Drowning (ESD) hazard in Florida canals and violates both 210.8(A)(8) and 210.8(C).",
    "walkthrough": [
      "Rule lookup (Boathouses): NEC 2023 Section 210.8(A)(8) requires Class A GFCI protection for all 125V through 250V receptacles (≤150V to ground) in dwelling boathouses.",
      "Rule lookup (Boat Hoists): NEC 2023 Section 210.8(C) separately mandates GFCI protection for outlets supplying boat hoists installed in dwelling unit locations at 240V or less.",
      "Verify voltage check: A 120/240V split-phase circuit is 120V to ground (≤150V to ground), so both the 120V duplexes and 240V boat-lift circuit require Class A GFCI protection.",
      "Field takeaway: Use 2-pole Class A GFCI breakers (and marine-grade stainless/PVC enclosures) on every Florida canal dock and boat lift—saltwater corrosion turns tiny insulation leaks into lethal water gradients."
    ]
  },
  {
    "id": "rand-003",
    "topic": "GFCI & AFCI",
    "section": "210.8(B)(4)",
    "citation": "NEC 2023 · 210.8(B)(4)",
    "prompt": "On an outdoor commercial warehouse loading dock in Jacksonville, you install a 208V, 30A three-phase outdoor locking receptacle (120V to ground) to power a portable pallet wrapper, plus two 125V, 20A duplex receptacles. Under NEC 2023 Section 210.8(B)(4), does the 208V, 30A three-phase outdoor receptacle require GFCI protection?",
    "options": [
      "No; 210.8(B) GFCI applies only to single-phase 125V outlets",
      "Yes, only if mounted within 6 feet of a washdown hose bib",
      "No; locking-type commercial receptacles are exempt from GFCI",
      "Yes; 210.8(B) covers 3-phase outlets ≤100A and ≤150V to ground"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 2023 Section 210.8(B)(4) mandates Class A GFCI protection for outdoor non-dwelling receptacles on single-phase circuits ≤50A (≤150V to ground) AND three-phase circuits rated 100A or less (≤150V to ground)—which includes 208Y/120V 3-phase 30A outlets.",
    "examTrap": "Assuming three-phase or twist-lock commercial receptacles are exempt from GFCI is outdated—since NEC 2017/2020/2023, 208Y/120V three-phase receptacles up to 100A outdoors MUST have GFCI protection.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 210.8(B) applies to all non-dwelling occupancies, including commercial outdoor locations under 210.8(B)(4).",
      "Check three-phase threshold: Section 210.8(B)(2) covers three-phase receptacles rated 150 volts or less to ground and 100 amperes or less.",
      "Verify circuit specs: A 208Y/120V three-phase, 30A receptacle is 120V to ground (≤150V) and 30A (≤100A), so Class A GFCI protection is mandatory (no locking-receptacle exemption exists).",
      "Field takeaway: Order a 3-pole 30A Class A GFCI breaker (or listed 3-phase portable/panel GFCI device) during estimating—a 3-pole GFCI breaker costs several hundred dollars and has long lead times."
    ]
  },
  {
    "id": "rand-004",
    "topic": "GFCI & AFCI",
    "section": "210.8(B)(10)",
    "citation": "NEC 2023 · 210.8(B)(10)",
    "prompt": "Inside a Tampa commercial restaurant's walk-in cooler washdown area and adjacent indoor car-wash bay (classified as indoor damp and wet locations), you are installing 125V, 20A receptacles for pressure washers and sanitation gear. Under NEC 2023 Section 210.8(B)(10), what protection is mandated?",
    "options": [
      "Standard circuit breakers only; 210.8(B) excludes indoor bays",
      "Class A GFCI protection for all indoor damp and wet locations",
      "Equipment GFPE (30 mA) only; Class A GFCI trips too easily",
      "AFCI protection only; GFCI applies strictly to outdoor walls"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 2023 Section 210.8(B)(10) explicitly requires Class A GFCI protection for personnel (4–6 mA trip threshold) for all covered receptacles in commercial/non-dwelling indoor damp and wet locations.",
    "examTrap": "Substituting a 30 mA GFPE breaker instead of a 4–6 mA Class A GFCI breaker in a commercial washdown bay fails inspection—30 mA can still cause ventricular fibrillation in a wet worker.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 210.8(B)(10) specifically lists 'Indoor damp and wet locations' as mandatory GFCI zones in all non-dwelling occupancies.",
      "Verify protection class: GFCI protection for personnel is defined in Article 100 as Class A (trips between 4 mA and 6 mA), NOT 30 mA GFPE.",
      "Verify enclosure rating: Combine Class A GFCI protection with Weather-Resistant (WR) receptacles and NEMA 4X or extra-duty wet-location in-use covers per 406.9(B)(1).",
      "Field takeaway: Put the GFCI breaker inside the dry electrical room panel rather than using a GFCI receptacle inside a chemical washdown bay—electronics last 10× longer out of the spray."
    ]
  },
  {
    "id": "rand-005",
    "topic": "GFCI & AFCI",
    "section": "210.8(A)(11)",
    "citation": "NEC 2023 · 210.8(A)(11)",
    "prompt": "On a Fort Lauderdale luxury residence with an indoor steam-shower mechanical alcove and an enclosed indoor damp mudroom/pet-wash station, you install a 125V, 20A duplex receptacle more than 6 feet from any sink. Under NEC 2023 Section 210.8(A)(11), does this residential indoor damp/wet location require GFCI protection?",
    "options": [
      "Yes; 210.8(A)(11) mandates GFCI for indoor damp/wet areas",
      "No; residential GFCI stops beyond 6 feet from a sink basin",
      "No; indoor damp/wet GFCI applies strictly to commercial jobs",
      "Yes, only if the receptacle is mounted below 48 inches AFF"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 2023 Section 210.8(A)(11) requires Class A GFCI protection for all covered 125V–250V receptacles in dwelling unit indoor damp and wet locations, regardless of distance from a sink.",
    "examTrap": "Relying only on the 6-foot sink rule (210.8(A)(7)) misses 210.8(A)(11), which covers every residential indoor damp or wet area such as pet-wash stations, indoor pools, and steam-room vestibules.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 210.8(A)(11) lists 'Indoor damp and wet locations' under mandatory dwelling-unit GFCI protection.",
      "Compare with 210.8(A)(7): Even when a receptacle sits more than 6 feet from a sink, if the space itself is subject to moisture, condensation, or washdown spray, 210.8(A)(11) triggers independently.",
      "Verify device specs: Pair Class A GFCI protection with a Tamper-Resistant (TR) and Weather-Resistant (WR) receptacle plus wet-location cover if subject to direct splash.",
      "Field takeaway: High-end Florida homes with dog-wash rooms, wine cellars, and humid indoor plant rooms are prime indoor damp/wet zones—GFCI protect every outlet in those rooms automatically."
    ]
  },
  {
    "id": "rand-006",
    "topic": "GFCI & AFCI",
    "section": "210.12(C)",
    "citation": "NEC 2023 · 210.12(C) & (D)",
    "prompt": "Your crew is roughing in 120V, 15A and 20A branch circuits supplying lighting and receptacle outlets inside guest rooms of a new Miami Beach boutique hotel and sleeping rooms of a Tampa university dormitory. Under NEC 2023 Sections 210.12(C) and (D), what arc-fault protection is required?",
    "options": [
      "AFCI required only in dwelling units; hotels/dorms exempt",
      "AFCI required for all 120V 15A/20A outlets in dorms & hotels",
      "AFCI required only for hotel suites with permanent cooking",
      "AFCI required for receptacles only; lighting is exempt"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 2023 Section 210.12(C) mandates AFCI protection for all 120V, single-phase, 15A and 20A branch circuits supplying outlets and devices in dormitory units, and 210.12(D) extends the same AFCI mandate to hotel/motel guest rooms, guest suites, and patient sleeping areas in nursing homes.",
    "examTrap": "Thinking AFCI stops at single-family homes and apartments misses 210.12(C) and (D)—forgetting AFCI breakers on a 100-room Florida hotel bid is a $10,000+ estimating disaster.",
    "walkthrough": [
      "Rule lookup (Dormitories): NEC 2023 Section 210.12(C) mandates AFCI protection for all 120V, 15A and 20A branch circuits supplying outlets and devices in dormitory bedrooms, living rooms, hallways, closets, bathrooms, and similar spaces.",
      "Rule lookup (Hotels/Motels): NEC 2023 Section 210.12(D) mandates AFCI protection for all 120V, 15A and 20A branch circuits supplying outlets and devices in guest rooms and guest suites of hotels and motels.",
      "Check scope: Covers BOTH receptacle outlets AND lighting/device outlets (not receptacles only).",
      "Field takeaway: Price Combination-Type AFCI (or Dual-Function AFCI/GFCI for bathrooms/kitchenettes) breakers on every Florida hotel, assisted-living, and college dorm project from day one."
    ]
  },
  {
    "id": "rand-007",
    "topic": "GFCI & AFCI",
    "section": "210.8(D)(9)",
    "citation": "NEC 2023 · 210.8(D)",
    "prompt": "On a new Florida single-family home permitted under NEC 2023, you are wiring a dedicated hardwired 120V, 20A circuit for a residential sump pump (and another for a dishwasher and microwave). Under NEC 2023 Section 210.8(D), does a hardwired residential sump pump or dishwasher require Class A GFCI protection?",
    "options": [
      "No; hardwired appliances are exempt from 210.8(D) GFCI",
      "No; GFCI applies only to appliances plugged into receptacles",
      "Yes for dishwashers only; hardwired sump pumps are exempt",
      "Yes; 210.8(D) mandates GFCI for listed appliances hardwired or cord"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 2023 Section 210.8(D) mandates Class A GFCI protection for specific appliances rated 150V or less to ground and 60A or less—INCLUDING dishwashers, sump pumps, wall-mounted ovens, dryers, and microwave ovens—whether cord-and-plug connected OR hardwired!",
    "examTrap": "Hardwiring a residential dishwasher or sump pump to dodge GFCI no longer works—NEC 2023 Section 210.8(D) explicitly covers ALL branch-circuit outlets (hardwired or receptacle) for listed specific appliances.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 210.8(D) requires GFCI protection for the branch circuit or outlet supplying listed specific appliances rated 150V or less to ground and 60A or less.",
      "Verify listed appliances: Section 210.8(D) includes sump pumps, dishwashers, automotive vacuum machines, drinking water coolers, tire inflation machines, electric ranges, wall-mounted ovens, counter-mounted cooking units, clothes dryers, and microwave ovens.",
      "Check hardwired vs. plug-in: Because 'outlet' (Article 100) includes hardwired junction boxes as well as receptacles, hardwiring does NOT bypass 210.8(D).",
      "Field takeaway: Use a readily accessible Class A GFCI circuit breaker (or dead-front GFCI above the counter) for hardwired dishwashers and sump pumps so the homeowner can test and reset it without crawling under a sink."
    ]
  },
  {
    "id": "rand-008",
    "topic": "Grounding & Bonding",
    "section": "250.53(G)",
    "citation": "NEC 2023 · 250.53(G)",
    "prompt": "While driving an 8-foot, 5/8-inch copper-clad steel ground rod for a 200A residential service in South Florida coral limestone, you hit impenetrable solid rock at 4 feet of depth. Under NEC 2023 Section 250.53(G), what are the TWO code-compliant ways to finish installing that 8-foot rod?",
    "options": [
      "Cut off the extra 4 feet or bend the top 90° under the sod",
      "Drive at an angle up to 60° or bury horizontally ≥18 in deep",
      "Drive at an angle up to 45° or bury horizontally ≥30 in deep",
      "Leave 4 feet exposed above grade and wrap in Schedule 80 PVC"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 250.53(G) requires at least 8 feet of a rod electrode to remain in contact with soil; when rock bottom is encountered, you may drive it at an oblique angle not exceeding 45° from vertical OR bury it horizontally in a trench at least 30 inches deep.",
    "examTrap": "Sawing an 8-foot ground rod in half when you hit coral rock violates 250.53(G) and triggers an immediate red tag—and remember, a single rod still requires a second rod ≥6 feet away unless verified ≤25 ohms (250.53(A)(2)).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 250.53(G) requires rod and pipe electrodes to be installed so at least 8 feet (2.44 m) of length is in contact with the soil.",
      "Option 1 when rock bottom is hit: Drive the full 8-foot rod at an oblique angle NOT TO EXCEED 45 degrees from vertical.",
      "Option 2 when rock bottom is hit: Bury the full 8-foot rod horizontally in a trench that is AT LEAST 30 inches (750 mm) deep.",
      "Field takeaway: In Miami-Dade and Monroe County coral rock, trenching horizontally at 30 inches (or using a rotary hammer drill with a ground-rod driver bit at a 45° angle) keeps the full 8 feet intact and passes every time."
    ]
  },
  {
    "id": "rand-009",
    "topic": "Grounding & Bonding",
    "section": "250.53(D)(2)",
    "citation": "NEC 2023 · 250.53(D)(2) & 250.52(A)(1)",
    "prompt": "On an older Tampa commercial building service upgrade, you bond the 400A service to an existing qualifying metal underground water pipe electrode (20 feet of buried copper main entering the building). Under NEC 2023 Section 250.53(D)(2), what additional grounding electrode requirement applies?",
    "options": [
      "Must be supplemented by at least one additional 250.52 electrode",
      "Water pipe alone is sufficient if resistance is under 25 ohms",
      "No supplemental electrode is needed when pipe is 2 inches wide",
      "Must be supplemented only if the service exceeds 800 amperes"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 250.53(D)(2) mandates that a metal underground water pipe electrode MUST ALWAYS be supplemented by at least one additional electrode listed in 250.52(A)(2)–(A)(8) (such as ground rods, building steel, or a Ufer)—and if supplemented by a single rod, you need TWO rods unless proven ≤25 ohms.",
    "examTrap": "Relying solely on a metal water pipe fails inspection because plumbers routinely cut out copper mains and splice in plastic PEX or PVC repair sections, destroying the building's earth connection.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 250.53(D)(2) requires every metal underground water pipe electrode to be supplemented by an additional electrode of a type specified in 250.52(A)(2) through 250.52(A)(8).",
      "Check rod-supplement rule (250.53(A)(2)): If the supplemental electrode is a rod, pipe, or plate, it must ALSO meet the 25-ohm rule—meaning you typically drive TWO 8-foot ground rods spaced at least 6 feet apart.",
      "Check bonding location (250.68(C)(1)): The GEC connection to the interior metal water piping must be made within the first 5 feet from the point of entrance into the building.",
      "Field takeaway: Tie the water pipe within 5 feet of entry AND drive two 8-foot copper-clad ground rods 6+ feet apart (or tie to the Ufer rebar) so a future plumber's PVC repair never leaves your service ungrounded."
    ]
  },
  {
    "id": "rand-010",
    "topic": "Grounding & Bonding",
    "section": "250.64(E)(1)",
    "citation": "NEC 2023 · 250.64(E)(1)",
    "prompt": "To protect a #4 AWG bare copper Grounding Electrode Conductor (GEC) running 10 feet down an exterior concrete block wall of a Fort Myers commercial warehouse against forklift damage, you sleeve it inside a 3/4-inch Rigid Metal Conduit (RMC) stub. Under NEC 2023 Section 250.64(E)(1), what bonding is required on that ferrous RMC sleeve?",
    "options": [
      "No bonding needed because the RMC is just a physical sleeve",
      "Bond only the bottom end of the RMC sleeve to the ground rod",
      "Bond only the top end of the RMC sleeve to the service panel",
      "Bond BOTH ends of the RMC sleeve to the #4 AWG copper GEC"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 250.64(E)(1) requires ferrous metal raceways or enclosures enclosing a Grounding Electrode Conductor to be electrically continuous from point of attachment to the grounding electrode—meaning BOTH ends of a steel RMC/EMT protective sleeve MUST be bonded to the GEC.",
    "examTrap": "Leaving an unbonded steel sleeve around a single GEC turns it into a high-impedance choke coil during a lightning surge, blocking surge current from reaching earth and forcing a flashover inside the panel.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 250.64(E)(1) requires ferrous metal raceways, enclosures, and cable armor enclosing a GEC to be electrically continuous and bonded at BOTH ends to the GEC.",
      "Understand choke physics: A single conductor carrying a high-frequency lightning impulse inside an unbonded ferrous steel pipe creates massive inductive reactance (choke effect), driving voltage sky-high instead of shunting it to earth.",
      "Check nonmetallic alternative: Sleeving the #4 Cu GEC in Schedule 80 PVC conduit eliminates the ferrous choke effect completely and requires no end-to-end bonding.",
      "Field takeaway: Use Schedule 80 PVC for physical GEC protection wherever allowed—if specs require steel RMC/EMT, install listed bonding bushings/hubs at BOTH ends tied to the GEC."
    ]
  },
  {
    "id": "rand-011",
    "topic": "Grounding & Bonding",
    "section": "250.64(B)(2)",
    "citation": "NEC 2023 · 250.64(B)(1) & (B)(2)",
    "prompt": "On a residential 200A service changeout in Lakeland, you are routing an exposed copper Grounding Electrode Conductor (GEC) along the exterior stucco wall from the meter-main to two ground rods. Under NEC 2023 Section 250.64(B), what minimum size copper GEC may be run exposed without conduit when NOT exposed to physical damage versus when exposed to physical damage?",
    "options": [
      "#6 AWG Cu if free of damage; #4 AWG Cu if exposed to damage",
      "#6 AWG Cu if free of damage; conduit required if exposed",
      "#8 AWG Cu if free of damage; #6 AWG Cu if exposed to damage",
      "#4 AWG Cu if free of damage; #2 AWG Cu if exposed to damage"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 250.64(B)(2), a #6 AWG or larger copper GEC that is free from exposure to physical damage may be run exposed along the surface of the building construction without metal covering or protection; if exposed to physical damage, it MUST be protected in RMC, IMC, Schedule 80 PVC, EMT, or cable armor (#8 AWG must be protected regardless!).",
    "examTrap": "Running a #8 AWG bare copper GEC stapled exposed on a stucco wall violates 250.64(B)(3) even when not subject to physical damage—#8 AWG MUST be enclosed in raceway or armor, whereas #6 AWG and larger can run exposed only when free from physical damage.",
    "walkthrough": [
      "Rule lookup (250.64(B)(2)): A #6 AWG or larger copper or aluminum GEC free from exposure to physical damage is permitted to be run along the surface of the building construction without metal covering or protection when securely fastened.",
      "Rule lookup (Exposed to damage): Where exposed to physical damage, the GEC MUST be protected in RMC, IMC, Schedule 80 PVC, EMT, or cable armor (note: #4 AWG alone does NOT exempt you from protection if exposed to severe physical damage).",
      "Rule lookup (#8 AWG — 250.64(B)(3)): A #8 AWG GEC must be protected in RMC, IMC, PVC, EMT, or cable armor even when NOT exposed to physical damage.",
      "Field takeaway: Use #4 AWG copper or sleeve #6 AWG copper neatly in 1/2-inch Schedule 80 PVC down the wall to grade—it looks clean, stops weed-eaters from nicking the wire, and passes every Florida county inspector."
    ]
  },
  {
    "id": "rand-012",
    "topic": "Grounding & Bonding",
    "section": "250.92(B)",
    "citation": "NEC 2023 · 250.92(B)",
    "prompt": "On a 400A, 480Y/277V commercial service entrance in Orlando, an apprentice terminates two 3-inch Rigid Metal Conduits (carrying unfused service-entrance conductors) into concentric knockouts on the main service switchgear using standard double steel locknuts. Why does NEC 2023 Section 250.92(B) prohibit standard locknuts here?",
    "options": [
      "Double locknuts are permitted if tightened with a hammer",
      "Standard locknuts are prohibited only on PVC service conduits",
      "Standard locknuts cannot carry high unfused service fault current",
      "Standard locknuts are prohibited only above 600 volts AC"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 250.92(B) prohibits relying solely on standard or double locknuts and bushings to bond service-entrance raceways because unfused service fault currents can reach 22,000A–65,000A+ and blow apart loose concentric knockouts; threaded hubs, bonding locknuts, or grounding bushings with bonding jumpers are required.",
    "examTrap": "Using standard double locknuts on a service-entrance conduit entering concentric/eccentric knockouts fails NEC 250.92(B)—service raceways need positive low-impedance bonding per 250.92(B)(1)–(4).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 250.92(B) specifies approved bonding methods for service equipment, raceways, and enclosures containing unfused service conductors.",
      "Check prohibited method: Section 250.92(B) explicitly states that 'Standard locknuts or bushings shall NOT be the sole means for the bonding required by this section.'",
      "Verify approved methods: Use (1) threaded bosses/hubs made up wrench-tight, (2) threadless couplings/connectors made up tight for RMC/IMC/EMT (no concentric KOs), or (3) bonding-type locknuts/wedges or grounding bushings with a supply-side bonding jumper sized per Table 250.102(C)(1).",
      "Field takeaway: On every commercial service entrance with concentric knockouts, install listed lay-in grounding bushings and jump them with Table 250.102(C)(1) copper straight to the service neutral/ground bus."
    ]
  },
  {
    "id": "rand-013",
    "topic": "Grounding & Bonding",
    "section": "250.118(A)(4)",
    "citation": "NEC 2023 · 250.118(A)(4)",
    "prompt": "On a Jacksonville commercial retail build-out (non-healthcare space), you install 3/4-inch steel Electrical Metallic Tubing (EMT) with listed steel set-screw connectors and couplings feeding 20A, 120V wall receptacles. Under NEC 2023 Section 250.118(A)(4), is properly installed steel EMT recognized as an Equipment Grounding Conductor (EGC) without pulling a separate green wire?",
    "options": [
      "Yes; properly installed steel EMT qualifies as a 250.118 EGC",
      "No; EMT requires a separate green wire on every circuit",
      "Yes, only when the EMT run is 6 feet or less in length",
      "No; only threaded RMC and IMC qualify as raceway EGCs"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 2023 Section 250.118(A)(4) explicitly recognizes properly installed steel Electrical Metallic Tubing (EMT) with listed fittings as an acceptable Equipment Grounding Conductor—with no 6-foot length limit (unlike FMC/LFMC).",
    "examTrap": "Confusing EMT (250.118(A)(4), full-length EGC) with FMC/LFMC (250.118(A)(5)–(6), 6-foot max and 20A/60A limits)—note that while NEC permits EMT alone in standard offices, healthcare patient care spaces (517.13(B)) and many engineer specs still require an internal green copper wire.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 250.118(A) enumerates all recognized types of Equipment Grounding Conductors.",
      "Verify EMT listing: Section 250.118(A)(4) directly lists 'Electrical metallic tubing' with no length restriction when installed with listed fittings and tight joints.",
      "Compare restricted flex raceways: FMC and LFMC are limited to 6 feet total ground-return path and require an internal wire EGC when flexibility is needed after installation.",
      "Field takeaway: Even though code permits steel EMT alone on standard commercial TIs, pulling a green insulated copper EGC is cheap insurance against a loose set-screw coupling years later—and is mandatory in healthcare (Art. 517) and roof/wet specs."
    ]
  },
  {
    "id": "rand-014",
    "topic": "Grounding & Bonding",
    "section": "250.52(A)(5)(b)",
    "citation": "NEC 2023 · 250.52(A)(5)(b)",
    "prompt": "You are ordering ground rods for ten new residential 200A services in Citrus County, Florida. Under NEC 2023 Section 250.52(A)(5)(b), what are the minimum length and diameter requirements for listed copper-clad steel (stainless/nonferrous) versus galvanized iron/steel ground rods?",
    "options": [
      "6 ft long; 1/2 in for listed copper-clad; 5/8 in for iron/steel",
      "8 ft long; 5/8 in for listed copper-clad; 3/4 in for iron/steel",
      "10 ft long; 5/8 in for listed copper-clad; 5/8 in for iron/steel",
      "8 ft long; 1/2 in for listed copper-clad; 5/8 in for iron/steel"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 250.52(A)(5)(b) requires rod electrodes to be at least 8 feet long, with a minimum diameter of 5/8 inch for iron or steel rods and 1/2 inch for listed stainless steel or copper/zinc-coated steel rods (though 5/8\" × 8' copper-clad is standard Florida practice).",
    "examTrap": "Assuming NEC requires 5/8 inch for ALL ground rods misses the exact 250.52(A)(5)(b) text: listed copper-clad rods may be 1/2 inch minimum, while iron/steel rods must be at least 5/8 inch.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 250.52(A)(5)(b) specifies minimum dimensions for rod-type grounding electrodes.",
      "Verify length: All rod electrodes must be NOT LESS THAN 8 feet (2.44 m) in length.",
      "Verify diameter: Iron or steel rods must be at least 5/8 inch (15.87 mm) in diameter; stainless steel and listed copper- or zinc-coated steel rods must be at least 1/2 inch (12.7 mm) in diameter.",
      "Field takeaway: Even though NEC permits listed 1/2-inch copper-clad rods, stock 5/8\" × 8' UL-listed copper-clad rods on your Sharma trucks—they drive straighter in hard Florida clay/limestone and meet every local county amendment."
    ]
  },
  {
    "id": "rand-015",
    "topic": "Conductors & Ampacity",
    "section": "310.15(E)(2) & (E)(3)",
    "citation": "NEC 2023 · 310.15(E)(1), (E)(2), & (E)(3)",
    "prompt": "In a Tampa commercial office build-out fed from a 208Y/120V three-phase, 4-wire wye panel, you pull a 3-wire multiwire branch circuit (Phase A, Phase B, and ONE shared neutral—no Phase C) inside a 3/4-inch EMT conduit supplying linear resistive loads. How many current-carrying conductors count toward Table 310.15(C)(1) bundling derating?",
    "options": [
      "2 current-carrying conductors (neutral is excluded)",
      "3 current-carrying conductors (neutral carries ~full phase A)",
      "4 current-carrying conductors (including green ground wire)",
      "1 current-carrying conductor (phases cancel completely)"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 310.15(E)(2), in a 3-wire circuit consisting of TWO phase conductors and the neutral of a 4-wire, 3-phase wye system, the neutral carries approximately the SAME current as the line-to-neutral load currents (120° phase shift) and MUST be counted as a current-carrying conductor (total = 3).",
    "examTrap": "Treating a 2-phase-plus-neutral wye circuit like a 120/240V split-phase circuit (where the neutral carries only the difference and does NOT count) fails 310.15(E)(2)—in a 120° wye system, Phase A + Phase B vector-sum on the neutral equals the full phase current!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 310.15(E)(2) specifically addresses a 3-wire circuit consisting of two phase conductors and the neutral conductor of a 4-wire, 3-phase, wye-connected system.",
      "Understand vector math: Because Phases A and B are 120° apart (not 180° apart like single-phase), if Phase A = 16A and Phase B = 16A, the shared neutral carries 16A (not 0A!).",
      "Count current-carrying conductors: Phase A (1) + Phase B (1) + Shared Neutral (1) = 3 current-carrying conductors (the EGC never counts per 310.15(F)).",
      "Field takeaway: Pull TWO of these 3-wire wye circuits in one EMT and you have 6 current-carrying conductors (80% derating) instead of 4—always check 310.15(E)(2) on commercial 208Y/120V home runs."
    ]
  },
  {
    "id": "rand-016",
    "topic": "Conductors & Ampacity",
    "section": "Table 310.15(C)(1)",
    "citation": "NEC 2023 · Table 310.15(C)(1) & Table 310.16",
    "prompt": "CALCULATION: On an Orlando commercial office TI, an electrician pulls TWELVE current-carrying #12 AWG THHN copper conductors (six 2-wire 120V circuits; Table 310.16 90°C rating = 30A) inside a single 25-foot run of 3/4-inch EMT conduit at 30°C ambient temperature. Applying Table 310.15(C)(1), what is the adjusted conductor ampacity and maximum breaker size?",
    "options": [
      "21.0A adjusted ampacity; 20A circuit breaker permitted",
      "12.5A adjusted ampacity; 15A maximum circuit breaker",
      "15.0A adjusted ampacity; 15A maximum circuit breaker",
      "18.0A adjusted ampacity; 20A circuit breaker permitted"
    ],
    "correctIndex": 2,
    "takeaway": "For 10 to 20 current-carrying conductors in a raceway longer than 24 inches, Table 310.15(C)(1) requires a 50% adjustment factor: starting from the 90°C THHN column (30A × 0.50 = 15.0A), the #12 AWG copper conductors are limited to a 15A maximum breaker.",
    "examTrap": "Applying 50% to the 75°C column (25A × 0.50 = 12.5A) forgets that 310.15 allows starting derating from the 90°C THHN column (30A); conversely, using 70% (7–9 wires) instead of 50% (10–20 wires) illegally puts 12 wires on 20A breakers.",
    "walkthrough": [
      "Lookup base ampacity: Table 310.16 lists #12 AWG THHN copper at 30A in the 90°C column (permitted as the starting point for derating per 110.14(C)).",
      "Lookup bundling factor: Table 310.15(C)(1) specifies an adjustment factor of 50% (0.50) for 10 through 20 current-carrying conductors (12 conductors falls in 10–20).",
      "Calculate adjusted ampacity: 30A × 0.50 = 15.0A.",
      "Select OCPD: Because 15.0A is less than 20A, you CANNOT protect these #12 AWG conductors with 20A breakers—cap at 15A breakers or split into two 3/4-inch EMT home runs (6 wires each → 30A × 0.80 = 24A → 20A breakers OK!)."
    ]
  },
  {
    "id": "rand-017",
    "topic": "Conductors & Ampacity",
    "section": "Table 310.15(B)(1)(1)",
    "citation": "NEC 2023 · Table 310.15(B)(1)(1) & 110.14(C)",
    "prompt": "CALCULATION: Three current-carrying #6 AWG THHN copper conductors (Table 310.16: 90°C = 75A; 75°C = 65A) run in 1-inch EMT across an unconditioned Florida attic with an ambient temperature of 120°F (49°C; Table 310.15(B)(1)(1) 90°C factor for 46–50°C is 0.82). What is the temperature-corrected ampacity, and can it supply a 60A noncontinuous feeder load?",
    "options": [
      "53.3A corrected ampacity; NO, must upsize to #4 AWG Cu",
      "57.0A corrected ampacity; NO, must upsize to #4 AWG Cu",
      "65.0A corrected ampacity; YES, 75°C column governs",
      "61.5A corrected ampacity; YES, 61.5A meets 60A load"
    ],
    "correctIndex": 3,
    "takeaway": "Start ambient derating from the 90°C THHN column (75A) using the 46–50°C (114–122°F) factor of 0.82: 75A × 0.82 = 61.5A, which is below the 65A 75°C terminal limit and safely supplies a 60A noncontinuous feeder load.",
    "examTrap": "Applying the 75°C temperature factor (0.75) to 65A gives 48.8A, or applying 0.82 to 65A gives 53.3A—both miss that THHN is 90°C-insulated and NEC allows derating from the 90°C column before comparing to the 75°C termination limit.",
    "walkthrough": [
      "Lookup base ampacity & factor: #6 AWG THHN copper has a 90°C ampacity of 75A (Table 310.16); Table 310.15(B)(1)(1) gives a 0.82 correction factor at 46–50°C (114–122°F) in the 90°C column.",
      "Calculate corrected ampacity: 75A × 0.82 = 61.5A.",
      "Check 110.14(C) terminal cap: Compare corrected ampacity (61.5A) against the 75°C termination rating of #6 Cu (65A); the LOWER value (61.5A) governs.",
      "Verify feeder load: Because 61.5A ≥ 60A noncontinuous load, #6 AWG THHN copper passes on a 60A breaker—showing why 90°C THHN outperforms 60°C NM-B in hot Florida attics."
    ]
  },
  {
    "id": "rand-018",
    "topic": "Conductors & Ampacity",
    "section": "200.6(A) & (B)",
    "citation": "NEC 2023 · 200.6(A) & (B)",
    "prompt": "On a Sarasota commercial build-out, your crew pulls four black 3/0 AWG THHN copper conductors in 2-inch EMT for a 200A, 208Y/120V feeder and plans to wrap white phase tape around the neutral at every termination and pull box—and do the same on a separate #8 AWG THHN neutral in another conduit. What does NEC 2023 Section 200.6 allow?",
    "options": [
      "White tape allowed on 3/0 AWG (#4+); #8 AWG must be white",
      "White tape allowed on BOTH 3/0 AWG and #8 AWG conductors",
      "White tape prohibited on ALL single conductors in conduit",
      "White tape allowed on #6 AWG and larger; #8 must be white"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 200.6(A) and (B), grounded (neutral) conductors #6 AWG and smaller must have a continuous white or gray outer finish along their entire length; ONLY conductors #4 AWG and larger may be field re-identified with white/gray tape at terminations.",
    "examTrap": "Confusing the neutral re-identification cutoff (#4 AWG and larger per 200.6(B)) with the equipment grounding conductor cutoff (also #4 AWG and larger per 250.119(B))—neither allows taping #6 AWG or #8 AWG single wires in conduit!",
    "walkthrough": [
      "Rule lookup (#6 AWG and smaller — 200.6(A)): Single insulated grounded conductors #6 AWG and smaller MUST be identified by a continuous white or gray outer finish (or three continuous white/gray stripes on non-green insulation).",
      "Rule lookup (#4 AWG and larger — 200.6(B)): Grounded conductors #4 AWG and larger MAY be field-identified at all terminations by distinctive white or gray marking (such as phase tape).",
      "Apply to jobsite: 3/0 AWG is ≥#4 AWG, so re-identifying black 3/0 with white tape at every termination is legal; #8 AWG is ≤#6 AWG, so taping black #8 white fails inspection.",
      "Field takeaway: Stock white and green #6, #8, #10, and #12 THHN spools on the truck—you can only tape-identify black conductors once you hit #4 AWG and larger."
    ]
  },
  {
    "id": "rand-019",
    "topic": "Conductors & Ampacity",
    "section": "110.14(D)",
    "citation": "NEC 2023 · 110.14(D)",
    "prompt": "While terminating 4/0 AWG compact aluminum service-entrance conductors onto a 200A Siemens main breaker lug whose label specifies '250 in-lb', an experienced journeyman tightens the lug 'good and snug' with a standard L-shaped Allen key without a calibrated torque wrench. Under NEC 2023 Section 110.14(D), does this pass inspection?",
    "options": [
      "Yes; torque wrenches are only recommended as best practice",
      "No; a calibrated torque tool is mandatory for marked values",
      "Yes, if anti-oxidant compound is applied to the aluminum",
      "No; aluminum conductors require 350 in-lb regardless of label"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 2023 Section 110.14(D) mandates that wherever a tightening torque is indicated as a numeric value on equipment or in installation instructions, a calibrated torque tool MUST be used to achieve the indicated torque value.",
    "examTrap": "Treating lug torque as optional 'by feel' violates NEC 110.14(D)—over-torquing crushes aluminum strands causing cold-flow creep, while under-torquing creates high-resistance thermal runaway and panel fires.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 110.14(D) explicitly requires using a calibrated torque tool (torque wrench or torque screwdriver) whenever a numeric tightening torque value is specified on the equipment or in its instructions.",
      "Check aluminum myth: Modern AA-8000 series aluminum conductors still require exact manufacturer torque (anti-oxidant compound is only required if specified by the connector/manufacturer per 110.3(B), and NEVER replaces torqueing).",
      "Verify field practice: Set a calibrated 3/8-inch drive torque wrench to exactly 250 in-lb, tighten smoothly until it clicks, and paint-mark the lug bolt with a torque-seal stripe for the inspector.",
      "Field takeaway: Carry both an inch-pound torque screwdriver (for 20–50 in-lb branch breakers) and a 50–300 in-lb torque wrench (for main lugs) on every Sharma Electric service van."
    ]
  },
  {
    "id": "rand-020",
    "topic": "Conductors & Ampacity",
    "section": "Ch. 9 Table 8",
    "citation": "NEC 2023 · Ch. 9 Table 8 & 215.2(A)(1) Info Note 2",
    "prompt": "CALCULATION: On a 5-acre Ocala residential estate, a 240V single-phase, 100A detached workshop feeder runs 100 feet one-way using 1/0 AWG uncoated aluminum conductors (NEC Chapter 9 Table 8 DC resistance at 75°C = 0.201 Ω/kFT). What is the voltage drop in volts and percentage at full 100A load, and does it meet the NEC 3% feeder recommendation?",
    "options": [
      "2.01V (0.84%); meets the 3% feeder recommendation",
      "8.04V (3.35%); exceeds the 3% feeder recommendation",
      "4.02V (1.68%); meets the 3% feeder recommendation",
      "6.03V (2.51%); meets the 3% feeder recommendation"
    ],
    "correctIndex": 2,
    "takeaway": "For a single-phase 2-wire circuit, VD = (2 × L × I × R) ÷ 1,000 = (2 × 100 × 100 × 0.201) ÷ 1,000 = 4.02V, which is 1.68% of 240V—well within the NEC 215.2(A)(1) Informational Note 2 recommendation of 3% max for a feeder.",
    "examTrap": "Forgetting the factor of 2 (for the out-and-back circuit length) yields 2.01V (0.84%), which understates actual single-phase voltage drop by half.",
    "walkthrough": [
      "Formula setup: Single-phase voltage drop is VD = (2 × L × I × R) ÷ 1,000, where L = one-way length (100 ft), I = current (100A), and R = Ch. 9 Table 8 resistance (0.201 Ω/kFT).",
      "Calculate voltage drop in volts: VD = (2 × 100 × 100 × 0.201) ÷ 1,000 = 4,020 ÷ 1,000 = 4.02 volts.",
      "Calculate percentage voltage drop: %VD = (4.02V ÷ 240V) × 100 = 1.675% (~1.68%).",
      "Compare to NEC Info Note: 1.68% is well below the 3% feeder recommendation (and leaves 3.32% headroom for workshop branch circuits under the 5% total combined guideline)."
    ]
  },
  {
    "id": "rand-021",
    "topic": "Conductors & Ampacity",
    "section": "300.9 & 310.10(C)",
    "citation": "NEC 2023 · 300.9 & 310.10(C)",
    "prompt": "On an Orlando commercial warehouse build-out, you mount a 1-inch EMT raceway horizontally along an exterior concrete block wall 8 feet above grade to feed a 20A, 120V outdoor sign circuit. Your apprentice brings a spool of single-rated #12 AWG THHN copper (not dual-rated THWN-2). Why must you reject this conductor?",
    "options": [
      "Interior of any outdoor raceway is a wet location requiring wet-rated wire",
      "Single-rated THHN copper is restricted to 300-volt control circuits only",
      "Outdoor sign circuits above 6 feet require Type MC cable instead of EMT",
      "EMT raceways mounted on exterior masonry walls require XHHW-2 insulation"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 300.9, the interior of every raceway installed in a wet location abovegrade is legally a wet location, requiring wet-rated insulation like dual-rated THHN/THWN-2 or XHHW-2 per 310.10(C).",
    "examTrap": "Do not assume an aboveground outdoor conduit with raintight fittings stays dry—Florida humidity condenses inside every morning, so dry-only THHN or NM-B violates 300.9.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 300.9 classifies the interior of any raceway or enclosure installed in a wet location abovegrade as a wet location.",
      "Conductor requirement: NEC 310.10(C) mandates wet-location-listed insulation (such as THWN, THWN-2, XHHW-2, or USE-2) for all conductors inside wet locations.",
      "Determination: Single-rated THHN is listed for dry and damp locations only, so pulling it into exterior EMT violates 300.9 and 310.10(C).",
      "Field takeaway: Stock dual-rated THHN/THWN-2 on every truck and transition from NM-B to THWN-2 inside an indoor box before exiting any exterior wall."
    ]
  },
  {
    "id": "rand-022",
    "topic": "Conductors & Ampacity",
    "section": "376.22(B) & 310.15(C)(1)",
    "citation": "NEC 2023 · 376.22(B) & 310.15(C)(1)",
    "prompt": "CALCULATION: Above a row of six 208Y/120V commercial panels in a Tampa strip center, a 6-inch × 6-inch metal wireway contains 36 current-carrying #10 AWG THWN-2 copper conductors at a single cross section in a 30°C electrical room. What is the maximum adjusted ampacity of each #10 AWG copper conductor?",
    "options": [
      "20 amperes after applying the 50% adjustment factor to 40A",
      "30 amperes since wireways are exempt from bundling derating",
      "16 amperes after applying the 40% adjustment factor to 40A",
      "28 amperes after applying the 70% adjustment factor to 40A"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 376.22(B), metal wireways are exempt from Table 310.15(C)(1) adjustment only up to 30 current-carrying conductors; once you hit 31–40 conductors, the 40% factor applies to the 90°C ampacity.",
    "examTrap": "Many electricians think wireways are exempt from derating regardless of conductor count—376.22(B) caps that exemption strictly at 30 current-carrying conductors at any cross section.",
    "walkthrough": [
      "Rule lookup: NEC 376.22(B) applies Table 310.15(C)(1) adjustment factors to metal wireways only when more than 30 current-carrying conductors occupy any cross section.",
      "Table lookup: Table 310.16 gives #10 AWG THWN-2 copper a 90°C ampacity of 40A; Table 310.15(C)(1) gives a 40% factor for 31–40 current-carrying conductors.",
      "Calculation: 40A × 0.40 = 16A adjusted ampacity per conductor (below 20A, so #10 AWG could not even protect a 20A load here!).",
      "Field takeaway: Keep metal troughs at or under 30 current-carrying conductors per cross section, or split circuits into separate troughs to avoid brutal 40% derating."
    ]
  },
  {
    "id": "rand-023",
    "topic": "Box & Conduit Fill",
    "section": "Chapter 9, Table 1",
    "citation": "NEC 2023 · Chapter 9, Table 1",
    "prompt": "On a Jacksonville commercial office TI, you are pulling new THWN-2 copper feeders through three separate 2-inch EMT conduits longer than 24 inches: Conduit A has 1 conductor, Conduit B has 2 conductors, and Conduit C has 4 conductors. What are the maximum allowable percent conduit fill limits for Conduits A, B, and C?",
    "options": [
      "50% for one wire, 35% for two wires, and 40% for four wires",
      "53% for one wire, 31% for two wires, and 40% for four wires",
      "60% for one wire, 40% for two wires, and 31% for four wires",
      "40% for one wire, 31% for two wires, and 53% for four wires"
    ],
    "correctIndex": 1,
    "takeaway": "Chapter 9, Table 1 limits conduit fill to 53% for 1 conductor, 31% for 2 conductors (to prevent jamming in bends), and 40% for 3 or more conductors.",
    "examTrap": "Do not confuse the 60% nipple rule (Chapter 9, Note 4 for raceways 24 inches or less) with standard raceway fill limits for conduits exceeding 24 inches.",
    "walkthrough": [
      "Rule lookup: Open NEC 2023 Chapter 9, Table 1 — Percent of Cross Section of Conduit and Tubing for Conductors and Cables.",
      "Fill percentages: 1 conductor = 53%; 2 conductors = 31% (tightest because two equal wires can jam side-by-side in a bend); over 2 conductors = 40%.",
      "Determination: Conduit A = 53%, Conduit B = 31%, Conduit C = 40% (since all runs exceed 24 inches, the 60% nipple rule does not apply).",
      "Field takeaway: Jamming ruins insulation during heavy pulls—respect the 31% two-wire rule and keep three-wire pulls within 40% so conductors glide through bends."
    ]
  },
  {
    "id": "rand-024",
    "topic": "Box & Conduit Fill",
    "section": "Ch. 9 Tables 4 & 5",
    "citation": "NEC 2023 · Ch. 9 Tables 4 & 5",
    "prompt": "CALCULATION: On a Sarasota medical clinic TI, you need to pull #10 AWG THWN-2 copper branch-circuit conductors (0.0211 sq in each per Ch. 9 Table 5) through a 50-foot run of 3/4-inch EMT (40% fill area = 0.213 sq in per Ch. 9 Table 4). What is the maximum number of #10 AWG THWN-2 conductors permitted in this 3/4-inch EMT?",
    "options": [
      "9 conductors",
      "10 conductors",
      "11 conductors",
      "12 conductors"
    ],
    "correctIndex": 1,
    "takeaway": "Divide the 40% conduit fill area by the conductor area: 0.213 / 0.0211 = 10.09, which drops the decimal to 10 conductors per Chapter 9, Note 7.",
    "examTrap": "Chapter 9, Note 7 allows rounding UP only when the decimal portion is 0.8 or larger—here 10.09 must round down to 10, not up to 11.",
    "walkthrough": [
      "Table lookup: Ch. 9 Table 4 gives 3/4-inch EMT 40% fill area = 0.213 sq in; Ch. 9 Table 5 gives #10 AWG THWN-2 area = 0.0211 sq in.",
      "Formula: Maximum conductors = 0.213 sq in ÷ 0.0211 sq in = 10.094 conductors.",
      "Rounding rule (Ch. 9, Note 7): Since the decimal (.094) is less than 0.8, drop the fraction — maximum is 10 conductors.",
      "Field takeaway: Even though 10 #10s fit physically in 3/4-inch EMT, remember 10 current-carrying conductors trigger a 50% derating factor under Table 310.15(C)(1)."
    ]
  },
  {
    "id": "rand-025",
    "topic": "Box & Conduit Fill",
    "section": "314.16(B) & Table 314.16(B)",
    "citation": "NEC 2023 · 314.16(B) & Table 314.16(B)",
    "prompt": "CALCULATION: In a Florida custom home kitchen, a metal junction box with internal cable clamps contains three #8 AWG copper conductors, two #12 AWG copper conductors, and two #12 AWG copper equipment grounding conductors (no devices or studs). What is the minimum box volume required under NEC 314.16(B)?",
    "options": [
      "16.50 cubic inches",
      "18.75 cubic inches",
      "21.00 cubic inches",
      "23.25 cubic inches"
    ],
    "correctIndex": 1,
    "takeaway": "3 × #8 (9.00) + 2 × #12 (4.50) + 1 clamp at largest wire #8 (3.00) + 1 EGC allowance at #12 (2.25) = 18.75 cubic inches minimum.",
    "examTrap": "Do not count the internal cable clamp at the #12 wire volume—NEC 314.16(B)(2) requires the single clamp allowance to be based on the LARGEST conductor in the box (#8 = 3.00 in³).",
    "walkthrough": [
      "Table lookup (Table 314.16(B)): #8 AWG = 3.00 in³ per conductor; #12 AWG = 2.25 in³ per conductor.",
      "Count allowances: Conductors = (3 × 3.00) + (2 × 2.25) = 9.00 + 4.50 = 13.50 in³; internal clamps = 1 × #8 (largest wire) = 3.00 in³; 2 EGCs (up to 4) = 1 × #12 (largest EGC) = 2.25 in³.",
      "Total volume: 13.50 + 3.00 + 2.25 = 18.75 cubic inches minimum.",
      "Field takeaway: Use a 4-inch square × 2-1/8-inch deep box (30.3 in³) whenever #8 AWG conductors are spliced so you have room to fold wire safely without damaging insulation."
    ]
  },
  {
    "id": "rand-026",
    "topic": "Box & Conduit Fill",
    "section": "314.20",
    "citation": "NEC 2023 · 314.20",
    "prompt": "During a Naples luxury home kitchen backsplash trim-out, your crew discovers two 1-gang outlet boxes recessed behind 3/8-inch ceramic tile over drywall, and one box recessed 1/8 inch behind wood shiplap paneling. Under NEC 314.20, what are the maximum permitted box setback depths for noncombustible vs. combustible wall surfaces?",
    "options": [
      "1/4 inch max for tile/drywall; flush or projecting for wood paneling",
      "3/8 inch max for tile/drywall; 1/8 inch max for wood paneling",
      "1/2 inch max for tile/drywall; 1/4 inch max for wood paneling",
      "Flush only for tile/drywall; 1/4 inch max for wood paneling"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 314.20 allows boxes to be set back up to 1/4 inch in noncombustible surfaces (gypsum, tile, concrete), but requires boxes to be flush with or project from combustible surfaces (wood, paneling).",
    "examTrap": "A 3/8-inch setback behind tile exceeds 1/4 inch and requires a listed box extender, and even a 1/8-inch setback behind combustible wood shiplap is a code violation without an extender.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 314.20 — Flush-Mounted Installations for boxes and plaster rings.",
      "Noncombustible walls (gypsum board, plaster, tile, concrete): Box front edge may be set back not more than 1/4 inch from the finished surface.",
      "Combustible walls (wood paneling, shiplap, plywood): Box must be flush with or project from the finished surface (0 inch setback).",
      "Field takeaway: Keep UL-listed box extenders (goof rings) in every trim pouch—loose arcing connections inside a recessed wood wall cavity start fires fast."
    ]
  },
  {
    "id": "rand-027",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(1)",
    "citation": "NEC 2023 · 314.28(A)(1)",
    "prompt": "CALCULATION: On a 400A commercial service upgrade in Fort Lauderdale, a 4-inch PVC conduit carrying 500 kcmil copper service conductors enters the left side of a NEMA 3R pull box and exits directly opposite on the right side in a straight pull. Under NEC 314.28(A)(1), what is the minimum required length of this pull box?",
    "options": [
      "24 inches",
      "28 inches",
      "32 inches",
      "36 inches"
    ],
    "correctIndex": 2,
    "takeaway": "For straight pulls containing #4 AWG or larger conductors, NEC 314.28(A)(1) requires the box length to be at least 8 times the trade diameter of the largest raceway: 8 × 4 in = 32 inches.",
    "examTrap": "Do not use the 6× multiplier on a straight pull—6× is for angle and U-pulls (314.28(A)(2)), whereas straight pulls strictly require 8×.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 314.28(A)(1) applies to pull boxes containing #4 AWG or larger conductors (500 kcmil qualifies).",
      "Formula for straight pulls: Minimum length = 8 × trade size of the largest raceway.",
      "Calculation: 8 × 4 inches = 32 inches minimum inside length.",
      "Field takeaway: Undersized straight pull boxes force crews to kink 500 kcmil copper against sharp locknuts—order a 36-inch box when space allows for a clean pull."
    ]
  },
  {
    "id": "rand-028",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(2)",
    "citation": "NEC 2023 · 314.28(A)(2)",
    "prompt": "CALCULATION: In an Orlando commercial electrical room, two 2-1/2-inch EMT conduits and one 1-1/2-inch EMT conduit—all carrying 2/0 AWG copper feeders—enter the top of a pull box in a single row and turn 90 degrees to exit the right side. What is the minimum distance from the top entry wall to the opposite bottom wall?",
    "options": [
      "16.5 inches",
      "19.0 inches",
      "21.5 inches",
      "24.0 inches"
    ],
    "correctIndex": 1,
    "takeaway": "For angle pulls under 314.28(A)(2), multiply the largest raceway by 6 and add the other raceways in the same row: (6 × 2.5) + 2.5 + 1.5 = 19.0 inches.",
    "examTrap": "Do not forget to add the SECOND 2-1/2-inch conduit! Only ONE of the largest conduits is multiplied by 6; every other conduit in that row is added at 1×.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 314.28(A)(2) — Angle or U Pulls for #4 AWG and larger conductors.",
      "Formula: Minimum wall-to-opposite-wall distance = (6 × largest raceway) + sum of all other raceways in the same row.",
      "Calculation: (6 × 2.5 in) + 2.5 in + 1.5 in = 15.0 + 4.0 = 19.0 inches.",
      "Field takeaway: Also check the diagonal distance between entry and exit raceways containing the same conductors—314.28(A)(2) requires at least 6× the trade diameter between them."
    ]
  },
  {
    "id": "rand-029",
    "topic": "Box & Conduit Fill",
    "section": "314.29(A)",
    "citation": "NEC 2023 · 314.29(A)",
    "prompt": "During a Clearwater residential kitchen remodel, a general contractor asks you to relocate an existing 20A range hood splice box by drywalling and tiling directly over the metal junction box so the backsplash looks seamless. Under NEC 314.29(A), what is the only code-compliant response?",
    "options": [
      "Refuse—only boxes rated 30A or higher may be buried behind drywall",
      "Approve—concealing is allowed when using UL-listed spring wire nuts",
      "Approve—drywalling is allowed if the splice location is mapped on plans",
      "Refuse—junction boxes must remain accessible without damaging finish"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 314.29(A) requires all boxes, conduit bodies, and handhole enclosures to be installed so wiring is accessible without removing any part of the building structure or finish.",
    "examTrap": "A labeled blueprint or 'permanent' crimp splice does not override 314.29(A)—if a box is present, it must stay accessible via a blank cover plate or be eliminated by pulling a new continuous cable.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 314.29(A) requires boxes and conduit bodies to be installed so wiring is accessible without removing any part of the building.",
      "Application: Drywalling or tiling over a junction box destroys accessibility and hides potential loose-connection fire hazards.",
      "Compliant options: Leave a flush blank cover plate, relocate the box to an accessible cabinet/attic, or pull a new continuous homerun eliminating the splice.",
      "Field takeaway: Buried junction boxes are the #1 troubleshooting nightmare in remodels—never cover a splice for a GC or homeowner."
    ]
  },
  {
    "id": "rand-030",
    "topic": "Box & Conduit Fill",
    "section": "314.16(B)(4)",
    "citation": "NEC 2023 · 314.16(B)(4)",
    "prompt": "CALCULATION: In a Miami smart-home build, a deep 2-gang wall box contains a wide commercial-style smart dimmer whose yoke spans two gang spaces, fed by two #12 AWG NM-B cables (4 insulated #12 conductors, 2 #12 EGCs, no internal clamps). What is the minimum box volume required under NEC 314.16(B)(4)?",
    "options": [
      "15.75 cubic inches",
      "18.00 cubic inches",
      "20.25 cubic inches",
      "22.50 cubic inches"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 314.16(B)(4), a device yoke wider than a single 2-inch device box counts as a DOUBLE volume allowance for EACH gang space it requires: 4 conductors (9.00) + 1 EGC (2.25) + 4 device allowances for 2 gangs (9.00) = 20.25 in³.",
    "examTrap": "A standard 1-gang yoke counts as 2 conductor allowances, but a wide device spanning 2 gangs counts as 2 × 2 = 4 conductor allowances under 314.16(B)(4).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 314.16(B)(4) requires a double volume allowance (2×) for EACH gang space occupied by equipment wider than a single 2-inch device box.",
      "Allowance count (all #12 AWG = 2.25 in³): 4 insulated conductors + 1 EGC allowance (for 2 EGCs) + 4 device allowances (2 gangs × 2) = 9 total allowances.",
      "Calculation: 9 × 2.25 in³ = 20.25 cubic inches minimum.",
      "Field takeaway: Smart dimmers and GFCI/USB combos generate heat and eat up box space—install deep 2-gang boxes (32–42 in³) so conductors fold cleanly without nicking insulation."
    ]
  },
  {
    "id": "rand-031",
    "topic": "Branch Circuits",
    "section": "210.4(B)",
    "citation": "NEC 2023 · 210.4(B)",
    "prompt": "On a Tampa commercial office build-out, you pull a 120/208V three-phase Multiwire Branch Circuit (MWBC) using Phase A (black), Phase B (red), Phase C (blue), and one shared white neutral in 3/4-inch EMT to feed three rows of cubicle receptacles. How must the overcurrent disconnect at the panelboard be arranged under NEC 210.4(B)?",
    "options": [
      "A single 3-pole GFCI breaker with a separate neutral per phase",
      "Three separate 1-pole breakers on the same phase to balance current",
      "Simultaneous disconnect via a 3-pole breaker or listed handle tie",
      "Three separate 1-pole breakers grouped vertically with a panel label"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 210.4(B) requires every Multiwire Branch Circuit to have a means to disconnect simultaneously all ungrounded conductors at the point where the branch circuit originates (a 3-pole breaker or listed 3-pole handle tie).",
    "examTrap": "A handle tie satisfies 210.4(B) for simultaneous manual disconnect of line-to-neutral loads, whereas putting all three wires on the same phase overloads the shared neutral by 3×!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 210.4(B) — Disconnecting Means for Multiwire Branch Circuits.",
      "Requirement: Each MWBC must provide a means to simultaneously disconnect all ungrounded conductors at the panelboard where the circuit originates.",
      "Determination: Use a 3-pole circuit breaker or three 1-pole breakers joined by an identified, listed 3-pole handle tie across Phases A, B, and C.",
      "Field takeaway: Simultaneous disconnect prevents a technician from shutting off Phase A while Phases B and C keep the shared neutral energized and lethal."
    ]
  },
  {
    "id": "rand-032",
    "topic": "Branch Circuits",
    "section": "300.13(B)",
    "citation": "NEC 2023 · 300.13(B)",
    "prompt": "While roughing in duplex receptacles along a 120/240V Multiwire Branch Circuit (MWBC) in a Jacksonville commercial kitchen, your apprentice lands the incoming and outgoing white neutral wires directly on the two silver screws of a 20A receptacle without a pigtail. Why does this fail inspection under NEC 300.13(B)?",
    "options": [
      "Removing the receptacle opens the shared neutral and causes overvoltage",
      "Receptacle feed-through screws cannot carry two #12 AWG copper wires",
      "NEC 300.13(B) prohibits duplex receptacles on any 120/240V feeder",
      "Silver receptacle terminals are rated only for 15A single-phase circuits"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 300.13(B) prohibits depending on a device (like a receptacle or lampholder) for continuity of the grounded (neutral) conductor in a Multiwire Branch Circuit—you must pigtail the neutral.",
    "examTrap": "If you remove a receptacle that breaks an MWBC neutral, the two 120V legs become connected in series across 240V, instantly destroying sensitive 120V electronics and creating a severe shock hazard.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 300.13(B) — Device Removal in Multiwire Branch Circuits.",
      "Requirement: The continuity of a grounded (neutral) conductor in an MWBC shall not depend on device connections such as lampholders or receptacles.",
      "Determination: Splice the incoming and outgoing neutrals together with a wire nut and run a single pigtail to the receptacle's silver terminal.",
      "Field takeaway: An open MWBC neutral puts 240V across uneven 120V loads—pigtail every MWBC neutral so removing any device leaves the return path intact."
    ]
  },
  {
    "id": "rand-033",
    "topic": "Branch Circuits",
    "section": "210.11(C)(2) & (C)(4)",
    "citation": "NEC 2023 · 210.11(C)(2) & (C)(4)",
    "prompt": "On a new 2,800 sq ft single-family residence in Ocala with an attached 2-car garage and an indoor laundry room, your apprentice puts the garage receptacles on the laundry room 20A circuit to save one AFCI/GFCI breaker. Which NEC 2023 requirements does this violate?",
    "options": [
      "Laundry circuits may share with garages only when GFCI-protected",
      "Garage receptacles require a 30A circuit while laundry needs 20A",
      "Only detached garages require a separate 20A receptacle circuit",
      "Both laundry and garage each require a dedicated 20A branch circuit"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 210.11(C)(2) requires at least one dedicated 20A circuit for laundry receptacles, and 210.11(C)(4) requires at least one dedicated 20A circuit for attached/detached garage receptacles with power.",
    "examTrap": "Remember the one narrow exception in 210.11(C)(4): the garage 20A receptacle circuit may also supply readily accessible outdoor receptacles, but NEVER interior laundry, kitchen, or lighting loads.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 210.11(C)(2) mandates at least one 20A branch circuit for laundry receptacle outlets with no other outlets.",
      "Rule lookup: NEC 2023 Section 210.11(C)(4) mandates at least one 20A branch circuit for garage receptacle outlets (may also serve readily accessible outdoor receptacles only).",
      "Determination: Combining laundry and garage receptacles on one 20A circuit violates both 210.11(C)(2) and 210.11(C)(4).",
      "Field takeaway: Separate 20A circuits for laundry, garage, bathroom(s), and two kitchen small-appliance circuits are automatic plan-check items on every Florida new home."
    ]
  },
  {
    "id": "rand-034",
    "topic": "Branch Circuits",
    "section": "Table 210.21(B)(3) & 210.21(B)(1)",
    "citation": "NEC 2023 · Table 210.21(B)(3) & 210.21(B)(1)",
    "prompt": "On a 20A, 120V commercial breakroom branch circuit wired with #12 AWG THWN-2 copper, you install (A) four standard 15A duplex receptacles along the wall, and on a separate dedicated 20A circuit you install (B) a single (simplex) 15A receptacle for a commercial coffee brewer. Which installation complies with NEC 210.21(B)?",
    "options": [
      "Installation A complies; Installation B violates 210.21(B)(1)",
      "Both installations comply because #12 AWG copper is rated 20A",
      "Neither installation complies because 20A circuits require 20A receptacles",
      "Installation B complies; Installation A violates Table 210.21(B)(3)"
    ],
    "correctIndex": 0,
    "takeaway": "Table 210.21(B)(3) permits 15A or 20A receptacles when a 20A circuit feeds two or more receptacles, but 210.21(B)(1) requires a SINGLE receptacle on an individual branch circuit to have a rating not less than the branch circuit (20A min).",
    "examTrap": "A duplex receptacle counts as TWO receptacles (so one duplex 15A on a 20A circuit is legal), whereas a SINGLE simplex 15A receptacle on a dedicated 20A circuit is a violation!",
    "walkthrough": [
      "Rule lookup: Table 210.21(B)(3) permits 15A or 20A receptacles on a 20A branch circuit supplying two or more receptacles or outlets.",
      "Rule lookup: NEC 210.21(B)(1) requires a single receptacle installed on an individual branch circuit to have an ampere rating NOT LESS than that of the branch circuit.",
      "Determination: Installation A (four 15A duplex receptacles on 20A) complies; Installation B (one simplex 15A receptacle on 20A) fails—it must be a 20A single receptacle.",
      "Field takeaway: For dedicated simplex outlets on 20A circuits (microwaves, sump pumps, commercial brewers), always install a 20A T-slot simplex receptacle."
    ]
  },
  {
    "id": "rand-035",
    "topic": "Branch Circuits",
    "section": "210.23(B)(2)",
    "citation": "NEC 2023 · 210.23(B)(2)",
    "prompt": "CALCULATION: In a residential garage in Gainesville, a single 20A, 120V branch circuit supplies both overhead LED lighting, wall duplex receptacles, and a hardwired (fastened-in-place) electric garage heater. Under NEC 2023 Section 210.23(B)(2), what is the maximum allowable ampere rating of that fastened-in-place heater?",
    "options": [
      "10 amperes (50% of the 20A branch-circuit rating)",
      "16 amperes (80% of the 20A branch-circuit rating)",
      "20 amperes (100% of the 20A branch-circuit rating)",
      "12 amperes (60% of the 20A branch-circuit rating)"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 2023 Section 210.23(B)(2), utilization equipment fastened in place cannot exceed 50% of the branch-circuit rating (0.50 × 20A = 10A) when the circuit also supplies lighting or cord-and-plug receptacles.",
    "examTrap": "Do not confuse 50% (fastened-in-place equipment sharing a circuit, 210.23(B)(2)) with 80% (cord-and-plug equipment not fastened in place, 210.23(B)(1)).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 210.23(B)(2) (renumbered from 210.23(A)(2) in 2023) covers utilization equipment fastened in place on 15A and 20A multi-outlet circuits.",
      "Limit: Total rating of fastened-in-place utilization equipment shall not exceed 50% of the branch-circuit ampere rating where lighting or cord-and-plug loads are also supplied.",
      "Calculation: 20A × 0.50 = 10 amperes maximum (1,200W at 120V).",
      "Field takeaway: Dedicated bath vent heaters, disposals, and garage heaters drawing over 10A need their own dedicated branch circuit so they do not trip shared lighting circuits."
    ]
  },
  {
    "id": "rand-036",
    "topic": "Branch Circuits",
    "section": "210.23(B)(1)",
    "citation": "NEC 2023 · 210.23(B)(1)",
    "prompt": "CALCULATION: On a 20A, 120V commercial breakroom branch circuit supplying three 20A duplex receptacles, the tenant plans to plug in a portable commercial countertop panini press (cord-and-plug-connected, not fastened in place). Under NEC 2023 Section 210.23(B)(1), what is the maximum ampere rating permitted for this single appliance?",
    "options": [
      "10 amperes (50% of circuit rating)",
      "15 amperes (75% of circuit rating)",
      "16 amperes (80% of circuit rating)",
      "20 amperes (100% of circuit rating)"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 2023 Section 210.23(B)(1) caps any single cord-and-plug-connected appliance not fastened in place at 80% of the branch-circuit ampere rating: 0.80 × 20A = 16 amperes.",
    "examTrap": "Even though the duplex receptacles are rated 20A, a single cord-and-plug load on a multi-outlet 20A circuit is still capped at 16A (12A on a 15A circuit).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 210.23(B)(1) — Cord-and-Plug-Connected Equipment Not Fastened in Place on 15A or 20A circuits.",
      "Limit: Rating of any one cord-and-plug-connected utilization equipment not fastened in place shall not exceed 80% of the branch-circuit ampere rating.",
      "Calculation: 20A × 0.80 = 16 amperes maximum (1,920W at 120V).",
      "Field takeaway: Commercial breakrooms with microwaves, toasters, and panini presses overload shared 20A circuits immediately—bid dedicated 20A circuits for every countertop heating appliance."
    ]
  },
  {
    "id": "rand-037",
    "topic": "Branch Circuits",
    "section": "210.52(H)",
    "citation": "NEC 2023 · 210.52(H)",
    "prompt": "On a residential rough-in walk in Palm Coast, you measure an L-shaped bedroom hallway along its centerline from the living room entrance to the master bedroom door: Segment 1 is 6 feet long, turning 90 degrees into Segment 2 which is 5 feet long (11 feet total centerline). Under NEC 210.52(H), what is the threshold length and requirement?",
    "options": [
      "10 feet or more requires receptacles every 12 feet along both walls",
      "6 feet or more along centerline requires at least one receptacle",
      "10 feet or more along centerline requires at least one receptacle",
      "12 feet or more along centerline requires at least one receptacle"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 210.52(H) requires at least one receptacle outlet in any dwelling hallway 10 feet or more in length, measured along the centerline of the hallway without passing through a doorway.",
    "examTrap": "Do not measure the two legs of an L-shaped hallway separately—measure the continuous centerline path (6 ft + 5 ft = 11 ft >= 10 ft, so a receptacle IS required).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 210.52(H) — Hallways in Dwelling Units.",
      "Measurement method: Length is measured along the centerline of the hallway without passing through a doorway (6 ft + 5 ft = 11 ft).",
      "Determination: Because 11 feet is 10 feet or more, at least one 125V, 15A or 20A receptacle outlet is required in this hallway.",
      "Field takeaway: Always walk L-shaped hallways with a tape measure at rough-in—missing a hallway outlet is an easy framing-inspection fail that forces drywall cutting later."
    ]
  },
  {
    "id": "rand-038",
    "topic": "Branch Circuits",
    "section": "210.62",
    "citation": "NEC 2023 · 210.62",
    "prompt": "CALCULATION: On a Sarasota retail storefront tenant improvement, the front glass show window measures 32 linear feet wide. Under NEC 2023 Section 210.62, what is the minimum number of 125V, 15A or 20A receptacle outlets required for this show window, and how close to the top of the window must they be mounted?",
    "options": [
      "3 receptacles minimum, located within 18 inches of the top",
      "2 receptacles minimum, located within 18 inches of the top",
      "3 receptacles minimum, located within 24 inches of the top",
      "4 receptacles minimum, located within 12 inches of the top"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 210.62 requires at least one receptacle per 12 linear feet (or major fraction thereof) of show window, installed within 18 inches of the top: 32 ÷ 12 = 2.67, so 3 receptacles minimum.",
    "examTrap": "Remember 'major fraction thereof' means any remainder greater than 6 feet adds another receptacle—32 ft is 24 ft + 8 ft (8 ft > 6 ft), triggering a 3rd receptacle!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 210.62 — Show Windows requires at least one 125V, 15A or 20A receptacle for each 12 linear feet or major fraction thereof.",
      "Calculation: 32 ft ÷ 12 ft = 2 full 12-ft spans + 8 ft remainder. Since 8 ft > 6 ft (a major fraction of 12 ft), add 1 receptacle: 2 + 1 = 3 receptacles.",
      "Mounting height: Each receptacle must be installed directly above the show window within 18 inches of the top.",
      "Field takeaway: Pair 210.62 (outlet count) with 220.43(A) (200 VA/ft load calc) when estimating retail storefronts so you neither short the outlets nor under-size the panel."
    ]
  },
  {
    "id": "rand-039",
    "topic": "Branch Circuits",
    "section": "210.52(F)",
    "citation": "NEC 2023 · 210.52(F)",
    "prompt": "On a new single-family home in Lakeland, the laundry room has a dedicated 240V, 30A NEMA 14-30 dryer outlet on the left wall and a washing machine space on the right wall. Your apprentice asks whether the 30A dryer outlet satisfies NEC 210.52(F) for the laundry area receptacle requirement. What is required?",
    "options": [
      "Two separate 125V, 15A receptacles on opposite walls of the room",
      "The 240V, 30A dryer outlet alone satisfies NEC 210.52(F) completely",
      "At least one 125V, 20A GFCI-protected receptacle in the laundry area",
      "One 125V, 15A receptacle shared with the adjacent hallway circuit"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 210.52(F) requires at least one 125V receptacle in the laundry area, which must be on a dedicated 20A branch circuit (210.11(C)(2)) and GFCI-protected (210.8(A)(10)) plus AFCI-protected (210.12(B)).",
    "examTrap": "A 240V dryer outlet does NOT satisfy 210.52(F), and in NEC 2023 the 240V dryer receptacle ALSO requires GFCI protection under 210.8(A)(10)!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 210.52(F) mandates at least one receptacle outlet installed for the laundry area in every dwelling unit.",
      "Circuit & protection rules: NEC 210.11(C)(2) requires a dedicated 20A branch circuit; 210.8(A)(10) requires GFCI; 210.12(B) requires AFCI.",
      "Determination: Install a dedicated 20A, 125V dual-function (AFCI/GFCI) protected receptacle for the washer/laundry area—the 30A dryer outlet does not substitute.",
      "Field takeaway: Under NEC 2023 210.8(A), BOTH the 120V washer outlet and the 240V 30A dryer outlet in a laundry area require GFCI protection—budget a 2-pole 30A GFCI breaker."
    ]
  },
  {
    "id": "rand-040",
    "topic": "Branch Circuits",
    "section": "210.52(A)(2)",
    "citation": "NEC 2023 · 210.52(A)(2)",
    "prompt": "During a residential rough-in in Daytona Beach, you measure an unbroken drywall pillar between a sliding glass patio door and a hallway doorway in the family room. The drywall measures 26 inches wide from casing to casing. Under NEC 210.52(A)(2), what is the minimum wall width that requires a receptacle outlet?",
    "options": [
      "3 feet (36 inches) or wider requires a receptacle outlet",
      "2 feet (24 inches) or wider requires a receptacle outlet",
      "6 feet (72 inches) or wider requires a receptacle outlet",
      "4 feet (48 inches) or wider requires a receptacle outlet"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 210.52(A)(2)(1), any wall space 2 feet (24 inches) or more in width—unbroken along the floor line by doorways, fireplaces, or fixed openings—requires a receptacle outlet.",
    "examTrap": "Do not confuse the 2-foot wall-space trigger (210.52(A)(2)) with the 6-foot max distance from any point along a wall to a receptacle (210.52(A)(1)).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 210.52(A)(2)(1) defines wall space requiring a receptacle as any space 2 feet (600 mm) or more in width.",
      "Measurement check: The unbroken drywall pillar is 26 inches wide, which exceeds the 24-inch (2-foot) threshold.",
      "Determination: At least one 125V, 15A or 20A receptacle outlet must be installed on this 26-inch wall segment.",
      "Field takeaway: Check every narrow drywall pier between French doors, sliding glass doors, and hallway openings before rough inspection—24 inches exact triggers an outlet!"
    ]
  },
  {
    "id": "rand-041",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.43(A)",
    "citation": "NEC 2023 · 220.43(A)",
    "prompt": "CALCULATION: You are sizing a 120/208V commercial feeder for a Boca Raton boutique retail store with 24 linear feet of front glass show window (using the linear-foot method rather than specific luminaire wattage). Under NEC 2023 Section 220.43(A), what is the minimum feeder load to include for this show window?",
    "options": [
      "3,600 VA (150 VA per linear foot)",
      "4,800 VA (200 VA per linear foot)",
      "6,000 VA (250 VA per linear foot)",
      "2,400 VA (100 VA per linear foot)"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 220.43(A) requires a minimum feeder/service load of 200 VA per linear foot of show window: 24 ft × 200 VA/ft = 4,800 VA (and add 125% if continuous for branch-circuit/OCPD sizing).",
    "examTrap": "Do not confuse show-window lighting (200 VA per linear foot, 220.43(A)) with commercial track lighting (150 VA per 2 feet = 75 VA/ft, 220.43(B)).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 220.43(A) — Show Windows specifies 200 VA per linear foot measured horizontally along the base of the show window.",
      "Formula: Show window VA = 24 linear feet × 200 VA/ft.",
      "Calculation: 24 × 200 = 4,800 VA minimum feeder load (plus 125% = 6,000 VA if operating continuously for 3+ hours per 215.2(A)(1)).",
      "Field takeaway: Show window lighting is almost always left on >3 hours daily in retail stores—apply the 125% continuous factor when sizing the panel feeder OCPD."
    ]
  },
  {
    "id": "rand-042",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.43(B)",
    "citation": "NEC 2023 · 220.43(B)",
    "prompt": "CALCULATION: A Coral Gables art gallery installs 30 linear feet of standard 120V commercial track lighting (no current-limiting device installed) on a commercial feeder. Under NEC 2023 Section 220.43(B), what is the minimum calculated lighting load for this track lighting?",
    "options": [
      "4,500 VA (150 VA per 1 foot of track)",
      "1,500 VA (100 VA per 2 feet of track)",
      "2,250 VA (150 VA per 2 feet of track)",
      "6,000 VA (200 VA per 1 foot of track)"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 220.43(B) calculates commercial track lighting at 150 VA for every 2 feet (or fraction thereof) of track: (30 ft ÷ 2 ft) × 150 VA = 15 × 150 VA = 2,250 VA.",
    "examTrap": "The classic exam mistake is multiplying 150 VA by every 1 foot (getting 4,500 VA)—the rule is 150 VA per TWO feet (75 VA per foot)!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 220.43(B) — Track Lighting requires an additional load of 150 VA for every 2 feet (600 mm) or fraction thereof of lighting track.",
      "Formula: Number of 2-foot increments = 30 ft ÷ 2 ft = 15 increments.",
      "Calculation: 15 increments × 150 VA = 2,250 VA (or 2,812.5 VA if continuous at 125% for OCPD/feeder sizing).",
      "Field takeaway: Track lighting in commercial galleries runs all day—verify whether a listed current-limiting feed canopy is specified before claiming a lower wattage."
    ]
  },
  {
    "id": "rand-043",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "Table 220.55",
    "citation": "NEC 2023 · Table 220.55",
    "prompt": "CALCULATION: You are calculating the 120/240V service feeder for a St. Petersburg triplex apartment building with three 12 kW household electric ranges (one per unit) using the Standard Method. Under NEC 2023 Table 220.55, Column C, what is the total demand load for these three 12 kW ranges?",
    "options": [
      "14 kW (14,000 VA)",
      "17 kW (17,000 VA)",
      "24 kW (24,000 VA)",
      "36 kW (36,000 VA)"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC Table 220.55, Column C (for ranges not over 12 kW), the maximum demand for 3 appliances is directly listed as 14 kW (14,000 VA)—not 3 × 8 kW = 24 kW.",
    "examTrap": "Do not multiply the 1-range demand (8 kW) by 3 to get 24 kW! Read straight down Column C to the '3 appliances' row: 14 kW total for all three ranges combined.",
    "walkthrough": [
      "Rule lookup: Open NEC 2023 Table 220.55 — Demand Factors and Loads for Household Electric Ranges.",
      "Column selection: All three ranges are rated 12 kW (not over 12 kW), so use Column C (Maximum Demand, kW).",
      "Table lookup: Row 'Number of Appliances = 3' in Column C reads 14 kW (14,000 VA) total demand.",
      "Field takeaway: Table 220.55 diversity prevents massively oversizing multifamily feeders—always read the exact appliance-count row in Column C."
    ]
  },
  {
    "id": "rand-044",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "Table 220.55 Note 4",
    "citation": "NEC 2023 · Table 220.55 Note 4",
    "prompt": "CALCULATION: In a Naples custom home kitchen, a single 240V branch circuit supplies one 6 kW counter-mounted cooktop and one 5 kW wall-mounted oven located in the same kitchen. Under NEC 2023 Table 220.55, Note 4, what is the minimum calculated branch-circuit demand load for this combination?",
    "options": [
      "11.0 kW (11,000 VA) using full nameplate sum",
      "8.0 kW (8,000 VA) treated as one 11 kW range",
      "8.8 kW (8,800 VA) applying 80% Column B factor",
      "6.6 kW (6,600 VA) applying 60% Column B factor"
    ],
    "correctIndex": 1,
    "takeaway": "Table 220.55 Note 4 allows one cooktop and up to two wall-mounted ovens supplied by a single branch circuit to be added together (6 + 5 = 11 kW) and treated as a SINGLE range in Column C (8 kW for <= 12 kW).",
    "examTrap": "Note 4 only applies when the cooktop and oven(s) share ONE branch circuit (or for feeder/service calc). If wired on separate branch circuits, each individual circuit must be sized to its own full nameplate!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Table 220.55, Note 4 — Branch-circuit load for one counter-mounted cooking unit and not more than two wall-mounted ovens on the same branch circuit.",
      "Combine nameplates: 6 kW cooktop + 5 kW wall oven = 11 kW combined rating.",
      "Table lookup: Treat 11 kW as a single household range (<= 12 kW) in Column C (1 appliance) = 8 kW (8,000 VA), which is 33.3A at 240V (a 40A circuit).",
      "Field takeaway: Check manufacturer installation instructions (110.3(B)) first—most modern induction cooktops and double ovens require their own separate dedicated branch circuits."
    ]
  },
  {
    "id": "rand-045",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.57",
    "citation": "NEC 2023 · 220.57",
    "prompt": "CALCULATION: NEW IN NEC 2023 — A homeowner in Winter Park adds a hardwired 240V, 24A (5,760 VA nameplate) Level 2 EV charger in their garage, and you are performing a Standard Method service load calculation. Under NEC 2023 Section 220.57, what minimum load must you include for this EVSE?",
    "options": [
      "5,760 VA (exact nameplate rating at 100%)",
      "9,000 VA (7,200 VA multiplied by 125%)",
      "4,320 VA (75% residential appliance demand)",
      "7,200 VA (minimum floor under NEC 220.57)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 2023 Section 220.57 requires EVSE feeder/service loads to be calculated at the LARGER of 7,200 VA or the equipment's nameplate rating—so a 5,760 VA charger still counts as 7,200 VA!",
    "examTrap": "Do not use the 5,760 VA nameplate or apply the 75% four-or-more-appliances demand factor—220.57 sets a strict 7,200 VA floor per EVSE (unless an EMS limits the load per 750.30).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 220.57 — Electric Vehicle Supply Equipment (EVSE) Load (new section in 2023 NEC).",
      "Compare values: Nameplate = 24A × 240V = 5,760 VA vs. NEC 220.57 minimum floor = 7,200 VA.",
      "Determination: Use the larger value = 7,200 VA in the feeder/service load calculation (no 75% appliance demand factor applies).",
      "Field takeaway: For a 48A charger (11,520 VA), use 11,520 VA; for any smaller 240V charger under 30A, you must still carry 7,200 VA unless a listed EVEMS manages the service load."
    ]
  },
  {
    "id": "rand-046",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "Table 220.84",
    "citation": "NEC 2023 · Table 220.84",
    "prompt": "CALCULATION: Using the Multifamily Dwelling Optional Calculation (NEC 220.84), you are sizing a 120/240V service for a 10-unit Clearwater apartment building where each unit has electric cooking and electric space heating/AC, with a total connected load across all 10 units of 350,000 VA. What is the calculated service demand load?",
    "options": [
      "143,500 VA (41% demand factor)",
      "157,500 VA (45% demand factor)",
      "150,500 VA (43% demand factor)",
      "133,000 VA (38% demand factor)"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC Table 220.84, the demand factor for 8 to 10 multifamily dwelling units is 43%: 350,000 VA × 0.43 = 150,500 VA.",
    "examTrap": "Do not misread Table 220.84 rows: 8–10 units = 43%, 11 = 42%, 12–13 = 41%, 14–15 = 40%, 16–17 = 39%, 18–20 = 38%.",
    "walkthrough": [
      "Rule lookup: Open NEC 2023 Table 220.84 — Optional Calculations Demand Factors for Three or More Multifamily Dwelling Units.",
      "Table lookup: For 10 dwelling units (row '8–10'), the demand factor is 43%.",
      "Calculation: 350,000 VA × 0.43 = 150,500 VA (which equals 627.1A at 240V single-phase).",
      "Field takeaway: Remember 220.84 only qualifies if each unit has ONE feeder, electric cooking equipment, and either electric space heating or air conditioning (or both)."
    ]
  },
  {
    "id": "rand-047",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.87",
    "citation": "NEC 2023 · 220.87",
    "prompt": "CALCULATION: On a commercial TI remodel in an existing Orlando strip mall with a 400A, 208Y/120V three-phase service, you obtain a 30-day utility peak demand recording showing a maximum demand of 80 kVA. Under NEC 2023 Section 220.87, what existing demand load must you carry before adding the new tenant's calculated load?",
    "options": [
      "80 kVA (recorded 30-day peak at 100%)",
      "92 kVA (80 kVA multiplied by 115%)",
      "120 kVA (80 kVA multiplied by 150%)",
      "100 kVA (80 kVA multiplied by 125%)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 220.87 requires multiplying the existing maximum kVA demand (from a 1-year utility bill or 30-day 15-minute-interval recording) by 125% before adding new loads: 80 kVA × 1.25 = 100 kVA.",
    "examTrap": "Forgetting the mandatory 125% multiplier on the 30-day peak demand reading understates existing load by 20% and can fail AHJ plan review.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 220.87 — Determining Existing Loads for adding new loads to an existing feeder or service.",
      "Formula: Existing load = Recorded maximum demand × 125% (1.25).",
      "Calculation: 80 kVA × 1.25 = 100 kVA existing load; then add the new tenant's calculated load to check against the 400A (144.1 kVA) service capacity.",
      "Field takeaway: A 30-day 15-minute peak-demand study under 220.87 saves commercial TI owners tens of thousands of dollars by proving an existing 400A service can handle a new build-out."
    ]
  },
  {
    "id": "rand-048",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.61(B)(1)",
    "citation": "NEC 2023 · 220.61(B)(1)",
    "prompt": "CALCULATION: You are sizing the neutral (grounded) service conductor for a 120/240V single-family home in Fort Myers that has one 12 kW electric range (8,000 VA per Table 220.55) and one 5,000 VA electric clothes dryer (Table 220.54). Under NEC 2023 Section 220.61(B)(1), what combined neutral load do these two appliances contribute?",
    "options": [
      "9,100 VA (70% of 13,000 VA combined)",
      "10,400 VA (80% of 13,000 VA combined)",
      "6,500 VA (50% of 13,000 VA combined)",
      "13,000 VA (100% of both demand loads)"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 220.61(B)(1) permits calculating the neutral load of household electric ranges, wall ovens, cooktops, and electric dryers at 70% of their ungrounded demand load: (8,000 + 5,000) × 0.70 = 9,100 VA.",
    "examTrap": "Do not apply 70% to pure 240V line-to-line loads like an AC condenser or electric water heater—those have ZERO neutral load! The 70% rule applies specifically to 120/240V ranges and dryers.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 220.61(B)(1) allows a 70% demand factor on the neutral load for household electric ranges (Table 220.55) and dryers (Table 220.54).",
      "Sum ungrounded demand loads: 8,000 VA (range) + 5,000 VA (dryer) = 13,000 VA.",
      "Calculation: 13,000 VA × 0.70 = 9,100 VA neutral load (37.9A at 240V).",
      "Field takeaway: Most range and dryer heating elements run pure 240V while only timers, clocks, and motors use 120V—that physics is why NEC allows the 70% neutral reduction."
    ]
  },
  {
    "id": "rand-049",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "Table 220.12",
    "citation": "NEC 2023 · Table 220.12",
    "prompt": "CALCULATION: You are calculating the minimum general lighting load for a new 4,000 sq ft commercial office building TI in Maitland under NEC 2023 Table 220.12 (where Office Buildings are listed at 1.3 VA/sq ft, already including the 125% continuous factor). What is the minimum general lighting load?",
    "options": [
      "14,000 VA (4,000 sq ft × 3.5 VA/sq ft)",
      "6,500 VA (5,200 VA × 125% continuous)",
      "7,600 VA (4,000 sq ft × 1.9 VA/sq ft)",
      "5,200 VA (4,000 sq ft × 1.3 VA/sq ft)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 2023 Table 220.12 sets Office Buildings at 1.3 VA/sq ft (down from the old 3.5 VA/sq ft in 2017!), and Footnote (a) states that the 125% continuous-load factor is ALREADY included: 4,000 × 1.3 = 5,200 VA.",
    "examTrap": "Two huge exam traps here: (1) using the outdated 2017 value of 3.5 VA/sq ft, and (2) multiplying 5,200 VA by 125% a second time—Table 220.12 Note (a) explicitly includes the 125% factor!",
    "walkthrough": [
      "Rule lookup: Open NEC 2023 Table 220.12 — General Lighting Loads for Non-Dwelling Occupancies.",
      "Table values: Office Buildings = 1.3 VA/sq ft (Mercantile/Retail = 1.9 VA/sq ft); Note (a) confirms the 125% continuous-load multiplier is already built into the unit load.",
      "Calculation: 4,000 sq ft × 1.3 VA/sq ft = 5,200 VA total general lighting load (do NOT multiply by 1.25 again).",
      "Field takeaway: LED lighting slashed commercial lighting loads in the 2020/2023 NEC—using the 1.3 VA/sq ft office value keeps your service sizing lean and competitive."
    ]
  },
  {
    "id": "rand-050",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.14(I) & 210.19",
    "citation": "NEC 2023 · 220.14(I)",
    "prompt": "CALCULATION: On a commercial office TI in West Palm Beach, you are laying out 120V general-use duplex receptacles on a dedicated 20A, 120V non-continuous branch circuit (each duplex strap calculated at 180 VA per NEC 220.14(I)). What is the maximum number of duplex receptacles allowed on this 20A circuit?",
    "options": [
      "16 duplex receptacles (2,880 VA ÷ 180 VA)",
      "13 duplex receptacles (2,400 VA ÷ 180 VA)",
      "12 duplex receptacles (2,160 VA ÷ 180 VA)",
      "10 duplex receptacles (1,800 VA ÷ 180 VA)"
    ],
    "correctIndex": 1,
    "takeaway": "A 20A, 120V commercial circuit provides 2,400 VA; dividing by 180 VA per duplex receptacle strap (220.14(I)) gives 2,400 ÷ 180 = 13.33, so 13 duplex receptacles maximum (10 on a 15A circuit).",
    "examTrap": "Do not apply 80% continuous derating (1,920 VA ÷ 180 = 10) unless the receptacles supply a known continuous load; standard non-continuous commercial receptacles use full 2,400 VA ÷ 180 VA = 13.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 220.14(I) calculates each single or multiple receptacle on one yoke/strap in non-dwelling occupancies at 180 VA.",
      "Circuit capacity: 20A × 120V = 2,400 VA maximum non-continuous load.",
      "Calculation: 2,400 VA ÷ 180 VA/strap = 13.33 → maximum 13 duplex receptacles per 20A circuit (and 10 per 15A circuit).",
      "Field takeaway: Even though NEC allows 13 duplexes on a 20A commercial circuit, good office design limits circuits to 6–8 outlets in workstation areas to prevent nuisance trips from space heaters and printers."
    ]
  },
  {
    "id": "rand-051",
    "topic": "Services & Working Space",
    "section": "240.24(D), (E) & (F)",
    "citation": "NEC 2023 · 240.24(D), (E) & (F)",
    "prompt": "During a residential remodel in Sarasota, the architect proposes relocating a 200A main breaker panelboard to save hallway wall space. Four candidate locations are offered: (A) a residential garage wall, (B) inside a master bedroom clothes closet, (C) an unfinished utility room, and (D) an exterior shaded wall. Which location is strictly prohibited by NEC 240.24?",
    "options": [
      "On the exterior shaded wall (subject to Florida humidity)",
      "Inside the bedroom clothes closet (near easily ignitible material)",
      "On the residential garage wall (subject to vehicle exhaust)",
      "Inside the unfinished utility room (near the air handler)"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 240.24(D) strictly prohibits overcurrent devices in the vicinity of easily ignitible material, such as in clothes closets—along with bathrooms (240.24(E)) and over steps of a stairway (240.24(F)).",
    "examTrap": "Garages, utility rooms, and NEMA 3R exterior walls are all legal panel locations when 110.26 working space is maintained; clothes closets, dwelling bathrooms, and stairway steps are strictly forbidden.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 240.24(D) prohibits overcurrent devices near easily ignitible material, explicitly naming clothes closets.",
      "Related prohibitions: 240.24(E) prohibits OCPDs in dwelling/hotel bathrooms; 240.24(F) prohibits OCPDs over steps of a stairway.",
      "Determination: Location B (bedroom clothes closet) is strictly prohibited; A, C, and D are permitted with proper enclosure rating and 110.26 clearance.",
      "Field takeaway: Push back on architects early at plan review—moving a panel out of a closet or bathroom after rough-in is an expensive change order."
    ]
  },
  {
    "id": "rand-052",
    "topic": "Services & Working Space",
    "section": "240.24(A) & 404.8(A)",
    "citation": "NEC 2023 · 240.24(A) & 404.8(A)",
    "prompt": "On a Jacksonville commercial warehouse build-out, you mount a 200A, 480Y/277V panelboard above a concrete housekeeping pad on the electrical room wall. Under NEC 2023 Sections 240.24(A) and 404.8(A), what is the maximum permitted height from the floor to the center of the grip of the highest circuit breaker handle in its highest position?",
    "options": [
      "5 feet 6 inches (1.7 meters) above the floor or working platform",
      "6 feet 7 inches (2.0 meters) above the floor or working platform",
      "6 feet 0 inches (1.8 meters) above the floor or working platform",
      "7 feet 0 inches (2.1 meters) above the floor or working platform"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 240.24(A) and 404.8(A) require the center of the grip of the operating handle of every switch or circuit breaker, when in its highest position, to be not more than 6 ft 7 in (2.0 m) above the floor or working platform.",
    "examTrap": "Do not measure to the top of the panel can—measure to the CENTER OF THE GRIP of the highest breaker handle in its highest (UP/ON) position, and remember a concrete pad raises the panel relative to the standing floor!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Sections 240.24(A) and 404.8(A) govern the maximum mounting height of readily accessible switches and circuit breakers.",
      "Height limit: Center of the grip of the operating handle in its highest position shall not exceed 6 ft 7 in (2.0 m) above the floor or working platform.",
      "Application: Account for the height of the concrete housekeeping pad if the electrician stands on the floor in front of it—keep the top breaker grip at or below 79 inches from the standing floor.",
      "Field takeaway: Mark 78 inches (6 ft 6 in) on the wall during rough-in so you have a 1-inch safety margin for finished flooring or tile thickness."
    ]
  },
  {
    "id": "rand-053",
    "topic": "Services & Working Space",
    "section": "110.26(D)",
    "citation": "NEC 2023 · 110.26(D)",
    "prompt": "In an indoor commercial electrical room in Tampa housing a 400A, 208Y/120V main distribution panel and two 200A subpanels, the lighting contractor wires the room's ceiling LED fixtures through a ceiling occupancy sensor with no manual override switch. Why does this violate NEC 2023 Section 110.26(D)?",
    "options": [
      "Illumination must be wired directly ahead of the building main breaker",
      "Working-space illumination cannot be controlled by automatic means only",
      "Emergency battery packs are prohibited inside commercial electrical rooms",
      "Electrical rooms require 277V fluorescent fixtures instead of LEDs"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 110.26(D) requires illumination for all working spaces about service equipment, switchboards, and panelboards indoors, and strictly prohibits controlling that lighting by automatic means ONLY.",
    "examTrap": "Occupancy sensors are permitted ONLY if they include a manual wall switch or override—you cannot leave an electrician standing in pitch darkness inside a live 400A gear room because a sensor timed out!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 110.26(D) — Illumination for indoor working spaces around service equipment, switchgear, panelboards, and motor control centers.",
      "Control restriction: The lighting outlet shall NOT be controlled by automatic means only (such as a standalone occupancy sensor or timer without manual control).",
      "Determination: Adding a manual wall switch (or manual-on/override control) at the electrical room entrance is mandatory to pass inspection.",
      "Field takeaway: Never let an occupancy sensor kill the lights while someone is working inside a live panelboard—wire a standard manual toggle switch at the door."
    ]
  },
  {
    "id": "rand-054",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.21(B)(5)",
    "citation": "NEC 2023 · 240.21(B)(5)",
    "prompt": "At an industrial manufacturing plant in Sanford, you tap a 400A exterior feeder run outdoors in Rigid Metal Conduit (RMC) to supply a detached pump house panelboard 65 feet away, terminating directly into a single 100A main circuit breaker mounted on the outside of the pump house. Under NEC 240.21(B)(5), what is the maximum permitted length of an outside feeder tap?",
    "options": [
      "50 feet maximum if tap conductors are at least one-third feeder size",
      "25 feet maximum measured from the tap splice to the main breaker",
      "10 feet maximum unless enclosed in concrete-encased Schedule 80 PVC",
      "Unlimited length when all four conditions of 240.21(B)(5) are met"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 240.21(B)(5), OUTSIDE feeder taps have NO length limit (unlimited length) provided they are suitably protected from physical damage, terminate in a single circuit breaker or set of fuses limiting the load to conductor ampacity, and the OCPD is located outside or immediately inside the nearest point of entrance.",
    "examTrap": "Do not confuse indoor feeder taps (10-foot rule 240.21(B)(1) and 25-foot rule 240.21(B)(2)) with OUTSIDE feeder taps (240.21(B)(5)), which have unlimited length while outside the building!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 240.21(B)(5) — Outside Taps of Unlimited Length.",
      "Required conditions: (1) Protected from physical damage in an approved manner; (2) terminates in a single CB or set of fuses limiting load to conductor ampacity; (3) OCPD is integral with or immediately adjacent to disconnecting means; (4) disconnect is readily accessible outside or nearest point of entrance inside.",
      "Determination: Because the 65-foot RMC tap stays outdoors and terminates in a single 100A main breaker outside the pump house, the length is unlimited and compliant.",
      "Field takeaway: The moment an outside tap enters a building without immediately hitting its OCPD, the unlimited-length rule ends—keep the disconnect outside or right at the wall entry."
    ]
  },
  {
    "id": "rand-055",
    "topic": "Services & Working Space",
    "section": "230.26 & 230.28",
    "citation": "NEC 2023 · 230.26 & 230.28",
    "prompt": "On an overhead 200A residential service upgrade in Daytona Beach, you install a 2-inch Rigid Metal Conduit (RMC) service mast penetrating the roof overhang to support the utility drop. A cable TV installer asks to clamp their aerial coax drop to your 2-inch RMC mast, and the utility point of attachment is 9 feet 6 inches above the sidewalk. What two NEC violations exist?",
    "options": [
      "Only power drops may attach to the mast, and minimum height is 10 feet",
      "Only EMT masts are allowed through roofs, and minimum height is 12 feet",
      "Mast must be 2-1/2 inch IMC minimum, and minimum height is 11 feet",
      "Coax may attach below the weatherhead, and minimum height is 8 feet"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 230.28(B) restricts service masts to power service-drop conductors ONLY (no cable TV, phone, or internet drops), and NEC 230.26 requires the point of attachment to be at least 10 feet above finished grade.",
    "examTrap": "A 9 ft 6 in attachment fails the 10-foot absolute minimum of 230.26 (and remember over residential driveways you need 12 feet of drip-loop/conductor clearance per 230.24(B)(2)!).",
    "walkthrough": [
      "Rule lookup (Mast attachments): NEC 2023 Section 230.28(B) — Only power service-drop or overhead service conductors shall be attached to a service mast.",
      "Rule lookup (Point of attachment): NEC 2023 Section 230.26 — Point of attachment shall in no case be less than 10 feet (3.0 m) above finished grade.",
      "Determination: Reject the cable TV clamp on the RMC mast and raise the mast point of attachment to at least 10 feet above grade (higher if needed to maintain 230.24(B) clearances).",
      "Field takeaway: Utility companies in Florida (FPL, Duke, TECO) strictly enforce 2-inch minimum RMC (never EMT or PVC) for roof-penetrating masts and reject any foreign comms clamps."
    ]
  },
  {
    "id": "rand-056",
    "topic": "Services & Working Space",
    "section": "230.70(A)(1) & 230.85",
    "citation": "NEC 2023 · 230.70(A)(1) & 230.85",
    "prompt": "On a new single-family home in Ocala, the utility meter base is mounted on the exterior garage wall, and the homeowner asks to route unfused 2/0 AWG copper service-entrance conductors 25 feet through the attic to an interior 200A main breaker panel in a central hallway. Why will the Florida inspector red-tag this layout?",
    "options": [
      "Service conductors in residential attics must be run in Schedule 80 PVC",
      "Service disconnect must be outside or nearest point of conductor entrance",
      "NEC 230.85 prohibits any interior main breaker panel in new dwellings",
      "Unfused 2/0 copper service conductors are limited to 15 feet inside"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 230.70(A)(1) requires the service disconnect either outside or inside nearest the point of entrance of the service conductors, AND NEC 230.85 requires an exterior emergency disconnect on all one- and two-family dwellings!",
    "examTrap": "Unfused service conductors have no upstream breaker—running 25 feet of unfused cable inside a wood-framed attic is a catastrophic fire hazard. Putting the main breaker/disconnect outside at the meter turns the 25-foot run into a protected FEEDER!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 230.70(A)(1) mandates the service disconnecting means be at a readily accessible location either outside a building or inside nearest the point of entrance.",
      "Dwelling requirement: NEC 2023 Section 230.85 additionally requires a readily accessible outdoor emergency disconnect on all one- and two-family dwellings.",
      "Determination: Install a 200A meter-main (service disconnect) outside at the meter; the 25-foot attic run then becomes a 4-wire protected feeder (with separate neutral and EGC) to the hallway subpanel.",
      "Field takeaway: An exterior meter-main solves both 230.70(A)(1) and 230.85 in one shot and lets firefighters kill power safely from outside."
    ]
  },
  {
    "id": "rand-057",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.15(B)(1) & 210.4(C)",
    "citation": "NEC 2023 · 240.15(B)(1)",
    "prompt": "During a commercial tenant build-out in Orlando, you need to feed a 240V single-phase line-to-line electric unit heater (no neutral) from a 120/240V panelboard. Your apprentice installs two single-pole 20A circuit breakers joined by an identified, listed handle tie. Under NEC 2023 Section 240.15(B)(1), is this permitted?",
    "options": [
      "Yes, on 120/240V grounded systems for line-to-line loads with handle tie",
      "No, every 240V line-to-line load strictly requires a common-trip breaker",
      "No, handle ties are permitted only for 120V lighting branch circuits",
      "Yes, only if the heater is rated 15 amperes or less on #14 AWG wire"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 240.15(B)(1) permits individual 1-pole breakers with identified handle ties to protect line-to-line connected loads on grounded 120/240V single-phase (or 208Y/120V) systems—common internal trip is NOT required by 240.15(B)(1) unless specified by equipment or GFCI rules.",
    "examTrap": "Do not confuse 240.15(B)(1) (which ALLOWS handle-tied 1-pole breakers on 120/240V grounded systems) with 240.85 slash ratings or 2-pole GFCI requirements!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 240.15(B)(1) — Multiwire Branch Circuits and Line-to-Line Loads on grounded systems.",
      "Rule text: Individual single-pole circuit breakers with identified handle ties are permitted as protection for each ungrounded conductor for line-to-line connected loads for single-phase circuits on 120/240V grounded systems.",
      "Determination: Two 1-pole 20A breakers with a factory-listed handle tie comply with 240.15(B)(1) for a 240V line-to-line unit heater on a 120/240V system.",
      "Field takeaway: Even though handle-tied 1-poles are code-legal here, a factory 2-pole common-trip breaker costs almost the same and ensures a fault on one leg clears both legs automatically."
    ]
  },
  {
    "id": "rand-058",
    "topic": "Services & Working Space",
    "section": "110.26(A)(3)",
    "citation": "NEC 2023 · 110.26(A)(3)",
    "prompt": "On a commercial warehouse retrofit in Tampa, you are installing a 7-foot-tall 800A, 480Y/277V switchboard in an electrical room where a chilled-water supply pipe runs overhead at 6 feet 10 inches above the floor directly in front of the gear. Under NEC 2023 Section 110.26(A)(3), what is the minimum required working-space headroom?",
    "options": [
      "8 feet 0 inches (standard commercial electrical room ceiling minimum)",
      "6 feet 6 inches (fixed minimum headroom for all electrical equipment)",
      "6 feet 7 inches (matching the maximum breaker handle height limit)",
      "7 feet 0 inches (the height of the equipment, since it exceeds 6 ft 6 in)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 110.26(A)(3) requires working-space headroom of at least 6 ft 6 in (2.0 m) OR the height of the equipment, WHICHEVER IS GREATER—so a 7-foot switchboard requires 7 feet of clear headroom!",
    "examTrap": "A 6 ft 10 in pipe clears 6 ft 6 in, so careless installers think it passes—but because the switchboard is 7 feet tall, the required headroom is 7 feet, making that pipe a 110.26(A)(3) violation (plus chilled-water piping cannot sit in the dedicated equipment space above the gear per 110.26(E)!).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 110.26(A)(3) — Height of Working Space (Headroom).",
      "Comparison: Minimum headroom is the GREATER of 6 ft 6 in (2.0 m) or the height of the equipment (7 ft 0 in).",
      "Determination: 7 ft 0 in > 6 ft 6 in, so 7 ft 0 in of clear headroom is required; the 6 ft 10 in pipe violates 110.26(A)(3) by 2 inches.",
      "Field takeaway: Also check 110.26(E)(1)(a) dedicated space—foreign chilled-water pipes must stay completely outside the gear footprint up to 6 feet above the equipment or to the structural ceiling."
    ]
  },
  {
    "id": "rand-059",
    "topic": "Wiring Methods & Plenums",
    "section": "358.26",
    "citation": "NEC 2023 · 358.26",
    "prompt": "CALCULATION: On an Orlando retail TI, your apprentice bends a 3/4-inch EMT homerun from a panelboard to an overhead junction box containing: three 90-degree sweeps, two 30-degree box offsets (each offset has two 30-degree bends), and one 45-degree kick. Does this run comply with NEC 358.26?",
    "options": [
      "No — total bends equal 375 degrees, exceeding the 360-degree limit",
      "Yes — box offsets are excluded, leaving 315 degrees total",
      "No — total bends equal 435 degrees, exceeding the 360-degree limit",
      "Yes — total bends equal 360 degrees, exactly at the NEC limit"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 358.26 limits total bends between pull points to 360 degrees INCLUDING offsets and kicks: (3 × 90°) + (2 offsets × 2 bends × 30°) + 45° = 270° + 120° + 45° = 435° (fails by 75°!).",
    "examTrap": "Every offset consists of TWO bends (e.g., a 30° offset = 30° + 30° = 60°), and NEC 358.26 explicitly includes ALL offsets and kicks in the 360° cap!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 358.26 — There shall not be more than the equivalent of four quarter bends (360 degrees total) between pull points, including offsets.",
      "Add all bends: Three 90° sweeps = 270°; two 30° offsets (4 bends × 30°) = 120°; one 45° kick = 45°.",
      "Calculation: 270° + 120° + 45° = 435° total, which exceeds the 360° maximum by 75°.",
      "Field takeaway: Install a pull box or conduit body (LB/LL/LR) mid-run to reset the bend count to zero—never burn up wire insulation pulling through >360° of bends."
    ]
  },
  {
    "id": "rand-060",
    "topic": "Wiring Methods & Plenums",
    "section": "Table 352.30",
    "citation": "NEC 2023 · Table 352.30",
    "prompt": "On a Sarasota pool equipment pad, you run 1-inch Schedule 40 PVC conduit horizontally along a stucco block wall to feed a pool pump disconnect and heater. Under NEC 2023 Section 352.30(A) and Table 352.30, what is the maximum horizontal support spacing AND maximum distance from each enclosure to the first strap?",
    "options": [
      "5 feet maximum support spacing; within 3 feet of each box or cabinet",
      "10 feet maximum support spacing; within 3 feet of each box or cabinet",
      "3 feet maximum support spacing; within 3 feet of each box or cabinet",
      "6 feet maximum support spacing; within 1 foot of each box or cabinet"
    ],
    "correctIndex": 2,
    "takeaway": "Under Table 352.30, 1/2-inch through 1-inch PVC conduit must be supported at intervals NOT EXCEEDING 3 feet (900 mm), and 352.30(A) requires securing within 3 feet of every box, cabinet, or conduit body.",
    "examTrap": "Do not apply EMT's 10-foot support spacing to PVC! Florida sun softens PVC rapidly—1/2\" to 1\" PVC is 3 ft max, 1-1/4\" to 2\" is 5 ft, 2-1/2\" to 3\" is 6 ft, and 3-1/2\" to 5\" is 7 ft.",
    "walkthrough": [
      "Rule lookup: Open NEC 2023 Section 352.30(A) and Table 352.30 — Support of Rigid Polyvinyl Chloride Conduit (PVC).",
      "Table lookup: For trade sizes 1/2 in through 1 in, maximum spacing between supports is 3 feet (900 mm).",
      "Termination rule: 352.30(A) requires PVC to be securely fastened within 3 feet of each outlet box, junction box, device box, conduit body, or other conduit termination.",
      "Field takeaway: On long exterior Florida PVC runs exposed to direct sun, also calculate thermal expansion (Table 352.44) and install expansion fittings so the conduit does not bow off the wall."
    ]
  },
  {
    "id": "rand-061",
    "topic": "Wiring Methods & Plenums",
    "section": "334.12(A)(2)",
    "citation": "NEC 2023 · 334.12(A)(2)",
    "prompt": "You are estimating a 2,500 sq ft commercial retail tenant improvement in a Type V wood-frame strip center in Lakeland with an acoustic T-bar suspended drop ceiling (ducted HVAC return, NOT a return-air plenum). Your estimator asks if you can wire the 120V lighting and receptacles above the drop ceiling in NM-B cable. What does NEC 334.12(A)(2) state?",
    "options": [
      "Prohibited — NM-B is banned above drop ceilings in non-dwellings",
      "Permitted — only for 15A and 20A LED lighting circuits above T-bar",
      "Prohibited — only if the ceiling space serves as a return-air plenum",
      "Permitted — Type V wood framing allows NM-B in non-plenum ceilings"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 334.12(A)(2) strictly prohibits Type NM-B cable in exposed dropped or suspended ceilings in OTHER THAN one- and two-family and multifamily dwellings—even in Type V wood-frame buildings and even when NOT a plenum!",
    "examTrap": "Residential contractors doing their first strip-mall TI assume 'wood frame + non-plenum = Romex OK' and get forced to rip out the entire ceiling rough-in at inspection!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 334.12(A)(2) — Uses Not Permitted for Type NM Cable.",
      "Code rule: Type NM cable shall not be installed in exposed dropped or suspended ceilings in other than one- and two-family and multifamily dwellings.",
      "Determination: Because this is a commercial retail occupancy (non-dwelling), NM-B is strictly prohibited above the T-bar ceiling regardless of framing type or plenum status.",
      "Field takeaway: Bid EMT homeruns and Type MC cable whips on 100% of commercial TI projects—never price NM-B above a commercial drop ceiling."
    ]
  },
  {
    "id": "rand-062",
    "topic": "Wiring Methods & Plenums",
    "section": "300.4(D)",
    "citation": "NEC 2023 · 300.4(D)",
    "prompt": "On a residential wood-frame rough-in in Palm Bay, your apprentice staples 12/2 NM-B cable parallel along the side of a 2×4 wall stud at a distance of 7/8 inch back from the nearest front edge of the stud without any steel nail plates. Under NEC 2023 Section 300.4(D), what is the minimum setback required before nail-plate protection is mandatory?",
    "options": [
      "1-1/4 inches from the nearest edge of the framing member",
      "3/4 inch from the nearest edge of the framing member",
      "2 inches from the nearest edge of the framing member",
      "1-1/2 inches from the nearest edge of the framing member"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 300.4(D) requires cables and non-RMC/IMC/EMT raceways installed parallel to framing members to be kept at least 1-1/4 inches from the nearest edge where nails or screws are likely to penetrate, or protected by a 1/16-inch steel plate.",
    "examTrap": "A 7/8-inch setback falls short of 1-1/4 inches by 3/8 inch—drywall screws and baseboard trim nails will pierce that 12/2 NM-B cable unless it is re-stapled back or steel-plated!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 300.4(D) — Cables and Raceways Parallel to Framing Members and Furring Strips.",
      "Minimum clearance: Keep cable/raceway at least 1-1/4 inches (32 mm) from the nearest edge of the framing member.",
      "Determination: 7/8 inch (0.875 in) is less than 1-1/4 inches (1.25 in), so the cable must be relocated to >= 1-1/4 inches or protected by a listed 1/16-inch steel plate.",
      "Field takeaway: Use stacker staples centered on 2×4 studs—they automatically hold NM-B right in the 1-1/4-inch safe zone and save hours of troubleshooting punctured cables."
    ]
  },
  {
    "id": "rand-063",
    "topic": "Wiring Methods & Plenums",
    "section": "300.7(A)",
    "citation": "NEC 2023 · 300.7(A)",
    "prompt": "On a commercial restaurant build-out in Miami, you penetrate the insulated wall of a 0°F walk-in freezer with a 3/4-inch EMT conduit coming from an 85°F humid commercial kitchen to feed the freezer's LED vapor-tight luminaires. What mandatory step does NEC 2023 Section 300.7(A) require at this wall penetration?",
    "options": [
      "Drill a 1/4-inch weep hole inside the freezer to drain condensate",
      "Seal the conduit interior with listed duct seal to block airflow",
      "Install an explosionproof EYS pouring seal within 18 inches",
      "Transition from EMT to Schedule 40 PVC for at least 6 feet"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 300.7(A) requires raceways exposed to different temperatures (such as warm kitchens entering walk-in coolers/freezers) to be SEALED to prevent circulation of warm air to the colder section.",
    "examTrap": "Do not confuse a 300.7(A) thermal airflow seal (duct seal / listed silicone putty) with an Article 501 explosionproof EYS seal—you do NOT need a Class I EYS fitting on a restaurant walk-in freezer!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 300.7(A) — Raceways Exposed to Different Temperatures (Sealing).",
      "Physics: Warm, humid 85°F Florida kitchen air flows through an unsealed conduit into the 0°F freezer, condenses, freezes solid into ice, and crushes conductor insulation or fills light fixtures with water.",
      "Determination: Seal the inside of the raceway (typically at a junction box on the warm side) with listed non-hardening duct seal or approved sealant.",
      "Field takeaway: Seal every walk-in cooler/freezer penetration and every outdoor-to-AC-room conduit—a $3 thumb of duct seal prevents $3,000 of frozen-conduit callbacks."
    ]
  },
  {
    "id": "rand-064",
    "topic": "Wiring Methods & Plenums",
    "section": "350.30(A)",
    "citation": "NEC 2023 · 350.30(A)",
    "prompt": "At a commercial rooftop HVAC replacement in Orlando, you install a 5-foot whip of 3/4-inch Liquidtight Flexible Metal Conduit (LFMC / Sealtite) from a fused disconnect switch to a 5-ton rooftop condensing unit where flexibility is needed for compressor vibration. Under NEC 350.30(A), what are the standard securing limits AND the flexibility exception?",
    "options": [
      "Strap within 12 in and every 3 ft; up to 6 ft unstrapped for flex",
      "Strap within 36 in and every 6 ft; up to 6 ft unstrapped for flex",
      "Strap within 18 in and every 4-1/2 ft; up to 4 ft unstrapped for flex",
      "Strap within 12 in and every 4-1/2 ft; up to 3 ft unstrapped for flex"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 350.30(A) requires LFMC to be secured within 12 inches of each box/fitting and at intervals not exceeding 4-1/2 feet; Exception No. 2 allows up to 3 feet unstrapped where flexibility is necessary (and up to 6 feet ONLY for luminaire whips in Exception No. 3).",
    "examTrap": "A 5-foot unsupported LFMC whip to an HVAC condenser FAILS inspection! The 6-foot unstrapped exception (350.30(A) Ex. 3) is strictly for luminaire whips—equipment flexibility (Ex. 2) caps unstrapped LFMC at 3 feet!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 350.30(A) — Securing and Supporting Liquidtight Flexible Metal Conduit (LFMC).",
      "Standard rule: Secure within 12 inches of each box, cabinet, or fitting and at intervals not exceeding 4-1/2 feet.",
      "Flexibility exception (350.30(A) Ex. 2): Unsecured lengths up to 3 feet are permitted at terminals where flexibility is necessary (so a 5-foot condenser whip MUST be strapped!).",
      "Field takeaway: Keep condenser LFMC whips at 3 feet or less when unsupported, or add a strut clamp within 12 inches of the disconnect so the whip never sags or fails final."
    ]
  },
  {
    "id": "rand-065",
    "topic": "Wiring Methods & Plenums",
    "section": "300.11(C)",
    "citation": "NEC 2023 · 300.11(C)",
    "prompt": "Above a suspended ceiling on a Tampa medical office build-out, you catch a low-voltage data technician zip-tying bundles of Cat6 network cables directly to your newly hung 1-inch EMT power homeruns. Under NEC 2023 Section 300.11(C), why must you stop them immediately?",
    "options": [
      "Cat6 cables may attach only to EMT rated 1-1/4 inch or larger",
      "Low-voltage cables may attach to EMT if kept 2 inches from couplings",
      "Raceways cannot support other cables unless specifically identified",
      "Zip-tying is allowed if plenum-rated burgundy cable ties are used"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 300.11(C) prohibits using electrical raceways as a means of support for other raceways, cables, or nonelectrical equipment (with only narrow exceptions like a Class 2 control cable supplying equipment controlled by that same raceway's conductors).",
    "examTrap": "Even plenum-rated zip ties do not make this legal—data cables must have their own independent J-hooks or bridle rings anchored to the building structure, never hung on your EMT!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 300.11(C) — Raceways Used as Means of Support.",
      "General rule: Raceways shall NOT be used as a means of support for other raceways, cables, or nonelectrical equipment.",
      "Narrow exception (300.11(C)(2)): Only Class 2/3 cables connecting to equipment controlled by the power conductors INSIDE that exact raceway (like a thermostat wire on an AC whip) are permitted.",
      "Field takeaway: Take photos of your clean EMT rough-in before low-voltage crews arrive—if inspectors see Cat6 zip-tied to your conduit, you want proof who created the violation."
    ]
  },
  {
    "id": "rand-066",
    "topic": "Wiring Methods & Plenums",
    "section": "300.4(G)",
    "citation": "NEC 2023 · 300.4(G)",
    "prompt": "On a commercial subpanel feed in Orlando, you terminate a 2-inch EMT conduit into a 200A panelboard cabinet using a standard steel set-screw EMT connector (uninsulated throat) and prepare to pull three 3/0 AWG THWN-2 copper feeders and one #6 AWG EGC. What mandatory fitting does NEC 2023 Section 300.4(G) require before pulling wire?",
    "options": [
      "A PVC female adapter to isolate the EMT from the metal cabinet",
      "A ground-wedge clamp required only when voltage exceeds 250 volts",
      "A double-locknut bonding assembly required for #6 AWG and larger",
      "A listed insulating bushing on the connector for #4 AWG and larger"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 300.4(G) requires a listed fitting providing a smoothly rounded insulating surface (such as a plastic insulating bushing or insulated-throat connector) wherever ungrounded conductors #4 AWG or larger enter a cabinet or box through a raceway.",
    "examTrap": "The threshold is #4 AWG and larger (3/0 AWG is much larger than #4 AWG)—a bare metal EMT connector throat will slice right through 3/0 THWN-2 insulation during the pull or over years of thermal cycling!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 300.4(G) — Insulated Fittings for raceways containing ungrounded conductors #4 AWG or larger.",
      "Requirement: Where raceways contain #4 AWG or larger insulated circuit conductors, the conductors must be protected by an identified fitting providing a smoothly rounded insulating surface.",
      "Determination: Install a 2-inch listed insulating bushing (or swap to an insulated-throat EMT connector) before pulling the 3/0 AWG feeders.",
      "Field takeaway: Use insulated-throat connectors or metallic grounding bushings with plastic throats on every feeder conduit—inspectors check for bushings inside the gutter first thing."
    ]
  },
  {
    "id": "rand-067",
    "topic": "Wiring Methods & Plenums",
    "section": "344.30(B)(1)",
    "citation": "NEC 2023 · 344.30(B)(1)",
    "prompt": "On an industrial warehouse feeder installation in Jacksonville, you run a straight horizontal rack of 2-inch Rigid Metal Conduit (RMC) with standard threaded couplings along steel bar joists. Under NEC 2023 Section 344.30(A) and Table 344.30(B)(2), what is the standard securing distance from boxes AND the maximum support spacing for straight threaded 2-inch RMC?",
    "options": [
      "Within 3 feet of each box; up to 16 feet between supports",
      "Within 1 foot of each box; up to 12 feet between supports",
      "Within 3 feet of each box; up to 10 feet between supports",
      "Within 5 feet of each box; up to 20 feet between supports"
    ],
    "correctIndex": 0,
    "takeaway": "Under 344.30(A) RMC is secured within 3 feet of every box/enclosure (up to 5 feet where structural members don't permit 3 feet), and Table 344.30(B)(2) allows straight runs of 2-inch RMC with threaded couplings to be supported up to 16 feet apart!",
    "examTrap": "General RMC support spacing is 10 feet (344.30(B)(1)), EXCEPT Table 344.30(B)(2) expands straight runs with threaded couplings: 1/2\"–3/4\" = 10 ft, 1\" = 12 ft, 1-1/4\"–1-1/2\" = 14 ft, 2\"–2-1/2\" = 16 ft, 3\"+ = 20 ft!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 344.30(A) requires RMC to be securely fastened within 3 feet of each outlet box, junction box, cabinet, or fitting.",
      "Table lookup: Table 344.30(B)(2) — Supports for Rigid Metal Conduit (straight runs with threaded couplings): 2-inch and 2-1/2-inch trade sizes = 16 feet maximum.",
      "Determination: Secure within 3 feet of each enclosure, and support straight threaded 2-inch RMC runs at intervals not exceeding 16 feet.",
      "Field takeaway: Remember Table 344.30(B)(2) only applies to STRAIGHT runs with THREADED couplings—if you use threadless compression couplings, you drop back to the 10-foot limit!"
    ]
  },
  {
    "id": "rand-068",
    "topic": "Wiring Methods & Plenums",
    "section": "334.15(B)",
    "citation": "NEC 2023 · 334.15(B)",
    "prompt": "In an unfinished residential 2-car garage in Ocala, an apprentice drops exposed 12/2 NM-B cable straight down the face of a bare concrete block wall from the 9-foot ceiling to a surface-mounted 20A GFCI receptacle box at 48 inches above the slab. Why will the county inspector reject this installation under NEC 334.15(B)?",
    "options": [
      "Concrete block walls require direct-burial UF-B cable indoors",
      "NM-B cable is strictly prohibited inside any residential garage",
      "Exposed NM-B subject to physical damage requires protective raceway",
      "Garage receptacles must be wired exclusively with #10 AWG copper"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 334.15(B) requires NM-B cable to be protected from physical damage where necessary by Schedule 80 PVC, EMT, IMC, RMC, or guard strips—exposed Romex running down a garage block wall is a textbook physical-damage violation.",
    "examTrap": "Note that Schedule 40 PVC does NOT satisfy 334.15(B) for physical-damage protection—NEC explicitly specifies Schedule 80 PVC, EMT, IMC, RMC, or Type RTRC-XW!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 334.15(B) — Protection from Physical Damage for exposed Type NM cable.",
      "Approved protection: Schedule 80 PVC, EMT, IMC, RMC, or other approved means (plus a bushing/fitting at the top of the sleeve where the cable enters).",
      "Determination: Sleeving the vertical drop down the garage block wall in EMT or Schedule 80 PVC (typically up to 8 feet or the ceiling) brings the installation into compliance.",
      "Field takeaway: Never leave bare Romex exposed on garage walls where ladders, car doors, and lawnmowers hit it—sleeve it cleanly in EMT or Schedule 80 PVC."
    ]
  },
  {
    "id": "rand-069",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "Table 430.248 & 430.52",
    "citation": "NEC 2023 · Table 430.248 & 430.52",
    "prompt": "CALCULATION: On a residential well-pump installation in Homosassa, you are wiring a single-phase 230V, 2 HP water booster pump motor (Table 430.248 FLC = 12 A; nameplate FLA = 11.2 A). Using an inverse-time circuit breaker (Table 430.52 = 250%), what is the minimum branch-circuit conductor ampacity AND maximum standard inverse-time breaker rating?",
    "options": [
      "14 A conductor ampacity (125% FLA); 25 A max breaker (250% FLA)",
      "12 A conductor ampacity (100% FLC); 35 A max breaker (300% FLC)",
      "15 A conductor ampacity (125% FLC); 30 A max breaker (250% FLC)",
      "15 A conductor ampacity (125% FLC); 20 A max breaker (175% FLC)"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 430.6(A)(1), ALWAYS use Table 430.248 FLC (12 A)—not nameplate FLA—for conductor and short-circuit OCPD sizing: Conductors = 12 A × 1.25 = 15 A (#14 Cu min); Inverse-time CB = 12 A × 2.50 = 30 A max.",
    "examTrap": "Using nameplate FLA (11.2 A) instead of Table 430.248 FLC (12 A) is the #1 Article 430 exam trap! Nameplate FLA is ONLY for overload protection (430.32), never for wire or breaker sizing.",
    "walkthrough": [
      "Rule lookup: NEC 430.6(A)(1) mandates using Table 430.248 FLC (12 A for 230V, 1-phase, 2 HP) for branch-circuit conductors and short-circuit/ground-fault protection.",
      "Conductor ampacity (430.22): 12 A × 1.25 = 15 A minimum (satisfied by #14 AWG copper, or #12 AWG for voltage drop on long well runs).",
      "Breaker sizing (Table 430.52(C)(1)): Inverse-time circuit breaker = 12 A × 250% = 30 A (exact standard size in 240.6(A)).",
      "Field takeaway: A 30A breaker protecting #14 AWG copper on a motor circuit is 100% code-legal under 240.4(G)—the motor's thermal overload device protects the wire from overloads, while the 30A breaker handles locked-rotor startup inrush."
    ]
  },
  {
    "id": "rand-070",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "Table 430.250 & 430.22",
    "citation": "NEC 2023 · Table 430.250 & 430.22",
    "prompt": "CALCULATION: At an Orlando industrial packaging plant, you are sizing THWN-2 copper branch-circuit conductors (75°C terminals) for a continuous-duty 50 HP, 460V three-phase squirrel-cage induction motor (Table 430.250 FLC = 65 A; nameplate FLA = 62 A). What is the minimum conductor ampacity and minimum copper AWG size per Table 310.16?",
    "options": [
      "77.50 A minimum ampacity; #4 AWG copper (85 A at 75°C)",
      "81.25 A minimum ampacity; #4 AWG copper (85 A at 75°C)",
      "65.00 A minimum ampacity; #6 AWG copper (65 A at 75°C)",
      "81.25 A minimum ampacity; #6 AWG copper (75 A at 90°C)"
    ],
    "correctIndex": 1,
    "takeaway": "Use Table 430.250 FLC (65 A) × 125% = 81.25 A minimum ampacity (430.22); in Table 310.16 at the 75°C terminal column (110.14(C)), #4 AWG copper (85 A) is the minimum conductor size.",
    "examTrap": "Do not use 90°C ampacity (#6 AWG = 75A is too small anyway, and 110.14(C) caps terminal ratings at 75°C for circuits <= 100A unless listed for 90°C), and do not use nameplate 62A!",
    "walkthrough": [
      "Rule lookup: NEC 430.6(A)(1) uses Table 430.250 FLC for 50 HP, 460V, 3-phase motor = 65 A.",
      "Conductor ampacity (430.22): 65 A × 1.25 = 81.25 A minimum required ampacity.",
      "Conductor selection (Table 310.16, 75°C column per 110.14(C)): #6 Cu = 65 A (too small); #4 Cu = 85 A (>= 81.25 A) → #4 AWG copper.",
      "Field takeaway: Pair #4 AWG copper with a 175A max inverse-time breaker (65 A × 2.50 = 162.5 A, next standard size up = 175 A per 430.52(C)(1) Ex. 1)."
    ]
  },
  {
    "id": "rand-071",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "Table 430.52(C)(1)",
    "citation": "NEC 2023 · Table 430.52(C)(1)",
    "prompt": "CALCULATION: At a Jacksonville food-processing facility, you are protecting a 25 HP, 460V three-phase Design B squirrel-cage induction motor (Table 430.250 FLC = 34 A) using NON-TIME-DELAY fuses (Table 430.52(C)(1) = 300%). Applying NEC 430.52(C)(1) Exception No. 1 (next standard size up), what is the maximum standard non-time-delay fuse rating permitted?",
    "options": [
      "60 A fuse (34 A × 175% = 59.5 A, rounded up to next standard size)",
      "110 A fuse (34 A × 300% = 102 A, rounded up to next standard size)",
      "90 A fuse (34 A × 250% = 85 A, rounded up to next standard size)",
      "100 A fuse (34 A × 300% = 102 A, rounded down to standard size)"
    ],
    "correctIndex": 1,
    "takeaway": "For a squirrel-cage motor protected by non-time-delay fuses, Table 430.52(C)(1) specifies 300% of FLC: 34 A × 3.00 = 102 A; Exception No. 1 permits the next higher standard rating in 240.6(A), which is 110 A!",
    "examTrap": "Do not confuse non-time-delay fuses (300%), dual-element time-delay fuses (175%), and inverse-time circuit breakers (250%)—and remember 110 A is a standard fuse size in Table 240.6(A)!",
    "walkthrough": [
      "Table lookup: Table 430.250 gives 25 HP, 460V, 3-phase FLC = 34 A; Table 430.52(C)(1) gives 300% for non-time-delay fuses.",
      "Calculation: 34 A × 3.00 = 102 A.",
      "Next standard size (430.52(C)(1) Ex. 1 & Table 240.6(A)): 102 A is not a standard size, so round up to the next higher standard fuse rating = 110 A.",
      "Field takeaway: In the field, dual-element time-delay fuses (175% → 60A) let you use a much smaller 60A fused disconnect switch instead of a bulky 200A switch required for a 110A fuse!"
    ]
  },
  {
    "id": "rand-072",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.122(A)",
    "citation": "NEC 2023 · 430.122(A)",
    "prompt": "CALCULATION: On a Tampa chilled-water pump retrofit, a 480V three-phase Variable Frequency Drive (VFD) drives a 30 HP motor (Table 430.250 FLC = 40 A), while the VFD's own nameplate specifies a rated input current of 44 A. Under NEC 2023 Section 430.122(A), what is the minimum required ampacity of the branch-circuit conductors supplying the VFD?",
    "options": [
      "55.0 A (125% of the VFD's 44 A rated input current)",
      "66.0 A (150% of the VFD's 44 A rated input current)",
      "50.0 A (125% of the motor's 40 A Table 430.250 FLC)",
      "44.0 A (100% of the VFD's 44 A rated input current)"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 430.122(A) requires circuit conductors supplying power conversion equipment (VFDs) to have an ampacity not less than 125% of the RATED INPUT CURRENT of the power conversion equipment: 44 A × 1.25 = 55 A.",
    "examTrap": "Do NOT size VFD supply conductors from Table 430.250 motor FLC (40 A × 1.25 = 50 A)—VFDs draw harmonic and rectifier losses, so 430.122(A) mandates 125% of the VFD's rated INPUT current!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 430.122(A) — Conductors Supplying Power Conversion Equipment (Adjustable-Speed Drive Systems).",
      "Formula: Minimum supply conductor ampacity = 125% × VFD rated input current (44 A).",
      "Calculation: 44 A × 1.25 = 55.0 A minimum (requiring #6 AWG copper rated 65 A at 75°C per Table 310.16, not #8 AWG at 50 A).",
      "Field takeaway: Sizing VFD input wire off motor FLC instead of VFD input current drops you from #6 AWG to #8 AWG—a classic plan-review and inspection failure on commercial HVAC VFDs."
    ]
  },
  {
    "id": "rand-073",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.32(A)(1)",
    "citation": "NEC 2023 · 430.32(A)(1)",
    "prompt": "CALCULATION: At an Orlando commercial laundry, you are selecting thermal overload heater elements for a continuous-duty 460V three-phase motor with a nameplate Full-Load Current (FLA) of 24 A, a marked Service Factor (SF) of 1.15, and a Table 430.250 FLC of 27 A. Under NEC 430.32(A)(1), what is the maximum initial overload protection setting?",
    "options": [
      "31.05 A (115% of the 27 A Table 430.250 FLC)",
      "33.75 A (125% of the 27 A Table 430.250 FLC)",
      "27.6 A (115% of the 24 A nameplate FLA)",
      "30.0 A (125% of the 24 A nameplate FLA)"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 430.6(A)(2) and 430.32(A)(1), overload protection is ALWAYS based on the motor's NAMEPLATE FLA (24 A), NOT the table FLC: for SF >= 1.15 (or temp rise <= 40°C), use 125% → 24 A × 1.25 = 30.0 A.",
    "examTrap": "Two traps in one question: (1) using Table FLC (27 A) instead of Nameplate FLA (24 A), and (2) using 115% instead of 125% (115% is for motors with SF < 1.15 and temp rise > 40°C).",
    "walkthrough": [
      "Rule lookup: NEC 430.6(A)(2) requires using the motor NAMEPLATE current rating (24 A) for separate motor overload protection.",
      "Multiplier (430.32(A)(1)): Motors with marked Service Factor >= 1.15 OR marked temperature rise <= 40°C = 125% of nameplate FLA (all other motors = 115%).",
      "Calculation: 24 A × 1.25 = 30.0 A maximum initial overload trip setting (up to 140% = 33.6 A under 430.32(C) only if 30A will not start the load).",
      "Field takeaway: Remember the golden split in Article 430: Table FLC sizes the WIRE and BREAKER; Nameplate FLA sizes the OVERLOADS!"
    ]
  },
  {
    "id": "rand-074",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.12(A)(1)",
    "citation": "NEC 2023 · 440.12(A)(1)",
    "prompt": "CALCULATION: On a Fort Myers commercial rooftop HVAC changeout, you are sizing a non-fusible disconnect switch for a 240V single-phase hermetic refrigerant motor-compressor with a nameplate Rated-Load Current (RLA) of 32 A (no branch-circuit selection current marked) and Locked-Rotor Current (LRA) of 165 A. Under NEC 440.12(A)(1), what is the minimum ampere rating of this disconnect switch?",
    "options": [
      "32.0 A minimum (100% of RLA → select a 60 A switch)",
      "48.0 A minimum (150% of RLA → select a 60 A switch)",
      "40.0 A minimum (125% of RLA → select a 60 A switch)",
      "36.8 A minimum (115% of RLA → select a 60 A switch)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 440.12(A)(1) requires the disconnecting means for a hermetic refrigerant motor-compressor to have an ampere rating of at least 115% of the nameplate RLA (or branch-circuit selection current, whichever is greater): 32 A × 1.15 = 36.8 A (standard 60 A switch).",
    "examTrap": "Do not confuse the 125% conductor ampacity multiplier (440.32) with the 115% disconnect switch ampere rating multiplier (440.12(A)(1))—AND verify the switch's horsepower rating covers the 165 A LRA per Table 430.251!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 440.12(A)(1) — Ampere Rating of Disconnecting Means for a hermetic refrigerant motor-compressor.",
      "Formula: Minimum disconnect ampere rating = 115% × nameplate RLA (or branch-circuit selection current, whichever is greater).",
      "Calculation: 32 A × 1.15 = 36.8 A minimum → next standard switch size is a 60 A disconnect (also check equivalent HP rating for 165 A LRA).",
      "Field takeaway: A 30A pullout disconnect is undersized here even though the compressor draws 32A—install a 60A horsepower-rated disconnect within sight of the condenser."
    ]
  },
  {
    "id": "rand-075",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.62(B) & (C)",
    "citation": "NEC 2023 · 440.62(B) & (C)",
    "prompt": "CALCULATION: In a Miami apartment renovation, a tenant plugs a cord-and-plug-connected 120V room (window) air conditioner into a 20A, 120V bedroom branch circuit that ALSO feeds bedroom ceiling lights and three other duplex receptacles. Under NEC 2023 Section 440.62(C), what is the maximum nameplate ampere rating permitted for this room AC?",
    "options": [
      "15 amperes (75% of the 20A branch-circuit rating)",
      "16 amperes (80% of the 20A branch-circuit rating)",
      "12 amperes (60% of the 20A branch-circuit rating)",
      "10 amperes (50% of the 20A branch-circuit rating)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 440.62(C) limits a cord-and-plug-connected room air conditioner to 50% of the branch-circuit rating (10 A on a 20A circuit) when lighting units or other appliances are ALSO supplied; it rises to 80% (16 A) ONLY when no other loads are supplied (440.62(B))!",
    "examTrap": "Read carefully whether the circuit feeds OTHER loads: dedicated circuit = 80% (440.62(B) → 16 A); shared with lights or other outlets = 50% (440.62(C) → 10 A)!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 440.62(B) vs. 440.62(C) — Branch-Circuit Requirements for Room Air Conditioners.",
      "Compare conditions: 440.62(B) allows 80% (16A) where NO lighting or other appliances are supplied; 440.62(C) caps at 50% where lighting or other appliances ARE also supplied.",
      "Calculation: Because this 20A circuit also feeds bedroom lights and other outlets, 20 A × 0.50 = 10 amperes maximum.",
      "Field takeaway: Whenever a customer installs a 12,000+ BTU window AC in a Florida bedroom, pull a dedicated 20A receptacle circuit so the compressor doesn't dim lights and trip breakers."
    ]
  },
  {
    "id": "rand-076",
    "topic": "Branch Circuits",
    "section": "422.31(B)",
    "citation": "NEC 2023 · 422.31(B)",
    "prompt": "On a residential new-construction trim-out in Palm Coast, you hardwire a 240V, 4,500W (18.75 A) electric storage water heater inside a garage utility closet located around the corner and OUT OF SIGHT from the main 200A panelboard. Under NEC 2023 Section 422.31(B), what disconnecting means is code-compliant?",
    "options": [
      "A local disconnect strictly within 6 feet; breaker locks are banned",
      "A local disconnect in sight OR a permanent breaker lock-open device",
      "The panelboard main breaker alone with a typed directory label",
      "A 30A snap switch mounted inside the bedroom adjacent to the closet"
    ],
    "correctIndex": 1,
    "takeaway": "For permanently connected appliances rated over 300 VA or over 1/8 HP, NEC 422.31(B) allows the branch-circuit breaker to serve as the disconnecting means even when NOT within sight, provided the breaker is equipped with a PERMANENTLY INSTALLED lockable-open device!",
    "examTrap": "A portable clip-on plastic padlock tag does NOT satisfy 422.31(B)—NEC explicitly requires the provision for locking or adding a lock to be 'installed on or at the switch or circuit breaker' and 'remain in place with or without the lock installed'!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 422.31(B) — Disconnection of Permanently Connected Appliances Rated Over 300 VA or 1/8 HP.",
      "Compliant options: (1) A disconnecting means within sight from the appliance, OR (2) the branch-circuit switch/breaker out of sight IF capable of being locked in the open position per 110.25.",
      "Locking requirement (110.25): The lock-out attachment must remain permanently attached to the breaker even when the padlock is removed.",
      "Field takeaway: Installing a $12 30A 2-pole toggle switch or non-fused pullout right next to the water heater is cleaner and avoids hunting for brand-specific breaker lock kits at final inspection."
    ]
  },
  {
    "id": "rand-077",
    "topic": "Branch Circuits",
    "section": "422.13",
    "citation": "NEC 2023 · 422.13",
    "prompt": "CALCULATION: You are sizing the branch-circuit conductors and 2-pole circuit breaker for a residential 50-gallon storage-type electric water heater rated 240V, 4,500W in a Kissimmee single-family home. Under NEC 2023 Section 422.13, what is the minimum required branch-circuit ampacity and standard OCPD size?",
    "options": [
      "18.75 A minimum ampacity (100% non-continuous); 20 A breaker",
      "23.44 A minimum ampacity (125% continuous); 25 A or 30 A breaker",
      "28.13 A minimum ampacity (150% continuous); 30 A breaker",
      "21.56 A minimum ampacity (115% continuous); 25 A breaker"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 422.13 classifies every fixed storage-type water heater with a capacity of 120 gallons or less as a CONTINUOUS LOAD: (4,500 W ÷ 240 V) = 18.75 A × 1.25 = 23.44 A minimum, requiring #10 AWG copper (30 A) and a 25 A or 30 A 2-pole breaker.",
    "examTrap": "A 4,500W water heater draws 18.75A, which tempts rookies into putting it on a 20A breaker with #12 AWG wire—violating 422.13 because 18.75 A × 1.25 = 23.44 A!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 422.13 — Storage-Type Water Heaters having a capacity of 120 gallons (450 L) or less shall be considered a continuous load.",
      "Load current: I = 4,500 W ÷ 240 V = 18.75 A.",
      "Apply 125% continuous multiplier: 18.75 A × 1.25 = 23.44 A minimum conductor and OCPD rating → #10 AWG copper (30 A) on a 30 A (or 25 A) 2-pole breaker.",
      "Field takeaway: Standard Florida residential practice is #10/2 NM-B (or #10 THWN-2) on a 2-pole 30A breaker for every 4,500W–5,500W storage water heater."
    ]
  },
  {
    "id": "rand-078",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.4(B) & 110.3(B)",
    "citation": "NEC 2023 · 440.4(B) & 110.3(B)",
    "prompt": "On a commercial retail TI in Orlando, the electrical drawing schedule (E6.0) calls for a 40A 2-pole circuit breaker feeding a 5-ton rooftop condensing unit. When the unit arrives on site, its UL nameplate strictly reads: 'MCA: 31.4 A | MAX FUSE: 45 A' (omitting 'or Circuit Breaker / HACR'). What MUST you install under NEC 440.4(B) and 110.3(B)?",
    "options": [
      "A fused disconnect with 45A (or smaller) fuses per the UL nameplate",
      "A 45A inverse-time breaker at the panel with no rooftop fuses",
      "A 50A non-fused disconnect with a 40A HACR breaker at the panel",
      "A standard 40A 2-pole circuit breaker as drawn on sheet E6.0"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 110.3(B) and 440.4(B), the equipment's UL nameplate overrides the engineer's schedule: when a nameplate specifies 'MAX FUSE' (without 'or Circuit Breaker / HACR'), you MUST provide fuses (typically in a fused disconnect at the unit) rated at or below the nameplate max!",
    "examTrap": "Installing a circuit breaker when the HVAC nameplate strictly says 'MAX FUSE' (no 'or CKT BKR') is an automatic red tag on commercial HVAC finals in Florida!",
    "walkthrough": [
      "Rule lookup: NEC 110.3(B) requires listed equipment to be installed in accordance with any instructions included in the listing or labeling; 440.4(B) governs multimotor HVAC nameplate markings.",
      "Nameplate check: 'MAX FUSE: 45 A' (omitting 'or Circuit Breaker') means the UL short-circuit/fault-current test was passed ONLY with current-limiting fuses.",
      "Determination: Install a 60A fused rooftop disconnect with time-delay fuses rated <= 45A (e.g., 40A or 45A Class RK5/J) and size the wire to MCA >= 31.4 A (#8 AWG copper = 50A at 75°C).",
      "Field takeaway: Always photograph the actual HVAC unit nameplate on the truck or roof BEFORE ordering your rooftop disconnect—fuses vs. breaker changes the disconnect box!"
    ]
  },
  {
    "id": "rand-079",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.7(A) & Table 430.7(B)",
    "citation": "NEC 2023 · 430.7(A) & Table 430.7(B)",
    "prompt": "CALCULATION: While troubleshooting nuisance breaker trips on a 10 HP, 480V three-phase air-compressor motor at a Tampa auto shop, you read 'Code Letter G' on the motor nameplate (Table 430.7(B) Code Letter G = 5.6 to 6.29 kVA per HP). What does Code Letter G represent, and what is the approximate maximum locked-rotor kVA of this motor?",
    "options": [
      "NEMA frame size designation; up to 62.9 A running full-load current",
      "Power factor correction class; up to 0.629 lagging power factor",
      "Locked-rotor kVA per horsepower; up to 62.9 kVA at startup",
      "Insulation thermal class rating; up to 130°C winding temperature"
    ],
    "correctIndex": 2,
    "takeaway": "The NEC 430.7(A) Code Letter indicates the motor's LOCKED-ROTOR kVA per horsepower (inrush at startup) per Table 430.7(B): Code Letter G (5.6–6.29 kVA/HP) × 10 HP = 56.0 to 62.9 kVA locked-rotor!",
    "examTrap": "Do not confuse NEMA Motor Code Letters (A–V for locked-rotor kVA/HP in Table 430.7(B)) with NEMA Design Letters (A, B, C, D for torque-speed characteristics) or Insulation Classes (A, B, F, H)!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 430.7(A) and Table 430.7(B) — Locked-Rotor Indicating Code Letters (A through V).",
      "Table lookup: Code Letter 'G' corresponds to 5.6 to 6.29 kVA per horsepower with locked rotor.",
      "Calculation: 10 HP × 6.29 kVA/HP = 62.9 kVA maximum locked-rotor inrush (62,900 VA ÷ (480 V × 1.732) = 75.7 A locked-rotor current!).",
      "Field takeaway: High Code Letters (J, K, L, M) have huge locked-rotor inrush that trips undersized breakers and sags generator voltage—check the Code Letter before sizing backup generators or soft starters."
    ]
  },
  {
    "id": "rand-080",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.102(A) & (B)",
    "citation": "NEC 2023 · 430.102(A) & (B)",
    "prompt": "At a commercial wastewater lift station in Sarasota, a 15 HP, 480V three-phase magnetic motor controller is mounted inside an electrical room, and the pump motor sits 75 feet away outside out of sight. Under NEC 2023 Section 430.102(A), where must the disconnecting means for the MOTOR CONTROLLER be located?",
    "options": [
      "At the remote pump motor only; no controller disconnect is needed",
      "Within sight from the controller (visible and not over 50 feet away)",
      "Within 100 feet of the controller if equipped with a lock-open hasp",
      "Inside the main service switchboard regardless of distance or sight"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 430.102(A) strictly requires a disconnecting means located IN SIGHT from the motor controller (visible and not more than 50 feet away per Article 100)—there is NO lockable-out-of-sight exception for the controller disconnect (unlike the motor disconnect in 430.102(B)(2))!",
    "examTrap": "Big exam trap: NEC 430.102(B)(2) allows a lockable-open disconnect out of sight for the MOTOR itself under certain conditions, but 430.102(A) requires the CONTROLLER disconnect to be strictly WITHIN SIGHT (<= 50 ft)!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 430.102(A) — Controller Disconnecting Means must be located in sight from the controller location.",
      "Definition (Article 100 — In Sight From): Visible and not more than 50 feet (15 m) distant from the other.",
      "Distinction: While 430.102(B)(2) permits a permanently lockable disconnect out of sight for the MOTOR in certain industrial/impracticable cases, the CONTROLLER itself still needs an in-sight disconnect.",
      "Field takeaway: Use a combination motor starter (built-in disconnect + magnetic contactor in one NEMA enclosure) so your controller disconnect is automatically within sight and 0 feet away."
    ]
  },
  {
    "id": "rand-081",
    "topic": "Transformers Art. 450",
    "section": "Table 450.3(B)",
    "citation": "NEC 2023 · Table 450.3(B)",
    "prompt": "CALCULATION: On a Tampa commercial office TI, you install a 30 kVA, three-phase 480V delta-to-208Y/120V dry-type step-down transformer with PRIMARY-ONLY overcurrent protection (no secondary main breaker, using Table 450.3(B)). What is the transformer's rated primary current and maximum standard primary OCPD rating?",
    "options": [
      "83.27 A primary FLA; 110 A maximum primary breaker (125% next size up)",
      "36.08 A primary FLA; 45 A maximum primary breaker (125% rounded down)",
      "36.08 A primary FLA; 90 A maximum primary breaker (250% primary rule)",
      "36.08 A primary FLA; 50 A maximum primary breaker (125% next size up)"
    ],
    "correctIndex": 3,
    "takeaway": "Primary FLA = 30,000 ÷ (480 × 1.732) = 36.08 A; Table 450.3(B) primary-only protection (>= 9 A) = 125% → 36.08 × 1.25 = 45.11 A; Note 1 permits the next higher standard OCPD rating = 50 A!",
    "examTrap": "Do NOT round down to 45 A! 36.08 × 1.25 = 45.11 A (which is slightly OVER 45 A), and Table 450.3(B) Note 1 expressly allows rounding UP to the next standard rating in 240.6(A) = 50 A!",
    "walkthrough": [
      "Primary FLA formula: I_pri = VA ÷ (V × √3) = 30,000 ÷ (480 × 1.732) = 30,000 ÷ 831.38 = 36.08 A.",
      "Table lookup (Table 450.3(B)): Primary-only protection for primary current >= 9 A = 125% maximum.",
      "Calculation: 36.08 A × 1.25 = 45.11 A → per Note 1, next standard OCPD rating above 45.11 A in Table 240.6(A) is 50 A.",
      "Field takeaway: Remember Table 450.3(B) protects the TRANSFORMER only—you still must protect the secondary conductors under NEC 240.21(C) (e.g., 10-ft or 25-ft tap rule into a secondary main breaker panel)!"
    ]
  },
  {
    "id": "rand-082",
    "topic": "Transformers Art. 450",
    "section": "450.3(B) & 3-Phase Current",
    "citation": "NEC 2023 · Table 450.3(B)",
    "prompt": "CALCULATION: On an Orlando warehouse distribution upgrade, you are sizing the secondary main breaker for a 112.5 kVA, three-phase 480V-to-208Y/120V dry-type transformer protected on both primary and secondary sides per Table 450.3(B). What is the rated secondary full-load current AND maximum standard secondary OCPD rating?",
    "options": [
      "312.3 A secondary FLA; 400 A max secondary breaker (125% next size up)",
      "312.3 A secondary FLA; 450 A max secondary breaker (150% secondary rule)",
      "135.3 A secondary FLA; 175 A max secondary breaker (125% next size up)",
      "312.3 A secondary FLA; 350 A max secondary breaker (125% rounded down)"
    ],
    "correctIndex": 0,
    "takeaway": "Secondary FLA = 112,500 ÷ (208 × 1.732) = 312.27 A; Table 450.3(B) secondary protection (>= 9 A) = 125% → 312.27 × 1.25 = 390.34 A; Note 1 allows next standard size up = 400 A!",
    "examTrap": "Using 135.3 A is the 480V PRIMARY current—always check whether the question asks for PRIMARY (480V) or SECONDARY (208V) current!",
    "walkthrough": [
      "Secondary FLA formula: I_sec = 112,500 VA ÷ (208 V × 1.732) = 112,500 ÷ 360.26 = 312.27 A.",
      "Table lookup (Table 450.3(B)): Secondary protection for secondary current >= 9 A = 125% maximum.",
      "Calculation: 312.27 A × 1.25 = 390.34 A → per Note 1, next standard OCPD rating in Table 240.6(A) is 400 A.",
      "Field takeaway: A 112.5 kVA 208Y/120V transformer pairs cleanly with a 400A main-breaker panelboard—making it the most common commercial TI step-down size in Florida."
    ]
  },
  {
    "id": "rand-083",
    "topic": "Transformers Art. 450",
    "section": "Table 450.3(B)",
    "citation": "NEC 2023 · Table 450.3(B)",
    "prompt": "CALCULATION: Inside a commercial HVAC control cabinet in Jacksonville, a 1,500 VA, 480V-to-120V single-phase control transformer has primary-only overcurrent protection (no secondary OCPD). Its rated primary current is 3.125 A (between 2 A and 9 A). Under NEC 2023 Table 450.3(B), what is the maximum primary OCPD percentage and maximum fuse rating?",
    "options": [
      "300% maximum (9.38 A → 10 A max fuse; NO next-size-up allowed)",
      "167% maximum (5.22 A → 6 A max fuse; next-size-up allowed)",
      "167% maximum (5.22 A → 5 A max fuse; NO next-size-up allowed)",
      "125% maximum (3.91 A → 4 A max fuse; next-size-up allowed)"
    ],
    "correctIndex": 2,
    "takeaway": "In Table 450.3(B), primary-only protection for primary current >= 2 A and < 9 A is 167% MAXIMUM with NO Note 1 next-size-up permission: 3.125 A × 1.67 = 5.22 A, so you must round DOWN to a 5 A fuse (not up to 6 A)!",
    "examTrap": "Note 1 (next standard size up) applies ONLY to the 125% cells (>= 9 A)—it does NOT apply to the 167% (< 9 A) or 300% (< 2 A) cells! Never exceed 167% on a 2–9 A transformer.",
    "walkthrough": [
      "Primary current: I_pri = 1,500 VA ÷ 480 V = 3.125 A (falls in the '2 A to less than 9 A' bracket).",
      "Table lookup (Table 450.3(B)): Primary-only protection for >= 2 A and < 9 A = 167% maximum (and Note 1 does NOT apply).",
      "Calculation: 3.125 A × 1.67 = 5.22 A maximum → must select a fuse <= 5.22 A (5 A standard Class CC fuse; 6 A exceeds 167%!).",
      "Field takeaway: Use Class CC time-delay fuses (like FNQ-R / ATQR) on control transformer primaries so magnetizing inrush won't blow a 5 A fuse while keeping full 167% compliance."
    ]
  },
  {
    "id": "rand-084",
    "topic": "Transformers Art. 450",
    "section": "240.21(C)(6)",
    "citation": "NEC 2023 · 240.21(C)(6)",
    "prompt": "On an Orlando commercial warehouse build-out, you route secondary conductors from a 75 kVA, 480V-to-208Y/120V dry-type transformer 22 feet in 2-1/2-inch EMT to a 225A main-breaker subpanel using the 25-foot Transformer Secondary Conductor Rule (NEC 240.21(C)(6)). Which three mandatory conditions must ALL be met?",
    "options": [
      "Protected in raceway, terminates in single OCPD <= ampacity, primary OCPD checks",
      "Installed outdoors only, terminates in up to six breakers, 125% primary breaker",
      "Protected in raceway, minimum 250 kcmil wire, no secondary main breaker needed",
      "Protected in EMT only, wire ampacity >= 1/2 primary, grounded at both ends"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 240.21(C)(6) (Secondary Conductors Not Over 25 ft Long), the secondary conductors must be protected from physical damage in a raceway, terminate in a single CB or set of fuses limiting load to conductor ampacity, and have ampacity >= (primary-to-secondary ratio × 1/3 primary OCPD) AND >= secondary OCPD rating.",
    "examTrap": "Unlike the 10-foot rule (240.21(C)(2)), the 25-foot rule (240.21(C)(6)) strictly requires terminating in a SINGLE main breaker or set of fuses—you CANNOT land 25-foot secondary conductors on a main-lug-only (MLO) panelboard!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 240.21(C)(6) — Secondary Conductors Not Over 25 ft (7.5 m) Long.",
      "Condition 1 & 2: Conductors must be suitably protected from physical damage (enclosed in an approved raceway) and terminate in a SINGLE circuit breaker or set of fuses rated <= conductor ampacity.",
      "Condition 3: Secondary conductor ampacity must be at least 1/3 of the primary OCPD rating multiplied by the primary-to-secondary voltage ratio (480/208 = 2.308).",
      "Field takeaway: For a 75 kVA transformer feeding a 225A panel 22 feet away, order a 225A MAIN BREAKER panel (never MLO) and verify your secondary wire is rated >= 225A (4/0 AWG Cu = 230A at 75°C)."
    ]
  },
  {
    "id": "rand-085",
    "topic": "Transformers Art. 450",
    "section": "450.21(B)",
    "citation": "NEC 2023 · 450.21(B)",
    "prompt": "On a Miami hospital wing build-out, you are installing a 150 kVA, 480V-to-208Y/120V indoor dry-type transformer (rated OVER 112.5 kVA) with a standard 150°C insulation system (Class 220 / 150°C rise) inside a standard drywall electrical room with no fire-rated transformer room. Under NEC 2023 Section 450.21(B), when is a 1-hour fire-resistant room NOT required?",
    "options": [
      "When the transformer is enclosed in a NEMA 3R weatherproof steel cabinet",
      "When mounted on a 4-inch concrete housekeeping pad with sprinkler heads",
      "When rated 480V or less regardless of insulation class or wall clearance",
      "When insulated with Class 155 or higher AND separated 6 ft horiz / 12 ft vert"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 450.21(B), indoor dry-type transformers rated OVER 112.5 kVA require a 1-hour fire-resistant transformer room UNLESS Exception No. 2 applies: Class 155 or higher insulation system AND separated from combustible material by a fire-resistant barrier OR at least 6 ft horizontally and 12 ft vertically!",
    "examTrap": "Do not miss the 112.5 kVA trigger! A 112.5 kVA transformer falls under 450.21(A) (12-inch separation from combustibles), while 150 kVA crosses OVER 112.5 kVA into 450.21(B)!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 450.21(B) — Dry-Type Transformers Installed Indoors Rated Over 112.5 kVA.",
      "General rule: Must be installed in a transformer room of fire-resistant construction (minimum 1-hour fire rating).",
      "Exception No. 2: Exempt from a 1-hour room if constructed with a Class 155 or higher insulation system AND separated from combustible material by a fire-resistant heat-insulating barrier OR not less than 6 ft horizontally and 12 ft vertically (or completely enclosed except for vent openings).",
      "Field takeaway: Most modern 150 kVA ventilated dry-type transformers use Class 220 insulation—confirm the room has noncombustible steel studs/concrete or maintain the 6 ft / 12 ft combustible clearance."
    ]
  },
  {
    "id": "rand-086",
    "topic": "Transformers Art. 450",
    "section": "450.10(A)",
    "citation": "NEC 2023 · 450.10(A)",
    "prompt": "While terminating a 75 kVA, 480V-to-208Y/120V floor-mounted dry-type transformer in a Jacksonville office building, your apprentice bolts the copper System Bonding Jumper (SBJ) and Equipment Grounding Conductor lug directly to the transformer's removable painted steel front access cover to save space. Why does this violate NEC 2023 Section 450.10(A)?",
    "options": [
      "Terminal bar must bond to the enclosure directly, not a removable cover",
      "Bonding bars must mount on insulated porcelain standoffs off the frame",
      "Transformer enclosures must remain ungrounded to prevent eddy currents",
      "System bonding jumpers may terminate only on the top vented lid"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 450.10(A) requires a terminal bar for equipment grounding and bonding connections to be bonded to the transformer enclosure (with paint removed at the contact surface) and strictly prohibits installing it on or over any vented portion or removable cover!",
    "examTrap": "Also remember: if you mount the terminal bar on an isolated vibration-dampened core frame without bonding the core/frame to the outer metal enclosure, you fail both 450.10(A) and 250.30(A)!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 450.10(A) — Dry-Type Transformer Enclosures grounding and bonding terminal bar.",
      "Installation requirements: Bond the terminal bar directly to the transformer enclosure (not on or over vented openings and NOT on a removable cover).",
      "Physics: Removing a painted access cover for maintenance would disconnect the equipment grounding path and leave the entire 208Y/120V separately derived system unbonded!",
      "Field takeaway: Scrape paint to bare metal on the fixed bottom/side enclosure wall, bolt down a listed copper ground bar, and land your GEC, SBJ, and primary/secondary EGCs there cleanly."
    ]
  },
  {
    "id": "rand-087",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "501.10(A)(1)",
    "citation": "NEC 2023 · 501.10(A)(1)",
    "prompt": "On an aviation fuel-dispensing hangar build-out in Orlando classified as Class I, Division 1 (flammable vapors present under normal operating conditions), your estimator asks which conduit wiring method is permitted for the general power and lighting branch circuits under NEC 2023 Section 501.10(A)(1). Which choice is compliant?",
    "options": [
      "Schedule 80 Rigid PVC Conduit mounted above grade",
      "Threaded Rigid Metal Conduit (RMC) or threaded Steel IMC",
      "Electrical Metallic Tubing (EMT) with compression fittings",
      "Standard Type MC cable with gasketed steel connectors"
    ],
    "correctIndex": 1,
    "takeaway": "In Class I, Division 1 locations, NEC 501.10(A)(1) permits threaded Rigid Metal Conduit (RMC) or threaded Steel Intermediate Metal Conduit (IMC) (plus Type MI cable or Type MC-HL in specific industrial setups)—NEVER EMT or aboveground PVC!",
    "examTrap": "Do not confuse Class I, Div 1 (threaded RMC/IMC only; underground PVC allowed ONLY when encased in at least 2 inches of concrete and buried >= 24 inches deep with RMC/IMC risers) with Class I, Div 2 (which allows more methods like enclosed gasketed wireways and PLTC).",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 501.10(A)(1) — Wiring Methods in Class I, Division 1 Locations.",
      "Permitted raceways: Threaded Rigid Metal Conduit (RMC) or threaded steel Intermediate Metal Conduit (IMC), with 5 full threads engaged at explosionproof enclosures (500.8(E)(1)).",
      "Rejected options: EMT, aboveground PVC, and standard MC cable cannot contain an internal vapor explosion and are strictly prohibited in Class I, Div 1.",
      "Field takeaway: An explosionproof conduit system is NOT vapor-tight—it is engineered thick enough to contain an internal blast and cool escaping hot gases through threaded joints below the ignition temperature."
    ]
  },
  {
    "id": "rand-088",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "501.15(C)(6)",
    "citation": "NEC 2023 · 501.15(C)(6)",
    "prompt": "CALCULATION: At a Port of Tampa petroleum terminal (Class I, Division 1), you are installing a standard 1-inch EYS explosionproof conduit sealing fitting on a 1-inch threaded RMC run (internal cross-sectional area = 0.887 sq in). Under NEC 2023 Section 501.15(C)(6), what is the maximum conductor fill percentage permitted inside a standard sealing fitting?",
    "options": [
      "40% maximum fill (matching Chapter 9 Table 1 for 3+ wires)",
      "53% maximum fill (matching Chapter 9 Table 1 for 1 wire)",
      "31% maximum fill (matching Chapter 9 Table 1 for 2 wires)",
      "25% maximum fill (unless specifically listed for 40% fill)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 501.15(C)(6) limits conductor cross-sectional area inside a standard Class I sealing fitting to 25% of the rigid metal conduit trade size (unless the sealing fitting is specifically approved/listed for a higher percentage, such as 40% EYS-X fittings)!",
    "examTrap": "If your 1-inch RMC is filled to 38% (legal under Ch. 9 Table 1), you CANNOT pour a standard 1-inch EYS seal—you must either upsize the seal to 1-1/4 inch with reducers or purchase a UL-listed 40%-fill sealing fitting!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 501.15(C)(6) — Conductor Fill in Sealing Fittings.",
      "Fill limit: Cross-sectional area of conductors permitted in a seal shall NOT exceed 25% of the cross-sectional area of a rigid metal conduit of the same trade size (unless specifically approved for a higher percentage).",
      "Physics: Sealing compound (Chico) must completely surround EVERY individual wire with zero air channels—over 25% fill packs wires together and creates flame paths right through the seal!",
      "Field takeaway: Separate every conductor cleanly with Chico X fiber dam before pouring compound, and spec 40%-fill EYS fittings whenever your conduit fill exceeds 25%."
    ]
  },
  {
    "id": "rand-089",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "500.6(A)",
    "citation": "NEC 2023 · 500.6(A)",
    "prompt": "While inspecting explosionproof luminaire submittals for a Florida industrial plant with both an acetylene welding-gas storage room and a gasoline/propane dispensing bay, you check the Class I Gas Group markings under NEC 2023 Section 500.6(A). Which gas groups correspond to Acetylene, Hydrogen, and Gasoline/Propane?",
    "options": [
      "Group A = Gasoline; Group B = Propane; Group D = Acetylene/Hydrogen",
      "Group A = Acetylene; Group B = Hydrogen; Group D = Gasoline/Propane",
      "Group D = Acetylene; Group C = Hydrogen; Group A = Gasoline/Propane",
      "Group B = Acetylene; Group A = Hydrogen; Group C = Gasoline/Propane"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 500.6(A), Class I gas groups run from most explosive/hardest to contain (Group A) to least: Group A = Acetylene, Group B = Hydrogen/butadiene, Group C = Ethylene/diethyl ether, Group D = Gasoline, propane, methane, natural gas.",
    "examTrap": "A fixture listed ONLY for Class I, Groups C & D (common at gas stations) is ILLEGAL and lethal in a Group A acetylene room or Group B hydrogen battery room!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 500.6(A) — Class I Material Groups (A, B, C, and D).",
      "Group mapping: Group A = Acetylene; Group B = Hydrogen (and manufactured gases >30% H2); Group C = Ethylene; Group D = Gasoline, propane, methane, acetone.",
      "Application: Acetylene (Group A) produces the highest explosion pressure and fastest flame speed, requiring specialized Group A-listed enclosures.",
      "Field takeaway: Memory hook — 'A' = Acetylene, 'B' = Big Bang (Hydrogen), 'C' = Carbonyl/Ethylene, 'D' = Diesel/Gasoline/Propane. Always verify the exact Group letter on every hazardous-location UL label!"
    ]
  },
  {
    "id": "rand-090",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "516.3(D) & 516.4(B)",
    "citation": "NEC 2023 · 516.3(D) & 516.4(B)",
    "prompt": "On an automotive body shop build-out in Fort Myers, you are wiring an enclosed automotive paint spray booth (Article 516). What is the hazardous classification of the INTERIOR of the spray booth, and can you install standard explosionproof receptacles inside the booth where paint overspray deposits accumulate?",
    "options": [
      "Class I, Div 2 interior; standard weatherproof GFCI outlets allowed",
      "Unclassified interior once exhaust fans run; standard EMT allowed",
      "Class I, Div 1 interior; no wiring/equipment allowed in overspray path",
      "Class II, Div 1 interior; dust-ignitionproof receptacles allowed"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 516.3(D) and 516.4(B), the interior of a paint spray booth is Class I, Division 1, AND no electrical equipment (even explosionproof!) may be installed where subject to deposits of combustible paint residues unless specifically listed for such deposits (luminaires mount behind sealed glass panels outside!).",
    "examTrap": "Even a Class I, Div 1 explosionproof fixture gets rejected if mounted directly inside the paint spray path—dried paint overspray insulates the fixture and ignites from surface heat!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 516.3(D) classifies the interior of spray booths and exhaust ducts as Class I, Division 1 (or Zone 1).",
      "Overspray restriction (516.4(B)): No electrical equipment shall be installed in any location where subject to deposits of combustible residues unless specifically listed for readily ignitible deposits.",
      "Lighting solution (516.4(D)): Illuminate spray booths through sealed glass panels from fixtures mounted outside the booth, or use fixtures specifically listed for Class I, Div 1 paint-spray locations.",
      "Field takeaway: Never mount receptacles, junction boxes, or switches inside a paint booth—keep all wiring outside the booth walls and feed listed booth light fixtures through the factory sealed openings."
    ]
  },
  {
    "id": "rand-091",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "500.8(E)(1)",
    "citation": "NEC 2023 · 500.8(E)(1)",
    "prompt": "At a fuel-farm installation in Jacksonville (Class I, Division 1), you thread a 1-inch Rigid Metal Conduit (RMC) into a cast-aluminum explosionproof junction box hub. Under NEC 2023 Section 500.8(E)(1), what is the minimum number of full tapered threads that must be engaged wrenchtight?",
    "options": [
      "2 full threads engaged wrenchtight (if sealed with pipe dope)",
      "3 full threads engaged wrenchtight (standard for all RMC hubs)",
      "5 full threads engaged wrenchtight (4-1/2 for factory NPT hubs)",
      "7 full threads engaged wrenchtight (required for all Class I hubs)"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 500.8(E)(1) requires threaded conduit entries into explosionproof equipment to be made up wrenchtight with at least FIVE (5) full threads fully engaged (4-1/2 threads for factory-made NPT entries).",
    "examTrap": "Do NOT coat explosionproof threads with non-conductive Teflon tape! Only UL-listed conductive thread lubricant approved for hazardous locations may be used, so the metal-to-metal fault path and flame-cooling path stay intact.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 500.8(E)(1) — Threaded Conduit in Class I, II, and III Hazardous Locations.",
      "Engagement rule: Threaded conduit must be made up wrenchtight with at least 5 full threads engaged (4-1/2 full threads for factory-threaded NPT entries).",
      "Physics: Those 5 engaged metal threads form a long, tight flame path that quenches and cools escaping combustion gases below the auto-ignition temperature of surrounding vapors.",
      "Field takeaway: Check every field-cut RMC thread with a die gauge—short running threads with only 3 threads engaged will fail Class I inspection immediately."
    ]
  },
  {
    "id": "rand-092",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "502.15",
    "citation": "NEC 2023 · 502.15",
    "prompt": "At a Florida commercial grain elevator and feed mill classified as Class II, Division 1 (combustible agricultural dust), you run a 1-inch RMC conduit horizontally from a dust-ignitionproof motor enclosure into a non-dust-ignitionproof control panel 12 feet away. Under NEC 2023 Section 502.15, is a poured EYS explosionproof seal required?",
    "options": [
      "Yes — a poured EYS seal is mandatory within 18 inches of every box",
      "No — Class II dust locations require zero sealing methods anywhere",
      "Yes — two poured EYS seals are required at both ends of the conduit",
      "No — a 10-foot horizontal raceway run prevents dust entry per 502.15"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 502.15, Class II dust sealing is completely different from Class I gas sealing: you can prevent dust migration using (1) a permanent effective seal, (2) a horizontal raceway >= 10 feet long, (3) a vertical raceway >= 5 feet long extending DOWNWARD from the dust-ignitionproof enclosure, or (4) a raceway leaving the dust enclosure horizontally/downward into an unclassified area!",
    "examTrap": "Do NOT apply the Class I 18-inch EYS pouring seal rule to Class II dust! Dust falls by gravity rather than diffusing like gas—so a 10-foot horizontal run (12 ft >= 10 ft) or 5-foot downward vertical run satisfies 502.15 without pouring Chico!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 502.15 — Sealing in Class II, Division 1 and Division 2 (Combustible Dust) Locations.",
      "Approved dust-blocking methods: (1) Permanent effective seal; (2) horizontal raceway not less than 10 ft long; (3) vertical raceway not less than 5 ft long extending downward from the dust-ignitionproof enclosure.",
      "Determination: Because the horizontal RMC run is 12 feet long (>= 10 feet), it complies with 502.15(2) without needing a poured sealing fitting.",
      "Field takeaway: Remember Class I = gases/vapors (explosionproof + 18\" EYS seals); Class II = combustible dusts (dust-ignitionproof + 10 ft horizontal / 5 ft downward vertical rule)."
    ]
  },
  {
    "id": "rand-093",
    "topic": "Healthcare Art. 517",
    "section": "517.18(C)",
    "citation": "NEC 2023 · 517.18(C)",
    "prompt": "On a Florida pediatric medical clinic build-out in Lake Nona, you are ordering 125V, 20A hospital-grade duplex receptacles for the pediatric exam rooms, pediatric waiting room, and pediatric playroom. Under NEC 2023 Section 517.18(C), what additional listing requirement applies to all 15A and 20A, 125V receptacles in these pediatric areas?",
    "options": [
      "Twist-lock NEMA L5-20 receptacles mounted at 60 inches AFF",
      "Listed Tamper-Resistant (TR) receptacles (or listed TR covers)",
      "Orange-triangle Isolated Ground (IG) receptacles exclusively",
      "Weather-Resistant (WR) receptacles with lockable in-use covers"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 517.18(C) requires all 15A and 20A, 125V receptacles located within pediatric locations (patient rooms, bathrooms, playrooms, activity rooms, and patient care areas of designated pediatric spaces) to be listed Tamper-Resistant (TR) or employ a listed TR cover!",
    "examTrap": "Note that the exam room receptacles MUST be BOTH Hospital Grade (green dot, 517.18(B)) AND Tamper-Resistant (TR, 517.18(C))—standard residential TR outlets fail the Hospital Grade check!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 517.18(C) — Designated Pediatric Locations in Category 2 (general care) healthcare facilities.",
      "Requirement: Receptacles rated 15A or 20A, 125V in patient rooms, bathrooms, playrooms, activity rooms, and patient care areas of designated pediatric locations must be listed Tamper-Resistant (TR) or use a listed TR cover.",
      "Patient bed rule (517.18(B)): Patient bed location receptacles must ALSO be listed Hospital Grade (green dot) and wired with redundant grounding (517.13(A) & (B)).",
      "Field takeaway: Order 'Hospital Grade Tamper-Resistant' (HG-TR) receptacles on every pediatric clinic submittal—inspectors check for both the green dot and the 'TR' stamp."
    ]
  },
  {
    "id": "rand-094",
    "topic": "Healthcare Art. 517",
    "section": "517.31(B)",
    "citation": "NEC 2023 · 517.31(B)",
    "prompt": "On a Florida acute-care hospital expansion in Tampa, you are reviewing the Essential Electrical System (EES) riser diagram fed by the facility's backup diesel generators. Under NEC 2023 Section 517.31(B), what are the THREE distinct branches that make up a hospital Essential Electrical System?",
    "options": [
      "Emergency Branch, Legally Required Branch, and Optional Branch",
      "Normal Branch, Isolated Power Branch, and Standby Branch",
      "Lighting Branch, Receptacle Branch, and Mechanical Branch",
      "Life Safety Branch, Critical Branch, and Equipment System"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 517.31(B), a hospital Essential Electrical System (EES) consists of three strictly segregated branches: (1) Life Safety Branch (exit signs, egress lighting, alarms), (2) Critical Branch (patient care task lighting & ICU/OR outlets), and (3) Equipment System (elevators, medical air/vacuum, HVAC).",
    "examTrap": "Do NOT confuse Hospital EES branches (Article 517: Life Safety, Critical, Equipment) with general commercial backup articles (Art. 700 Emergency, Art. 701 Legally Required, Art. 702 Optional Standby)!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 517.31(B) — Branches of a Hospital Essential Electrical System (EES).",
      "Three branches: (1) Life Safety Branch (517.33), (2) Critical Branch (517.34), and (3) Equipment System (517.35).",
      "Wiring segregation (517.31(C)(1)): Life Safety and Critical branch wiring must be kept entirely independent of all other wiring and equipment (separate raceways/boxes)!",
      "Field takeaway: Mixing a single normal-power wire into a Life Safety or Critical Branch conduit in a Florida hospital is an immediate AHCA inspection failure—color-code and segregate every raceway."
    ]
  },
  {
    "id": "rand-095",
    "topic": "Healthcare Art. 517",
    "section": "517.10(B) & 517.13",
    "citation": "NEC 2023 · 517.10(B)",
    "prompt": "On a standalone 6,000 sq ft outpatient medical office building TI in Boca Raton, the floor plan includes patient exam rooms, a billing/accounting office, an administrative lobby, and a staff breakroom. Under NEC 2023 Section 517.10(B), do the business offices and administrative lobby require Article 517 Part II redundant grounding (HCF MC cable / EMT)?",
    "options": [
      "Yes — only administrative lobbies require Hospital Grade outlets",
      "Yes — every room inside a medical building requires HCF MC cable",
      "No — business offices and corridors outside patient care are exempt",
      "No — Article 517 applies exclusively to overnight acute hospitals"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 517.10(B) explicitly excludes business offices, corridors, waiting rooms, and the like in clinics, medical and dental offices, and outpatient facilities from Article 517 Part II—redundant grounding (517.13) is required ONLY in Patient Care Spaces!",
    "examTrap": "Don't over-bid HCF (green) MC cable in billing offices and lobbies, AND don't under-bid standard MC cable in exam rooms—know the exact boundary line between Patient Care Spaces and business areas!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 517.10(B) — Part II (Wiring and Protection) shall NOT apply to business offices, corridors, waiting rooms, and similar spaces in clinics and medical/dental offices.",
      "Patient Care Space rule (517.13(A) & (B)): Exam rooms, treatment rooms, and procedure rooms DO require TWO redundant equipment grounding paths (metal raceway/HCF MC sheath listed as EGC + insulated copper EGC).",
      "Determination: Use HCF MC cable (or EMT + insulated copper EGC) in the exam rooms; standard commercial MC or EMT complies in the billing office, lobby, and breakroom.",
      "Field takeaway: Calling out the 517.10(B) boundary in your commercial medical TI bid saves thousands in material while keeping 100% AHJ compliance in every exam room."
    ]
  },
  {
    "id": "rand-096",
    "topic": "Healthcare Art. 517",
    "section": "517.20(A)",
    "citation": "NEC 2023 · 517.20(A)",
    "prompt": "On a Florida hospital operating room renovation in Orlando designated as a Category 1 'Wet Procedure Location' (where interruption of power cannot be tolerated during surgery), how must the 120V branch-circuit receptacles supplying surgical equipment be protected under NEC 2023 Section 517.20(A)?",
    "options": [
      "Isolated Power System (IPS) with Line Isolation Monitor (LIM)",
      "Dual-function AFCI/GFCI receptacles mounted 48 inches AFF",
      "Standard 20A Class A GFCI circuit breakers at the OR panelboard",
      "Hospital-grade receptacles fed directly from an ungrounded delta"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 517.20(A), all receptacles and fixed equipment in a Wet Procedure Location must be protected by GFCI (if power interruption CAN be tolerated) OR by an Isolated Power System (IPS) with a Line Isolation Monitor (if power interruption CANNOT be tolerated, such as in an operating room)!",
    "examTrap": "Putting a standard GFCI breaker on life-support OR surgical equipment kills power instantly on a 5 mA leak during open-heart surgery! An Isolated Power System alarms at 5 mA via the LIM WITHOUT tripping power off.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 517.20(A) — Wet Procedure Locations in Healthcare Facilities.",
      "Decision rule: Power interruption tolerable → GFCI protection; power interruption NOT tolerable (operating room) → Isolated Power System (IPS) complying with 517.160.",
      "Physics: An IPS uses an isolation transformer (no grounded neutral) plus a Line Isolation Monitor (LIM) so a first line-to-ground fault produces <5 mA hazard current and triggers an alarm without interrupting surgery.",
      "Field takeaway: Pull orange and brown (120V IPS) low-leakage XHHW-2 conductors in short EMT runs for OR isolation panels—high-capacitance THHN wire causes false LIM alarms!"
    ]
  },
  {
    "id": "rand-097",
    "topic": "Healthcare Art. 517",
    "section": "517.16",
    "citation": "NEC 2023 · 517.16",
    "prompt": "On an outpatient surgery center TI in Sarasota, the IT vendor asks you to install orange-triangle Isolated Ground (IG) 20A duplex receptacles right inside the Patient Care Vicinity (within 6 feet of the patient exam/procedure table) to reduce noise on their monitors. Under NEC 2023 Section 517.16, what is the code ruling?",
    "options": [
      "Required on all computer carts located within 6 feet of patients",
      "Permitted only when marked Hospital Grade with a green dot",
      "Permitted if wired with green HCF MC cable and an insulated EGC",
      "Strictly prohibited inside any Patient Care Vicinity per 517.16"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 517.16 explicitly PROHIBITS Isolated Ground (IG) receptacles (250.146(D)) from being installed within a Patient Care Vicinity (6 feet horizontally and 7.5 feet vertically around the patient bed/table)!",
    "examTrap": "An IG receptacle isolates the grounding pin from the metal outlet box, defeating the redundant metal-raceway bonding path mandated by 517.13(A) and creating dangerous voltage differences between patient-connected devices!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 517.16 — Use of Isolated Grounding Receptacles in Healthcare Facilities.",
      "Prohibition: An isolated grounding receptacle shall NOT be installed within a patient care vicinity (defined in 517.2 as 6 ft horizontally and 7-1/2 ft vertically from the patient bed/table).",
      "Safety physics: Separating the receptacle ground from the metal box breaks the redundant equipotential grounding required by 517.13(A) & (B) to protect electrically susceptible patients from microshock.",
      "Field takeaway: Push back firmly on IT vendors requesting IG outlets in exam or OR rooms—outside the patient care vicinity (like nurse stations), IG outlets are allowed if 517.13(A) is still maintained."
    ]
  },
  {
    "id": "rand-098",
    "topic": "Swimming Pools Art. 680",
    "section": "680.22(A)(1) & (C)",
    "citation": "NEC 2023 · 680.22(A)(1) & (C)",
    "prompt": "On a residential backyard swimming pool build in Naples, you are laying out a 125V, 20A GFCI convenience receptacle and a wall-mounted pool-pump toggle switch on the lanai column facing the pool water (no solid wall barrier between them). Under NEC 2023 Sections 680.22(A)(1) and 680.22(C), what are the minimum horizontal distances from the inside wall of the pool?",
    "options": [
      "5 feet minimum for the receptacle; 6 feet minimum for the switch",
      "6 feet minimum for the receptacle; 10 feet minimum for the switch",
      "10 feet minimum for the receptacle; 5 feet minimum for the switch",
      "6 feet minimum for the receptacle; 5 feet minimum for the switch"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 680.22(A)(1), general-purpose receptacles must be at least 6 feet (1.83 m) from the inside wall of a pool (and at least one is required between 6 ft and 20 ft); under 680.22(C), switching devices must be at least 5 feet (1.5 m) horizontally from the inside wall of the pool!",
    "examTrap": "Don't flip the two numbers! Receptacles = 6 ft min (and required between 6 ft and 20 ft); Switches = 5 ft min (unless separated by a solid fence, wall, or permanent barrier).",
    "walkthrough": [
      "Rule lookup (Receptacles): NEC 2023 Section 680.22(A)(1) & (A)(2) — Receptacles shall be located at least 6 feet from the inside wall of a pool (at least one 125V 15A/20A GFCI receptacle required between 6 ft and 20 ft).",
      "Rule lookup (Switches): NEC 2023 Section 680.22(C) — Switching devices shall be located at least 5 feet horizontally from the inside walls of a pool unless separated by a solid barrier.",
      "Determination: Mount the convenience GFCI receptacle >= 6 ft from the water's edge and the lanai switch >= 5 ft from the water's edge.",
      "Field takeaway: Measure horizontally from the inside edge of the pool coping/waterline—not the concrete deck edge—and remember GFCI protection is mandatory on all 125V–240V receptacles within 20 feet of the pool!"
    ]
  },
  {
    "id": "rand-099",
    "topic": "Swimming Pools Art. 680",
    "section": "680.24(A)(2)",
    "citation": "NEC 2023 · 680.24(A)(2)",
    "prompt": "On a custom gunite swimming pool installation in Sarasota, you are mounting a brass listed pool-light deck junction box connected directly to the underwater wet-niche luminaire forming shell via 1-inch PVC conduit. Under NEC 2023 Section 680.24(A)(2), what are the minimum vertical height AND minimum horizontal distance required for this deck box?",
    "options": [
      "12 inches above deck/12 inches above water; at least 5 feet from pool wall",
      "4 inches above deck/8 inches above water; at least 4 feet from pool wall",
      "8 inches above deck/4 inches above water; at least 6 feet from pool wall",
      "6 inches above deck/8 inches above water; at least 3 feet from pool wall"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 680.24(A)(2) requires a wet-niche pool luminaire junction box to be located: (a) NOT LESS THAN 4 inches above ground/pool deck OR not less than 8 inches above maximum pool water level (whichever provides the GREATER elevation), AND (b) NOT LESS THAN 4 feet from the inside wall of the pool (unless separated by a solid wall/barrier)!",
    "examTrap": "Check BOTH vertical criteria and use whichever puts the box HIGHER—if the pool deck is recessed below a raised spa wall, 8 inches above maximum water level can be much higher than 4 inches above the deck!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 680.24(A)(2) — Installation of Junction Boxes for Underwater Pool Luminaires.",
      "Vertical elevation (680.24(A)(2)(a)): At least 4 inches above ground level or pool deck, OR at least 8 inches above maximum pool water level, whichever provides the greater elevation.",
      "Horizontal setback (680.24(A)(2)(b)): At least 4 feet from the inside wall of the pool unless separated by a solid fence, wall, or permanent barrier.",
      "Field takeaway: Use a UL-listed brass or polymeric pool J-box with a threaded strain-relief cord grip and keep the #8 solid copper insulated bonding wire (potted in the niche) intact."
    ]
  },
  {
    "id": "rand-100",
    "topic": "Swimming Pools Art. 680",
    "section": "680.26(C)",
    "citation": "NEC 2023 · 680.26(C)",
    "prompt": "On a residential fiberglass swimming pool installation in Ocala with nonconductive PVC plumbing, a composite shell, and no underwater metal ladders or wet-niche light shells, how MUST you achieve Pool Water Equipotential Bonding under NEC 2023 Section 680.26(C)?",
    "options": [
      "Install a corrosion-resistant conductive fitting with >= 9 sq in water contact",
      "Bond a #6 AWG bare copper wire to the nearest exterior hose bibb",
      "No water bonding is required when the pool shell is fiberglass or vinyl",
      "Drive two 8-foot copper ground rods 6 feet apart next to the skimmer"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 680.26(C) requires intentional electrical bonding of the POOL WATER itself whenever no bonded conductive parts are in direct contact with the water—using a corrosion-resistant conductive surface of at least 9 square inches (such as a listed skimmer water-bonding plate or inline plumbing water-bond fitting) connected to the #8 AWG solid copper equipotential bonding grid!",
    "examTrap": "Driving ground rods does NOT equalize voltage gradients in pool water (and can even make step-potential worse!)—680.26(C) strictly requires >= 9 sq in of corrosion-resistant metal in continuous contact with the pool water tied into the #8 solid copper bonding loop.",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 680.26(C) — Pool Water Equipotential Bonding.",
      "Requirement: Where none of the bonded metallic parts are in direct connection with the pool water, the water must be intentionally bonded via a corrosion-resistant conductive surface with a minimum area of 9 square inches (5,800 mm²).",
      "Installation: Install a UL-listed inline PVC water-bonding tee or skimmer water-bond plate and connect it with #8 AWG solid copper to the perimeter equipotential bonding grid and pump motor lug.",
      "Field takeaway: Equipotential bonding eliminates voltage gradients between the wet concrete deck and the pool water so swimmers never feel a tingle—inspectors check for the water-bond fitting on every fiberglass/vinyl pool."
    ]
  },
  {
    "id": "rand-101",
    "topic": "Swimming Pools Art. 680",
    "section": "680.13 & 680.42",
    "citation": "NEC 2023 · 680.13 & 680.42",
    "prompt": "You are wiring a 240V, 50A outdoor residential hot tub (spa) on a brick paver patio in Clearwater using a 50A GFCI spa-pack disconnect mounted on the stucco exterior wall. Under NEC 2023 Sections 680.13 and 680.22(C), where MUST this 50A GFCI disconnect be positioned relative to the spa water?",
    "options": [
      "Inside the garage main panelboard as long as the breaker is lockable",
      "Within 3 feet of the spa skirt so a bather can reach it from the water",
      "At least 6 feet horizontally from the water AND up to 100 feet away",
      "At least 5 feet horizontally from the water AND within sight of the spa"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 680.13, the maintenance disconnecting means for a spa/hot tub must be readily accessible, WITHIN SIGHT from the equipment (<= 50 ft), AND located AT LEAST 5 FEET horizontally from the inside walls of the spa/hot tub (unless separated by a permanent barrier)!",
    "examTrap": "Mounting the spa GFCI disconnect 4 feet away fails the 5-foot minimum (680.13 & 680.22(C))—and mounting it around the corner out of sight fails the 'within sight' rule!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 680.13 — Maintenance Disconnecting Means for pools, spas, and hot tubs.",
      "Distance limits: Must be located at least 5 feet horizontally from the inside walls of the spa/hot tub (so no bather can touch it while wet) AND within sight from the spa (visible and <= 50 ft).",
      "GFCI rule (680.44): The 240V, 50A spa feeder/branch circuit must be GFCI-protected (commonly achieved by using a 50A 2-pole GFCI breaker inside the outdoor spa-pack disconnect).",
      "Field takeaway: Measure 5 feet 6 inches from the spa rim to the disconnect edge—putting the spa pack right at 5'-6\" to 10' in plain view passes every Florida county inspector cleanly."
    ]
  },
  {
    "id": "rand-102",
    "topic": "Swimming Pools Art. 680",
    "section": "Table 680.9(A)",
    "citation": "NEC 2023 · Table 680.9(A)",
    "prompt": "On an older Tampa residential backyard pool addition, an existing insulated 120/240V utility overhead triplex service drop passes directly over the proposed pool water surface (no diving board). Under NEC 2023 Table 680.9(A), what is the minimum vertical clearance required above the maximum water level of the pool?",
    "options": [
      "14.5 feet above the maximum water level of the swimming pool",
      "22.5 feet above the maximum water level of the swimming pool",
      "18.0 feet above the maximum water level of the swimming pool",
      "12.0 feet above the maximum water level of the swimming pool"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 2023 Table 680.9(A), insulated supply/service drop cables (0–750V to ground) require a minimum clearance of 22.5 feet (6.9 m) in any direction from the water level, edge of pool, base of diving platform, or anchored raft (and 14.5 feet over a diving platform/tower)!",
    "examTrap": "Do NOT confuse the 22.5-foot clearance over the pool water (Table 680.9(A), Row A) with the 14.5-foot clearance above a diving platform (Row B) or the 10-foot clearance for communications cables (680.9(B))!",
    "walkthrough": [
      "Rule lookup: Open NEC 2023 Table 680.9(A) — Overhead Conductor Clearances for Swimming Pools.",
      "Column & row selection: Insulated supply or service drop cables, 0–750V to ground, supported on and cabled together with a grounded bare messenger → Row A (Clearance in any direction to the water level / edge of water) = 22.5 feet.",
      "Application: If the existing utility overhead drop is only 15–18 feet high, the utility must relocate the drop or convert the service to underground before the pool can pass final inspection.",
      "Field takeaway: Always look UP during a pool bid walk—an overhead triplex drop crossing a backyard pool is a $3,500+ underground service conversion surprise if missed."
    ]
  },
  {
    "id": "rand-103",
    "topic": "Swimming Pools Art. 680",
    "section": "680.2 & 680.23(A)(3)",
    "citation": "NEC 2023 · 680.2 & 680.23(A)(3)",
    "prompt": "On a luxury residential pool build in Boca Raton, the pool contractor specifies 12V AC LED underwater wet-niche luminaires fed from a listed 120V-to-12V pool lighting transformer. Under NEC 2023 Section 680.2 (Low-Voltage Contact Limit) and 680.23(A)(3), above what AC sinusoidal RMS voltage is GFCI protection mandatory for underwater pool luminaires?",
    "options": [
      "15 volts RMS sinusoidal AC (the Low-Voltage Contact Limit)",
      "50 volts RMS sinusoidal AC (Article 110 live-parts threshold)",
      "30 volts RMS sinusoidal AC (standard Class 2 voltage limit)",
      "24 volts RMS sinusoidal AC (standard HVAC control voltage)"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 680.2 defines the 'Low-Voltage Contact Limit' as 15 volts RMS for sinusoidal AC (21.2 V peak nonsinusoidal AC, 30 V continuous DC, 12.4 V peak interrupted DC); under 680.23(A)(3), any underwater luminaire operating ABOVE the Low-Voltage Contact Limit MUST be GFCI-protected!",
    "examTrap": "Do NOT confuse the Article 680 wet-immersion Low-Voltage Contact Limit (15V RMS AC) with general dry-location Class 2 limits (30V) or 110.27 guarding (50V)—wet skin immersed in chlorinated water has drastically lower electrical resistance!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 680.2 — Definition of Low-Voltage Contact Limit = 15 V (rms) for sinusoidal AC (30 V for continuous DC).",
      "GFCI rule (680.23(A)(3)): Branch circuits supplying underwater luminaires operating at MORE than the Low-Voltage Contact Limit (e.g., 120V pool lights) must have GFCI protection.",
      "Transformer rule (680.23(A)(2)): Even for 12V AC LED lights (<= 15V), the 120V-to-12V transformer MUST be specifically listed for swimming pool and spa use (with a grounded metal barrier between windings).",
      "Field takeaway: Even with 12V LED pool lights, feeding the listed pool transformer from a GFCI-protected 120V circuit adds cheap, rock-solid life safety for swimmers."
    ]
  },
  {
    "id": "rand-104",
    "topic": "Solar PV Art. 690",
    "section": "705.12(B)(3)(2)",
    "citation": "NEC 2023 · 705.12(B)(3)(2)",
    "prompt": "CALCULATION: On a residential rooftop solar PV installation in Orlando, you are backfeeding a 200A-rated main breaker panelboard (200A busbar, 200A main breaker) at the OPPOSITE end of the busbar from the main breaker. Using the NEC 2023 Section 705.12(B)(3)(2) '120% Rule', what is the maximum standard 2-pole PV backfed circuit breaker rating permitted?",
    "options": [
      "40 A breaker (120% × 200 A = 240 A; 240 A − 200 A = 40 A)",
      "60 A breaker (120% × 200 A = 240 A; 240 A − 180 A = 60 A)",
      "50 A breaker (125% × 200 A = 250 A; 250 A − 200 A = 50 A)",
      "30 A breaker (115% × 200 A = 230 A; 230 A − 200 A = 30 A)"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 705.12(B)(3)(2) (the 120% Rule), the sum of the main breaker (200 A) plus 125% of the inverter output circuit current (or PV breaker rating) cannot exceed 120% of the busbar rating (1.20 × 200 A = 240 A): 240 A − 200 A = 40 A max PV breaker!",
    "examTrap": "If the homeowner wants a 60 A solar backfeed breaker on a 200 A busbar, you must either downsize the main breaker to 175 A (240 − 175 = 65 A >= 60 A, if load calc permits), upgrade to a 225 A busbar panel (270 − 200 = 70 A), or do a supply-side tap (705.11)!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 705.12(B)(3)(2) — 120% Busbar Rule for opposite-end backfed interconnected power sources.",
      "Formula: Max PV Breaker = (1.20 × Busbar Rating) − Main Breaker Rating.",
      "Calculation: (1.20 × 200 A) − 200 A = 240 A − 200 A = 40 A maximum backfed PV breaker (must be placed at the opposite end of the busbar from the main breaker and labeled 'DO NOT RELOCATE THIS OVERCURRENT DEVICE').",
      "Field takeaway: Remember 120% applies ONLY when the PV breaker is at the opposite end from the main—for center-fed panels, 705.12(B)(3)(2) applies on the busbar side with the higher sum, so verify the panel bus layout first!"
    ]
  },
  {
    "id": "rand-105",
    "topic": "Solar PV Art. 690",
    "section": "690.11",
    "citation": "NEC 2023 · 690.11",
    "prompt": "On a Florida residential solar PV installation in Tampa, you route a 420V DC string homerun from the roof array into the attic in 3/4-inch EMT to a string inverter mounted in the garage. Under NEC 2023 Section 690.11, what DC voltage threshold triggers mandatory listed PV Arc-Fault Circuit Protection (AFCI)?",
    "options": [
      "300 volts DC or greater maximum system voltage on or penetrating a building",
      "50 volts DC or greater maximum system voltage on or penetrating a building",
      "80 volts DC or greater maximum system voltage on or penetrating a building",
      "120 volts DC or greater maximum system voltage on or penetrating a building"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 690.11 requires photovoltaic systems with PV system DC circuits operating at 80 volts DC or greater (between any two conductors) on or penetrating a building to be protected by a listed PV Arc-Fault Circuit Interrupter (AFCI) or listed system component!",
    "examTrap": "DC arcs do NOT self-extinguish like AC (which crosses zero 120 times per second)—a loose MC4 connector on a 420V DC roof string sustains a plasma arc hot enough to burn through roof decking!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 690.11 — Arc-Fault Circuit Protection (Direct Current) for PV systems.",
      "Threshold: Any PV system with DC circuits operating at 80 volts DC or greater maximum voltage on or penetrating a building (420V DC far exceeds 80V DC).",
      "Protection: Must be protected by a listed PV arc-fault circuit interrupter (built into modern UL 1741 string inverters) that detects and interrupts series arcing faults.",
      "Field takeaway: Never mix mismatched MC4 connector brands on a roof—cross-mated MC4 connectors are the #1 cause of DC rooftop arc-fault fires in Florida solar."
    ]
  },
  {
    "id": "rand-106",
    "topic": "Solar PV Art. 690",
    "section": "705.11",
    "citation": "NEC 2023 · 705.11",
    "prompt": "On a large 25 kW residential solar PV system in Naples with an existing 200A main breaker panelboard (where the 120% busbar rule caps load-side backfeed at 40A, far below the inverter's 104A output), you perform a SUPPLY-SIDE (line-side) connection ahead of the service disconnect under NEC 2023 Section 705.11. What is the maximum permitted sum of the PV supply-side disconnect rating?",
    "options": [
      "Up to 100% of the service rating (200A max for a 200A service)",
      "Up to 80% of the service rating (160A max for a 200A service)",
      "Up to 50% of the service rating (100A max for a 200A service)",
      "Up to 120% of the service rating (240A max for a 200A service)"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 705.11(A), the sum of the ratings of all overcurrent devices connected to power production sources on the supply side of the service disconnect shall NOT exceed the rating of the service (100% of the 200A service rating = 200A max)!",
    "examTrap": "Do NOT apply the 120% busbar rule (705.12(B)(3)(2)) to a supply-side tap (705.11)—supply-side connections are capped at 100% of the service rating, require minimum #6 AWG copper (or #4 Al) conductors, and require an unfused tap length <= 10 feet inside a building!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 705.11(A) — Supply-Side Source Connections (Line-Side Taps).",
      "Capacity limit: Sum of ratings of all power-production OCPDs connected on the supply side shall not exceed the rating of the service (200A for a 200A service).",
      "Installation rules (705.11(B)–(D)): Minimum #6 Cu / #4 Al conductors, unfused conductors limited to 10 ft inside building, and service-rated disconnect with OCPD.",
      "Field takeaway: On Florida FPL/Duke/TECO supply-side taps, verify utility rules first—most utilities prohibit piercing taps inside the sealed meter socket and require tapping inside a wireway or approved meter-main tap lugs."
    ]
  },
  {
    "id": "rand-107",
    "topic": "Solar PV Art. 690",
    "section": "706.15(A)",
    "citation": "NEC 2023 · 706.15(A)",
    "prompt": "On a residential Tesla Powerwall / Energy Storage System (ESS) installation inside an attached garage in Fort Myers, where MUST the ESS disconnecting means be located under NEC 2023 Section 706.15(A), AND what extra requirement applies to one- and two-family dwellings?",
    "options": [
      "Inside the garage only; outdoor disconnects are prohibited for batteries",
      "Up to 100 feet away in the attic if labeled with a red engraved plaque",
      "Integrated inside the battery lid with no external disconnect needed",
      "Readily accessible within sight of ESS, PLUS an outdoor emergency shutoff"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 706.15(A) requires a readily accessible ESS disconnecting means WITHIN SIGHT of the ESS (<= 50 ft), AND for one- and two-family dwellings, an additional emergency shutoff (or the ESS disconnect itself) MUST be located at a readily accessible OUTDOOR location for firefighters!",
    "examTrap": "A disconnect hidden inside a locked garage fails the 2023 NEC 706.15(A) outdoor firefighter emergency-shutoff requirement for one- and two-family dwellings!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 706.15(A) — Disconnecting Means for Energy Storage Systems (ESS).",
      "Primary rule: Must be readily accessible and located within sight of the ESS (or lockable open if not within sight under specific commercial conditions, with plaque).",
      "Dwelling rule (706.15(A)): For one- and two-family dwellings, a disconnecting means or its remote control (emergency shutoff) must be located at a readily accessible OUTDOOR location.",
      "Field takeaway: Mount the ESS emergency rapid-shutdown/disconnect switch right next to the exterior 230.85 service emergency disconnect so firefighters can kill utility, solar, and battery in one spot."
    ]
  },
  {
    "id": "rand-108",
    "topic": "Solar PV Art. 690",
    "section": "690.13(A) & (B)",
    "citation": "NEC 2023 · 690.13(A) & (B)",
    "prompt": "On a commercial flat-roof solar PV installation in Jacksonville, you are installing the PV System Disconnecting Means (AC/DC isolation) for the building's PV arrays. Under NEC 2023 Sections 690.13(A) and 690.13(B), where must this disconnect be located, and what exact permanent marking is required?",
    "options": [
      "At least 10 feet above grade; marked 'HIGH VOLTAGE DC SOURCE'",
      "Inside a locked bathroom closet; marked 'AUXILIARY POWER OFF'",
      "Inside the roof hatch only; marked 'SOLAR INVERTER SWITCH'",
      "Readily accessible location; marked 'PV SYSTEM DISCONNECT'"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 690.13(A) requires the PV system disconnecting means to be in a READILY ACCESSIBLE location (never in a bathroom, never needing a ladder), and 690.13(B) requires permanent marking identifying it as 'PV SYSTEM DISCONNECT' (plus 'WARNING: ELECTRIC SHOCK HAZARD — TERMINALS ON LINE AND LOAD SIDES MAY BE ENERGIZED IN THE OPEN POSITION' if both sides can be live)!",
    "examTrap": "Putting the PV system disconnect on a commercial roof accessible only via a fixed ladder fails the 'readily accessible' requirement of 690.13(A)—keep it at ground level or in the readily accessible main electrical room!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 690.13(A) — PV System Disconnecting Means shall be installed at a readily accessible location (and shall not be installed in bathrooms).",
      "Marking rule (690.13(B)): Each PV system disconnecting means shall be permanently marked to identify it as a PV system disconnect.",
      "Dual-energization warning (690.13(B)): Where line and load terminals may be energized in the open position, add the permanent warning label stating terminals on both sides may be energized.",
      "Field takeaway: Use UV-resistant engraved phenolic placards (white letters on red background) rather than paper stickers—Florida sun bleaches cheap stickers white within 6 months."
    ]
  },
  {
    "id": "rand-109",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "700.12(I)",
    "citation": "NEC 2023 · 700.12(I)",
    "prompt": "On a commercial office TI in Maitland, you wire self-contained battery-backup emergency egress lights ('bug-eyes' / unit equipment) along the corridor. Under NEC 2023 Section 700.12(I), which branch circuit MUST supply these unit-equipment emergency lights, and where on that circuit must they be tapped?",
    "options": [
      "The corridor duplex receptacle circuit, wired after the wall switch",
      "Any 277V lighting circuit in the building, tapped after the dimmer",
      "A dedicated 20A emergency circuit fed from a separate subpanel",
      "Same normal lighting circuit serving the area, ahead of local switches"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 700.12(I)(2)(3) requires unit-equipment emergency lights to be wired to the SAME normal lighting branch circuit that serves the area, connected AHEAD of any local wall switches (so turning off the room lights doesn't drain the battery, while tripping that room's lighting breaker triggers the bug-eye immediately)!",
    "examTrap": "Wiring bug-eyes on a dedicated 'Emergency Lights Only' breaker is a classic commercial TI inspection failure! If the normal room lighting breaker trips, a dedicated bug-eye circuit stays energized and the room goes pitch black!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 700.12(I)(2)(3) — Branch Circuit Supplying Unit Equipment (battery-backup egress lights).",
      "Circuit rule: Must be supplied by the SAME branch circuit serving the normal lighting in that area, and connected AHEAD of any local switches.",
      "Safety physics: If the local normal-lighting breaker trips, the unit equipment immediately senses loss of voltage on THAT exact circuit and illuminates the dark corridor for at least 90 minutes.",
      "Field takeaway: Exception allows a separate branch circuit ONLY when at least 3 normal lighting circuits serve the area and the separate circuit originates from the same panelboard with a lock-on device."
    ]
  },
  {
    "id": "rand-110",
    "topic": "Commercial Lighting & Controls",
    "section": "410.10(D)",
    "citation": "NEC 2023 · 410.10(D)",
    "prompt": "On a luxury hotel bathroom remodel in Miami Beach, the interior designer specifies a decorative hanging crystal chandelier centered above a freestanding soaking tub, hanging down to 7 feet 4 inches above the top of the tub rim. Under NEC 2023 Section 410.10(D), what is the prohibited 'Bathtub and Shower Zone'?",
    "options": [
      "3 feet horizontally and 8 feet vertically from the top of the tub rim",
      "5 feet horizontally and 8 feet vertically from the top of the tub rim",
      "3 feet horizontally and 7 feet vertically from the top of the tub rim",
      "2 feet horizontally and 7.5 feet vertically from the top of the tub rim"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 410.10(D) defines the bathtub and shower zone as 3 feet horizontally and 8 feet vertically from the top of the bathtub rim or shower stall threshold—NO cord-connected, chain-, cable-, or cord-suspended luminaires, hanging pendants, or ceiling paddle fans may be located anywhere inside this zone!",
    "examTrap": "A chandelier bottom at 7 feet 4 inches violates the 8-foot vertical clearance by 8 inches—it must be raised so the LOWEST point of the chandelier is >= 8 feet above the top of the tub rim (or moved > 3 feet horizontally away)!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 410.10(D) — Bathtub and Shower Areas.",
      "Zone dimensions: 3 feet (900 mm) horizontally and 8 feet (2.5 m) vertically from the top of the bathtub rim or shower stall threshold.",
      "Prohibited equipment: No parts of cord-connected luminaires, chain-/cable-/cord-suspended luminaires, lighting track, pendants, or ceiling-suspended paddle fans may sit inside this zone.",
      "Field takeaway: Flush wet-rated recessed LED wafer cans ARE allowed inside the 8-foot zone if listed for damp/wet locations (wet-rated if subject to shower spray), but pendants and chandeliers must clear 8 feet!"
    ]
  },
  {
    "id": "rand-111",
    "topic": "Commercial Lighting & Controls",
    "section": "404.2(B)",
    "citation": "NEC 2023 · 404.2(B)",
    "prompt": "While troubleshooting a residential ceiling luminaire in Gainesville, you discover a previous handyman wired the single-pole wall switch in series with the WHITE grounded (neutral) conductor instead of the black ungrounded (hot) conductor. Why does NEC 2023 Section 404.2(B) strictly prohibit switching the grounded conductor alone?",
    "options": [
      "Switching the neutral causes the AFCI breaker to weld shut",
      "Neutral wires carry twice the voltage of ungrounded conductors",
      "The fixture remains live at 120V to ground even when switched off",
      "Single-pole switches cannot interrupt current on white insulation"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 404.2(B) prohibits switches or circuit breakers from disconnecting the grounded (neutral) conductor unless ALL ungrounded conductors are disconnected simultaneously—switching only the neutral leaves the fixture socket and wiring energized at 120V to ground even when the light is OFF!",
    "examTrap": "A person changing a lightbulb or replacing a fixture with the wall switch turned OFF gets hit with full 120V to ground when the neutral is switched instead of the hot!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 404.2(B) — Grounded Conductors shall not be disconnected by switches or circuit breakers (unless all ungrounded conductors open simultaneously).",
      "Shock physics: With the switch in the neutral, flipping the switch OFF opens the return path so the bulb goes dark, but full 120V hot remains directly on the fixture socket and wire nut!",
      "Correction: Rewire the switch leg so the single-pole switch interrupts ONLY the ungrounded (hot) conductor, keeping the white neutral continuous to the luminaire.",
      "Field takeaway: Never trust a light being OFF as proof it is dead—test every conductor to ground with a known-working voltmeter before touching bare copper."
    ]
  },
  {
    "id": "rand-112",
    "topic": "GFCI & AFCI",
    "section": "406.4(D)(2)",
    "citation": "NEC 2023 · 406.4(D)(2)",
    "prompt": "During a service call at a 1954 Orlando bungalow wired with old 2-wire ungrounded NM cable (no equipment grounding conductor in the box), the homeowner wants modern 3-prong receptacles installed in the living room without rewiring the house. Under NEC 2023 Section 406.4(D)(2), what is a code-compliant replacement method?",
    "options": [
      "Install a 3-prong outlet with a jumper wire from neutral to ground",
      "Install a GFCI receptacle labeled 'No Equipment Ground' (no bootleg)",
      "Install a standard 3-prong outlet labeled 'Ungrounded 2-Wire'",
      "Install a 3-prong outlet bonded to the nearest copper water pipe"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 406.4(D)(2)(b) & (c) allow replacing ungrounded 2-prong outlets with GFCI-protected 3-prong grounding-type receptacles ONLY IF no EGC is connected between them and they are marked 'No Equipment Ground' (plus 'GFCI Protected' on downstream outlets)—bootleg neutral-to-ground jumpers are strictly illegal and lethal!",
    "examTrap": "A bootleg neutral-to-ground jumper fools cheap 3-light outlet testers into showing 'Correct', yet energizes every metal appliance chassis to 120V the instant the neutral opens!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 406.4(D)(2) — Non-Grounding-Type Receptacle Replacements where no grounding means exists in the enclosure.",
      "Compliant options: (a) Replace with a 2-prong non-grounding receptacle; (b) replace with a GFCI receptacle marked 'No Equipment Ground'; or (c) replace with a 3-prong receptacle fed from an upstream GFCI marked 'GFCI Protected' and 'No Equipment Ground'.",
      "Prohibited shortcut: Never jumper neutral to ground (violates 250.24(A)(5) & 250.142(B)) and never run a fake EGC between ungrounded boxes.",
      "Field takeaway: Use the blue stickers included inside every GFCI box—they protect the homeowner from shock and satisfy the home inspector immediately."
    ]
  },
  {
    "id": "rand-113",
    "topic": "Services & Working Space",
    "section": "408.3(E) & 110.15",
    "citation": "NEC 2023 · 408.3(E) & 110.15",
    "prompt": "On an older 240/120V three-phase 4-wire HIGH-LEG DELTA commercial service in Tampa (where the center-tapped phase creates 120V to ground on two phases and 208V to ground on the high leg), which panelboard busbar phase MUST carry the high leg, and what color identification is mandatory under NEC 110.15 and 408.3(E)?",
    "options": [
      "Phase C (right busbar), durably marked with YELLOW color/tape",
      "Phase A (left busbar), durably marked with ORANGE color/tape",
      "Phase B (center busbar), durably marked with ORANGE color/tape",
      "Phase B (center busbar), durably marked with PURPLE color/tape"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 408.3(E)(1), the high leg (wild leg / stinger leg, 208V to ground) MUST be connected to Phase B (the center busbar) of every panelboard/switchboard, and NEC 110.15 requires it to be durably marked ORANGE at every termination and splice point!",
    "examTrap": "Watch out at the utility METER SOCKET! Many Florida utilities land the high leg on the RIGHT (Phase C) lug inside the meter can, so you must cross it cleanly to the CENTER (Phase B) busbar inside the main disconnect/panelboard per 408.3(E)(1)!",
    "walkthrough": [
      "Rule lookup (Phase position): NEC 2023 Section 408.3(E)(1) mandates the high-leg conductor be placed on Phase B (center bus) in all switchboards, switchgear, and panelboards.",
      "Rule lookup (Color): NEC 2023 Section 110.15 requires the high-leg conductor (higher voltage to ground = 208V) to be durably and permanently marked with an ORANGE outer finish or orange tagging/tape.",
      "Safety physics: Landing a 120V single-pole breaker on Phase B feeds 208V to 120V receptacles and computers, instantly blowing them up!",
      "Field takeaway: Always verify voltage-to-ground on A, B, and C with a multimeter before landing any single-pole breaker in an older commercial Florida panel—if B-to-N reads 208V, keep all 120V breakers strictly on Phases A and C."
    ]
  },
  {
    "id": "rand-114",
    "topic": "Conductors & Ampacity",
    "section": "Ohm's Law & Power",
    "citation": "NEC 2023 · Ch. 9 / Ohm's Law",
    "prompt": "CALCULATION: On a residential service call in Kissimmee, you are troubleshooting a 240V, 4,800W electric water heater heating element with your digital multimeter (power OFF and wires lifted). Using Ohm's Law (R = E² ÷ P), what resistance should a healthy element read, and what current will it draw at 240V?",
    "options": [
      "6.0 ohms resistance; 40.0 amperes running current at 240V",
      "12.0 ohms resistance; 20.0 amperes running current at 240V",
      "14.4 ohms resistance; 16.7 amperes running current at 240V",
      "10.0 ohms resistance; 24.0 amperes running current at 240V"
    ],
    "correctIndex": 1,
    "takeaway": "Current I = P ÷ E = 4,800 W ÷ 240 V = 20.0 A; Resistance R = E ÷ I = 240 V ÷ 20.0 A = 12.0 ohms (or directly R = E² ÷ P = 57,600 ÷ 4,800 = 12.0 ohms).",
    "examTrap": "Do not accidentally divide 4,800 by 120V (which gives 40A and 6 ohms)—a standard residential upper/lower water heater element runs line-to-line at 240V!",
    "walkthrough": [
      "Formula lookup (Ohm's Law & Watt's Law): I = P ÷ E and R = E ÷ I (or R = E² ÷ P).",
      "Calculate running current: I = 4,800 W ÷ 240 V = 20.0 amperes.",
      "Calculate element resistance: R = 240 V ÷ 20.0 A = 12.0 ohms (check: 240² ÷ 4,800 = 57,600 ÷ 4,800 = 12.0 Ω).",
      "Field takeaway: An open element reads 'OL' (infinite ohms), a shorted-to-tank element reads continuity to ground, and a healthy 4,500W–4,800W element reads ~12–13 ohms across its two terminals."
    ]
  },
  {
    "id": "rand-115",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "3-Phase Power Formula",
    "citation": "NEC 2023 · Art. 220 / 3-Phase Power",
    "prompt": "CALCULATION: At a Fort Lauderdale commercial refrigeration warehouse, a balanced 208V three-phase motor load draws 50 A per phase at a 0.85 lagging power factor. What is the apparent power (kVA) AND the true active power (kW) drawn by this three-phase load?",
    "options": [
      "31.20 kVA apparent power; 26.52 kW true power",
      "18.01 kVA apparent power; 18.01 kW true power",
      "18.01 kVA apparent power; 15.31 kW true power",
      "10.40 kVA apparent power; 8.84 kW true power"
    ],
    "correctIndex": 2,
    "takeaway": "For balanced three-phase loads: Apparent Power kVA = (V × I × √3) ÷ 1,000 = (208 × 50 × 1.732) ÷ 1,000 = 18.01 kVA; True Power kW = kVA × PF = 18.01 × 0.85 = 15.31 kW.",
    "examTrap": "Forgetting the √3 (1.732) factor gives 10.40 kVA (single-phase formula), and multiplying by 3 instead of √3 gives 31.20 kVA—always use 1.732 for three-phase line-to-line voltage!",
    "walkthrough": [
      "Formulas: Three-phase Apparent Power S(kVA) = (E_L × I_L × 1.732) ÷ 1,000; True Power P(kW) = kVA × Power Factor.",
      "Calculate apparent power: (208 V × 50 A × 1.732) ÷ 1,000 = 18,012.8 VA ÷ 1,000 = 18.01 kVA.",
      "Calculate true power: 18.013 kVA × 0.85 PF = 15.31 kW.",
      "Field takeaway: Transformers and panelboards are rated in kVA (total current-heating burden), while the electric utility bills kW (plus PF penalties)—size gear from kVA, not kW!"
    ]
  },
  {
    "id": "rand-116",
    "topic": "Commercial Lighting & Controls",
    "section": "210.20(A)",
    "citation": "NEC 2023 · 210.20(A)",
    "prompt": "CALCULATION: On a commercial office TI in Orlando, you are laying out 120V LED 2×4 troffer luminaires (each drawing 40 VA with a 0.98 power factor) that run continuously for 10 hours a day on a 20A, 120V branch circuit. Under NEC 2023 Section 210.20(A), what is the maximum number of 40 VA LED troffers permitted on one 20A circuit?",
    "options": [
      "40 luminaires (1,600 VA 80% of 15A limit ÷ 40 VA each)",
      "36 luminaires (1,440 VA 60% circuit limit ÷ 40 VA each)",
      "60 luminaires (2,400 VA full circuit limit ÷ 40 VA each)",
      "48 luminaires (1,920 VA continuous limit ÷ 40 VA each)"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 210.20(A), a 20A, 120V continuous lighting circuit is limited to 80% of its rating (20 A × 0.80 = 16 A → 16 A × 120 V = 1,920 VA max continuous load): 1,920 VA ÷ 40 VA/fixture = 48 luminaires maximum!",
    "examTrap": "Loading a commercial lighting breaker to 100% (60 troffers = 2,400 VA) violates 210.20(A) for continuous loads (>= 3 hours) and causes nuisance thermal tripping!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 210.20(A) requires branch-circuit OCPDs to be rated >= 125% of continuous loads (equivalently, continuous load <= 80% of OCPD rating).",
      "Max continuous VA on a 20A, 120V circuit: 20 A × 120 V × 0.80 = 1,920 VA.",
      "Calculation: 1,920 VA ÷ 40 VA per LED troffer = 48 luminaires maximum.",
      "Field takeaway: Watch out for LED driver inrush current—even though 48 LED troffers fit the 1,920 VA steady-state code limit, high-inrush drivers can trip a 20A breaker on switch-on, so keep commercial lighting zones to 20–30 fixtures per circuit."
    ]
  },
  {
    "id": "rand-117",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 489.517",
    "citation": "Florida Statutes · § 489.517",
    "prompt": "As a Florida State Certified Electrical Contractor (EC license) preparing for your biennial August 31 even-year DBPR/ECLB license renewal under Florida Statutes Section 489.517, how many total hours of board-approved Continuing Education (CE) must you complete every 2-year renewal cycle?",
    "options": [
      "7 hours total (strictly NEC code-update technical courses only)",
      "16 hours total (8 hours per year across all Florida trade licenses)",
      "11 hours total (including 7 technical + safety, WC, business, FL laws)",
      "14 hours total (matching Division I general contractor CILB renewals)"
    ],
    "correctIndex": 2,
    "takeaway": "Under Florida Statutes § 489.517(3), certified and registered electrical contractors must complete 11 classroom hours of ECLB-approved Continuing Education every 2-year renewal period (at least 7 hrs technical, 1 hr workers' comp, 1 hr workplace safety, 1 hr business practices, and 1 hr Florida laws/rules—plus 2 hrs false alarm prevention if holding an alarm license).",
    "examTrap": "Do NOT confuse the CILB general/HVAC contractor requirement (14 hours under § 489.115) with the ECLB electrical contractor requirement (11 hours under § 489.517)!",
    "walkthrough": [
      "Rule lookup: Florida Statutes Section 489.517(3) — Renewal of Certificate or Registration (Electrical Contractors' Licensing Board / ECLB).",
      "Hour breakdown: 11 hours total every 2 years = minimum 7 hrs technical subjects + 1 hr workers' compensation + 1 hr workplace safety + 1 hr business practices + 1 hr Florida laws/rules (and 1 hr FL Building Code advanced module within technical).",
      "Distinction: Division I/II CILB contractors (GC, HVAC, plumbing) need 14 hours; ECLB electrical contractors need 11 hours.",
      "Field takeaway: Complete your 11 ECLB hours by July of even-numbered years so your CE provider posts to DBPR well before the August 31 renewal deadline—letting an EC license go delinquent halts every permit pull."
    ]
  },
  {
    "id": "rand-118",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 489.521(7)(b)",
    "citation": "Florida Statutes · § 489.521(7)(b)",
    "prompt": "You are wrapping two new service vans, launching a company website, and printing commercial bid proposals for your Florida electrical contracting firm. Under Florida Statutes Section 489.521(7)(b), where MUST your Florida EC state certification/registration license number appear?",
    "options": [
      "Only on the main office wall certificate and company business cards",
      "Only on residential contracts over $2,500 and yellow-page listings",
      "Only on county building permit applications and municipal notices",
      "On all advertising, websites, proposals, contracts, and service vehicles"
    ],
    "correctIndex": 3,
    "takeaway": "Florida Statutes § 489.521(7)(b) requires your state certification/registration number (e.g., EC1300XXXX) to appear in ANY newspaper, airwave transmission, phone directory, website, or other advertising medium, as well as on business proposals, contracts, and vehicles used in the business (exempting only small promotional trinkets like pens/T-shirts).",
    "examTrap": "Leaving your EC license number off a service van wrap, Facebook/Google ad, or written quote triggers DBPR citations and fines up to $500+ per offense!",
    "walkthrough": [
      "Rule lookup: Florida Statutes Section 489.521(7)(b) — Required Display of Electrical Contractor License Number.",
      "Mandatory locations: Any advertising medium (print, radio/TV, website, social media), business proposals, contracts, and business vehicles.",
      "Exemptions: Free promotional items of nominal value (such as ballpoint pens, hats, or T-shirts) are generally exempt.",
      "Field takeaway: Lock your EC license number into your email signature, CRM quote footer, website header, and truck-wrap template so every outbound document stays 100% DBPR-compliant automatically."
    ]
  },
  {
    "id": "rand-119",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. Ch. 556 (Sunshine 811)",
    "citation": "Florida Statutes · Ch. 556 (Sunshine 811)",
    "prompt": "Before trenching a 120-foot underground 200A PVC feeder or driving two 8-foot copper ground rods on a Florida residential jobsite, you call Sunshine 811 under Florida Statutes Chapter 556 (Underground Facility Damage Prevention and Safety Act). What is the minimum advance notice required for standard land excavation, and how long is a ticket valid?",
    "options": [
      "At least 2 full business days notice; ticket valid for 30 calendar days",
      "At least 1 full business day notice; ticket valid for 45 calendar days",
      "At least 5 full business days notice; ticket valid for 60 calendar days",
      "At least 24 hours notice; ticket valid for 14 calendar days"
    ],
    "correctIndex": 0,
    "takeaway": "Under Florida Statutes § 556.105, excavators must notify Sunshine 811 at least 2 FULL BUSINESS DAYS (not counting the day of notification, weekends, or holidays; 10 full business days for underwater excavation) before digging, and a locate ticket remains valid for 30 calendar days!",
    "examTrap": "Driving an 8-foot ground rod IS legally 'excavation' in Florida! Never drive ground rods or trench without a positive response from all utilities on an active 811 ticket (and hand-dig within the 24-inch tolerance zone on either side of marked lines).",
    "walkthrough": [
      "Rule lookup: Florida Statutes Section 556.105(1)(a) & (1)(c) — Sunshine 811 Locate Procedures.",
      "Notice period: Minimum 2 full business days before digging (excluding day of call, weekends, and holidays); 10 full business days if excavating beneath waters of the state.",
      "Ticket validity & tolerance zone: Ticket is valid for 30 calendar days from notification; within 24 inches of the outer edge of any marked underground facility, only hand-digging/vacuum excavation is permitted.",
      "Field takeaway: Calling 811 takes 3 minutes online and saves you from slicing a $25,000 fiber-optic trunk or hitting a live 13.2 kV primary cable with a ground-rod driver."
    ]
  },
  {
    "id": "rand-120",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.85",
    "citation": "NEC 2023 · 240.85",
    "prompt": "On an older Tampa industrial warehouse with a 240V three-phase corner-grounded delta (or 240/120V high-leg delta) panelboard, your apprentice tries to install a standard 'slash-rated' 120/240V 2-pole circuit breaker across the 208V-to-ground high leg. Why does NEC 2023 Section 240.85 strictly prohibit a slash-rated breaker here?",
    "options": [
      "Slash-rated breakers are restricted to single-pole 15A/20A loads only",
      "Slash-rated breakers lack magnetic trip elements for short circuits",
      "Phase-to-ground voltage (208V/240V) exceeds the breaker's 120V rating",
      "Delta systems require 600V-rated current-limiting fuses exclusively"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 240.85, a 'slash-rated' circuit breaker (such as 120/240V or 480Y/277V) can ONLY be installed on a solidly grounded system where the nominal voltage to ground does NOT exceed the LOWER number (120V)—a high-leg delta has 208V to ground and a corner-grounded delta has 240V to ground, requiring a 'straight-rated' 240V breaker!",
    "examTrap": "Installing a cheap 120/240V slash-rated breaker on a 208V-to-ground high leg (or a 480Y/277V slash-rated breaker on an ungrounded 480V delta) causes catastrophic arc-chute explosion during a ground fault because one pole tries to clear 208V/480V when it was only tested for 120V/277V!",
    "walkthrough": [
      "Rule lookup: NEC 2023 Section 240.85 — Applications of Straight-Rated vs. Slash-Rated Circuit Breakers.",
      "Slash-rating rule: A 120/240V slash-rated breaker is limited to solidly grounded systems where nominal voltage to ground does NOT exceed 120V (the lower number) and line-to-line does not exceed 240V.",
      "Application: High-leg delta has 208V to ground on Phase B (208V > 120V), and corner-grounded delta has 240V to ground (240V > 120V) — BOTH strictly require a straight-rated '240V' breaker!",
      "Field takeaway: Check the breaker label before snapping it into any delta panel: '120/240V' is illegal on a high-leg or corner-grounded delta; order a straight-rated '240V' (or '480V' for 480V delta) breaker."
    ]
  },
  {
    "id": "rand-121",
    "topic": "Box & Conduit Fill",
    "section": "314.16(B)",
    "citation": "NEC 2023 · 314.16(B)(1)–(5)",
    "prompt": "A 4-inch octagonal ceiling box in a Sarasota condo contains: three 14 AWG insulated conductors, two 12 AWG insulated conductors, one internal cable clamp, one luminaire stud, one hickey, and two 12 AWG bare EGCs (no fixture wires from the canopy counted). What is the minimum required box volume in cubic inches?",
    "options": [
      "21.75 cu in",
      "17.25 cu in",
      "19.50 cu in",
      "15.00 cu in"
    ],
    "correctIndex": 2,
    "takeaway": "314.16(B) counts each support fitting (stud + hickey = 2 allowances at largest conductor) plus 1 clamp allowance plus 1 EGC allowance: 3×2.00 (6.00) + 2×2.25 (4.50) + (1 clamp + 1 stud + 1 hickey + 1 EGC = 4) × 2.25 (9.00) = 19.50 cu in.",
    "examTrap": "Combining the luminaire stud and hickey into a single allowance—314.16(B)(3) requires ONE volume allowance for EACH type of support fitting present in the box.",
    "walkthrough": [
      "Count insulated conductors (Table 314.16(B)): 3 × 14 AWG (2.00) = 6.00 cu in; 2 × 12 AWG (2.25) = 4.50 cu in (subtotal 10.50 cu in).",
      "Count clamps & support fittings at largest conductor (12 AWG = 2.25 cu in): 1 clamp allowance + 1 luminaire stud + 1 hickey = 3 × 2.25 = 6.75 cu in.",
      "Count EGCs (314.16(B)(5)): 2 EGCs (<= 4) = 1 allowance at largest EGC (12 AWG) = 2.25 cu in.",
      "Sum total volume: 10.50 + 6.75 + 2.25 = 19.50 cu in (requires a 4×2-1/8 in octagonal box rated 21.5 cu in, not a 4×1-1/2 in box rated 15.5 cu in)."
    ]
  },
  {
    "id": "rand-122",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(1)",
    "citation": "NEC 2023 · 314.28(A)(1)",
    "prompt": "In an Orlando hospital corridor, a straight-through feeder pull box has one 4-inch EMT and two 2-1/2-inch EMT raceways entering the north wall and exiting straight out the south wall. All raceways contain 3/0 AWG copper XHHW-2 conductors. What is the minimum length of the pull box from north wall to south wall under 314.28(A)(1)?",
    "options": [
      "32 inches",
      "37 inches",
      "24 inches",
      "29 inches"
    ],
    "correctIndex": 0,
    "takeaway": "For straight pulls (314.28(A)(1)), the box length must be at least 8 times the trade size of the largest raceway ONLY (8 × 4 in = 32 inches); you do NOT add the other conduits in the row.",
    "examTrap": "Adding the two 2-1/2-inch conduits to 8 × 4 (getting 37 inches)—adding other raceways in the same row applies only to angle/U-pulls under 314.28(A)(2), not straight pulls.",
    "walkthrough": [
      "Identify the pull type: conductors enter the north wall and exit straight out the opposite south wall (straight pull, 314.28(A)(1)).",
      "Apply the straight-pull formula: Minimum length = 8 × largest raceway trade size.",
      "Calculate: 8 × 4 inches = 32 inches minimum north-to-south length.",
      "Field takeaway: Even with multiple parallel conduits entering the same wall, straight pulls depend solely on 8× the single largest trade size."
    ]
  },
  {
    "id": "rand-123",
    "topic": "Box & Conduit Fill",
    "section": "314.28(A)(2)",
    "citation": "NEC 2023 · 314.28(A)(2)",
    "prompt": "A commercial pull box in Fort Myers has two rows of conduits entering the top wall for a U-pull (entering and exiting the same top wall): Row 1 has two 3-inch EMTs; Row 2 has one 4-inch EMT and one 2-inch EMT. What is the minimum depth of the box from the top wall to the bottom wall under 314.28(A)(2)?",
    "options": [
      "30 inches (Row 1 + Row 2 combined)",
      "21 inches (Row 1 governs)",
      "32 inches (8× largest conduit)",
      "26 inches (Row 2 governs)"
    ],
    "correctIndex": 3,
    "takeaway": "When a wall has multiple rows of conduits for an angle or U-pull, calculate each row independently using (6 × largest + sum of others in that row) and use the LARGEST single row: Row 1 = 21 in, Row 2 = 26 in -> 26 inches.",
    "examTrap": "Summing all conduits across both rows or picking Row 1 without calculating Row 2—314.28(A)(2) explicitly states each row is calculated individually and the maximum distance governs.",
    "walkthrough": [
      "Confirm pull type: U-pull (conductors enter and exit the same top wall), governed by 314.28(A)(2).",
      "Calculate Row 1 (two 3-inch EMTs): (6 × 3 in) + 3 in = 21 inches.",
      "Calculate Row 2 (one 4-inch + one 2-inch EMT): (6 × 4 in) + 2 in = 26 inches.",
      "Select the governing dimension: max(21 in, 26 in) = 26 inches minimum box depth (also verify >= 6× separation between entry/exit of each U-pull circuit)."
    ]
  },
  {
    "id": "rand-124",
    "topic": "Box & Conduit Fill",
    "section": "Ch. 9 Table 1, 4 & 5",
    "citation": "NEC 2023 · Ch. 9 Tables 1, 4 & 5",
    "prompt": "You are pulling mixed THHN-2 copper conductors into a 40-ft run of EMT for a Tampa restaurant subpanel: three 2 AWG (0.1158 sq in each), one 4 AWG neutral (0.0824 sq in), and one 8 AWG EGC (0.0366 sq in). Using Ch. 9 Table 4 (40% fill: 1-in EMT = 0.346, 1-1/4-in EMT = 0.598, 1-1/2-in EMT = 0.814 sq in), what is the minimum EMT trade size?",
    "options": [
      "1-inch EMT (0.4664 sq in fill)",
      "1-1/4-inch EMT (0.4664 sq in fill)",
      "1-1/2-inch EMT (0.4664 sq in fill)",
      "2-inch EMT (0.4664 sq in fill)"
    ],
    "correctIndex": 1,
    "takeaway": "Total conductor area is (3 × 0.1158) + 0.0824 + 0.0366 = 0.4664 sq in. Since 1-in EMT allows only 0.346 sq in at 40% fill, 1-1/4-in EMT (0.598 sq in at 40%) is the minimum compliant size.",
    "examTrap": "Forgetting to include the insulated 8 AWG EGC in the fill calculation, or mistakenly using the 53% (1-conductor) column instead of the 40% (over 2 conductors) column.",
    "walkthrough": [
      "Sum the Ch. 9 Table 5 cross-sectional areas: 3 × 0.1158 (2 AWG) = 0.3474 sq in; + 0.0824 (4 AWG) + 0.0366 (8 AWG) = 0.4664 sq in.",
      "Select the fill percentage from Ch. 9 Table 1: 5 conductors (> 2) limits fill to 40% of conduit internal area.",
      "Compare 0.4664 sq in against Ch. 9 Table 4 (EMT 40% column): 1-in = 0.346 sq in (fails); 1-1/4-in = 0.598 sq in (passes).",
      "Field takeaway: Always include the EGC in conduit fill calculations—omitting it is a classic exam and field error."
    ]
  },
  {
    "id": "rand-125",
    "topic": "Box & Conduit Fill",
    "section": "Ch. 9 Note 4",
    "citation": "NEC 2023 · Ch. 9 Notes to Tables Note 4",
    "prompt": "In a Miami electrical room, you install an 18-inch-long 2-inch EMT nipple between a wireway and a 400A distribution panel. Ch. 9 Table 4 gives 2-inch EMT total internal area as 3.356 sq in (40% = 1.342 sq in, 60% = 2.013 sq in). You want to pass twelve 2 AWG THHN-2 copper conductors (0.1158 sq in each) through the nipple. Does this pass conduit fill AND require bundling derating?",
    "options": [
      "Fails fill (1.390 > 1.342 sq in); requires 2-1/2-in EMT",
      "Passes fill (1.390 <= 2.013 sq in); no bundling derating",
      "Passes fill (1.390 <= 2.013 sq in); requires 50% derating",
      "Fails fill; nipples over 12 inches are limited to 40% fill"
    ],
    "correctIndex": 1,
    "takeaway": "Under Ch. 9 Note 4 and 310.15(C)(1)(b), a conduit nipple not exceeding 24 inches in length is permitted up to 60% fill (2.013 sq in >= 1.3896 sq in) AND is exempt from 310.15(C)(1) bundling adjustment factors.",
    "examTrap": "Applying the 40% fill limit (1.342 sq in) or applying the 50% bundling factor for 10–20 conductors to a nipple <= 24 inches long.",
    "walkthrough": [
      "Verify nipple length: 18 inches <= 24 inches, qualifying for Ch. 9 Note 4 (60% fill) and 310.15(C)(1)(b) (no bundling derating).",
      "Calculate total conductor area: 12 × 0.1158 sq in = 1.3896 sq in.",
      "Compare to 2-inch EMT 60% fill (Ch. 9 Table 4): 1.3896 sq in <= 2.013 sq in (passes with room to spare).",
      "Field takeaway: The 24-inch nipple rule is a huge lifesaver in tight commercial electrical rooms, but remember ambient temperature correction still applies if ambient > 30°C."
    ]
  },
  {
    "id": "rand-126",
    "topic": "Conductors & Ampacity",
    "section": "310.15(B)(1) / 310.15(C)(1)",
    "citation": "NEC 2023 · 310.15(B)(1), 310.15(C)(1) & 110.14(C)",
    "prompt": "On a Fort Myers strip-mall rooftop, a 1-1/2-inch EMT conduit sits 1 inch above a dark membrane roof in a 40°C (104°F) ambient environment and carries nine current-carrying 8 AWG copper THHN-2 conductors (90°C = 55A, 75°C = 50A). Under NEC 2023 (remember the rooftop adder was removed in NEC 2017/2023), what is the adjusted ampacity per conductor?",
    "options": [
      "38.5 A (55A × 1.00 × 0.70)",
      "31.9 A (50A × 0.91 × 0.70)",
      "40.0 A (55A × 0.91 × 0.80)",
      "35.0 A (55A × 0.91 × 0.70)"
    ],
    "correctIndex": 3,
    "takeaway": "Start from the 90°C rating of 8 AWG Cu THHN-2 (55A), multiply by 0.91 (40°C ambient, Table 310.15(B)(1)(1)) and 0.70 (7–9 CCCs, Table 310.15(C)(1)) = 35.04A; no rooftop adder applies at 1 inch (>= 7/8 in).",
    "examTrap": "Applying the obsolete NEC 2014 rooftop temperature adder (which only applies in NEC 2023 when the raceway is <= 7/8 in above the roof per 310.15(B)(2)) or starting derating from the 75°C column (50A).",
    "walkthrough": [
      "Check 310.15(B)(2) rooftop adder: applies ONLY when conduit is 7/8 inch or less above the roof. At 1 inch, use 40°C ambient directly (0.91 factor at 90°C).",
      "Look up bundling factor in Table 310.15(C)(1) for 9 CCCs (row 7–9): 0.70.",
      "Multiply from 90°C base (55A): 55A × 0.91 × 0.70 = 35.035A (35.0A), which is <= the 50A 75°C terminal limit.",
      "Field takeaway: Keeping rooftop EMT at least 7/8 inch off the deck (e.g., on 1-5/8-in strut blocks) avoids the +33°C (60°F) rooftop adder."
    ]
  },
  {
    "id": "rand-127",
    "topic": "Conductors & Ampacity",
    "section": "310.15(E)(3)",
    "citation": "NEC 2023 · 310.15(E)(3)",
    "prompt": "In a Tampa IT data room, a 120/208V 3Ø 4-wire feeder in 2-inch EMT carries two parallel 3-phase circuits (A, B, C, N + A, B, C, N plus one EGC) supplying predominantly nonlinear server-rack switched-mode power supplies. How many current-carrying conductors (CCCs) must be counted for Table 310.15(C)(1) bundling adjustment?",
    "options": [
      "8 CCCs (70% adjustment factor)",
      "6 CCCs (80% adjustment factor)",
      "9 CCCs (70% adjustment factor)",
      "4 CCCs (80% adjustment factor)"
    ],
    "correctIndex": 0,
    "takeaway": "Under 310.15(E)(3), on a 4-wire 3-phase wye circuit where the major portion of the load consists of nonlinear loads, harmonic currents are present in the neutral, so each neutral MUST be counted as a CCC (6 phases + 2 neutrals = 8 CCCs -> 70%).",
    "examTrap": "Excluding the neutrals as balanced wye neutrals (6 CCCs -> 80%) or mistakenly counting the EGC as a CCC (9 CCCs).",
    "walkthrough": [
      "Count phase conductors: 2 circuits × 3 phases = 6 current-carrying phase conductors.",
      "Check 310.15(E)(3) for nonlinear loads (server-rack SMPS): triplen harmonics add in the neutral, so both neutrals must be counted as CCCs (+2).",
      "Exclude the EGC per 310.15(F): total CCCs = 6 + 2 = 8 conductors.",
      "Look up 8 CCCs (row 7–9) in Table 310.15(C)(1): 70% adjustment factor applies."
    ]
  },
  {
    "id": "rand-128",
    "topic": "Conductors & Ampacity",
    "section": "240.4(C)",
    "citation": "NEC 2023 · 240.4(C)",
    "prompt": "You are installing a 1000A, 277/480V 3Ø main feeder for an Orlando distribution center using three parallel sets of 400 kcmil copper XHHW-2 in separate PVC conduits (75°C lugs, 30°C ambient). Table 310.16 lists 400 kcmil copper at 335A at 75°C (3 × 335A = 1005A). If instead you tried three sets of 350 kcmil copper (3 × 310A = 930A) on a 1000A breaker, why does 240.4(C) reject it?",
    "options": [
      "XHHW-2 copper cannot use the 75°C column above 800A",
      "Parallel sets of 350 kcmil are prohibited on 480V feeders",
      "Over 800A, conductor ampacity must equal or exceed the OCPD",
      "Next-size-up rounding stops at 600A instead of 800A"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 240.4(C) mandates that for overcurrent devices rated over 800A, the ampacity of the conductors MUST be equal to or greater than the rating of the OCPD—the 240.4(B) next-size-up rule is strictly prohibited above 800A.",
    "examTrap": "Assuming 930A can round up to the next standard 1000A breaker under 240.4(B)—that rule caps at 800A.",
    "walkthrough": [
      "Check the OCPD rating: 1000A exceeds the 800A threshold in NEC 240.4(B).",
      "Apply NEC 240.4(C): for OCPDs > 800A, total conductor ampacity must be >= OCPD rating (no next-size-up).",
      "Compare parallel options at 75°C: 3 × 350 kcmil Cu = 930A (< 1000A, FAILS); 3 × 400 kcmil Cu = 1005A (>= 1000A, PASSES).",
      "Field takeaway: On 1000A–4000A commercial gear, either upsize the parallel wire sets or dial down an adjustable trip LSI breaker to <= conductor ampacity per 240.6(C)."
    ]
  },
  {
    "id": "rand-129",
    "topic": "Conductors & Ampacity",
    "section": "110.14(C)(1)(a)",
    "citation": "NEC 2023 · 110.14(C)(1)(a) & 334.80",
    "prompt": "In a Jacksonville single-family home, you wire a 50A, 240V EV charger circuit using 6/3 Type NM-B copper cable routed through a 35°C garage wall to a 50A breaker with 75°C lugs. Table 310.16 lists 6 AWG copper at 55A (60°C), 65A (75°C), and 75A (90°C). What is the MAXIMUM ampacity allowed for 6 AWG NM-B under 334.80?",
    "options": [
      "50 A (capped by breaker rating)",
      "65 A (75°C column per 110.14(C))",
      "75 A (90°C column for THHN inside)",
      "55 A (60°C column per 334.80)"
    ],
    "correctIndex": 3,
    "takeaway": "Although NM-B uses 90°C-insulated conductors internally (usable for ambient/bundling derating), NEC 334.80 caps the final allowable ampacity of Type NM-B at the 60°C column of Table 310.16 (55A for 6 AWG Cu).",
    "examTrap": "Using the 75°C rating (65A) for 6 AWG NM-B to put it on a 60A EV charger breaker—6 AWG NM-B is capped at 55A (60°C), which can feed a 40A continuous (50A breaker) EVSE, NOT a 48A continuous (60A breaker) EVSE.",
    "walkthrough": [
      "Check NEC 334.80: final ampacity of Type NM-B cable shall not exceed that of a 60°C rated conductor.",
      "Look up 6 AWG copper in Table 310.16 (60°C column): 55A.",
      "Verify ambient derating from 90°C: 75A × 0.96 (35°C ambient) = 72A; compare min(72A, 55A) = 55A.",
      "Field takeaway: For a hardwired 48A Tesla Wall Connector (60A breaker, 60A continuous load), use 6 AWG THHN-2 in EMT or 4 AWG NM-B—never 6 AWG NM-B."
    ]
  },
  {
    "id": "rand-130",
    "topic": "Conductors & Ampacity",
    "section": "215.2 / Ch. 9 Table 8",
    "citation": "NEC 2023 · 215.2 Info. Note 2 & Ch. 9 Table 8",
    "prompt": "You are pulling a 240V single-phase aluminum XHHW-2 feeder 180 ft one-way from a Naples house main panel to a detached boat-dock subpanel carrying a 75A continuous-adjusted load. Using K = 21.2 for aluminum and VD = (2 × K × I × L) / CM, what is the minimum circular-mil area and standard AWG aluminum size to keep voltage drop <= 3% (7.2V)?",
    "options": [
      "1/0 AWG Al (105,600 cmil; 79,500 min)",
      "1 AWG Al (83,690 cmil; 79,500 min)",
      "2 AWG Al (66,360 cmil; 65,000 min)",
      "2/0 AWG Al (133,100 cmil; 110,000 min)"
    ],
    "correctIndex": 1,
    "takeaway": "Solving CM = (2 × 21.2 × 75 × 180) / 7.2 = 572,400 / 7.2 = 79,500 cmil. From Ch. 9 Table 8, 1 AWG aluminum is 83,690 cmil (>= 79,500 cmil), yielding 6.84V (2.85% drop).",
    "examTrap": "Using copper's K = 12.9 instead of aluminum's K = 21.2, or skipping 1 AWG Al (83,690 cmil) straight to 1/0 AWG Al without checking Table 8.",
    "walkthrough": [
      "Calculate 3% maximum voltage drop on 240V: 240V × 0.03 = 7.2V.",
      "Rearrange 1Ø voltage-drop formula for circular mils: CM = (2 × K × I × L) / VD = (2 × 21.2 × 75 × 180) / 7.2.",
      "Compute exact required area: 572,400 ÷ 7.2 = 79,500 cmil.",
      "Select smallest standard size >= 79,500 cmil from Ch. 9 Table 8: 2 AWG = 66,360 cmil (too small); 1 AWG Al = 83,690 cmil (VD = 6.84V = 2.85%, PASSES)."
    ]
  },
  {
    "id": "rand-131",
    "topic": "Grounding & Bonding",
    "section": "250.122(B)",
    "citation": "NEC 2023 · 250.122(B) & Ch. 9 Table 8",
    "prompt": "On a 240V single-phase 60A detached-garage feeder in Sarasota, you upsize the 6 AWG copper phase conductors (26,240 cmil) to 3 AWG copper (52,620 cmil) for a long underground run. Table 250.122 requires a 10 AWG copper EGC (10,380 cmil) for a 60A breaker. Under 250.122(B), what is the minimum upsized copper EGC?",
    "options": [
      "10 AWG copper (10,380 cmil)",
      "8 AWG copper (16,510 cmil)",
      "6 AWG copper (26,240 cmil)",
      "4 AWG copper (41,740 cmil)"
    ],
    "correctIndex": 2,
    "takeaway": "The ungrounded conductor ratio is 52,620 / 26,240 = 2.0053×. Multiplying 10,380 cmil (10 AWG) × 2.0053 = 20,815 cmil, which exceeds 8 AWG (16,510 cmil) and requires 6 AWG copper (26,240 cmil).",
    "examTrap": "Jumping 10 AWG up one size to 8 AWG (16,510 cmil), which is short of the required 20,815 cmil.",
    "walkthrough": [
      "Find the phase-conductor circular-mil increase ratio (Ch. 9 Table 8): 52,620 (3 AWG) ÷ 26,240 (6 AWG) = 2.0053.",
      "Multiply the Table 250.122 base EGC (10 AWG = 10,380 cmil) by 2.0053: 10,380 × 2.0053 = 20,815 cmil.",
      "Pick the smallest standard copper conductor >= 20,815 cmil: 8 AWG = 16,510 cmil (fails); 6 AWG = 26,240 cmil (passes).",
      "Field takeaway: Doubling phase-conductor cmil doubles the required EGC cmil—6 AWG copper is mandatory here."
    ]
  },
  {
    "id": "rand-132",
    "topic": "Conductors & Ampacity",
    "section": "310.10(G)",
    "citation": "NEC 2023 · 310.10(G)(1)",
    "prompt": "On a Palm Beach commercial service upgrade, an apprentice proposes running two parallel sets of 1 AWG copper THHN-2 per phase in separate 1-1/2-inch EMT conduits to supply a 250A 3Ø feeder (2 × 130A = 260A at 75°C). Does NEC 310.10(G)(1) permit paralleling 1 AWG conductors for this feeder?",
    "options": [
      "No — parallel phase conductors must be 1/0 AWG or larger",
      "Yes — 1 AWG is allowed whenever both conduits match length",
      "Yes — 2 AWG and larger may be paralleled on 3-phase feeders",
      "No — paralleling requires 2/0 AWG or larger on 480V gear"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 310.10(G)(1) prohibits paralleling power conductors smaller than 1/0 AWG (except specific control/instrumentation and 360 Hz exceptions), because minor termination resistance differences cause severe current imbalance in smaller wires.",
    "examTrap": "Assuming 1 AWG (130A × 2 = 260A) is legal just because it covers the 250A load—1/0 AWG is the hard NEC floor for standard parallel feeders.",
    "walkthrough": [
      "Check NEC 310.10(G)(1): aluminum, copper-clad aluminum, or copper conductors size 1/0 AWG and larger are permitted to be connected in parallel.",
      "Compare proposed size (1 AWG) against the 1/0 AWG floor: 1 AWG is one trade size too small.",
      "Confirm the compliant alternatives: either pull a single set of 250 kcmil Cu (255A at 75°C) or two parallel sets of 1/0 AWG Cu (2 × 150A = 300A).",
      "Field takeaway: Remember 1/0 AWG is the parallel floor, and every parallel set must share identical length, material, size, insulation, and termination."
    ]
  },
  {
    "id": "rand-133",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.42 / 220.52",
    "citation": "NEC 2023 · 220.14(J), 220.42 & 220.52",
    "prompt": "You are running a Standard Method (Art. 220 Part III) general-lighting and small-appliance calculation for a 2,800 sq ft single-family residence in Tampa with two 20A small-appliance circuits and one 20A laundry circuit. Using 3 VA/sq ft plus 1,500 VA per small-appliance/laundry circuit and Table 220.42 demand factors (100% first 3,000 VA, 35% remainder), what is the net demand VA?",
    "options": [
      "6,465 VA",
      "5,940 VA",
      "7,350 VA",
      "12,900 VA"
    ],
    "correctIndex": 0,
    "takeaway": "Total connected = (2,800 × 3 = 8,400 VA) + (2 × 1,500 = 3,000 VA) + (1 × 1,500 = 1,500 VA) = 12,900 VA. First 3,000 VA @ 100% (3,000) + remaining 9,900 VA @ 35% (3,465) = 6,465 VA.",
    "examTrap": "Applying Table 220.42 only to the 8,400 VA lighting load and adding 4,500 VA at 100% (getting 9,390 VA)—220.52 explicitly permits combining small-appliance and laundry loads with general lighting before applying Table 220.42.",
    "walkthrough": [
      "Calculate general lighting load (220.14(J)): 2,800 sq ft × 3 VA/sq ft = 8,400 VA.",
      "Add 220.52 loads: 2 small-appliance circuits (3,000 VA) + 1 laundry circuit (1,500 VA) = 4,500 VA. Total = 12,900 VA.",
      "Apply Table 220.42: First 3,000 VA × 100% = 3,000 VA; remainder (12,900 − 3,000 = 9,900 VA) × 35% = 3,465 VA.",
      "Sum net demand load: 3,000 + 3,465 = 6,465 VA."
    ]
  },
  {
    "id": "rand-134",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.53",
    "citation": "NEC 2023 · 220.53",
    "prompt": "Under the Standard Method for a Sarasota home, you have 4 fastened-in-place appliances (excluding ranges, dryers, HVAC): a 1,200 VA dishwasher, 900 VA disposal, 4,500 VA water heater, and 1,400 VA wine cooler (8,000 VA total). What is the required appliance demand load under NEC 220.53?",
    "options": [
      "5,200 VA (65% demand factor)",
      "8,000 VA (100% — needs 5+ units)",
      "6,000 VA (75% demand factor)",
      "6,400 VA (80% demand factor)"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 220.53 permits a 75% demand factor on the nameplate ratings of FOUR OR MORE fastened-in-place appliances (excluding ranges, dryers, space heating, and A/C) in a dwelling: 8,000 VA × 0.75 = 6,000 VA.",
    "examTrap": "Thinking 220.53 requires 5 appliances (or forgetting that water heaters ARE eligible fastened-in-place appliances under 220.53).",
    "walkthrough": [
      "Confirm all 4 appliances qualify under NEC 220.53: dishwasher, disposal, water heater, and wine cooler are fastened-in-place and not ranges/dryers/HVAC.",
      "Sum nameplate ratings: 1,200 + 900 + 4,500 + 1,400 = 8,000 VA.",
      "Apply 220.53 demand factor for 4 or more appliances: 8,000 VA × 75% = 6,000 VA.",
      "Field takeaway: With only 3 fastened-in-place appliances, you must take 100%; hitting 4 appliances immediately unlocks the 75% multiplier."
    ]
  },
  {
    "id": "rand-135",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.55 Note 4",
    "citation": "NEC 2023 · Table 220.55 Note 4",
    "prompt": "A custom Clearwater kitchen has one 6 kW counter-mounted cooktop and two 4 kW wall-mounted ovens all supplied by a single branch circuit under Table 220.55 Note 4. When treated as a single range, what is the combined nameplate rating and the required Table 220.55 Column C + Note 1 demand load?",
    "options": [
      "14 kW combined -> 8.0 kW demand",
      "14 kW combined -> 8.8 kW demand",
      "14 kW combined -> 11.2 kW demand",
      "14 kW combined -> 9.6 kW demand"
    ],
    "correctIndex": 1,
    "takeaway": "Under Table 220.55 Note 4, one cooktop and up to two wall ovens on the same branch circuit may be added together (6 + 4 + 4 = 14 kW) and treated as a single range: 2 kW over 12 kW = +10% -> 8 kW × 1.10 = 8.8 kW.",
    "examTrap": "Leaving the demand at 8.0 kW without applying Note 1's +5% per kW over 12 kW (2 kW × 5% = +10% -> 8.8 kW).",
    "walkthrough": [
      "Apply Table 220.55 Note 4: sum the cooktop (6 kW) and two wall ovens (4 kW + 4 kW) = 14 kW equivalent single range.",
      "Enter Table 220.55 Column C for 1 range: base demand = 8 kW (up to 12 kW).",
      "Apply Note 1 for the 2 kW above 12 kW: 2 × 5% = +10%. Demand = 8 kW × 1.10 = 8.8 kW (8,800 VA).",
      "Field takeaway: Note 4 applies to a single branch circuit feeding 1 cooktop + up to 2 wall ovens in the same room—a classic Florida Master Exam problem."
    ]
  },
  {
    "id": "rand-136",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.82",
    "citation": "NEC 2023 · 220.82(B) & (C)",
    "prompt": "You are sizing a 120/240V 1Ø service for a 3,000 sq ft Orlando home using the Optional Method (220.82). General loads (lighting 9,000 VA + 2 SABC 3,000 + laundry 1,500 + 12 kW range + 5.5 kW dryer + 4.5 kW water heater + 2.5 kW dishwasher/disposal) total 38,000 VA. Cooling is a 6,000 VA A/C (100%) and heating is a 10,000 VA electric furnace (65%). What is the total calculated service demand in VA?",
    "options": [
      "31,200 VA",
      "27,200 VA",
      "29,200 VA",
      "27,700 VA"
    ],
    "correctIndex": 3,
    "takeaway": "Under 220.82(B): first 10,000 VA @ 100% (10,000) + remaining 28,000 VA @ 40% (11,200) = 21,200 VA. Under 220.82(C): compare A/C (6,000 VA @ 100% = 6,000) vs electric furnace (10,000 VA @ 65% = 6,500) -> 6,500 VA governs. Total = 27,700 VA.",
    "examTrap": "Picking the 6,000 VA A/C instead of 65% of the 10,000 VA electric furnace (6,500 VA), or adding BOTH A/C and heat together.",
    "walkthrough": [
      "Apply 220.82(B) to the 38,000 VA general loads: first 10,000 VA @ 100% = 10,000 VA; remaining 28,000 VA @ 40% = 11,200 VA (subtotal = 21,200 VA).",
      "Compare HVAC loads under 220.82(C) (largest single load governs): A/C = 6,000 VA × 100% = 6,000 VA; central electric space heating = 10,000 VA × 65% = 6,500 VA.",
      "Select the larger HVAC load: 6,500 VA > 6,000 VA, so 6,500 VA governs.",
      "Sum total service demand: 21,200 + 6,500 = 27,700 VA (27,700 ÷ 240V = 115.4A -> 125A or 150A service)."
    ]
  },
  {
    "id": "rand-137",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.84",
    "citation": "NEC 2023 · Table 220.84",
    "prompt": "You are sizing a 120/208V 3Ø service for a 10-unit multifamily apartment building in St. Petersburg using the Optional Calculation (220.84). Each unit has electric cooking and A/C, with a connected load of 28,000 VA per unit (280,000 VA total for all 10 units). Using Table 220.84 (10 units = 43% demand factor), what is the minimum service ampacity?",
    "options": [
      "349.8 A (126,000 VA at 208V 3Ø)",
      "578.8 A (120,400 VA at 208V 1Ø)",
      "334.2 A (120,400 VA at 208V 3Ø)",
      "310.9 A (112,000 VA at 208V 3Ø)"
    ],
    "correctIndex": 2,
    "takeaway": "Under Table 220.84, 10 dwelling units take a 43% demand factor: 280,000 VA × 0.43 = 120,400 VA. Dividing by (208V × 1.732 = 360.26) yields 334.2A.",
    "examTrap": "Dividing 120,400 VA by 208V without multiplying by √3 (1.732), which falsely inflates the required service from 400A to 600A.",
    "walkthrough": [
      "Sum total connected load for all 10 dwelling units: 10 × 28,000 VA = 280,000 VA.",
      "Look up 10 units in NEC Table 220.84: demand factor is 43% (8–10 units = 43%; 11 = 42%; 12–13 = 41%).",
      "Multiply connected load by 43%: 280,000 VA × 0.43 = 120,400 VA.",
      "Convert to 208V 3-phase amperes: 120,400 ÷ (208 × 1.732) = 120,400 ÷ 360.26 = 334.2 A (400A service)."
    ]
  },
  {
    "id": "rand-138",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.87",
    "citation": "NEC 2023 · 220.87",
    "prompt": "A Miami retail landlord wants to add a 60 kVA EV charging feeder to an existing 800A, 208Y/120V 3Ø service (288.2 kVA capacity). A 30-day continuous 15-minute interval recording meter shows a peak maximum demand of 140 kVA during the busiest month. Under NEC 220.87, what is the total calculated load (existing + new) to verify service capacity?",
    "options": [
      "235.0 kVA (140 × 1.25 + 60)",
      "200.0 kVA (140 + 60)",
      "250.0 kVA ((140 + 60) × 1.25)",
      "215.0 kVA (140 + 60 × 1.25)"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 220.87 requires taking 125% of the existing 30-day maximum demand (140 × 1.25 = 175 kVA) and adding the new calculated load (60 kVA) = 235.0 kVA, which fits inside the 288.2 kVA service.",
    "examTrap": "Adding the 140 kVA existing peak at 100% without the mandatory 125% safety factor required by 220.87.",
    "walkthrough": [
      "Confirm 220.87 meter criteria: 30-day continuous recording at 15-minute intervals is compliant when utility 1-year billing data is unavailable.",
      "Apply the 125% factor to existing peak demand: 140 kVA × 1.25 = 175.0 kVA.",
      "Add the new calculated load (already sized per Art. 220/625): 175.0 + 60.0 = 235.0 kVA.",
      "Compare against existing 800A 208V 3Ø service capacity (800 × 208 × 1.732 = 288.2 kVA): 235.0 <= 288.2 kVA (PASSES)."
    ]
  },
  {
    "id": "rand-139",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.14(F) & 220.43(A)",
    "citation": "NEC 2023 · 220.14(F), 220.43(A) & 215.2",
    "prompt": "On a Boca Raton boutique retail TI, you are sizing the commercial feeder for a 35-ft-wide front show window (continuous load, calculated per linear foot under 220.43(A)) plus one mandatory commercial sign outlet (220.14(F)). What is the total continuous-adjusted feeder VA for the show window and sign outlet combined?",
    "options": [
      "10,500 VA ((7,000 + 1,400) × 1.25)",
      "8,200 VA (7,000 + 1,200 at 100%)",
      "9,950 VA (7,000 × 1.25 + 1,200)",
      "10,250 VA ((7,000 + 1,200) × 1.25)"
    ],
    "correctIndex": 3,
    "takeaway": "Show window = 35 ft × 200 VA/ft = 7,000 VA (220.43(A)); sign outlet = 1,200 VA (220.14(F)). Both are commercial continuous loads, so multiply by 1.25: 8,200 × 1.25 = 10,250 VA.",
    "examTrap": "Forgetting the 125% continuous-load multiplier on commercial show-window and sign loads under 215.2(A)(1), or using 180 VA instead of 200 VA per linear foot.",
    "walkthrough": [
      "Calculate show-window load (220.43(A)): 35 linear ft × 200 VA/ft = 7,000 VA.",
      "Add mandatory sign outlet load (220.14(F)): 1,200 VA minimum. Subtotal connected = 8,200 VA.",
      "Apply 125% continuous-load factor (215.2(A)(1)): 8,200 VA × 1.25 = 10,250 VA.",
      "Field takeaway: Show-window lighting (200 VA/ft) and sign circuits (1,200 VA, 20A branch circuit per 600.5(A)) are almost always continuous loads in Florida retail TIs."
    ]
  },
  {
    "id": "rand-140",
    "topic": "Dwelling & Commercial Load Calcs",
    "section": "220.54",
    "citation": "NEC 2023 · 220.54 & Table 220.54",
    "prompt": "On an 8-unit residential condo building in Clearwater (120/240V 1Ø service), each unit has a 4,500W electric clothes dryer. Under the Standard Method (220.54 and Table 220.54, where 8 dryers have a 60% demand factor), what is the required total dryer demand load in VA?",
    "options": [
      "21,600 VA (8 × 4,500 VA × 60%)",
      "24,000 VA (8 × 5,000 VA × 60%)",
      "28,000 VA (8 × 5,000 VA × 70%)",
      "40,000 VA (8 × 5,000 VA × 100%)"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 220.54 sets a 5,000 VA minimum per household electric dryer (regardless of a lower 4,500W nameplate), and Table 220.54 gives 60% for 8 dryers: 8 × 5,000 × 0.60 = 24,000 VA.",
    "examTrap": "Using the 4,500W nameplate rating instead of the 5,000 VA minimum mandated by 220.54.",
    "walkthrough": [
      "Apply NEC 220.54 minimum per dryer: max(nameplate 4,500 VA, code floor 5,000 VA) = 5,000 VA each.",
      "Multiply by 8 units: 8 × 5,000 VA = 40,000 VA connected dryer load.",
      "Look up 8 dryers in Table 220.54: 1–4 = 100%, 5 = 85%, 6 = 75%, 7 = 65%, 8 = 60%.",
      "Calculate demand: 40,000 VA × 0.60 = 24,000 VA."
    ]
  },
  {
    "id": "rand-141",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.21(B)(4)",
    "citation": "NEC 2023 · 240.21(B)(4)",
    "prompt": "In a Jacksonville high-bay manufacturing plant with 38-ft-high walls (qualified maintenance supervision on site), you tap an overhead 800A 480V 3Ø busway to drop a 45-ft tap (20 ft horizontal + 25 ft vertical) in EMT to a single 300A main-breaker panel. Under the high-bay tap rule (240.21(B)(4)), what is the minimum tap conductor ampacity?",
    "options": [
      "267 A (exactly 1/3 of 800A feeder)",
      "300 A (matches OCPD; >= 1/3 of 800A)",
      "400 A (at least 1/2 of 800A feeder)",
      "800 A (taps over 25 ft not permitted)"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 240.21(B)(4) allows taps over 25 ft (up to 25 ft horizontal and 100 ft total) in high-bay buildings (>35 ft walls) with qualified maintenance, provided ampacity is >= 1/3 of feeder OCPD (266.7A) AND >= the single terminating OCPD (300A).",
    "examTrap": "Thinking taps over 25 ft are illegal indoors, or sizing the conductor to 267A (250 kcmil = 255A / 300 kcmil = 285A) without matching the 300A terminating breaker.",
    "walkthrough": [
      "Verify 240.21(B)(4) high-bay criteria: walls > 35 ft (38 ft), qualified maintenance, horizontal <= 25 ft (20 ft), total <= 100 ft (45 ft).",
      "Check 1/3 feeder OCPD floor: 800A ÷ 3 = 266.7A.",
      "Check termination OCPD requirement: tap must terminate in a single OCPD rated <= tap conductor ampacity (300A).",
      "Select governing minimum: max(266.7A, 300A) = 300A (350 kcmil copper at 75°C = 310A)."
    ]
  },
  {
    "id": "rand-142",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.21(C)(2)",
    "citation": "NEC 2023 · 240.21(C)(2)",
    "prompt": "You install a 75 kVA, 480V-to-208Y/120V 3Ø dry-type transformer (208A secondary FLA) in a Tampa office electrical room. You run 8 ft of copper THHN-2 secondary conductors in 2-1/2-inch EMT to a 225A main-breaker panelboard (75°C lugs). Under the 10-ft transformer secondary conductor rule (240.21(C)(2)), what is the minimum copper conductor size?",
    "options": [
      "2/0 AWG copper (175A at 75°C)",
      "3/0 AWG copper (200A at 75°C)",
      "250 kcmil copper (255A at 75°C)",
      "4/0 AWG copper (230A at 75°C)"
    ],
    "correctIndex": 3,
    "takeaway": "Under 240.21(C)(2), transformer secondary conductors <= 10 ft in a raceway must have an ampacity >= the rating of the panelboard/OCPD supplied (225A), and 240.4(B) next-size-up does NOT apply -> 4/0 AWG Cu (230A).",
    "examTrap": "Picking 3/0 AWG copper (200A) thinking 240.4(B) lets it protect a 225A main breaker—240.21 explicitly forbids using 240.4(B) on transformer secondary conductors.",
    "walkthrough": [
      "Check 240.21(C)(2) criteria: length is 8 ft (<= 10 ft), enclosed in 2-1/2-in EMT, does not extend beyond the 225A panelboard.",
      "Verify required secondary ampacity: must be >= calculated load AND >= rating of the panelboard/OCPD at termination (225A).",
      "Check Table 310.16 at 75°C: 3/0 AWG Cu = 200A (< 225A, fails); 4/0 AWG Cu = 230A (>= 225A, passes).",
      "Field takeaway: Secondary conductors from a 75 kVA 208V transformer to a 225A main-breaker panel require 4/0 AWG copper minimum."
    ]
  },
  {
    "id": "rand-143",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.21(C)(6)",
    "citation": "NEC 2023 · 240.21(C)(6)",
    "prompt": "A 112.5 kVA, 480V-to-208Y/120V 3Ø transformer has a 175A primary breaker (480V side). You run 20 ft of secondary conductors in EMT to a single 400A main-breaker panelboard on the 208V side. Under the 25-ft secondary conductor rule (240.21(C)(6)), what minimum secondary conductor ampacity is required by the primary-to-secondary ratio rule (1/3 of primary OCPD × voltage ratio)?",
    "options": [
      "400 A (400A OCPD > 134.6A ratio)",
      "135 A (1/3 of 175A × 480/208)",
      "312 A (112.5 kVA FLA at 208V)",
      "225 A (1/2 of 400A panel OCPD)"
    ],
    "correctIndex": 0,
    "takeaway": "Under 240.21(C)(6), 25-ft secondary conductors must meet BOTH: (1) >= 1/3 × primary OCPD × (Vpri/Vsec) = (175/3) × (480/208) = 134.6A, AND (2) terminate in a single OCPD rated <= the secondary conductor ampacity (400A) -> 400A governs.",
    "examTrap": "Stopping after the 1/3 voltage-ratio formula (134.6A) and forgetting that 240.21(C)(6)(2) also requires the conductor ampacity to be >= the single 400A terminating OCPD.",
    "walkthrough": [
      "Compute the 240.21(C)(6)(1) ratio floor: (1/3) × 175A × (480V ÷ 208V) = 58.33A × 2.3077 = 134.6A.",
      "Check 240.21(C)(6)(2): conductors must terminate in a single OCPD that limits the load to the conductor ampacity (>= 400A).",
      "Select the governing requirement: max(134.6A, 400A) = 400A minimum secondary conductor ampacity.",
      "Field takeaway: From Table 310.16 at 75°C, use 600 kcmil Cu (420A) or two parallel sets of 3/0 AWG Cu (2 × 200A = 400A)."
    ]
  },
  {
    "id": "rand-144",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.21(B)(5)",
    "citation": "NEC 2023 · 240.21(B)(5)",
    "prompt": "At an Orlando resort campus, you tap an exterior 800A underground feeder in a handhole outside Building B and run 65 ft of PVC conduit underground to a single 200A main-breaker disconnect mounted on the exterior wall of Building B. Is a 65-ft tap permitted under NEC 240.21(B)(5) (Outside Taps of Unlimited Length)?",
    "options": [
      "No — outside taps are limited to 50 ft maximum underground",
      "No — all feeder taps are capped at 25 ft under 240.21(B)(2)",
      "Yes — outside taps have no length limit when properly protected",
      "Yes — only if the tap conductors are at least 400A (50%)"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 240.21(B)(5) permits outside feeder taps of UNLIMITED length when located outdoors (except at the point of load termination), protected from physical damage, and terminating in a single OCPD <= conductor ampacity.",
    "examTrap": "Applying the indoor 10-ft or 25-ft tap ceilings to an outdoor campus tap—240.21(B)(5) has NO maximum length limit and NO 1/3 feeder OCPD rule.",
    "walkthrough": [
      "Check 240.21(B)(5) conditions: (1) conductors are outdoors except at termination; (2) protected from physical damage (underground PVC); (3) terminate in a single 200A OCPD.",
      "Confirm length limit: 240.21(B)(5) specifies 'of unlimited length'—65 ft is fully compliant.",
      "Confirm conductor sizing: ampacity must be >= the single 200A OCPD (3/0 AWG Cu at 75°C = 200A).",
      "Field takeaway: Outdoor unlimited-length taps are essential for Florida multi-building commercial campuses—just make sure the disconnect is outdoors or immediately inside the nearest point of entrance."
    ]
  },
  {
    "id": "rand-145",
    "topic": "Overcurrent & AFC/SCCR",
    "section": "240.21(C)(1)",
    "citation": "NEC 2023 · 240.21(C)(1)",
    "prompt": "In a commercial control panel in Miami, you wire a 2-kVA, 480V-to-120V single-phase 2-wire control transformer with primary OCPD sized per Table 450.3(B). Why does NEC 240.21(C)(1) allow the primary OCPD to protect the 2-wire secondary conductors, whereas it PROHIBITS primary-only protection for a 3-phase 4-wire delta-wye transformer?",
    "options": [
      "NEC 240.21(C)(1) only applies to transformers under 1 kVA",
      "Single-phase transformers cannot experience short circuits",
      "480V 3-phase breakers trip slower than single-phase fuses",
      "Delta-wye line-to-neutral faults reflect uneven primary current"
    ],
    "correctIndex": 3,
    "takeaway": "On a 2-wire single-phase (or 3-wire delta-delta) transformer, secondary current reflects proportionally to the primary. On a 3-phase 4-wire delta-wye, a single-phase line-to-neutral fault reflects only ~58% (1/√3) of the current to two primary phases, so the primary OCPD won't reliably protect secondary wires.",
    "examTrap": "Assuming a primary breaker sized at 125% protects secondary conductors on a 480V-to-208Y/120V transformer—240.21(C)(1) explicitly excludes 3-phase 4-wire delta-wye secondaries.",
    "walkthrough": [
      "Review NEC 240.21(C)(1): primary OCPD may protect secondary conductors ONLY on 2-wire (1Ø) or 3-wire delta-delta transformers (when primary OCPD <= secondary ampacity × Vsec/Vpri).",
      "Analyze the delta-wye physics: a 1Ø line-to-neutral fault on a wye secondary splits across two primary phases at 57.7% per phase, leaving secondary conductors overloaded before the primary breaker trips.",
      "Verify the NEC mandate: 480V-to-208Y/120V transformers ALWAYS require secondary overcurrent protection per 240.21(C)(2)–(6).",
      "Field takeaway: Primary-only protection under Table 450.3(B) protects the TRANSFORMER windings, NOT the 208Y/120V secondary conductors."
    ]
  },
  {
    "id": "rand-146",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.250 / 430.22",
    "citation": "NEC 2023 · 430.22 & Table 430.250",
    "prompt": "You are wiring a 15 HP, 208V 3Ø continuous-duty exhaust fan motor in a Tampa commercial garage. Table 430.250 lists 46.2A for 15 HP at 208V (vs. 42A at 230V), and the motor nameplate reads 43.5A FLA. Using copper THHN-2 on 75°C lugs at 30°C ambient, what is the minimum branch-circuit conductor ampacity and wire size?",
    "options": [
      "52.5 A -> 6 AWG copper (65A)",
      "57.8 A -> 6 AWG copper (65A)",
      "54.4 A -> 6 AWG copper (65A)",
      "46.2 A -> 8 AWG copper (50A)"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 430.6(A)(1) mandates using Table 430.250 at the actual 208V column (46.2A, NOT 230V's 42A or nameplate 43.5A): 46.2A × 1.25 = 57.75A -> 6 AWG copper (65A at 75°C).",
    "examTrap": "Grabbing the 230V column (42A) instead of the 208V column (46.2A)—at 208V, the 10% lower voltage raises motor FLC by ~10%.",
    "walkthrough": [
      "Look up 15 HP at 208V 3Ø in NEC Table 430.250: FLC = 46.2A (do not use 230V = 42A or nameplate = 43.5A).",
      "Apply NEC 430.22(A) 125% multiplier: 46.2A × 1.25 = 57.75A (57.8A).",
      "Select copper conductor from Table 310.16 at 75°C: 8 AWG = 50A (fails); 6 AWG = 65A (passes).",
      "Field takeaway: In Florida commercial buildings with 208Y/120V services, always check the 208V column of Table 430.250—using 230V values undersizes both wires and breakers."
    ]
  },
  {
    "id": "rand-147",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.24",
    "citation": "NEC 2023 · 430.24",
    "prompt": "A 480V 3Ø feeder in a Jacksonville plant supplies one 25 HP motor (34A FLC), one 15 HP motor (21A FLC), PLUS a 20A continuous 480V industrial lighting load and a 10A noncontinuous receptacle load. Under NEC 430.24, what is the minimum feeder conductor ampacity?",
    "options": [
      "103.8 A (68.8 + 25 + 10)",
      "93.5 A (42.5 + 21 + 20 + 10)",
      "98.5 A (42.5 + 21 + 25 + 10)",
      "85.0 A (34 + 21 + 20 + 10)"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 430.24 sums: 125% of largest motor (34 × 1.25 = 42.5A) + 100% of other motors (21A) + 125% of continuous non-motor loads (20 × 1.25 = 25A) + 100% of noncontinuous non-motor loads (10A) = 98.5A.",
    "examTrap": "Forgetting to apply 125% to the 20A continuous lighting load when combining motors and non-motor loads on one feeder.",
    "walkthrough": [
      "Calculate largest motor at 125%: 34A × 1.25 = 42.5A. Add remaining motor at 100%: +21.0A (motor subtotal = 63.5A).",
      "Calculate continuous non-motor load at 125%: 20A × 1.25 = 25.0A.",
      "Add noncontinuous non-motor load at 100%: +10.0A.",
      "Sum all components per 430.24: 42.5 + 21.0 + 25.0 + 10.0 = 98.5A (3 AWG copper at 75°C = 100A)."
    ]
  },
  {
    "id": "rand-148",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.52(C)(1)",
    "citation": "NEC 2023 · Table 430.52 & 430.52(C)(1) Ex. 1",
    "prompt": "You are installing a fusible disconnect with dual-element (time-delay) Class RK5 fuses for a 50 HP, 480V 3Ø Design B irrigation pump motor in Naples (65A FLC per Table 430.250). Using Table 430.52 (175% for dual-element time-delay fuses) and 430.52(C)(1) Exception No. 1, what is the MAXIMUM standard fuse size permitted on initial sizing?",
    "options": [
      "125 A (113.8A rounds up to 125A)",
      "110 A (113.8A rounds down to 110A)",
      "150 A (65A × 250% rounds to 150A)",
      "175 A (65A × 250% rounds to 175A)"
    ],
    "correctIndex": 0,
    "takeaway": "Table 430.52 gives 175% for dual-element time-delay fuses: 65A × 1.75 = 113.75A. Because 113.75A is not a standard rating in 240.6(A), Exception No. 1 permits rounding UP to the next standard size: 125A.",
    "examTrap": "Rounding 113.75A DOWN to 110A, or mistakenly using the 250% inverse-time breaker multiplier instead of 175% for dual-element fuses.",
    "walkthrough": [
      "Confirm 50 HP, 460V/480V 3Ø FLC from Table 430.250: 65A.",
      "Look up dual-element (time-delay) fuse multiplier in Table 430.52: 175%.",
      "Multiply: 65A × 1.75 = 113.75A.",
      "Apply 430.52(C)(1) Exception No. 1: next standard rating in 240.6(A) above 113.75A is 125A."
    ]
  },
  {
    "id": "rand-149",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.102(B)",
    "citation": "NEC 2023 · 430.102(B)(1) & (2)",
    "prompt": "On a Fort Lauderdale commercial roof, a 10 HP exhaust fan motor is located 75 ft around a penthouse corner (out of sight) from its 480V starter/controller inside the mechanical room. Under NEC 430.102(B), when may you omit a second disconnecting means within sight of the motor?",
    "options": [
      "Only if a disconnect at the motor is impracticable AND controller locks open",
      "Whenever the controller disconnect inside has a padlock hasp",
      "Whenever the motor is 10 HP or smaller on a 480V circuit",
      "Only if the rooftop fan is served by a 20A circuit breaker"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 430.102(B) requires a disconnect within sight (visible and <= 50 ft) of the motor; the Exception permits omitting it ONLY when a motor-location disconnect is impracticable or introduces additional/increased hazards AND the controller disconnect is individually lockable in the open position.",
    "examTrap": "Thinking any lockable breaker in the electrical room satisfies 430.102(B) on a normal rooftop fan—a normal rooftop fan is NOT impracticable, so a local disconnect within sight is required.",
    "walkthrough": [
      "Check general rule in NEC 430.102(B)(1): a disconnecting means must be located in sight from the motor location and driven machinery (visible and <= 50 ft per Art. 100).",
      "Evaluate the jobsite: 75 ft around a corner is NOT in sight.",
      "Check 430.102(B) Exception (a): omitting the local disconnect requires BOTH lockable-open controller disconnect AND proof that a local disconnect is impracticable or creates additional hazards (e.g., hazardous/submerged).",
      "Field takeaway: On standard Florida rooftop exhaust fans, always install a NEMA 3R local disconnect within sight (<= 50 ft) of the fan."
    ]
  },
  {
    "id": "rand-150",
    "topic": "Motors & HVAC Art. 430/440",
    "section": "430.72(B)",
    "citation": "NEC 2023 · Table 430.72(B)",
    "prompt": "Inside a Miami commercial pump-control enclosure, a 14 AWG copper control circuit extends OUTSIDE the motor controller enclosure to a remote start/stop pushbutton station 30 ft away in EMT. The control circuit is tapped directly from the motor branch circuit without a control transformer. Under Table 430.72(B) Column C, what is the MAXIMUM branch-circuit OCPD allowed before separate control-circuit fuses are required?",
    "options": [
      "20 A (133% of 15A for 14 AWG)",
      "60 A (400% of 15A for 14 AWG)",
      "45 A (300% of 15A for 14 AWG)",
      "15 A (100% of 15A for 14 AWG)"
    ],
    "correctIndex": 2,
    "takeaway": "Under Table 430.72(B) Column C (conductors extending beyond the controller enclosure), 14 AWG copper is limited to a maximum 45A branch-circuit OCPD (300% of 15A); Column B (60A / 400%) applies only when conductors stay inside the enclosure.",
    "examTrap": "Using Column B (60A) for control wires that leave the starter enclosure to a remote pushbutton station.",
    "walkthrough": [
      "Identify conductor location: control wires extend 30 ft OUTSIDE the controller enclosure -> use Table 430.72(B) Column C.",
      "Look up 14 AWG copper in Table 430.72(B) Column C: maximum OCPD rating = 45A (Column B inside enclosure = 60A).",
      "Verify: if the motor branch-circuit breaker exceeds 45A, you must install separate control-circuit OCPD (e.g., 15A fuses) at the tap point.",
      "Field takeaway: For remote pushbuttons or float switches, either use a fused control transformer or check Table 430.72(B) Column C."
    ]
  },
  {
    "id": "rand-151",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.32 & 440.22",
    "citation": "NEC 2023 · 440.32, 440.22 & 110.3(B)",
    "prompt": "On a Naples single-family home, you are wiring a 4-ton 240V 1Ø outdoor heat-pump condenser whose nameplate specifies MCA = 26.8A and MOCP = 45A (fuse or HACR breaker). Using copper THHN-2 in 3/4-inch liquidtight conduit (75°C terminations, 30°C ambient), what is the minimum copper conductor size and maximum breaker allowed?",
    "options": [
      "8 AWG copper (50A at 75°C) on a 45A breaker",
      "10 AWG copper (35A at 75°C) on a 45A breaker",
      "10 AWG copper (30A cap) on a 30A breaker",
      "6 AWG copper (65A at 75°C) on a 45A breaker"
    ],
    "correctIndex": 1,
    "takeaway": "Under NEC 240.4(G) and Art. 440, HVAC circuits are EXEMPT from the 240.4(D) small-conductor 30A cap on 10 AWG copper: 10 AWG THHN-2 is rated 35A at 75°C (>= 26.8A MCA) and may legally be protected by the 45A MOCP breaker.",
    "examTrap": "Applying the 240.4(D)(7) 30A small-conductor cap to 10 AWG copper on an HVAC circuit—240.4(G) explicitly exempts Art. 440 air-conditioning and refrigeration circuits.",
    "walkthrough": [
      "Check nameplate MCA (26.8A) for conductor sizing per 440.32 and 110.3(B): Table 310.16 at 75°C lists 10 AWG Cu THHN-2 at 35A (>= 26.8A).",
      "Check 240.4(D) small-conductor rule: 240.4(G) explicitly exempts Art. 440 A/C & refrigeration equipment from the 30A cap on 10 AWG.",
      "Size OCPD to nameplate MOCP: 45A standard 2-pole breaker (note: if using 10/2 NM-B capped at 30A 60°C, 30A still >= 26.8A MCA and legal on a 45A breaker!).",
      "Field takeaway: Sizing to MCA (wire) and MOCP (breaker) saves copper while staying 100% NEC-compliant on Florida residential and commercial HVAC."
    ]
  },
  {
    "id": "rand-152",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.22(A)",
    "citation": "NEC 2023 · 440.22(A)",
    "prompt": "You are sizing the branch-circuit OCPD for a 208V 3Ø commercial walk-in freezer condensing unit in Tampa whose nameplate lists only the hermetic compressor RLA = 22.0A (no MCA or MOCP printed). Under NEC 440.22(A), what is the initial maximum OCPD (175%) and the absolute ceiling (225%) if 175% cannot hold starting current?",
    "options": [
      "35A initial (round down from 38.5A); 50A max (49.5A)",
      "40A initial (round up from 38.5A); 50A max (49.5A)",
      "40A initial (round up from 38.5A); 45A max (49.5A)",
      "35A initial (round down from 38.5A); 45A max (49.5A)"
    ],
    "correctIndex": 3,
    "takeaway": "Unlike Art. 430, NEC 440.22(A) prohibits rounding UP: 175% of 22A = 38.5A -> round DOWN to 35A; if 35A won't start the compressor, 225% of 22A = 49.5A -> round DOWN to 45A.",
    "examTrap": "Rounding 38.5A UP to 40A or 49.5A UP to 50A—NEC 440.22(A) says 'shall not exceed 175%' (and 'in no case exceed 225%'), so you MUST round down.",
    "walkthrough": [
      "Apply 440.22(A) initial limit (175% of RLA): 22.0A × 1.75 = 38.5A.",
      "Select largest standard OCPD NOT exceeding 38.5A (240.6(A)): 35A (40A exceeds 175%).",
      "Apply 440.22(A) hard ceiling if 35A trips on startup (225% of RLA): 22.0A × 2.25 = 49.5A.",
      "Select largest standard OCPD NOT exceeding 49.5A: 45A (50A exceeds 225%)."
    ]
  },
  {
    "id": "rand-153",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.33",
    "citation": "NEC 2023 · 440.33",
    "prompt": "A 480V 3Ø commercial rooftop chiller in Orlando houses two hermetic compressors (RLA = 28A and RLA = 20A) plus two 3.5A condenser fan motors all fed by a single field-wired feeder (no single nameplate MCA provided). Under NEC 440.33, what is the minimum ampacity of the feeder conductors supplying the chiller?",
    "options": [
      "68.8 A (1.25 × 55.0)",
      "55.0 A (28 + 20 + 7.0)",
      "62.0 A (1.25×28 + 20 + 7.0)",
      "67.0 A (1.25×(28+20) + 7.0)"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 440.33 mirrors 430.24: take 125% of the single largest motor/compressor (28 × 1.25 = 35A) plus 100% of all other motors/compressors (20 + 3.5 + 3.5 = 27A) = 62.0A.",
    "examTrap": "Applying 125% to BOTH compressors (67.0A) or to the entire chiller load (68.75A) instead of only the single largest motor.",
    "walkthrough": [
      "Identify all motor loads on the feeder: Compressor 1 = 28A (largest), Compressor 2 = 20A, Condenser Fan 1 = 3.5A, Condenser Fan 2 = 3.5A.",
      "Apply NEC 440.33 formula: (1.25 × largest motor) + sum of all remaining motors.",
      "Calculate: (1.25 × 28A) + 20A + 3.5A + 3.5A = 35.0A + 27.0A = 62.0A.",
      "Field takeaway: From Table 310.16 at 75°C, 6 AWG copper (65A) meets the 62.0A minimum feeder ampacity."
    ]
  },
  {
    "id": "rand-154",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.14",
    "citation": "NEC 2023 · 440.14 & 110.26(A)",
    "prompt": "On a Fort Lauderdale retail rooftop, you mount a 60A, 480V NEMA 3R fusible disconnect directly onto the side sheet-metal panel of a 12.5-ton RTU. Which mounting location on the RTU violates NEC 440.14?",
    "options": [
      "Mounting over a removable access panel or nameplate",
      "Mounting on a fixed structural corner post of the RTU",
      "Mounting on a Unistrut rack 4 ft from the RTU",
      "Mounting 48 inches above the roof deck within sight"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 440.14 permits mounting the disconnect on or within the A/C equipment, EXCEPT it shall NOT be mounted on panels designed to allow access to the equipment or where it obscures the equipment nameplate.",
    "examTrap": "Screwing a disconnect onto the blower or compressor access door—instant red tag under 440.14.",
    "walkthrough": [
      "Check NEC 440.14 location rule: disconnect must be within sight (visible and <= 50 ft) and readily accessible from the A/C equipment.",
      "Check the equipment-mounting restriction in 440.14: mounting on the unit is permitted ONLY on fixed non-access surfaces.",
      "Verify prohibited spots: never mount over removable service doors/panels or over the manufacturer's rating nameplate.",
      "Field takeaway: Also preserve full 110.26(A) working space (30 in wide × 36 in or 42 in deep for 480V) in front of the disconnect."
    ]
  },
  {
    "id": "rand-155",
    "topic": "Motors & HVAC Art. 440",
    "section": "210.63(A)",
    "citation": "NEC 2023 · 210.63(A) & 210.8(B)(3)",
    "prompt": "On a 2-story commercial office TI in Sarasota, you install a new 7.5-ton split-system air handler inside an attic mechanical platform and its matching condenser on the ground-level pad outside. What is required for the 125V, 15A or 20A HVAC service receptacle under NEC 210.63(A)?",
    "options": [
      "One receptacle within 50 ft of the main electrical room panel",
      "One GFCI receptacle at the outdoor condenser covers both units",
      "A receptacle is only required outdoors, not in an indoor attic",
      "One GFCI receptacle within 25 ft on the same level as EACH unit"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 210.63(A) requires a 125V 15A/20A receptacle at an accessible location within 25 ft AND on the same level as BOTH the indoor air handler AND the outdoor condenser (and never on the load side of the equipment disconnect).",
    "examTrap": "Installing only one service receptacle outdoors and forgetting the indoor attic/mezzanine air handler, or tapping the receptacle off the load side of the A/C disconnect.",
    "walkthrough": [
      "Read NEC 210.63(A): a 125V, single-phase, 15A or 20A receptacle must be installed at an accessible location within 25 ft of heating, air-conditioning, and refrigeration equipment.",
      "Check 'same level' requirement: an outdoor ground-level receptacle does NOT serve an attic/mezzanine air handler—each level needs its own receptacle within 25 ft.",
      "Check GFCI (210.8(B)(3)/(4)) and connection rule: commercial outdoor/rooftop/crawl/attic service receptacles need GFCI and must NOT be connected to the load side of the HVAC disconnect.",
      "Field takeaway: Add a dedicated 20A GFCI duplex in an extra-duty in-use cover outdoors AND a 20A GFCI receptacle next to the attic AHU service light."
    ]
  },
  {
    "id": "rand-156",
    "topic": "Motors & HVAC Art. 440",
    "section": "440.6(A)",
    "citation": "NEC 2023 · 440.6(A)",
    "prompt": "You are reviewing a commercial refrigeration rack submittal in Miami. The compressor nameplate lists Rated-Load Current (RLA) = 18.0A AND Branch-Circuit Selection Current (BCSC) = 21.5A. Under NEC 440.6(A), which value MUST you use to size the branch-circuit conductors, disconnect switch, and OCPD?",
    "options": [
      "18.0 A (RLA governs all branch circuits)",
      "21.5 A (BCSC overrides RLA whenever marked)",
      "19.8 A (average of RLA and BCSC)",
      "21.5 A for wire only; 18.0 A for the breaker"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 440.6(A) mandates that whenever a Branch-Circuit Selection Current (BCSC) is marked on the equipment nameplate, BCSC MUST be used instead of RLA to size conductors, disconnecting means, and short-circuit/ground-fault OCPD.",
    "examTrap": "Ignoring BCSC and sizing wires/breakers from the lower RLA value—BCSC is always equal to or greater than RLA and governs whenever present.",
    "walkthrough": [
      "Read NEC 440.6(A): Rated-load current is used to determine conductor/disconnect/OCPD ratings UNLESS Branch-Circuit Selection Current (BCSC) is marked.",
      "Apply the override rule: when BCSC (21.5A) is marked on the nameplate, it replaces RLA (18.0A) for branch-circuit conductors, disconnect, and OCPD.",
      "Calculate minimum conductor ampacity: 21.5A × 1.25 = 26.88A (10 AWG Cu at 75°C = 35A).",
      "Field takeaway: Look for 'BCSC' on commercial refrigeration and low-temp chiller nameplates—using RLA instead fails inspection."
    ]
  },
  {
    "id": "rand-157",
    "topic": "Transformers Art. 450",
    "section": "Table 450.3(B)",
    "citation": "NEC 2023 · Table 450.3(B) & Note 1",
    "prompt": "You are installing a 45 kVA, 480V-to-208Y/120V 3Ø dry-type transformer in a Jacksonville office TI using PRIMARY-ONLY transformer protection per Table 450.3(B) (secondary conductors still protected separately per 240.21(C)). What is the primary FLA and the MAXIMUM standard primary circuit breaker allowed under Table 450.3(B) Note 1?",
    "options": [
      "54.1 A FLA -> 60 A primary breaker",
      "54.1 A FLA -> 70 A primary breaker",
      "54.1 A FLA -> 125 A primary breaker",
      "62.5 A FLA -> 80 A primary breaker"
    ],
    "correctIndex": 1,
    "takeaway": "Primary FLA = 45,000 / (480 × 1.732) = 54.13A. For primary-only protection (>= 9A), Table 450.3(B) allows 125% (54.13 × 1.25 = 67.66A), and Note 1 permits rounding UP to the next standard size: 70A.",
    "examTrap": "Rounding 67.66A DOWN to 60A (which nuisance-trips on transformer magnetizing inrush) or using 250% (125A) without providing <= 125% secondary transformer protection.",
    "walkthrough": [
      "Calculate 480V 3Ø primary FLA: 45,000 VA ÷ (480V × 1.732) = 45,000 ÷ 831.36 = 54.13A.",
      "Look up Table 450.3(B) 'Primary Only Protection' for currents >= 9A: 125% maximum.",
      "Multiply: 54.13A × 1.25 = 67.66A.",
      "Apply Table 450.3(B) Note 1: since 67.66A is not a standard size in 240.6(A), round UP to the next standard breaker = 70A."
    ]
  },
  {
    "id": "rand-158",
    "topic": "Transformers Art. 450",
    "section": "Table 450.3(B)",
    "citation": "NEC 2023 · Table 450.3(B)",
    "prompt": "In a Tampa commercial TI, you install a 75 kVA, 480V-to-208Y/120V 3Ø transformer using PRIMARY AND SECONDARY protection under Table 450.3(B). Primary FLA is 90.2A (480V) and secondary FLA is 208.2A (208V). What are the MAXIMUM standard primary (250% cap) and secondary (125% + Note 1) breakers permitted?",
    "options": [
      "125 A primary (112.8A up); 225 A secondary (<= 225A)",
      "250 A primary (225.5A up); 250 A secondary (260.3A down)",
      "225 A primary (<= 225.5A); 250 A secondary (260.3A down)",
      "225 A primary (<= 225.5A); 300 A secondary (260.3A up)"
    ],
    "correctIndex": 3,
    "takeaway": "Under Table 450.3(B) Primary & Secondary Protection: primary is capped at 250% with NO next-size-up (90.2 × 2.50 = 225.5A -> 225A max); secondary is 125% WITH Note 1 next-size-up (208.2 × 1.25 = 260.3A -> 300A max).",
    "examTrap": "Rounding the 250% primary value UP (prohibited—Note 1 does NOT apply to the 250% primary row) or forgetting Note 1 DOES apply to the 125% secondary row.",
    "walkthrough": [
      "Verify FLAs: Primary = 75,000 ÷ (480 × 1.732) = 90.21A; Secondary = 75,000 ÷ (208 × 1.732) = 208.19A.",
      "Calculate 250% primary ceiling (NO next-size-up): 90.21A × 2.50 = 225.5A -> largest standard breaker <= 225.5A is 225A.",
      "Calculate 125% secondary limit (Note 1 applies!): 208.19A × 1.25 = 260.2A -> next standard breaker up in 240.6(A) is 300A.",
      "Field takeaway: In practice, most 75 kVA 208V panels use a 225A or 250A main breaker (matching 4/0 AWG or 250 kcmil wire), while 300A is the Table 450.3(B) ceiling."
    ]
  },
  {
    "id": "rand-159",
    "topic": "Transformers Art. 450",
    "section": "Table 450.3(B)",
    "citation": "NEC 2023 · Table 450.3(B)",
    "prompt": "You are wiring a 112.5 kVA, 480V-to-208Y/120V 3Ø transformer in a Boca Raton medical suite with a 400A main-breaker secondary panelboard. What is the exact 208V secondary FLA, and does the 400A secondary breaker comply with Table 450.3(B) Primary & Secondary Protection (125% + Note 1)?",
    "options": [
      "312.3 A FLA; yes (312.3 × 1.25 = 390.4A -> 400A)",
      "312.3 A FLA; no (exceeds 390.4A, max is 350A)",
      "270.6 A FLA; no (270.6 × 1.25 = 338.3A -> 350A)",
      "360.8 A FLA; yes (360.8 × 1.25 = 451.0A -> 450A)"
    ],
    "correctIndex": 0,
    "takeaway": "Secondary FLA = 112,500 / (208 × 1.732) = 312.28A. Multiplying by 125% gives 390.35A, and Table 450.3(B) Note 1 rounds UP to the next standard breaker size: 400A (compliant!).",
    "examTrap": "Thinking 390.4A forces a 350A breaker—Note 1 allows rounding up to 400A, which is why 112.5 kVA transformers pair cleanly with 400A 208V panelboards.",
    "walkthrough": [
      "Calculate 208V 3Ø secondary FLA: 112,500 VA ÷ (208V × 1.732) = 112,500 ÷ 360.26 = 312.28A.",
      "Multiply by 125% per Table 450.3(B): 312.28A × 1.25 = 390.35A.",
      "Apply Note 1 (next higher standard rating in 240.6(A)): 400A.",
      "Field takeaway: Pair the 400A main breaker with 400A-rated secondary conductors (e.g., 600 kcmil Cu or 2× 3/0 AWG Cu) per 240.21(C)."
    ]
  },
  {
    "id": "rand-160",
    "topic": "Transformers Art. 450",
    "section": "450.14",
    "citation": "NEC 2023 · 450.14",
    "prompt": "In a Miami high-rise TI, a 75 kVA dry-type transformer is mounted in an electrical closet on the 4th floor, while its 480V primary feeder breaker is in the main switchboard on the 1st floor (out of sight). Under NEC 450.14, what TWO conditions must be met to omit a local primary disconnect within sight of the 4th-floor transformer?",
    "options": [
      "Secondary panel has a main breaker AND closet door locks",
      "Remote breaker is 125A or less AND transformer is dry-type",
      "Remote breaker lockable open AND location field-marked on transformer",
      "Primary conduit is RMC AND building has qualified staff"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 450.14 permits locating the transformer disconnecting means remotely (out of sight) ONLY when the remote disconnect is lockable in accordance with 110.25 AND its location is permanently field-marked on the transformer.",
    "examTrap": "Installing a lockable breaker on the 1st floor without sticking a permanent engraved phenolic label on the 4th-floor transformer stating where the primary disconnect is located.",
    "walkthrough": [
      "Read NEC 450.14: transformers (other than Class 2/3) must have a disconnecting means either within sight of the transformer OR in a remote location.",
      "Check remote-location requirement #1: the remote disconnect must be lockable in the open position per 110.25 (provisions remain in place with or without lock).",
      "Check remote-location requirement #2: the location of the remote disconnect MUST be field-marked on the transformer.",
      "Field takeaway: Order engraved phenolic placards ('PRIMARY DISCONNECT: 1ST FLR MAIN SWBD, BKR 4B') during rough-in so final inspection passes cleanly."
    ]
  },
  {
    "id": "rand-161",
    "topic": "Transformers Art. 450",
    "section": "250.30(A)(4)",
    "citation": "NEC 2023 · 250.30(A)(4) & 250.66",
    "prompt": "On the 3rd floor of an Orlando steel-frame office building, you install a 75 kVA, 480V-to-208Y/120V separately derived transformer with 4/0 AWG copper secondary conductors. What is the REQUIRED grounding electrode per 250.30(A)(4) and the minimum copper GEC size per Table 250.66?",
    "options": [
      "Nearest structural metal frame or water pipe; 4 AWG Cu GEC",
      "Two 8-ft ground rods driven outside; 6 AWG Cu GEC",
      "480V primary EMT raceway EGC only; 6 AWG Cu GEC",
      "Nearest structural metal frame or water pipe; 2 AWG Cu GEC"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 250.30(A)(4) requires connecting a separately derived system GEC to the nearest available building structural metal frame or metal underground water pipe, sized by Table 250.66 from the 4/0 AWG secondary conductors -> 2 AWG copper.",
    "examTrap": "Sizing the GEC from the smaller 480V primary conductors (getting 6 AWG or 4 AWG) instead of the larger 208V derived secondary conductors (4/0 AWG -> 2 AWG copper).",
    "walkthrough": [
      "Identify the required electrode under 250.30(A)(4): the nearest effectively grounded structural metal member of the structure (or metal underground water pipe if structural steel is unavailable).",
      "Identify which conductors size the GEC (250.30(A)(5)): the DERIVED (secondary) ungrounded conductors = 4/0 AWG copper.",
      "Enter Table 250.66 for 'Over 3/0 through 350 kcmil copper': requires a 2 AWG copper GEC.",
      "Field takeaway: Bond the 2 AWG copper GEC from the transformer XO/neutral terminal (same enclosure as the SBJ) directly to the nearest structural steel column."
    ]
  },
  {
    "id": "rand-162",
    "topic": "Transformers Art. 450",
    "section": "450.9",
    "citation": "NEC 2023 · 450.9",
    "prompt": "In a tight Sarasota commercial electrical closet, you are setting a ventilated 112.5 kVA dry-type transformer whose nameplate specifies a minimum 6-inch clearance from walls to its rear and side ventilation louvers. The GC asks if you can push the back of the transformer tight against the drywall to gain 6 inches of front working clearance. What does NEC 450.9 require?",
    "options": [
      "Push it tight to drywall; front working space overrides 450.9",
      "Maintain the nameplate 6-inch clearance so vents stay unobstructed",
      "Reduce rear clearance to 2 inches if closet has an exhaust fan",
      "Push it tight to drywall if the wall is 2-hour fire-rated"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 450.9 requires transformer ventilation openings to be located as far as possible from combustible materials and NEVER blocked by walls or obstructions; required clearances MUST be clearly marked on the transformer and maintained per 110.3(B).",
    "examTrap": "Sacrificing rear ventilation clearance to squeeze in front 110.26 working space—both 450.9 ventilation clearance AND 110.26 working space are mandatory.",
    "walkthrough": [
      "Read NEC 450.9: ventilation shall be adequate to dispose of transformer full-load losses without creating a temperature rise in excess of the transformer rating.",
      "Check clearance mandate: transformers with ventilating openings must be installed so openings are not blocked by walls or other obstructions, and marked clearances must be maintained.",
      "Verify conflict with 110.26: you cannot violate 450.9 to satisfy 110.26—the electrical room layout must be adjusted (or transformer wall-hung/rotated).",
      "Field takeaway: Check transformer depth PLUS rear 6-inch vent clearance PLUS 36–42 inch front working clearance on shop drawings before framing the closet."
    ]
  },
  {
    "id": "rand-163",
    "topic": "Transformers Art. 450",
    "section": "450.21(B)",
    "citation": "NEC 2023 · 450.21(B)",
    "prompt": "You are installing a 150 kVA, 480V-to-208Y/120V dry-type transformer indoors in a standard drywall-and-metal-stud electrical room (NOT a 1-hour fire-resistant room) in West Palm Beach. Under NEC 450.21(B), when is a dry-type transformer rated OVER 112.5 kVA permitted indoors WITHOUT a fire-resistant room?",
    "options": [
      "Only when the building is protected by an automatic sprinkler system",
      "Whenever the primary voltage is 600V or less regardless of insulation",
      "When built with Class 155 (or higher) insulation AND separated from combustibles",
      "Prohibited — all dry-type units over 112.5 kVA require a vault"
    ],
    "correctIndex": 2,
    "takeaway": "Under 450.21(B) Exception No. 1, an indoor dry-type transformer rated > 112.5 kVA (<= 35,000V) does NOT require a 1-hour fire-resistant room if constructed with Class 155 or higher insulation (most modern 150°C/220°C units) and separated from combustible material by a fire-resistant barrier or >= 6 ft horizontally / 12 ft vertically.",
    "examTrap": "Assuming all transformers > 112.5 kVA require a 1-hour fire-rated room (ignoring Exception No. 1 for Class 155/220°C insulation systems).",
    "walkthrough": [
      "Check NEC 450.21(B) general rule: dry-type transformers rated OVER 112.5 kVA installed indoors require a 1-hour fire-resistant transformer room.",
      "Check 450.21(B) Exception No. 1: exempt if constructed with Class 155 or higher insulation system AND separated from combustibles by a fire-resistant barrier (or 6 ft horiz / 12 ft vert).",
      "Check 450.21(B) Exception No. 2: also exempt if completely enclosed except for ventilating openings AND Class 155+ insulation.",
      "Field takeaway: Standard UL-listed 220°C insulation dry-type transformers (150 kVA, 225 kVA, 300 kVA) meet Exception No. 2—just verify the nameplate insulation class."
    ]
  },
  {
    "id": "rand-164",
    "topic": "Healthcare Art. 517",
    "section": "517.13(A) & (B)",
    "citation": "NEC 2023 · 517.13(A) & (B)",
    "prompt": "On a Tampa outpatient surgery center TI, you are roughing in 120V, 20A branch circuits to exam rooms classified as Category 2 (General Care) patient care spaces. An installer pulls standard steel-armor Type MC cable with a green insulated 12 AWG copper EGC inside. Why will the inspector fail standard Type MC cable under NEC 517.13?",
    "options": [
      "Standard MC armor is not a listed 250.118 fault path; needs HCF-MC",
      "Standard MC cable is prohibited in all commercial medical buildings",
      "Patient care spaces require two green insulated EGCs inside PVC",
      "Standard MC cable lacks a 90°C insulation rating for exam rooms"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 517.13 requires TWO independent EGC paths in patient care spaces: (A) a metallic raceway or cable armor that qualifies as an EGC under 250.118 (like EMT or HCF-MC with its full-size aluminum bonding strip), PLUS (B) an insulated copper EGC inside.",
    "examTrap": "Using regular Type MC cable (whose interlocking armor is NOT an effective ground-fault path under 250.118) instead of Healthcare Facility (HCF-MC) cable or EMT with an insulated green EGC.",
    "walkthrough": [
      "Check NEC 517.13(A) (Path 1): branch-circuit conductors in patient care spaces must be in a metal raceway or metal-armored cable whose outer metal sheath qualifies as an EGC under 250.118.",
      "Check NEC 517.13(B) (Path 2): an insulated copper EGC (sized per Table 250.122) must ALSO be installed inside that metal raceway or HCF-MC cable.",
      "Evaluate standard Type MC: standard MC armor is NOT a 250.118 EGC (it lacks the bare aluminum bonding conductor in contact with the armor that HCF-MC has).",
      "Field takeaway: Use green-striped HCF-MC (Hospital-Grade MC) or EMT with an insulated green copper EGC for all patient care spaces."
    ]
  },
  {
    "id": "rand-165",
    "topic": "Healthcare Art. 517",
    "section": "517.18(B)",
    "citation": "NEC 2023 · 517.18(B)",
    "prompt": "You are designing the headwall power rough-in for a Category 2 (General Care) patient bed location in a new Orlando hospital wing. Under NEC 2023 Section 517.18(B), what is the MINIMUM number of Hospital-Grade receptacles required at each patient bed location, and how many branch circuits must serve them?",
    "options": [
      "Minimum 8 receptacles supplied by at least 2 branch circuits",
      "Minimum 4 receptacles supplied by at least 2 branch circuits",
      "Minimum 14 receptacles supplied by at least 2 branch circuits",
      "Minimum 6 receptacles supplied by at least 1 branch circuit"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 517.18(B) requires at least 8 Hospital-Grade receptacles (single, duplex, or quadruplex combinations) at each Category 2 General Care patient bed location, supplied by at least 2 branch circuits (at least one from the normal system and one from the critical branch).",
    "examTrap": "Quoting the obsolete NEC 2011 count of 4 receptacles (bumped to 8 in NEC 2014–2023) or confusing General Care (8) with Critical Care (14).",
    "walkthrough": [
      "Confirm space category: Category 2 = General Care space (governed by NEC 517.18).",
      "Check 517.18(B) receptacle count: minimum 8 Hospital-Grade receptacles per patient bed location.",
      "Check 517.18(A) circuit diversity: supplied by at least 2 branch circuits—at least one from the normal system and at least one from the critical branch of the essential electrical system.",
      "Field takeaway: Remember 8 receptacles for General Care (517.18) and 14 receptacles for Critical Care (517.19)—both require Hospital-Grade (green dot) devices."
    ]
  },
  {
    "id": "rand-166",
    "topic": "Healthcare Art. 517",
    "section": "517.19(B)",
    "citation": "NEC 2023 · 517.19(B)",
    "prompt": "In the Category 1 (Critical Care / ICU) wing of a Jacksonville hospital, you are laying out the patient bed headwall receptacles. Under NEC 2023 Section 517.19(B), what is the MINIMUM number of Hospital-Grade receptacles required per ICU bed, and what is the minimum circuit requirement?",
    "options": [
      "Minimum 12 receptacles; at least one life-safety branch circuit",
      "Minimum 8 receptacles; at least two normal branch circuits",
      "Minimum 14 receptacles; at least one dedicated critical circuit",
      "Minimum 16 receptacles; at least four critical branch circuits"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 517.19(B) requires at least 14 Hospital-Grade receptacles at each Category 1 Critical Care patient bed location, with at least one connected to a normal-system branch circuit OR a critical branch circuit from a different transfer switch, plus at least one dedicated critical-branch circuit per bed.",
    "examTrap": "Using 6 receptacles (old pre-2014 code) or putting ICU bed receptacles on the Life Safety branch (Life Safety is strictly for egress lighting, fire alarm, and exit signs—never patient bed receptacles!).",
    "walkthrough": [
      "Confirm space category: Category 1 = Critical Care (ICU, OR, ER trauma), governed by NEC 517.19.",
      "Check 517.19(B)(1) receptacle count: minimum 14 Hospital-Grade receptacles per patient bed location.",
      "Check 517.19(A) circuiting: at least 2 branch circuits, with at least one being an individual (dedicated) critical-branch circuit serving ONLY that bed location.",
      "Field takeaway: Red Hospital-Grade receptacles identify critical-branch power—never tie patient bed receptacles to the Life Safety branch."
    ]
  },
  {
    "id": "rand-167",
    "topic": "Healthcare Art. 517",
    "section": "517.17(B) & (C)",
    "citation": "NEC 2023 · 517.17(B) & (C)",
    "prompt": "A Miami hospital has a 2000A, 480Y/277V 3Ø main service equipped with ground-fault protection of equipment (GFPE) per 230.95. Under NEC 517.17, what ADDITIONAL GFPE requirement applies to healthcare facilities with service GFPE, and what is the minimum time-separation band between the two levels?",
    "options": [
      "Second level on life-safety feeders only; >= 3 cycles apart",
      "Second level of GFPE on all feeders; >= 6 cycles (0.1 s) apart",
      "Eliminate main service GFPE; install GFPE on branch circuits",
      "Second level on normal feeders only; >= 30 cycles (0.5 s) apart"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 517.17(B) requires an additional step of GFPE in the next level of feeder disconnecting means downstream of the service GFPE, and 517.17(C) mandates 100% selective coordination with at least 6 cycles (0.1 second) separation so a feeder fault won't black out the entire hospital.",
    "examTrap": "Allowing a single-level 230.95 main GFPE in a hospital—a single feeder ground fault would trip the main 2000A service breaker and drop power to the entire facility.",
    "walkthrough": [
      "Check NEC 517.17(B): when GFPE is installed on the service disconnecting means (e.g., >= 1000A, 480Y/277V per 230.95), an additional level of GFPE MUST be installed on all next-level feeders.",
      "Check NEC 517.17(C) selectivity: the two GFPE levels must be selectively coordinated so the feeder GFPE clears first without opening the main service GFPE.",
      "Verify the exact NEC time band: minimum 6 cycles (0.1 second) between the maximum clearing time of the feeder GFPE and the minimum pick-up time of the service GFPE.",
      "Field takeaway: Coordinate GFPE trip curves in the engineering study before releasing hospital switchgear for fabrication."
    ]
  },
  {
    "id": "rand-168",
    "topic": "Healthcare Art. 517",
    "section": "517.31(C)(1)",
    "citation": "NEC 2023 · 517.31(C)(1)",
    "prompt": "On a Sarasota hospital expansion, an electrician pulls a 120V Life Safety branch exit-sign circuit and a 120V Critical branch ICU receptacle circuit through the SAME 1-inch EMT conduit above the corridor ceiling to save labor. Does NEC 517.31(C)(1) permit sharing that EMT raceway?",
    "options": [
      "No — only Life Safety and Normal power may share one raceway",
      "Yes — both are part of the Essential Electrical System (EES)",
      "Yes — allowed if all conductors have 600V THHN-2 insulation",
      "No — Life Safety and Critical branches must stay in separate raceways"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 517.31(C)(1) mandates that wiring of the Life Safety branch AND the Critical branch be kept ENTIRELY INDEPENDENT of all other wiring and equipment—and independent of EACH OTHER—except inside transfer switches, exit/emergency luminaires fed from two sources, or common junction boxes attached to them.",
    "examTrap": "Assuming Life Safety and Critical branches can share one conduit because both are backed up by the hospital generator—517.31(C)(1) strictly forbids mixing them.",
    "walkthrough": [
      "Read NEC 517.31(C)(1): Life Safety branch and Critical branch wiring shall be kept entirely independent of all other wiring and equipment.",
      "Verify independence between branches: Life Safety and Critical CANNOT share the same conduit, raceway, or general junction box.",
      "Note the narrow exceptions: transfer switches, luminaires supplied from two sources, or a common junction box directly attached to such equipment.",
      "Field takeaway: Color-code EMT couplings (e.g., yellow for Life Safety, red for Critical, orange for Equipment) so field crews never cross-pull EES branches."
    ]
  },
  {
    "id": "rand-169",
    "topic": "Healthcare Art. 517",
    "section": "517.18(C)",
    "citation": "NEC 2023 · 517.18(C)",
    "prompt": "You are trimming out a pediatric outpatient clinic and psychiatric exam wing in a Fort Myers medical center. Under NEC 2023 Section 517.18(C), what special receptacle requirement applies to all 15A and 20A, 125V receptacles in pediatric locations?",
    "options": [
      "Standard Hospital-Grade duplexes mounted at 48 inches AFF",
      "Locking-type NEMA L5-20R receptacles mounted at 60 inches",
      "Listed tamper-resistant receptacles or tamper-resistant covers",
      "GFCI-protected receptacles only; tamper-resistance is optional"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 517.18(C) requires all 15A and 20A, 125V receptacles located within patient rooms, bathrooms, playrooms, activity rooms, and patient care areas of designated pediatric locations to be listed tamper-resistant (or employ a listed tamper-resistant cover).",
    "examTrap": "Thinking Hospital-Grade receptacles are automatically tamper-resistant—you must specifically order Hospital-Grade Tamper-Resistant (HG-TR) devices for pediatric areas.",
    "walkthrough": [
      "Check NEC 517.18(C): applies to designated pediatric locations (patient rooms, bathrooms, playrooms, activity rooms, exam areas).",
      "Verify device requirement: 15A and 20A, 125V receptacles must be listed tamper-resistant (TR) or fitted with a listed TR cover.",
      "Combine with 517.18(B): in patient bed locations, the devices must be BOTH Hospital-Grade AND Tamper-Resistant.",
      "Field takeaway: Confirm 'HG-TR' on your trim material submittal for any Florida pediatric clinic or hospital wing."
    ]
  },
  {
    "id": "rand-170",
    "topic": "Swimming Pools Art. 680",
    "section": "680.22(A)(1)",
    "citation": "NEC 2023 · 680.22(A)(1) & (A)(4)",
    "prompt": "On a new luxury home in Naples with an in-ground concrete swimming pool, you are locating the mandatory 125V, 15A or 20A outdoor convenience receptacle on the lanai deck. Under NEC 2023 Section 680.22(A)(1) and (A)(4), what is the exact permitted horizontal distance range from the inside wall of the pool, and what protection is required?",
    "options": [
      "6 ft to 20 ft from inside wall; GFCI protected",
      "10 ft to 20 ft from inside wall; GFCI protected",
      "5 ft to 15 ft from inside wall; GFCI protected",
      "6 ft to 25 ft from inside wall; AFCI only"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 680.22(A)(1) requires at least one 125V 15A/20A convenience receptacle between 6 ft and 20 ft from the inside wall of a dwelling pool (not over 6 ft 6 in above grade/deck), and 680.22(A)(4) requires GFCI protection for all receptacles within 20 ft.",
    "examTrap": "Using the old 10-ft minimum from pre-2008 NEC editions, or measuring from the outer coping edge instead of the INSIDE wall of the pool.",
    "walkthrough": [
      "Check NEC 680.22(A)(1): at least one 125V, 15A or 20A receptacle on a general-purpose branch circuit must be located NOT LESS than 6 ft and NOT MORE than 20 ft from the inside wall of the pool.",
      "Check height limit: mounted not more than 6 ft 6 in (2.0 m) above the floor, platform, or grade level serving the pool.",
      "Check GFCI requirement (680.22(A)(4)): ALL 125V–250V receptacles rated <= 60A located within 20 ft of the inside wall require GFCI protection.",
      "Field takeaway: Measure horizontally from the water's inside wall (around solid permanent barriers per 680.22(A)(5)) and install a WR GFCI in an extra-duty cover."
    ]
  },
  {
    "id": "rand-171",
    "topic": "Swimming Pools Art. 680",
    "section": "680.26(B)",
    "citation": "NEC 2023 · 680.26(B)(1) & (B)(2)",
    "prompt": "You are inspecting the equipotential bonding grid before the concrete deck pour on a Sarasota gunite swimming pool. Under NEC 680.26(B), what is the minimum copper bonding conductor size, how many uniformly spaced points must connect to the pool shell rebar, and how far out from the inside pool wall must perimeter surface bonding extend?",
    "options": [
      "10 AWG solid Cu; 4 points on rebar; 3 ft perimeter",
      "6 AWG stranded Cu; 2 points on rebar; 5 ft perimeter",
      "8 AWG solid Cu; 2 points on rebar; 2 ft perimeter",
      "8 AWG solid Cu; 4 points on rebar; 3 ft perimeter"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 680.26(B) requires a minimum 8 AWG SOLID copper bonding conductor connected to conductive pool shell rebar at a minimum of 4 uniformly spaced points around the perimeter, with perimeter surface bonding extending 3 ft horizontally beyond the inside wall.",
    "examTrap": "Using 8 AWG STRANDED copper (must be SOLID 8 AWG or larger per 680.26(B)) or tying into the pool rebar at only 1 or 2 points instead of 4 uniformly spaced points.",
    "walkthrough": [
      "Check bonding conductor spec (680.26(B)): minimum 8 AWG SOLID copper (insulated, covered, or bare), joined by listed pressure connectors, clamps, or exothermic welding.",
      "Check structural rebar connections (680.26(B)(1)(b)): attach to the conductive pool shell steel at a minimum of 4 points uniformly spaced around the perimeter.",
      "Check perimeter surface zone (680.26(B)(2)): extends 3 ft horizontally beyond the inside wall of the pool (using structural reinforcing steel or a single 8 AWG bare solid copper ring 18–24 in from inside wall, 4–6 in below subgrade).",
      "Field takeaway: Schedule the Florida pool bonding inspection BEFORE gunite and again BEFORE deck pour—never bury an uninspected bonding ring."
    ]
  },
  {
    "id": "rand-172",
    "topic": "Swimming Pools Art. 680",
    "section": "680.26(C)",
    "citation": "NEC 2023 · 680.26(C)",
    "prompt": "On a Clearwater fiberglass swimming pool using all-PVC plumbing, plastic skimmers, and a plastic-body variable-speed pump (no metal parts touching the water), how must you bond the pool water itself under NEC 680.26(C)?",
    "options": [
      "Drop a bare 8 AWG copper wire directly into the skimmer basket",
      "Corrosion-resistant conductive surface >= 9 sq in touching water",
      "No water bonding needed when all pool piping is nonmetallic PVC",
      "Drive an 8-ft copper ground rod 3 ft from the fiberglass shell"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 680.26(C) requires an intentional, corrosion-resistant conductive surface of at least 9 sq in in direct contact with the pool water (such as a listed inline water-bonding tee or skimmer bonding plate) connected to the 8 AWG equipotential bonding grid.",
    "examTrap": "Assuming an all-PVC fiberglass pool doesn't need water bonding—all-nonmetallic pools are the EXACT reason 680.26(C) mandates the 9 sq in water-bonding fitting.",
    "walkthrough": [
      "Read NEC 680.26(C): pool water must be intentionally bonded unless already bonded by another conductive element in 680.26(B).",
      "Check minimum contact area: corrosion-resistant conductive surface with a minimum area of 9 sq in (5,800 sq mm) in direct contact with the pool water.",
      "Verify approved hardware: install a UL-listed inline stainless-steel water-bonding fitting in the circulation pipe or a listed skimmer bonding plate, bonded with 8 AWG solid copper.",
      "Field takeaway: A bare wire poked into a skimmer violates listing/physical-damage rules—use a listed 9 sq in water-bonding tee."
    ]
  },
  {
    "id": "rand-173",
    "topic": "Swimming Pools Art. 680",
    "section": "680.21(A)(1)",
    "citation": "NEC 2023 · 680.21(A)(1) & 680.21(C)",
    "prompt": "You are wiring a 240V, 20A variable-speed pool circulation pump motor on an exterior equipment pad in Palm Beach using Schedule 40 PVC underground from the house main panel. Under NEC 680.21(A)(1) and 680.21(C), what type of EGC and what branch-circuit protection are mandatory?",
    "options": [
      "Bare copper EGC >= 12 AWG; GFCI optional on 240V hardwired",
      "Insulated copper EGC >= 12 AWG AND Class A GFCI protection",
      "Insulated aluminum EGC >= 10 AWG AND Class A GFCI protection",
      "Bare copper EGC >= 14 AWG; GFCI required only if cord-connected"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 680.21(A)(1) mandates an INSULATED copper EGC not smaller than 12 AWG installed in the raceway with the pool motor branch-circuit conductors, and 680.21(C) mandates Class A GFCI protection for all pool pump motors (120V–240V, <= 60A, cord-connected OR hardwired).",
    "examTrap": "Pulling a bare copper EGC in PVC to a pool pump, or thinking hardwired 240V pool pumps are exempt from GFCI (NEC 2020/2023 removed the old hardwired exemption).",
    "walkthrough": [
      "Check NEC 680.21(A)(1) EGC spec: must be an INSULATED copper conductor sized per Table 250.122, but in no case smaller than 12 AWG (green insulation).",
      "Check NEC 680.21(C) GFCI mandate: applies to outlets supplying pool pump motors rated 150V or less to ground, 60A or less, single- or 3-phase, whether receptacle- or direct-connected.",
      "Note Florida FBC-R E3408.1: the Florida exemption applies ONLY to HVAC equipment—pool pump motors STILL strictly require Class A GFCI in Florida.",
      "Field takeaway: Pull 12 AWG green THHN-2 EGC in PVC and land the 240V pool pump on a 2-pole Class A GFCI breaker."
    ]
  },
  {
    "id": "rand-174",
    "topic": "Swimming Pools Art. 680",
    "section": "680.23(A)(4) & (A)(5)",
    "citation": "NEC 2023 · 680.23(A)(4) & (A)(5)",
    "prompt": "You are installing a 120V wet-niche underwater LED pool luminaire in a Tampa residential pool. Under NEC 680.23(A)(4) and (A)(5), what is the minimum vertical depth of the top of the luminaire lens below normal water level, and is GFCI protection required?",
    "options": [
      "24 inches below normal water level; GFCI mandatory (> 15V)",
      "12 inches below normal water level; GFCI mandatory (> 15V)",
      "18 inches below normal water level; GFCI optional for LED",
      "18 inches below normal water level; GFCI mandatory (> 15V)"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 680.23(A)(5) requires the top of an underwater luminaire lens to be at least 18 inches below the normal water level (unless specifically listed for shallower depths), and 680.23(A)(4) requires GFCI protection on all branch circuits supplying underwater luminaires operating above the Low-Voltage Contact Limit (15V RMS).",
    "examTrap": "Thinking LED underwater lights operating at 120V are exempt from GFCI—any underwater luminaire over 15V requires GFCI regardless of LED or incandescent lamp type.",
    "walkthrough": [
      "Check voltage vs Low-Voltage Contact Limit (680.2): 120V > 15V RMS, so 680.23(A)(4) mandates Class A GFCI protection on the branch circuit.",
      "Check mounting depth (680.23(A)(5)): top of the luminaire lens must be at least 18 inches (450 mm) below normal water level (except units listed for shallower depth, e.g., sun-shelf lights).",
      "Check junction box height (680.24(A)(2)): deck junction box must be >= 4 inches above ground/deck (or >= 8 inches above max water level, whichever is greater) and >= 4 ft from inside wall.",
      "Field takeaway: Most Florida pool builders now spec 12V AC low-voltage LED pool lights via a listed pool transformer (680.23(A)(2)) for an added margin of safety."
    ]
  },
  {
    "id": "rand-175",
    "topic": "Swimming Pools Art. 680",
    "section": "680.22(B)(1)",
    "citation": "NEC 2023 · 680.22(B)(1) & (B)(4)",
    "prompt": "A homeowner in Coral Gables wants a decorative ceiling fan with a light kit mounted over an open-air lanai directly above the edge of a new outdoor swimming pool. Under NEC 680.22(B)(1), what is the MINIMUM vertical height above the maximum water level for a ceiling fan or luminaire located over the pool or within 5 ft horizontally of the inside pool wall?",
    "options": [
      "12 feet above maximum water level (for new outdoor pool)",
      "7.5 feet above maximum water level if GFCI protected",
      "8 feet above maximum water level if wet-location listed",
      "10 feet above maximum water level (for new outdoor pool)"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 680.22(B)(1) requires luminaires, lighting outlets, and ceiling-suspended paddle fans installed over a new outdoor pool (or within 5 ft horizontally of the inside wall) to be at least 12 ft above the maximum water level.",
    "examTrap": "Applying the 7.5-ft indoor-pool GFCI exception (680.22(B)(2)) or the 5-ft existing-luminaire rule (680.22(B)(3)) to a brand-new outdoor lanai ceiling fan.",
    "walkthrough": [
      "Check location: directly over the pool edge (within 5 ft horizontally of the inside wall) on a NEW outdoor pool.",
      "Apply NEC 680.22(B)(1): luminaires and ceiling-suspended paddle fans must be >= 12 ft above the maximum water level.",
      "Verify exceptions: 7.5 ft with GFCI applies ONLY to INDOOR pools (680.22(B)(2)) or luminaires/fans located 5–10 ft horizontally from the inside wall (680.22(B)(4) requires GFCI if < 5 ft above deck).",
      "Field takeaway: On Florida lanais with 9–10 ft ceilings, keep ceiling fans at least 5 ft horizontally back from the inside pool wall (and GFCI-protect if required)."
    ]
  },
  {
    "id": "rand-176",
    "topic": "Solar PV Art. 690",
    "section": "690.8(A) & (B)",
    "citation": "NEC 2023 · 690.8(A)(1)(a) & 690.8(B)(1)",
    "prompt": "On a Sarasota residential rooftop solar PV array, one DC string consists of 10 series-connected modules with a nameplate short-circuit current (Isc) of 11.2A. Under NEC 690.8(A) and 690.8(B)(1), what is the required minimum conductor ampacity (before ambient/bundling derating) and minimum OCPD rating using the 125% × 125% (1.56×) PV rule?",
    "options": [
      "11.2 A ampacity -> 15 A OCPD",
      "14.0 A ampacity -> 15 A OCPD",
      "17.5 A ampacity -> 20 A OCPD",
      "22.4 A ampacity -> 25 A OCPD"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 690.8(A)(1)(a) sets PV source-circuit maximum current at 125% of Isc (11.2 × 1.25 = 14.0A), and 690.8(B)(1) applies a second 125% continuous-duty factor (14.0 × 1.25 = 17.5A -> 20A OCPD).",
    "examTrap": "Applying only a single 125% factor (14.0A -> 15A fuse/breaker) instead of BOTH 125% factors (1.25 irradiance × 1.25 continuous = 1.5625 × Isc = 17.5A).",
    "walkthrough": [
      "Compute PV maximum circuit current per 690.8(A)(1)(a)(1): 11.2A Isc × 1.25 (irradiance enhancement) = 14.0A.",
      "Apply 690.8(B)(1) continuous-duty factor (125%): 14.0A × 1.25 = 17.5A minimum conductor ampacity and OCPD rating.",
      "Select next standard OCPD from 240.6(A): 20A fuse/breaker.",
      "Field takeaway: Remember 1.56 × Isc for PV DC strings, then ALSO verify 10 AWG PV wire after 50°C–60°C Florida rooftop ambient derating (690.8(B)(1)(b))."
    ]
  },
  {
    "id": "rand-177",
    "topic": "Solar PV Art. 690",
    "section": "690.7(A)",
    "citation": "NEC 2023 · 690.7(A)(1) & Table 690.7(A)",
    "prompt": "You are designing a 12-module crystalline silicon PV string in Jacksonville where the ASHRAE record-low ambient temperature is −2°C (Table 690.7(A) correction factor for 0°C to −4°C is 1.12). Each module has an open-circuit voltage (Voc) of 44.5V at 25°C STC. What is the maximum corrected PV system voltage, and is it legal on a 600V-rated residential inverter?",
    "options": [
      "576.7 V — compliant (<= 600V residential max)",
      "534.0 V — compliant (no cold-temp factor needed)",
      "618.4 V — exceeds 600V residential inverter limit",
      "598.1 V — compliant (<= 600V residential max)"
    ],
    "correctIndex": 3,
    "takeaway": "Summed STC Voc is 12 × 44.5V = 534.0V. Multiplying by the 1.12 cold-temperature correction factor from Table 690.7(A) gives 534.0 × 1.12 = 598.08V, which stays just under the 600V residential DC ceiling (690.7(C)).",
    "examTrap": "Using uncorrected STC Voc (534.0V) without the Table 690.7(A) cold-weather multiplier—even in North Florida, winter morning freezes push Voc up by 10–12% and can blow a 600V inverter.",
    "walkthrough": [
      "Sum STC open-circuit voltage for 12 modules in series: 12 × 44.5V = 534.0V.",
      "Apply Table 690.7(A) correction factor for −2°C (0°C to −4°C row): 1.12.",
      "Calculate maximum PV system voltage: 534.0V × 1.12 = 598.08V (598.1V).",
      "Compare against NEC 690.7(C) one- and two-family dwelling limit (600V DC): 598.1V <= 600V (COMPLIANT; adding a 13th module would hit 647.9V and fail)."
    ]
  },
  {
    "id": "rand-178",
    "topic": "Solar PV Art. 690",
    "section": "690.12(B)(2)",
    "citation": "NEC 2023 · 690.12(B)(1) & (B)(2)",
    "prompt": "On a Tampa commercial warehouse rooftop PV installation, firefighters activate the exterior rapid-shutdown initiator switch during an emergency. Under NEC 2023 Section 690.12(B), what are the maximum permitted conductor voltages OUTSIDE the 1-ft array boundary and INSIDE the array boundary within 30 seconds of initiation?",
    "options": [
      "<= 80V outside array; <= 30V inside array (within 30 s)",
      "<= 30V outside array; <= 80V inside array (within 30 s)",
      "<= 30V outside array; <= 120V inside array (within 10 s)",
      "<= 50V outside array; <= 80V inside array (within 60 s)"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 690.12(B) requires controlled conductors to drop to <= 30V within 30 seconds OUTSIDE the 1-ft array boundary, and <= 80V within 30 seconds INSIDE the array boundary (using module-level power electronics like microinverters or optimizers).",
    "examTrap": "Swapping the 30V and 80V limits—30V is the stricter limit OUTSIDE the array (conduit runs inside the building), while 80V applies INSIDE the rooftop array boundary.",
    "walkthrough": [
      "Check array boundary distance (690.12(B)): 1 foot (305 mm) from the PV array in all directions.",
      "Check OUTSIDE array boundary limit (690.12(B)(1)): <= 30V within 30 seconds of rapid shutdown initiation.",
      "Check INSIDE array boundary limit (690.12(B)(2)(2)): <= 80V within 30 seconds of rapid shutdown initiation.",
      "Field takeaway: String inverters without module-level rapid-shutdown transmitters/receivers cannot pass Florida rooftop PV inspection under 690.12(B)(2)."
    ]
  },
  {
    "id": "rand-179",
    "topic": "Solar PV Art. 690",
    "section": "705.12(B)(3)(2)",
    "citation": "NEC 2023 · 705.12(B)(3)(2)",
    "prompt": "You are interconnecting a rooftop solar PV inverter to an existing 120/240V 1Ø residential load center in Orlando that has a 225A-rated busbar and a 200A main circuit breaker at the top of the panel. Installing the PV backfeed breaker at the opposite (bottom) end of the busbar, what is the MAXIMUM PV backfeed breaker rating under the 120% busbar rule?",
    "options": [
      "50 A (225 − 200 + 25 = 50A)",
      "40 A ((200 × 1.20) − 200 = 40A)",
      "70 A ((225 × 1.20) − 200 = 70A)",
      "80 A ((225 × 1.25) − 200 = 81A)"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 705.12(B)(3)(2), the 120% multiplier applies to the BUSBAR rating (225A × 1.20 = 270A), minus the main breaker (200A) = 70A maximum PV backfeed breaker located at the opposite end of the busbar.",
    "examTrap": "Multiplying the 200A main breaker by 120% instead of the 225A busbar rating—upgrading to a 'solar-ready' 225A-bus/200A-main panel boosts PV backfeed from 40A to 70A.",
    "walkthrough": [
      "Write the 705.12(B)(3)(2) 120% busbar formula: (Main OCPD + PV Backfeed OCPD) <= 1.20 × Busbar Rating.",
      "Multiply busbar rating by 120%: 225A × 1.20 = 270A total permitted overcurrent.",
      "Subtract the 200A main breaker: 270A − 200A = 70A maximum PV backfeed breaker.",
      "Field takeaway: Locate the 70A PV breaker at the opposite end of the busbar from the 200A main and apply the mandatory 705.12(B)(3)(2) warning label ('DO NOT RELOCATE THIS OVERCURRENT DEVICE')."
    ]
  },
  {
    "id": "rand-180",
    "topic": "Solar PV Art. 690",
    "section": "705.12(B)(3)(3)",
    "citation": "NEC 2023 · 705.12(B)(3)(3)",
    "prompt": "On a Fort Myers commercial building, a 400A-busbar, 208Y/120V main-lug-only (MLO) distribution panelboard feeds three load breakers (100A, 100A, and 125A) and has a 70A solar PV backfeed breaker. Under NEC 705.12(B)(3)(3) (the sum-of-breakers rule), does this 400A MLO panelboard pass without relocating the PV breaker?",
    "options": [
      "Yes — sum of all load & PV breakers (395A) <= 400A busbar",
      "No — MLO panels cannot accept solar PV backfeed breakers",
      "No — sum of load breakers alone must be <= 200A (50%)",
      "Yes — only if the PV breaker sits at the opposite bus end"
    ],
    "correctIndex": 0,
    "takeaway": "Under NEC 705.12(B)(3)(3), when the sum of ALL overcurrent devices on the busbar (excluding any main OCPD, which an MLO panel lacks) does NOT exceed the busbar rating (100 + 100 + 125 + 70 = 395A <= 400A), the PV breaker may be placed at ANY position on the busbar.",
    "examTrap": "Forcing the 120% opposite-end rule on an MLO panel when the 100% sum-of-breakers rule (705.12(B)(3)(3)) already passes cleanly and allows any breaker position.",
    "walkthrough": [
      "Sum all load and power-source OCPD ratings on the MLO busbar: 100A + 100A + 125A + 70A = 395A.",
      "Compare against the busbar rating per 705.12(B)(3)(3): 395A <= 400A (PASSES).",
      "Check breaker position rule: because 395A <= 400A, the busbar cannot be overloaded regardless of breaker order—no opposite-end restriction applies.",
      "Field takeaway: Add a permanent label stating the sum of breakers shall not exceed 400A so future electricians don't overload the MLO bus."
    ]
  },
  {
    "id": "rand-181",
    "topic": "Solar PV Art. 690",
    "section": "705.11(B) & (C)",
    "citation": "NEC 2023 · 705.11(B) & (C)",
    "prompt": "On a 200A residential service in Miami where the existing 200A busbar is full, you install a supply-side (line-side) solar PV tap ahead of the main service disconnect per NEC 705.11 for a 48A continuous inverter output (60A fused disconnect). Under NEC 2023 Section 705.11(B), what is the MINIMUM copper conductor size required for the supply-side tap?",
    "options": [
      "6 AWG copper (minimum floor per 705.11(B))",
      "8 AWG copper (50A at 75°C covers 48A)",
      "4 AWG copper (minimum floor per 705.11(B))",
      "2/0 AWG copper (must match 200A service)"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 705.11(B) requires supply-side power-source conductors to have an ampacity >= 125% of inverter output (48 × 1.25 = 60A -> 6 AWG Cu at 75°C = 65A) AND sets a hard floor of not smaller than 6 AWG copper or 4 AWG aluminum.",
    "examTrap": "Sizing a small supply-side tap with 8 AWG or 10 AWG copper—NEC 705.11(B) mandates a minimum 6 AWG copper (or 4 AWG aluminum) floor on ALL supply-side connections for fault-withstand durability.",
    "walkthrough": [
      "Compute required ampacity for 48A continuous inverter output: 48A × 1.25 = 60A minimum.",
      "Check Table 310.16 at 75°C: 6 AWG copper = 65A (>= 60A).",
      "Verify NEC 705.11(B) minimum conductor floor: supply-side conductors must be >= 6 AWG copper (or 4 AWG aluminum).",
      "Field takeaway: Keep supply-side tap conductors <= 10 ft outside/inside per 705.11(C), use a service-rated fused disconnect with a 60A fuse, and bond the neutral/GEC per 250.24."
    ]
  },
  {
    "id": "rand-182",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "700.12(I)",
    "citation": "NEC 2023 · 700.12(I)(2)",
    "prompt": "In a Boca Raton retail TI with no standby generator, you are installing wall-mounted battery-backup unit equipment ('bug-eye' emergency lights) along the corridor and restroom egress path. Under NEC 2023 Section 700.12(I)(2), which branch circuit MUST supply the unswitched charging power to these unit-equipment emergency lights?",
    "options": [
      "The nearest 120V general-purpose corridor receptacle circuit",
      "A dedicated 20A branch circuit feeding only emergency lights",
      "Same local lighting branch circuit, ahead of any local switches",
      "The load side of the local corridor occupancy sensor switch"
    ],
    "correctIndex": 2,
    "takeaway": "NEC 700.12(I)(2) requires unit-equipment emergency lights to be connected to the SAME branch circuit serving the normal lighting in that area, tapped AHEAD of any local switches, so if the local lighting breaker trips, the emergency battery light immediately turns ON.",
    "examTrap": "Putting bug-eye emergency lights on their own dedicated breaker—if the corridor lighting breaker trips, the corridor goes pitch black while the bug-eye stays OFF because its separate breaker is still hot!",
    "walkthrough": [
      "Read NEC 700.12(I)(2)(3): the branch circuit feeding unit equipment shall be the SAME branch circuit as that serving the normal lighting in the area.",
      "Verify tap location: connect AHEAD of any local switches or occupancy sensors so turning off the room lights does not drain the battery.",
      "Check the narrow exception: a separate branch circuit is permitted ONLY when the area has at least 3 separate normal lighting circuits AND the separate circuit originates in the same panelboard with a lock-on device.",
      "Field takeaway: Tie every commercial TI bug-eye constant-hot ahead of the local lighting switch—this is a #1 Florida commercial final-inspection check."
    ]
  },
  {
    "id": "rand-183",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "700.10(B)",
    "citation": "NEC 2023 · 700.10(B)",
    "prompt": "On a 12-story Miami hotel project with an Article 700 emergency generator, an installer wants to run the 277V emergency corridor egress lighting conductors inside the same 1-1/2-inch EMT conduit as the 277V normal corridor lighting conductors to save roof-deck penetrations. What does NEC 700.10(B) mandate?",
    "options": [
      "Permitted — allowed if both circuits operate at 277V AC",
      "Prohibited — emergency wiring must stay independent of normal wiring",
      "Permitted — allowed if emergency conductors use red insulation",
      "Prohibited — unless the conduit is rigid galvanized steel (RMC)"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 700.10(B) mandates that Article 700 emergency circuit wiring be kept ENTIRELY INDEPENDENT of all other wiring and equipment (separate raceways, cables, boxes, and cabinets) so a fault on a normal circuit cannot disable emergency egress power.",
    "examTrap": "Assuming same voltage (277V) allows sharing EMT—300.3(C)(1) does NOT override 700.10(B)'s strict separation rule for Article 700 emergency systems.",
    "walkthrough": [
      "Read NEC 700.10(B): wiring from an emergency source to emergency loads shall be kept entirely independent of all other wiring and equipment.",
      "Check the narrow exceptions in 700.10(B)(5): only permitted inside transfer equipment, exit/emergency luminaires supplied from two sources, or a common junction box attached to such luminaires.",
      "Evaluate the proposal: sharing a 1-1/2-inch EMT homerun violates 700.10(B).",
      "Field takeaway: Run dedicated EMT or MC strictly for Article 700 emergency circuits and mark all boxes/enclosures per 700.10(A)."
    ]
  },
  {
    "id": "rand-184",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "700.12 & 701.12",
    "citation": "NEC 2023 · 700.12(A) & 701.12(A)",
    "prompt": "You are commissioning two automatic transfer switches (ATS) on a 500 kW diesel generator for a new Tampa municipal courthouse: ATS-1 serves Article 700 Emergency egress/life-safety loads, and ATS-2 serves Article 701 Legally Required Standby smoke-control and elevator loads. What are the maximum transfer times required by NEC 700.12 and 701.12?",
    "options": [
      "30 seconds for Art. 700 Emergency; 120 seconds for Art. 701 Standby",
      "60 seconds for Art. 700 Emergency; 10 seconds for Art. 701 Standby",
      "10 seconds for both Art. 700 Emergency and Art. 701 Standby",
      "10 seconds for Art. 700 Emergency; 60 seconds for Art. 701 Standby"
    ],
    "correctIndex": 3,
    "takeaway": "NEC 700.12 requires Article 700 Emergency power to be available within 10 seconds of normal power loss; NEC 701.12 requires Article 701 Legally Required Standby power to be available within 60 seconds.",
    "examTrap": "Mixing up the 10-second (Art. 700) and 60-second (Art. 701) transfer limits during commissioning or on the Florida Master exam.",
    "walkthrough": [
      "Check NEC 700.12 (Emergency Systems): power must be available within the time required for the application, NOT TO EXCEED 10 seconds.",
      "Check NEC 701.12 (Legally Required Standby Systems): power must be available within the time required, NOT TO EXCEED 60 seconds.",
      "Check Art. 702 (Optional Standby Systems): no mandatory NEC transfer time limit.",
      "Field takeaway: Program ATS-1 (Art. 700) with top priority and <= 10 s total start-and-transfer time, and stagger ATS-2 (Art. 701) inside 60 s to avoid generator voltage dip."
    ]
  },
  {
    "id": "rand-185",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "702.4(B)(2)",
    "citation": "NEC 2023 · 702.4(B)(2)",
    "prompt": "A Naples homeowner wants a 24 kW (100A at 240V) natural-gas whole-house standby generator with a 200A service-rated Automatic Transfer Switch (ATS) on a home whose Article 220 calculated service load is 155A. Under NEC 702.4(B)(2), how can this 100A generator legally serve a 200A ATS?",
    "options": [
      "Prohibited — generator must be sized >= 155A for any 200A ATS",
      "Allowed without load management if homeowner turns off A/C manually",
      "Install listed load-management modules to shed HVAC/range/EVSE",
      "Allowed without load management if main breaker is swapped to 150A"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 702.4(B)(2)(a), an optional standby generator with an AUTOMATIC transfer switch must either carry the FULL Art. 220 calculated load (155A) OR use listed automatic Energy Management / Load-Shedding equipment (702.4(B)(2)(b)) so total connected load stays within generator capacity.",
    "examTrap": "Assuming manual load shedding by the homeowner satisfies 702.4(B)(2) on an AUTOMATIC transfer switch—manual load selection is permitted ONLY on MANUAL transfer switches (702.4(B)(1)).",
    "walkthrough": [
      "Compare generator capacity (100A) against Art. 220 calculated load (155A): 100A < 155A.",
      "Check NEC 702.4(B)(2) for AUTOMATIC transfer equipment: generator must be sized for full calculated load UNLESS automatic load management is installed.",
      "Verify compliant design: install UL-listed load-management modules (e.g., A/C thermostat lockouts + smart load-shedding relays on range, dryer, water heater, EVSE) so remaining non-shed loads <= 100A.",
      "Field takeaway: Submit the Art. 220 load calc PLUS the load-shedding schedule with your Florida residential generator permit package."
    ]
  },
  {
    "id": "rand-186",
    "topic": "Emergency & Standby Art. 700–702",
    "section": "700.32",
    "citation": "NEC 2023 · 700.32(A)",
    "prompt": "On a Jacksonville high-rise commercial project, the electrical engineer hands you the Article 700 emergency distribution panelboard schedule. Under NEC 700.32(A), what overcurrent protection requirement applies to ALL Article 700 emergency system OCPDs?",
    "options": [
      "Selective coordination with all supply-side OCPDs for full fault range",
      "Series rating allowed when main breaker is >= 65 kAIC",
      "Selective coordination required only for faults below 10 kA",
      "Selective coordination required only for breakers >= 100A"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 700.32(A) requires Article 700 emergency system OCPDs to be SELECTIVELY COORDINATED with all supply-side OCPDs across the full range of available fault current so a single branch-circuit short circuit cannot trip the upstream emergency feeder or generator breaker.",
    "examTrap": "Using standard thermal-magnetic breakers on emergency panels without verifying selective coordination curves—magnetic instantaneous trip overlap trips upstream breakers and fails 700.32.",
    "walkthrough": [
      "Read NEC 700.32(A): Emergency system overcurrent devices shall be selectively coordinated with all supply-side overcurrent devices.",
      "Check Art. 100 definition of 'Coordination, Selective': localization of an overcurrent condition to restrict outages to the circuit or equipment affected for the FULL range of overcurrents (overload through maximum available fault current).",
      "Verify practical engineering: typically achieved with current-limiting fuses (e.g., 2:1 Class J ratio) or manufacturer-verified breaker selective-coordination tables.",
      "Field takeaway: Confirm selective coordination documentation (signed by a FL PE) before ordering emergency panels and ATS gear."
    ]
  },
  {
    "id": "rand-187",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "511.3(C)",
    "citation": "NEC 2023 · Table 511.3(C)",
    "prompt": "You are wiring a 120/208V 3Ø commercial auto-repair garage in Orlando where gasoline-powered vehicles are serviced on a flat concrete slab without mechanical floor-level exhaust ventilation. Under NEC Table 511.3(C), what hazardous area classification applies to the floor area, and how high above the floor does it extend?",
    "options": [
      "Unclassified unless open-flame welding occurs inside",
      "Class I, Division 1 up to 18 inches above the floor",
      "Class I, Division 2 up to 48 inches above the floor",
      "Class I, Division 2 up to 18 inches above the floor"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC Table 511.3(C), an unventilated major commercial repair garage floor is classified Class I, Division 2 from the floor up to a level of 18 inches (450 mm) above the floor (because gasoline vapors are heavier than air).",
    "examTrap": "Calling the 18-inch floor zone Class I, Division 1 (Div 1 applies to below-grade unventilated service PITS, not the flat floor).",
    "walkthrough": [
      "Identify occupancy: major commercial vehicle repair garage servicing volatile flammable liquids (gasoline) -> NEC Art. 511.",
      "Open Table 511.3(C) 'Floor areas (major repair garages, unventilated)': Class I, Division 2 up to 18 inches above floor level.",
      "Note the pit distinction: below-grade unventilated pits/depressions are Class I, Division 1.",
      "Field takeaway: Mount all standard non-explosionproof receptacles, disconnects, and air-compressor switches ABOVE 18 inches AFF (and verify GFCI per 511.12)."
    ]
  },
  {
    "id": "rand-188",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "501.15(A)(1)",
    "citation": "NEC 2023 · 501.15(A)(1)",
    "prompt": "At a Miami fuel-terminal pump island classified Class I, Division 1, you run 1-inch Rigid Metal Conduit (RMC) into an explosionproof starter enclosure containing arcing contacts. Under NEC 501.15(A)(1), within what maximum distance from the enclosure MUST the listed conduit sealing fitting (EYS) be installed?",
    "options": [
      "Within 10 feet (3.0 m) of the enclosure",
      "Within 18 inches (450 mm) of the enclosure",
      "Within 36 inches (900 mm) of the enclosure",
      "Within 6 inches (150 mm) of the enclosure"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 501.15(A)(1) requires a listed conduit seal to be installed within 18 inches (450 mm) of any enclosure containing switches, circuit breakers, fuses, relays, resistors, or other apparatus that may produce arcs, sparks, or high temperatures in Class I, Division 1.",
    "examTrap": "Confusing the 18-inch enclosure seal rule (501.15(A)(1)) with the 10-ft boundary seal rule (501.15(A)(4)).",
    "walkthrough": [
      "Identify the seal trigger: RMC entering an explosionproof enclosure with arcing contacts in Class I, Division 1 -> NEC 501.15(A)(1).",
      "Check maximum distance: sealing fitting must be placed as close as practicable and in no case MORE than 18 inches (450 mm) from the enclosure.",
      "Check fitting restrictions: only explosionproof unions, couplings, reducers, elbows, and capped elbows (not larger than conduit trade size) may sit between the seal and the enclosure.",
      "Field takeaway: Pack fiber dam and pour listed sealing compound to minimum 5/8-inch thickness (or trade size of conduit, whichever is greater per 501.15(C)(3))."
    ]
  },
  {
    "id": "rand-189",
    "topic": "Hazardous Locations Art. 500–516",
    "section": "514.11(A)",
    "citation": "NEC 2023 · 514.11(A) & (B)",
    "prompt": "You are wiring a new self-service retail gas station canopy in Tampa with 8 fuel dispensers. Under NEC 514.11(A) and (B), what is the REQUIRED horizontal distance range for the clearly identified emergency shutoff control (EPO) from the fuel dispensers, and what conductors must it disconnect?",
    "options": [
      "10 ft to 50 ft from dispensers; disconnects ungrounded hot wires only",
      "20 ft to 100 ft from dispensers; disconnects all hot AND neutral wires",
      "20 ft to 100 ft from dispensers; disconnects ungrounded hot wires only",
      "50 ft to 150 ft from dispensers; disconnects all hot AND neutral wires"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 514.11(B) requires the emergency fuel-dispenser shutoff at unattended/self-service stations to be located MORE than 20 ft and NOT MORE than 100 ft from the dispensers, and 514.11(A) requires disconnecting ALL conductors of the circuit, INCLUDING the grounded (neutral) conductor.",
    "examTrap": "Using a standard 2-pole breaker/contactor that leaves the neutral connected—514.11(A) specifically requires breaking the GROUNDED (neutral) conductor too so stray neutral voltage cannot ignite fuel vapors.",
    "walkthrough": [
      "Check NEC 514.11(B) distance range: located more than 20 ft (6 m) and not more than 100 ft (30 m) from the dispensers.",
      "Check NEC 514.11(A) switching requirement: must simultaneously disconnect ALL conductors of the circuit—including the grounded (neutral) conductor—supplying the dispensers.",
      "Verify reset rule: resetting the emergency shutoff must require manual intervention (no automatic restart).",
      "Field takeaway: Use a shunt-trip breaker with a switched-neutral pole (or multi-pole contactor breaking L1, L2, and N) tied to the red EPO mushroom button."
    ]
  },
  {
    "id": "rand-190",
    "topic": "Branch Circuits",
    "section": "625.41 & 625.42",
    "citation": "NEC 2023 · 625.41 & 625.42(B)",
    "prompt": "A West Palm Beach homeowner installs a hardwired Level 2 EV charger capable of 48A maximum output, but its internal DIP switch (accessible only via tool/qualified installer per 625.42(B)) is set and permanently labeled to limit output to 32A continuous. What is the minimum branch-circuit breaker and copper THHN-2 conductor size?",
    "options": [
      "40 A breaker; 10 AWG copper (35A at 75°C)",
      "60 A breaker; 6 AWG copper (65A at 75°C)",
      "35 A breaker; 8 AWG copper (50A at 75°C)",
      "40 A breaker; 8 AWG copper (50A at 75°C)"
    ],
    "correctIndex": 3,
    "takeaway": "Under NEC 625.42(B), when an EVSE has restricted-access adjustable amperage set to 32A and permanently marked, the continuous load is calculated from the adjusted setting: 32A × 1.25 = 40A -> 40A breaker and 8 AWG copper.",
    "examTrap": "Sizing for the 48A maximum (60A breaker) when 625.42(B) explicitly permits sizing to the restricted-access 32A setting, OR forgetting 125% (32A × 1.25 = 40A).",
    "walkthrough": [
      "Verify 625.42(B) adjustable-setting compliance: restricted access (internal DIP switch/commissioning password) + permanent field label stating '32A' allows sizing to 32A.",
      "Apply NEC 625.41 continuous-load rule (125%): 32A × 1.25 = 40.0A minimum OCPD and conductor ampacity.",
      "Select conductor from Table 310.16 at 75°C: 10 AWG Cu = 35A (fails); 8 AWG Cu = 50A (passes).",
      "Field takeaway: On older Florida homes with tight 150A/200A load calcs, 625.42(B) adjustable-setting EVSEs avoid costly service upgrades."
    ]
  },
  {
    "id": "rand-191",
    "topic": "Branch Circuits",
    "section": "406.9(B)(1)",
    "citation": "NEC 2023 · 406.9(B)(1)",
    "prompt": "You are trimming out an exterior 125V, 20A GFCI duplex receptacle on the exposed stucco wall of a Fort Lauderdale commercial strip center (wet location). Under NEC 2023 Section 406.9(B)(1), what exact combination of receptacle and enclosure cover is mandatory?",
    "options": [
      "Listed Weather-Resistant (WR) receptacle + extra-duty in-use cover",
      "Standard commercial receptacle + standard plastic flip-lid cover",
      "Listed Weather-Resistant (WR) receptacle + standard flip-lid cover",
      "Standard GFCI receptacle + extra-duty weatherproof in-use cover"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 406.9(B)(1) requires ALL 15A and 20A, 125V and 250V receptacles installed in wet locations to be BOTH listed Weather-Resistant (WR) AND inside a weatherproof-while-in-use enclosure identified as 'extra-duty' (where supported by a box/structure).",
    "examTrap": "Installing a standard plastic in-use bubble cover (not marked 'Extra-Duty') or forgetting the 'WR' stamp on the GFCI receptacle itself.",
    "walkthrough": [
      "Identify location: exposed exterior wall subject to rain/washdown is a wet location (Art. 100).",
      "Check receptacle spec (406.9(B)(1)): 15A/20A, 125V/250V wet-location receptacles MUST be listed Weather-Resistant (WR).",
      "Check cover spec (406.9(B)(1)): enclosure must be weatherproof whether or not an attachment plug cap is inserted AND identified as 'extra-duty' (die-cast metal or heavy-duty UV polycarbonate).",
      "Field takeaway: Keep extra-duty metallic in-use covers and WR GFCI receptacles stocked on every Florida truck—sun-baked standard plastic covers crack in one summer."
    ]
  },
  {
    "id": "rand-192",
    "topic": "Services & Working Space",
    "section": "110.26(A)(1)",
    "citation": "NEC 2023 · Table 110.26(A)(1)",
    "prompt": "In a Tampa commercial electrical room, a 480Y/277V 3Ø main distribution switchboard (277V to ground) faces directly across an aisle from another 480Y/277V 3Ø panelboard (exposed live parts on BOTH sides of the working space during maintenance = Condition 3). What is the MINIMUM working-space depth required by Table 110.26(A)(1)?",
    "options": [
      "3 feet (36 inches) — Condition 1 at 151–600V",
      "3.5 feet (42 inches) — Condition 2 at 151–600V",
      "4 feet (48 inches) — Condition 3 at 151–600V",
      "5 feet (60 inches) — Condition 3 at 151–600V"
    ],
    "correctIndex": 2,
    "takeaway": "Under Table 110.26(A)(1), nominal voltage to ground of 277V falls in the 151–600V row: Condition 1 (insulated wall) = 3 ft, Condition 2 (grounded concrete/brick/panel enclosure) = 3.5 ft, Condition 3 (exposed live parts on BOTH sides) = 4 ft.",
    "examTrap": "Using 3.5 ft (Condition 2) when two live electrical panels face each other across the aisle—facing live panels is textbook Condition 3 (4 ft for 277/480V; 3 ft for 120/208V).",
    "walkthrough": [
      "Determine nominal voltage to ground: 480Y/277V 3Ø has 277V to ground -> row '151–600V' in Table 110.26(A)(1).",
      "Determine Condition: exposed live parts on BOTH sides of the aisle (live switchboard facing live panelboard) = Condition 3.",
      "Read Table 110.26(A)(1) intersection (151–600V, Condition 3): 4 feet (1.22 m) minimum clear depth.",
      "Field takeaway: For 120/208V (120V to ground, row 0–150V), Condition 3 is only 3 ft—at 277/480V it jumps to 4 ft, so check electrical room width early."
    ]
  },
  {
    "id": "rand-193",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 471.003(2)(h)",
    "citation": "Florida Statutes · §471.003(2)(h)",
    "prompt": "You are designing the electrical permit plans for a custom 120/240V 1Ø residential estate in Palm Beach with a 600A service and an aggregate electrical contract value of $115,000. Under Florida Statutes §471.003(2)(h), what is the residential amperage ceiling for a Florida EC to design without a PE seal, and does this job require a PE seal?",
    "options": [
      "800A residential ceiling; PE seal required over $100,000",
      "600A residential ceiling (240V max); no PE seal required",
      "400A residential ceiling (240V max); PE seal required",
      "800A residential ceiling (240V max); no PE seal required"
    ],
    "correctIndex": 3,
    "takeaway": "Florida Statutes §471.003(2)(h) sets the EC design-without-PE-seal limits at <= $125,000 electrical value AND <= 800A at <= 240V for residential (compared to <= 600A for commercial). At 600A / 240V / $115,000, NO PE seal is required.",
    "examTrap": "Applying the 600A commercial cap to a 240V single-family residential estate, or remembering the obsolete $50,000 value cap before Florida raised it to $125,000.",
    "walkthrough": [
      "Check Florida Statutes §471.003(2)(h) residential threshold: <= 800A service at <= 240V (commercial is <= 600A).",
      "Check aggregate electrical system value threshold: <= $125,000.",
      "Compare this project: 600A <= 800A, 240V <= 240V, and $115,000 <= $125,000 -> passes all statutory limits.",
      "Field takeaway: You can sign and submit the permit drawings under your Florida EC license without hiring a PE (unless the local AHJ has a specific structural/wind-load requirement)."
    ]
  },
  {
    "id": "rand-194",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 489.505(12)",
    "citation": "Florida Statutes · §489.505 & §489.516",
    "prompt": "A colleague holding a Florida Registered Electrical Contractor license (ER prefix, registered in Pinellas County) asks to bid a commercial TI in neighboring Hillsborough County under his ER license. Under Florida Statutes Chapter 489 Part II, what is the key difference between a Certified (EC) and Registered (ER) license?",
    "options": [
      "EC covers commercial only; ER covers residential only statewide",
      "EC works statewide; ER works only in counties where registered",
      "Both EC and ER work statewide once insured in Florida",
      "ER works statewide for jobs under $125,000; EC over $125,000"
    ],
    "correctIndex": 1,
    "takeaway": "Under Florida Statutes Ch. 489 Part II, a Certified Electrical Contractor (EC) has passed the state exam and may pull permits STATEWIDE in every Florida county/city; a Registered Electrical Contractor (ER) may work ONLY in the specific local jurisdiction(s) where they hold a local competency card.",
    "examTrap": "Assuming an ER license issued by the Florida DBPR allows pulling permits in neighboring counties without local competency reciprocity.",
    "walkthrough": [
      "Distinguish DBPR license prefixes under FL Stat. §489.505: 'EC' = Certified Electrical Contractor (statewide); 'ER' = Registered Electrical Contractor (local jurisdiction only).",
      "Check geographical scope (§489.516): an EC registers their state license with any local building department and pulls permits statewide.",
      "Evaluate the Pinellas ER bidding in Hillsborough County: prohibited unless he also holds Hillsborough County local competency registration.",
      "Field takeaway: Holding a state-certified EC license lets Sharma Electric & HVAC pull permits seamlessly across every Florida county."
    ]
  },
  {
    "id": "rand-195",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 713.06(2)(a)",
    "citation": "Florida Statutes · §713.06(2)(a)",
    "prompt": "Sharma Electric & HVAC is hired as an electrical subcontractor by a general contractor (no direct contract with the property owner) on a $95,000 commercial TI in Orlando. You first furnish labor/materials on March 1. Under Florida Construction Lien Law (§713.06(2)(a)), within how many days MUST you serve a Notice to Owner (NTO) to preserve your lien rights?",
    "options": [
      "Within 30 business days of signing the subcontract agreement",
      "Within 90 calendar days of last furnishing labor or materials",
      "Within 45 calendar days of first furnishing labor or materials",
      "Within 60 calendar days of receiving the first progress draw"
    ],
    "correctIndex": 2,
    "takeaway": "Under Florida Statutes §713.06(2)(a), a subcontractor not in privity with the owner MUST serve a Notice to Owner (NTO) so it is RECEIVED no later than 45 calendar days after first furnishing labor, services, or materials (and before owner's final payment to the GC), or lien rights are permanently lost.",
    "examTrap": "Confusing the 45-day NTO deadline (from FIRST furnishing) with the 90-day Claim of Lien recording deadline (from LAST furnishing under §713.08).",
    "walkthrough": [
      "Identify privity status: subcontracting under a GC means you are NOT in direct privity with the property owner.",
      "Check FL Stat. §713.06(2)(a) deadline: NTO must be served within 45 calendar days of first furnishing labor or materials (March 1 + 45 days = April 15).",
      "Check delivery rule: service by certified mail is effective on mailing ONLY if mailed within 40 days and a certified mail log is maintained; otherwise it must be received by Day 45.",
      "Field takeaway: Send the NTO within the first 7–14 days of mobilizing on every Florida subcontract—missing Day 45 wipes out your statutory lien rights."
    ]
  },
  {
    "id": "rand-196",
    "topic": "Florida FBC & Ch. 489 Rules",
    "section": "FL Stat. 713.13(1)(a)",
    "citation": "Florida Statutes · §713.13(1)(a)",
    "prompt": "You are pulling permits in Sarasota County for two separate residential jobs: Job A is a $6,800 electrical service upgrade, and Job B is a $12,500 direct HVAC system replacement. Under Florida Statutes §713.13(1)(a) (as amended in 2023), which job requires a recorded Notice of Commencement (NOC) before the first inspection?",
    "options": [
      "Job A only (>$5,000 general; HVAC exempt up to $15,000)",
      "Both Job A and Job B (both exceed the $2,500 threshold)",
      "Job B only (NOC applies only to contracts over $10,000)",
      "Neither job (residential permits are exempt under $25,000)"
    ],
    "correctIndex": 0,
    "takeaway": "Florida Statutes §713.13(1)(a) requires a recorded Notice of Commencement for direct contracts over $5,000 (raised from $2,500), EXCEPT direct contracts to repair or replace an existing heating or air-conditioning system are exempt up to $15,000.",
    "examTrap": "Using the old $2,500 general / $7,500 HVAC thresholds from before Florida raised them to $5,000 general and $15,000 HVAC.",
    "walkthrough": [
      "Check current FL Stat. §713.13(1)(a) general threshold: direct contracts > $5,000 require a recorded NOC.",
      "Check current HVAC repair/replacement threshold: direct contracts for existing HVAC repair/replacement > $15,000 require a recorded NOC.",
      "Evaluate both jobs: Job A ($6,800 electrical > $5,000) REQUIRES an NOC; Job B ($12,500 HVAC <= $15,000) is EXEMPT.",
      "Field takeaway: Have the homeowner sign and record the NOC before requesting your first rough-in inspection on any electrical job over $5,000."
    ]
  },
  {
    "id": "rand-197",
    "topic": "Services & Working Space",
    "section": "230.67",
    "citation": "NEC 2023 · 230.67(A)–(D)",
    "prompt": "You are replacing an existing 200A, 120/240V main breaker panelboard (service equipment replacement) on a 1995 single-family home in St. Petersburg. Under NEC 2023 Section 230.67, is a Surge Protective Device (SPD) mandatory on a service-equipment replacement, and what SPD types are permitted?",
    "options": [
      "Yes — Type 1 or Type 2 SPD required on new AND replaced services",
      "No — SPDs are required only on brand-new dwelling construction",
      "Yes — Type 3 point-of-use plug-in strip satisfies 230.67(B)",
      "No — SPDs are required only on 400A and larger dwelling services"
    ],
    "correctIndex": 0,
    "takeaway": "NEC 2023 Section 230.67(A) & (D) requires a Type 1 or Type 2 Surge Protective Device (SPD) integral with or immediately adjacent to the service equipment for BOTH new dwelling services AND service equipment replacements.",
    "examTrap": "Thinking 230.67 only applies to new construction—230.67(D) explicitly mandates adding a Type 1 or Type 2 SPD whenever dwelling service equipment is replaced.",
    "walkthrough": [
      "Check NEC 230.67(A): all services supplying dwelling units must be provided with a Surge Protective Device (SPD).",
      "Check NEC 230.67(D) replacement rule: where service equipment is replaced, ALL requirements of 230.67 apply.",
      "Check NEC 230.67(B) & (C): SPD must be a Type 1 or Type 2 device (Type 3 is NOT permitted) installed integral with or immediately adjacent to the service equipment.",
      "Field takeaway: Include a 2-pole plug-on Type 2 SPD (or meter-base Type 1 SPD) in every Florida residential panel-swap bid—especially vital in Florida's lightning belt."
    ]
  },
  {
    "id": "rand-198",
    "topic": "Services & Working Space",
    "section": "230.85",
    "citation": "NEC 2023 · 230.85(A)–(E)",
    "prompt": "On a new single-family home in Naples with a 200A interior garage main panel, you install a 200A meter-main combination unit on the exterior stucco wall to satisfy NEC 2023 Section 230.85. What exact exterior marking is required on the meter-main disconnect under 230.85(E)?",
    "options": [
      "'EMERGENCY DISCONNECT, METER DISCONNECT'",
      "'MAIN SERVICE PANEL — 200A MAX'",
      "'EMERGENCY DISCONNECT, SERVICE DISCONNECT'",
      "'FIREFIGHTER SHUTOFF — 240V AC'"
    ],
    "correctIndex": 2,
    "takeaway": "Under NEC 2023 Section 230.85(E)(1), when the exterior emergency disconnect IS the service disconnect (as in a meter-main), it must be permanently marked 'EMERGENCY DISCONNECT, SERVICE DISCONNECT' in minimum 1/2-inch letters on a contrasting background.",
    "examTrap": "Labeling a meter-main as 'METER DISCONNECT' (which is only for non-service-rated meter disconnects ahead of the service disconnect per 230.85(E)(2)).",
    "walkthrough": [
      "Check NEC 230.85(A): all one- and two-family dwellings require an exterior, readily accessible emergency disconnect.",
      "Identify the disconnect type: a 200A meter-main combination IS the service disconnect (contains the main breaker and main bonding jumper).",
      "Read exact wording in 230.85(E)(1): 'EMERGENCY DISCONNECT, SERVICE DISCONNECT' (minimum 1/2-in-high letters, contrasting background, located on outside front).",
      "Field takeaway: Carry pre-printed UV-resistant red/white phenolic 230.85 labels on the truck so final inspection never stalls over a missing sticker."
    ]
  },
  {
    "id": "rand-199",
    "topic": "GFCI & AFCI",
    "section": "210.8(A)(6)",
    "citation": "NEC 2023 · 210.8(A)(6)",
    "prompt": "You are trimming out a brand-new residential kitchen in Tampa under NEC 2023. Beyond the countertop receptacles, there is a dedicated 120V, 20A simplex receptacle recessed behind the refrigerator (9 ft from the sink) and a 120V, 20A receptacle inside the pantry closet off the kitchen. Under NEC 2023 Section 210.8(A)(6), does the refrigerator receptacle require GFCI protection?",
    "options": [
      "No — only countertop receptacles require GFCI under 210.8(A)(6)",
      "Yes — NEC 2023 requires GFCI on ALL kitchen receptacles",
      "No — dedicated refrigerator simplexes over 6 ft from sinks are exempt",
      "Yes — only if the refrigerator has an ice-maker water line"
    ],
    "correctIndex": 1,
    "takeaway": "NEC 2023 expanded Section 210.8(A)(6) from 'where the receptacles are installed to serve the countertop surfaces' to simply 'Kitchens'—meaning ALL 125V through 250V receptacles in a dwelling kitchen (including behind the refrigerator and electric range!) require GFCI protection.",
    "examTrap": "Applying the NEC 2017/2020 rule that exempted non-countertop kitchen receptacles more than 6 ft from the sink—NEC 2023 eliminated that gap completely.",
    "walkthrough": [
      "Read NEC 2023 Section 210.8(A)(6): simply lists 'Kitchens' (the former phrase 'serving countertop surfaces' was deleted in 2023).",
      "Apply to the refrigerator receptacle: located inside the kitchen, 125V 20A -> GFCI protection is MANDATORY (regardless of distance from sink or ice-maker).",
      "Check AFCI (210.12(B)): kitchen 120V 15A/20A circuits also require AFCI -> use a Dual-Function (AFCI+GFCI) breaker in the panel so the homeowner can reset it without pulling out the fridge!",
      "Field takeaway: NEC 2023 also covers 240V electric range receptacles in kitchens (210.8(A)(6) covers 125V–250V, <= 150V to ground)—check local FL AHJ adoption date (Dec 31, 2026 for 9th Ed. FBC)."
    ]
  },
  {
    "id": "rand-200",
    "topic": "Services & Working Space",
    "section": "215.18",
    "citation": "NEC 2023 · 215.18(A)–(D)",
    "prompt": "On a new 4-story assisted-living facility and hotel project in Orlando built under NEC 2023, the electrical plans show a Type 1 SPD at the 1600A main service switchboard, but NO SPDs on the feeder-supplied panelboards feeding individual guest rooms and resident suites. What does NEW NEC 2023 Section 215.18 require?",
    "options": [
      "Type 3 plug-in surge strips in each room satisfy NEC 215.18",
      "Main service SPD alone satisfies 215.18 for all downstream panels",
      "Feeder SPDs apply only to single-family dwellings under 230.67",
      "Type 1 or Type 2 SPD required on feeders supplying those panelboards"
    ],
    "correctIndex": 3,
    "takeaway": "NEW in NEC 2023, Section 215.18 requires a Type 1 or Type 2 Surge Protective Device (SPD) on feeders supplying dwelling units, dormitory units, guest rooms/suites of hotels and motels, and areas of nursing homes and limited-care facilities used exclusively as patient sleeping rooms.",
    "examTrap": "Assuming a single SPD at the main service switchboard satisfies NEC 2023—Section 215.18 specifically targets FEEDER-supplied distribution equipment serving those sleeping/living units.",
    "walkthrough": [
      "Read NEW NEC 2023 Section 215.18(A): applies to feeders supplying (1) dwelling units, (2) dormitory units, (3) hotel/motel guest rooms/suites, and (4) nursing home/limited-care patient sleeping areas.",
      "Check SPD type (215.18(B)): must be a listed Type 1 or Type 2 SPD.",
      "Check location (215.18(C)): installed in or adjacent to the distribution equipment connected to the load side of the feeder that contains branch-circuit OCPDs supplying those rooms.",
      "Field takeaway: Add Type 2 SPDs to every guest-room/unit subpanel in Florida multifamily, hotel, and assisted-living bids under NEC 2023."
    ]
  }
];
