// Separate Random Practice bank. Must not overlap scheduled daily questions.
window.NEC_RANDOM_QUESTIONS = [
  {
    "id": "rnd-01",
    "topic": "GFCI & AFCI",
    "section": "210.8(A)(1)",
    "citation": "NEC 2023 · 210.8(A)(1)",
    "prompt": "In a dwelling bathroom, which receptacles require GFCI protection under NEC 2023?",
    "options": [
      "Only the receptacle closest to the lavatory",
      "All 125V through 250V receptacles in the bathroom",
      "Only receptacles within 6 feet of the tub",
      "Only receptacles on the vanity counter"
    ],
    "correctIndex": 1,
    "takeaway": "Every bathroom receptacle in a dwelling, from 125V through 250V, needs GFCI protection. Bathrooms are wet locations where a person can be grounded through water and plumbing.",
    "examTrap": "Do not limit bathroom GFCI to the vanity. A receptacle by the toilet or a 250V receptacle in the bathroom is still covered.",
    "walkthrough": [
      "Open 210.8(A), dwelling GFCI locations.",
      "Item (1) is Bathrooms, with no distance exception.",
      "Protect every bathroom receptacle with a GFCI device or breaker.",
      "Field rule: test the GFCI before leaving the bathroom."
    ]
  },
  {
    "id": "rnd-02",
    "topic": "Branch Circuits",
    "section": "210.52(D)",
    "citation": "NEC 2023 · 210.52(D)",
    "prompt": "Where must the bathroom receptacle required by NEC 210.52(D) be located?",
    "options": [
      "Anywhere in the bathroom, including behind the door",
      "Within 3 feet of the outside edge of each basin",
      "Within 6 feet of the toilet",
      "Only inside the medicine cabinet"
    ],
    "correctIndex": 1,
    "takeaway": "At least one receptacle must be within 3 feet of the outside edge of each basin, on a wall or partition adjacent to the basin, or on the side or face of the basin cabinet.",
    "examTrap": "The 3-foot measurement is from the outside edge of the basin, not from the faucet or the center of the sink.",
    "walkthrough": [
      "Find 210.52(D), bathroom receptacles.",
      "Locate each basin.",
      "Place a receptacle within 3 feet of the outside edge of that basin.",
      "Confirm it is on an adjacent wall, partition, or the basin cabinet."
    ]
  },
  {
    "id": "rnd-03",
    "topic": "Branch Circuits",
    "section": "210.52(C)(1)",
    "citation": "NEC 2023 · 210.52(C)(1)",
    "prompt": "Along a dwelling kitchen countertop wall, receptacle outlets must be placed so that no point along the wall line is more than what distance from a receptacle?",
    "options": [
      "12 inches",
      "24 inches",
      "36 inches",
      "48 inches"
    ],
    "correctIndex": 1,
    "takeaway": "On kitchen countertop wall spaces, no point along the wall line may be more than 24 inches from a receptacle, so an appliance cord can reach without an extension cord.",
    "examTrap": "This is the countertop rule, not the 6-foot general wall-spacing rule in 210.52(A).",
    "walkthrough": [
      "Separate countertop spacing from general wall spacing.",
      "210.52(C)(1) sets 24 inches along the countertop wall line.",
      "Space countertop receptacles so the gaps stay within that limit.",
      "Islands and peninsulas have their own placement rules in 210.52(C)."
    ]
  },
  {
    "id": "rnd-04",
    "topic": "Branch Circuits",
    "section": "210.70(A)(1)",
    "citation": "NEC 2023 · 210.70(A)(1)",
    "prompt": "In a dwelling habitable room, what lighting outlet does NEC 210.70(A)(1) require?",
    "options": [
      "A switched lighting outlet, or a switched receptacle in some rooms",
      "Only a pull-chain fixture",
      "No lighting outlet if the room has windows",
      "A lighting outlet only in bedrooms"
    ],
    "correctIndex": 0,
    "takeaway": "Every habitable room needs at least one wall-switch-controlled lighting outlet. In rooms other than kitchens and bathrooms, a switched receptacle can serve that purpose.",
    "examTrap": "A switched receptacle does not satisfy the lighting-outlet rule in kitchens or bathrooms.",
    "walkthrough": [
      "Read 210.70(A)(1).",
      "Habitable rooms, kitchens, and bathrooms need a lighting outlet.",
      "The control is a wall switch.",
      "Only outside kitchens and bathrooms may a switched receptacle replace the lighting outlet."
    ]
  },
  {
    "id": "rnd-05",
    "topic": "Wiring Methods & Support",
    "section": "300.14",
    "citation": "NEC 2023 · 300.14",
    "prompt": "At an outlet, junction, or switch point, what minimum free conductor length must be left for splices or device connections?",
    "options": [
      "3 inches",
      "6 inches",
      "8 inches",
      "12 inches"
    ],
    "correctIndex": 1,
    "takeaway": "Leave at least 6 inches of free conductor, measured from where it emerges from the raceway or cable sheath, and at least 6 inches into the box if the opening is under 8 inches.",
    "examTrap": "Cutting conductors flush with the sheath leaves nothing to terminate safely and fails inspection.",
    "walkthrough": [
      "Open 300.14.",
      "Measure free conductor from the point it leaves the cable or raceway.",
      "The minimum is 6 inches.",
      "If the box opening is under 8 inches, the conductor must also extend at least 3 inches outside the opening — the free length itself is still 6 inches."
    ]
  },
  {
    "id": "rnd-06",
    "topic": "Grounding & Bonding",
    "section": "250.53(G)",
    "citation": "NEC 2023 · 250.53(G)",
    "prompt": "Unless rock bottom is encountered, how must a rod electrode be installed?",
    "options": [
      "Driven to a depth of at least 8 feet",
      "Driven only 4 feet if the soil is moist",
      "Laid horizontally on grade",
      "Buried 12 inches and bonded to the meter can only"
    ],
    "correctIndex": 0,
    "takeaway": "A rod electrode must be driven so at least 8 feet of it is in contact with the soil. If rock prevents that, it may be driven at an angle or buried in a trench.",
    "examTrap": "An 8-foot rod left sticking out of the ground does not have 8 feet in contact with the soil.",
    "walkthrough": [
      "Read 250.53(G).",
      "The rod needs at least 8 feet in contact with soil.",
      "Drive it fully, or use the rock exceptions.",
      "Then check the supplemental-electrode rule in 250.53(A)(2)."
    ]
  },
  {
    "id": "rnd-07",
    "topic": "Grounding & Bonding",
    "section": "250.104(A)",
    "citation": "NEC 2023 · 250.104(A)(1)",
    "prompt": "In a dwelling with metal water piping that qualifies as a grounding electrode, what must be done with that metal water piping system?",
    "options": [
      "Leave it isolated from the electrical system",
      "Bond it to the service equipment, the grounding electrode conductor, or another listed bonding point",
      "Bond it only to the gas piping",
      "Connect it to the neutral only at the water heater"
    ],
    "correctIndex": 1,
    "takeaway": "Metal water piping must be bonded so a fault that energizes the pipe has a path back to the source and the breaker can open. The bonding jumper is sized from Table 250.102(C)(1).",
    "examTrap": "Bonding is not the same as using the pipe as the only grounding electrode. Even when the pipe is an electrode, the bonding connection still has to be made.",
    "walkthrough": [
      "Find 250.104(A).",
      "Identify metal water piping in the building.",
      "Bond it to the service, the GEC, or another point listed in 250.104(A)(1).",
      "Size the bonding jumper from Table 250.102(C)(1)."
    ]
  },
  {
    "id": "rnd-08",
    "topic": "Conductors & Box Fill",
    "section": "210.19(A)(1)",
    "citation": "NEC 2023 · 210.19(A)(1) & 210.20(A)",
    "prompt": "A continuous load is expected to run for 3 hours or more. How must the branch-circuit conductor and the overcurrent device generally be sized?",
    "options": [
      "Both at 100% of the continuous load",
      "At not less than 125% of the continuous load, unless the assembly is listed for 100%",
      "At 80% of the continuous load",
      "Only the neutral is increased"
    ],
    "correctIndex": 1,
    "takeaway": "Continuous loads heat conductors and breakers for hours, so the circuit is sized at 125% of the continuous load unless the equipment is listed for continuous operation at 100%.",
    "examTrap": "Do not size a continuous load the same way as a short-duration load. EV chargers and similar continuous loads are the usual field case.",
    "walkthrough": [
      "A continuous load runs 3 hours or more.",
      "210.19(A)(1) sizes the conductors.",
      "210.20(A) sizes the overcurrent device.",
      "Use 125% unless the assembly is listed for 100%."
    ]
  },
  {
    "id": "rnd-09",
    "topic": "Services & Working Space",
    "section": "230.70(A)(1)",
    "citation": "NEC 2023 · 230.70(A)(1)",
    "prompt": "Where must the service disconnecting means be located?",
    "options": [
      "Only inside a locked electrical room",
      "At a readily accessible location nearest the point of entrance of the service conductors, outside or inside",
      "Anywhere on the load side of the farthest branch circuit",
      "Only at the utility transformer"
    ],
    "correctIndex": 1,
    "takeaway": "The service disconnect must be readily accessible and as near as practical to where the service conductors enter the building, so power can be shut off quickly.",
    "examTrap": "Hiding the service disconnect in a closet, bathroom, or behind stored material fails the readily accessible requirement.",
    "walkthrough": [
      "Read 230.70(A)(1).",
      "The disconnect is outside the building or inside nearest the point of entrance.",
      "It must be readily accessible.",
      "It cannot be installed in a bathroom."
    ]
  },
  {
    "id": "rnd-10",
    "topic": "Branch Circuits",
    "section": "406.12",
    "citation": "NEC 2023 · 406.12",
    "prompt": "In dwelling units, which 125V, 15A and 20A receptacles generally must be tamper-resistant?",
    "options": [
      "Only outdoor receptacles",
      "All nonlocking 125V, 15A and 20A receptacles in the areas listed in 406.12, including dwelling units",
      "Only receptacles in garages",
      "None, if the home has no children"
    ],
    "correctIndex": 1,
    "takeaway": "Tamper-resistant receptacles keep children from pushing objects into one slot. Dwelling units are on the 406.12 list, so standard 15A and 20A receptacles there are tamper-resistant.",
    "examTrap": "A few listed exceptions exist, such as receptacles located more than 5.5 feet above the floor. Do not treat those exceptions as the normal rule.",
    "walkthrough": [
      "Open 406.12.",
      "Dwelling units are included.",
      "Use listed tamper-resistant 15A and 20A receptacles.",
      "Check the exceptions before omitting one."
    ]
  },
  {
    "id": "rnd-11",
    "topic": "Branch Circuits",
    "section": "210.21(B)(3)",
    "citation": "NEC 2023 · Table 210.21(B)(3)",
    "prompt": "On a 20A branch circuit that supplies two or more receptacles, what receptacle rating is permitted?",
    "options": [
      "15A or 20A",
      "Only 15A",
      "Only 30A",
      "Any rating above 20A"
    ],
    "correctIndex": 0,
    "takeaway": "When a 20A circuit supplies two or more receptacles, 15A receptacles are permitted. A single receptacle on a 20A circuit must be rated 20A.",
    "examTrap": "Do not install a 15A single receptacle as the only outlet on a 20A circuit.",
    "walkthrough": [
      "Look at Table 210.21(B)(3).",
      "Circuit rating 20A, two or more receptacles: 15A or 20A.",
      "Circuit rating 20A, one receptacle: 20A.",
      "Match the receptacle to how many are on the circuit."
    ]
  },
  {
    "id": "rnd-12",
    "topic": "Wiring Methods & Support",
    "section": "314.23",
    "citation": "NEC 2023 · 314.23(B)",
    "prompt": "How must an outlet box be supported when it is fastened to a wood stud?",
    "options": [
      "Held only by the cable staples",
      "Rigidly and securely fastened in place, such as with nails or screws into the framing",
      "Supported by the drywall alone",
      "Left loose until trim-out"
    ],
    "correctIndex": 1,
    "takeaway": "Boxes must be rigidly supported so devices and splices do not move. A box fastened to a structural member is secured to that member.",
    "examTrap": "A box held only by the cable, or by drywall ears with no support, is not rigidly supported.",
    "walkthrough": [
      "Read 314.23.",
      "Boxes must be rigidly and securely fastened.",
      "Fasten to the stud or use a listed support.",
      "Check that the box does not rock before rough-in inspection."
    ]
  },
  {
    "id": "rnd-13",
    "topic": "Wiring Methods & Support",
    "section": "300.4(D)",
    "citation": "NEC 2023 · 300.4(D)",
    "prompt": "Cables or raceways run parallel to framing members must be kept how far from the nearest edge of the framing, unless a steel plate protects them?",
    "options": [
      "1/2 inch",
      "1-1/4 inches",
      "2 inches",
      "3 inches"
    ],
    "correctIndex": 1,
    "takeaway": "Keep cables and raceways at least 1-1/4 inches from the edge of framing so drywall screws and nails miss them. Otherwise install a steel protection plate.",
    "examTrap": "This is the parallel-run rule. Bored holes have the same 1-1/4 inch idea in 300.4(A), but the measurement is to the edge of the hole.",
    "walkthrough": [
      "Read 300.4(D).",
      "Parallel to framing, keep 1-1/4 inches from the nearest edge.",
      "If that clearance is not possible, protect with a steel plate at least 1/16 inch thick.",
      "Check top plates and studs where cables run along the face."
    ]
  },
  {
    "id": "rnd-14",
    "topic": "Services & Working Space",
    "section": "110.26(C)(1)",
    "citation": "NEC 2023 · 110.26(A)(3)",
    "prompt": "The working space in front of electrical equipment must permit equipment doors or hinged panels to open at least how far?",
    "options": [
      "45 degrees",
      "90 degrees",
      "120 degrees",
      "180 degrees"
    ],
    "correctIndex": 1,
    "takeaway": "Working space must allow doors and hinged panels to open at least 90 degrees so a person can work and get out.",
    "examTrap": "A door that can only crack open because of a wall or stored material does not meet the 90-degree rule.",
    "walkthrough": [
      "Read 110.26(A)(3).",
      "Doors or hinged panels must open at least 90 degrees.",
      "Check the swing before placing equipment nearby.",
      "Keep the working space clear of storage."
    ]
  },
  {
    "id": "rnd-15",
    "topic": "Grounding & Bonding",
    "section": "250.32(A)",
    "citation": "NEC 2023 · 250.32(A)",
    "prompt": "A detached garage is supplied by a feeder. What does NEC 250.32(A) generally require at that building?",
    "options": [
      "No grounding electrode, because the feeder already has a ground",
      "A grounding electrode system at the detached building, connected to the building disconnect",
      "Only a bond to a metal fence",
      "A grounding electrode only if the feeder is over 100 feet"
    ],
    "correctIndex": 1,
    "takeaway": "A detached building supplied by a feeder generally needs its own grounding electrode system, connected to the disconnecting means or the building disconnect.",
    "examTrap": "The equipment grounding conductor in the feeder does not replace the grounding electrode at the detached building.",
    "walkthrough": [
      "Read 250.32(A).",
      "A building supplied by a feeder or branch circuit needs a grounding electrode.",
      "Connect it as 250.32 requires.",
      "Keep neutral and equipment ground separated in the detached building panel when the feeder includes an equipment grounding conductor."
    ]
  },
  {
    "id": "rnd-16",
    "topic": "Commercial & Lighting",
    "section": "110.26(D)",
    "citation": "NEC 2023 · 110.26(D)",
    "prompt": "What does NEC 110.26(D) require for the working space about electrical equipment?",
    "options": [
      "No lighting is required if a flashlight is available",
      "Illumination for all working spaces about service equipment, switchboards, switchgear, panelboards, and motor control centers",
      "Lighting only outdoors",
      "A window within 10 feet"
    ],
    "correctIndex": 1,
    "takeaway": "Working space about service equipment, panelboards, and similar equipment must be illuminated so the equipment can be operated and serviced safely.",
    "examTrap": "A dark electrical closet with no light is an inspection issue even if the clearances are correct.",
    "walkthrough": [
      "Read 110.26(D).",
      "Illumination is required for the listed equipment working spaces.",
      "Provide a light that actually lights the panel.",
      "Do not rely on a portable flashlight as the installed illumination."
    ]
  },
  {
    "id": "rnd-17",
    "topic": "Conductors & Box Fill",
    "section": "200.6",
    "citation": "NEC 2023 · 200.6",
    "prompt": "How is a grounded conductor 6 AWG or smaller generally identified?",
    "options": [
      "Green insulation or bare",
      "White or gray insulation, or three continuous white or gray stripes",
      "Red insulation",
      "Blue insulation"
    ],
    "correctIndex": 1,
    "takeaway": "The grounded (neutral) conductor is identified white or gray so it is not mistaken for an ungrounded or equipment grounding conductor.",
    "examTrap": "Green or bare is the equipment grounding conductor, not the neutral.",
    "walkthrough": [
      "Read 200.6.",
      "Grounded conductors 6 AWG and smaller are white, gray, or have three continuous white or gray stripes.",
      "Larger grounded conductors may be identified at terminations.",
      "Never use green for a neutral."
    ]
  },
  {
    "id": "rnd-18",
    "topic": "Wiring Methods & Support",
    "section": "110.12",
    "citation": "NEC 2023 · 110.12(A)",
    "prompt": "Unused openings in boxes, raceways, and equipment must be:",
    "options": [
      "Left open for future wires",
      "Closed with fittings that provide protection substantially equivalent to the wall of the equipment",
      "Covered with electrical tape only",
      "Filled with spray foam"
    ],
    "correctIndex": 1,
    "takeaway": "Close unused openings so people cannot contact live parts and so debris and pests stay out. The closure must be as protective as the equipment wall.",
    "examTrap": "Tape, cardboard, or foam is not an approved closure for a knockout.",
    "walkthrough": [
      "Read 110.12(A).",
      "Unused openings must be closed.",
      "Use a listed knockout seal or fitting.",
      "Check every unused knockout before inspection."
    ]
  }
];
