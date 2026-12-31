(function () {
  'use strict';

  var THEME_KEY = 'sharmaRobertoPortal.theme';

  var URLS = {
    myDay: 'https://sharmaelechvac.github.io/sharma-roberto-day/',
    timeClock: 'https://sharma-gate.sharma-crew.workers.dev/crew/clock/',
    drawings: 'https://sharmaelechvac.github.io/sharma-drawings/',
    necDrill: 'https://sharmaelechvac.github.io/sharma-nec-drill/',
    training: 'https://sharmaelechvac.github.io/sharma-training/',
    roughInGuide: 'https://sharmaelechvac.github.io/sharma-training/#/course',
    necFieldBook: 'https://sharmaelechvac.github.io/sharma-training/#/code',
    toolTracker: 'https://sharmaelechvac.github.io/tool-tracker/',
    codeOfConduct: 'https://sharmaelechvac.github.io/sharmatrack-crew/code-of-conduct/'
  };

  // Fallback snapshot from live sharma-roberto-day/day.json (auto-refreshed on load)
  var FALLBACK_DAY = {
    date: '2026-12-31',
    dayLabel: 'Thursday, December 31',
    stops: [
      {
        title: 'City Electric Supply (Pinecastle) — Parts Pickup',
        who: 'Roberto',
        address: '6441 Pinecastle Blvd, Orlando, FL 32809',
        purpose: 'Morning supply pickup before heading north to McKay'
      },
      {
        title: 'McKay Residence — Homeowner Extras Change Order',
        who: 'Roberto',
        address: '5111 Valley Oak St, Weirsdale, FL 32195',
        purpose: 'LCI Built · Permit BLDR-26-07-20555'
      },
      {
        title: 'Rehfeldt Garage — Measure & Photo Scope Visit',
        who: 'Roberto',
        address: '38675 Grays Airport Rd, Lady Lake, FL 32159',
        purpose: 'LCI Built · Scope & measurements'
      },
      {
        title: '15133 SW 27th Ct — Downpipe Strap Repair',
        who: 'Roberto',
        address: '15133 SW 27th Ct, Ocala, FL 34473',
        purpose: 'Morgan Weston Development · Permit BLDR-26-09-25416'
      },
      {
        title: '212 Marion Oaks Golf Rd — Downpipe Strap',
        who: 'Roberto',
        address: '212 Marion Oaks Golf Rd, Ocala, FL 34473',
        purpose: 'Morgan Weston Development · Marion Oaks'
      }
    ]
  };

  // Verified HTTP-200 active job drawings & field pages (zero pricing, zero bid sheets)
  var DRAWING_GROUPS = [
    {
      group: 'EXJ Root · Florence 1 & Milano (Marion Oaks)',
      jobs: [
        {
          name: '212 Marion Oaks Golf Rd',
          builder: 'EXJ Root · Florence 1',
          address: 'Ocala, FL 34473',
          rev: 'D10.1',
          links: [
            { label: 'Wiring D10.1 PDF', url: 'https://sharmaelechvac.github.io/exj-root-tracker/prints/212-wiring-drawings-d10-1.pdf', kind: 'gold' },
            { label: 'Job Page', url: 'https://sharmaelechvac.github.io/exj-root-tracker/212/' },
            { label: 'All Sheets', url: 'https://sharmaelechvac.github.io/sharma-drawings/#/job/exj-212' }
          ]
        },
        {
          name: '17385 SW 25th Cir',
          builder: 'EXJ Root · Florence 1',
          address: 'Ocala, FL',
          rev: 'D10.1',
          links: [
            { label: 'Wiring D10.1 PDF', url: 'https://sharmaelechvac.github.io/exj-root-tracker/prints/17385-wiring-drawings-d10-1.pdf', kind: 'gold' },
            { label: 'Job Page', url: 'https://sharmaelechvac.github.io/exj-root-tracker/17385/' },
            { label: 'All Sheets', url: 'https://sharmaelechvac.github.io/sharma-drawings/#/job/exj-17385' }
          ]
        },
        {
          name: '14065 SW 48th Ave',
          builder: 'EXJ Root · Milano',
          address: 'Ocala, FL',
          rev: 'D10.1',
          links: [
            { label: 'Wiring D10.1 PDF', url: 'https://sharmaelechvac.github.io/exj-root-tracker/prints/14065-wiring-drawings-d10-1.pdf', kind: 'gold' },
            { label: 'Job Page', url: 'https://sharmaelechvac.github.io/exj-root-tracker/14065/' },
            { label: 'All Sheets', url: 'https://sharmaelechvac.github.io/sharma-drawings/#/job/exj-14065' }
          ]
        },
        {
          name: '16321 SW 26th Terrace Rd',
          builder: 'EXJ Root · Florence 1',
          address: 'Ocala, FL',
          rev: 'D10.1',
          links: [
            { label: 'Wiring D10.1 PDF', url: 'https://sharmaelechvac.github.io/exj-root-tracker/prints/16321-wiring-drawings-d10-1.pdf', kind: 'gold' },
            { label: 'Job Page', url: 'https://sharmaelechvac.github.io/exj-root-tracker/16321/' },
            { label: 'All Sheets', url: 'https://sharmaelechvac.github.io/sharma-drawings/#/job/exj-16321' }
          ]
        },
        {
          name: '601 Marion Oaks Golf Rd',
          builder: 'EXJ Root · Florence 1',
          address: 'Ocala, FL',
          rev: 'D10.1',
          links: [
            { label: 'Wiring D10.1 PDF', url: 'https://sharmaelechvac.github.io/exj-root-tracker/prints/601-wiring-drawings-d10-1.pdf', kind: 'gold' },
            { label: 'Job Page', url: 'https://sharmaelechvac.github.io/exj-root-tracker/601/' },
            { label: 'All Sheets', url: 'https://sharmaelechvac.github.io/sharma-drawings/#/job/exj-601' }
          ]
        },
        {
          name: 'Florence 1 Model — Master Set & Kitchenette Microwave',
          builder: 'EXJ Root · Reference Prints',
          address: 'Shared Florence 1 model set',
          rev: 'E-D1 / E-D2',
          links: [
            { label: 'Florence 1 Engineered PDF', url: 'https://sharmaelechvac.github.io/exj-root-tracker/prints/florence-1-combined-engineered-unsealed-2026-09-17.pdf', kind: 'gold' },
            { label: 'Model Viewer', url: 'https://sharmaelechvac.github.io/sharma-drawings/#/job/florence-1-model' }
          ]
        }
      ]
    },
    {
      group: 'Z Brothers · Eunice (Citrus Springs)',
      jobs: [
        {
          name: '3131 W Eunice Dr (House 1)',
          builder: 'Z Brothers Construction · NONA 1672',
          address: 'Citrus Springs, FL',
          rev: 'v13y',
          links: [
            { label: 'Electrical Plan PDF', url: 'https://sharmaelechvac.github.io/sharma-drawings/files/eunice/3131/plan-set-electrical.pdf', kind: 'gold' },
            { label: 'Panel Schedule v13y', url: 'https://sharmaelechvac.github.io/sharma-drawings/files/eunice/3131/panel-schedule-v13y.pdf' },
            { label: 'Job Page', url: 'https://sharmaelechvac.github.io/sharmatrack-crew/3131/' }
          ]
        }
      ]
    },
    {
      group: 'Custom Homes · Active Trackers',
      jobs: [
        {
          name: '9700 Blandford Residence',
          builder: 'MRCELA Custom Homes',
          address: 'Orlando, FL',
          rev: 'E1.1 / E1.2',
          links: [
            { label: 'Sheet E1.1', url: 'https://sharmaelechvac.github.io/sharma-drawings/files/blandford/sheet-e1.1.png', kind: 'gold' },
            { label: 'Job Page', url: 'https://sharmaelechvac.github.io/sharmatrack-mrcela/blandford/' },
            { label: 'All Sheets', url: 'https://sharmaelechvac.github.io/sharma-drawings/#/job/blandford' }
          ]
        },
        {
          name: 'Glaze Residence',
          builder: 'NOK Construction',
          address: '132 Balmy Coast Rd, Groveland, FL',
          rev: 'Active',
          links: [
            { label: 'Job Page', url: 'https://sharmaelechvac.github.io/sharmatrack-nok/glaze/', kind: 'gold' },
            { label: 'Drawings', url: 'https://sharmaelechvac.github.io/sharma-drawings/#/job/glaze' }
          ]
        },
        {
          name: '178 Fisher Loop',
          builder: 'BR Ross Construction',
          address: 'Ocklawaha, FL',
          rev: 'Active',
          links: [
            { label: 'Job Page', url: 'https://sharmaelechvac.github.io/sharmatrack-brross/fisher/', kind: 'gold' },
            { label: 'Drawings', url: 'https://sharmaelechvac.github.io/sharma-drawings/#/job/fisher' }
          ]
        }
      ]
    }
  ];

  // 100% NEC 2023 + Florida + Sharma House Rules Quick Reference Cards
  var NEC_REFS = [
    {
      id: 'box-fill',
      code: 'NEC 314.16(B)',
      title: 'Box Fill',
      sub: 'Cu. in. per AWG & counting',
      kicker: 'NEC 2023 · Table 314.16(B)',
      html: '' +
        '<table class="ref-table"><thead><tr><th>AWG Size</th><th>Volume / Conductor</th></tr></thead><tbody>' +
        '<tr><td>14 AWG</td><td>2.00 cu. in.</td></tr>' +
        '<tr><td>12 AWG</td><td>2.25 cu. in.</td></tr>' +
        '<tr><td>10 AWG</td><td>2.50 cu. in.</td></tr>' +
        '<tr><td>8 AWG</td><td>3.00 cu. in.</td></tr>' +
        '<tr><td>6 AWG</td><td>5.00 cu. in.</td></tr>' +
        '</tbody></table>' +
        '<ul class="ref-list">' +
        '<li><strong>Current-carrying wires:</strong> 1 allowance per insulated conductor entering the box.</li>' +
        '<li><strong>Device / Yoke:</strong> 2× largest wire connected to the device.</li>' +
        '<li><strong>Internal clamps:</strong> 1× largest wire in box (all clamps combined).</li>' +
        '<li><strong>Equipment grounds (EGC):</strong> 1× largest EGC for up to 4 grounds; add 0.25× for each additional EGC above 4.</li>' +
        '<li><strong>Pigtails:</strong> 0 allowance when they stay completely inside the box.</li>' +
        '</ul>' +
        '<div class="ref-note"><strong>Field tip:</strong> Never overstuff a shallow 1-gang on 12/2 + GFCI — step up to a deep 22+ cu. in. box.</div>'
    },
    {
      id: 'ampacity',
      code: 'NEC 310.16',
      title: 'Wire & Breaker Sizing',
      sub: '75°C Cu #14–4/0 + 240.4(D)',
      kicker: 'NEC 2023 · Table 310.16 & 240.4(D)',
      html: '' +
        '<table class="ref-table"><thead><tr><th>Copper AWG</th><th>75°C Ampacity</th><th>Typical OCPD</th></tr></thead><tbody>' +
        '<tr><td>14 AWG</td><td>20 A*</td><td>15 A max (240.4(D))</td></tr>' +
        '<tr><td>12 AWG</td><td>25 A*</td><td>20 A max (240.4(D))</td></tr>' +
        '<tr><td>10 AWG</td><td>35 A*</td><td>30 A max (240.4(D))</td></tr>' +
        '<tr><td>8 AWG</td><td>50 A</td><td>50 A (40A on NM-B 60°C)</td></tr>' +
        '<tr><td>6 AWG</td><td>65 A</td><td>60 A (55A on NM-B 60°C)</td></tr>' +
        '<tr><td>4 AWG</td><td>85 A</td><td>80 / 90 A</td></tr>' +
        '<tr><td>3 AWG</td><td>100 A</td><td>100 A</td></tr>' +
        '<tr><td>2 AWG</td><td>115 A</td><td>100 / 125 A</td></tr>' +
        '<tr><td>1/0 AWG</td><td>150 A</td><td>150 A</td></tr>' +
        '<tr><td>2/0 AWG</td><td>175 A</td><td>200 A dwelling (310.12)</td></tr>' +
        '<tr><td>3/0 AWG</td><td>200 A</td><td>200 A</td></tr>' +
        '<tr><td>4/0 AWG</td><td>230 A</td><td>200 / 225 A</td></tr>' +
        '</tbody></table>' +
        '<div class="ref-note"><strong>NM-B rule (334.80):</strong> Ampacity of Romex (NM-B) is limited to the <strong>60°C</strong> column. Dwelling 200A service uses <strong>2/0 Cu</strong> or <strong>4/0 Al</strong> per Table 310.12.</div>'
    },
    {
      id: 'grounding',
      code: 'NEC 250.66 / .122',
      title: 'GEC & EGC Sizing',
      sub: '#6 rods · #4 Ufer · EGC table',
      kicker: 'NEC 2023 · Grounding & Equipment Grounds',
      html: '' +
        '<ul class="ref-list">' +
        '<li><strong>Ground rods (250.66(A)):</strong> Sole connection to rod/pipe/plate never needs larger than <strong>#6 Cu</strong>. Two rods spaced ≥ 6 ft apart (unless ≤ 25 Ω verified).</li>' +
        '<li><strong>Ufer / Concrete-encased (250.66(B)):</strong> Sole connection to rebar/Ufer never needs larger than <strong>#4 Cu</strong>.</li>' +
        '</ul>' +
        '<table class="ref-table"><thead><tr><th>Breaker / Fuse</th><th>Min Copper EGC (250.122)</th></tr></thead><tbody>' +
        '<tr><td>15 A</td><td>14 AWG Cu</td></tr>' +
        '<tr><td>20 A</td><td>12 AWG Cu</td></tr>' +
        '<tr><td>30 A – 60 A</td><td>10 AWG Cu</td></tr>' +
        '<tr><td>100 A</td><td>8 AWG Cu</td></tr>' +
        '<tr><td>200 A</td><td>6 AWG Cu</td></tr>' +
        '</tbody></table>' +
        '<div class="ref-note"><strong>Florida check:</strong> Protect #6 Cu GEC from physical damage; bond intersystem bonding termination (IBT) at meter/service per 250.94.</div>'
    },
    {
      id: 'gfci-afci',
      code: 'NEC 210.8 / 210.12',
      title: 'GFCI & AFCI Rules',
      sub: '2023 dwelling protection',
      kicker: 'NEC 2023 · 210.8(A) & 210.12(B)',
      html: '' +
        '<ul class="ref-list">' +
        '<li><strong>GFCI Required (210.8(A) Dwelling):</strong> Bathrooms, garages &amp; accessory buildings, outdoors, crawl spaces, unfinished basements, <strong>all kitchen receptacles</strong> (not just counter), within 6 ft of any sink, laundry areas, indoor damp/wet locations.</li>' +
        '<li><strong>2023 Specific Appliances (210.8(D)):</strong> Ranges, ovens, dryers, dishwashers, and microwaves (125–250V, ≤ 50A) require GFCI where specified by 210.8(D).</li>' +
        '<li><strong>AFCI Required (210.12(B) Dwelling):</strong> All 15A &amp; 20A, 120V branch circuits in kitchens, family rooms, dining, living, bedrooms, closets, hallways, laundry, and sunrooms.</li>' +
        '<li><strong>Dual-Function Breakers:</strong> Use Dual-Function AFCI/GFCI breakers for kitchen, laundry, and dishwasher circuits to keep troubleshooting clean.</li>' +
        '</ul>'
    },
    {
      id: 'heights',
      code: 'NEC 210.52 / 210.11',
      title: 'Rough-In Heights & Rooms',
      sub: 'Kitchen, bath, garage & spacing',
      kicker: 'Residential Rough-In Standards',
      html: '' +
        '<table class="ref-table"><thead><tr><th>Item</th><th>Standard Height / Rule</th></tr></thead><tbody>' +
        '<tr><td>General receptacles</td><td>16"–18" AFF to box center</td></tr>' +
        '<tr><td>Wall switches</td><td>48" AFF to box center</td></tr>' +
        '<tr><td>Kitchen counter plugs</td><td>44" AFF (clear backsplash)</td></tr>' +
        '<tr><td>Bath vanity light</td><td>78"–80" AFF (verify mirror)</td></tr>' +
        '<tr><td>Panel top breaker</td><td>≤ 6 ft 7 in. AFF (240.24(A))</td></tr>' +
        '</tbody></table>' +
        '<ul class="ref-list">' +
        '<li><strong>Required 20A Circuits (210.11(C)):</strong> Min (2) 20A kitchen SABC, (1) 20A bath, (1) 20A laundry, (1) 20A garage.</li>' +
        '<li><strong>Wall spacing (210.52(A)):</strong> No point along floor line &gt; 6 ft from a receptacle (12 ft max between plugs).</li>' +
        '<li><strong>Counter spacing (210.52(C)):</strong> No point along countertop &gt; 24" from a receptacle (48" max between plugs).</li>' +
        '</ul>'
    },
    {
      id: 'hvac-clear',
      code: 'NEC 110.26 / 440.14',
      title: 'Panel & HVAC Clearances',
      sub: 'Working space & disconnects',
      kicker: 'NEC 2023 · 110.26 & Article 440',
      html: '' +
        '<ul class="ref-list">' +
        '<li><strong>Panel Working Space (110.26(A)):</strong> <strong>36"</strong> clear depth in front (0–150V to ground), <strong>30"</strong> wide (or width of panel), <strong>6 ft 6 in.</strong> headroom, door opens ≥ 90°.</li>' +
        '<li><strong>Dedicated Space (110.26(E)):</strong> Footprint of panel clear from floor to 6 ft above (or structural ceiling) — no plumbing/ductwork above panel.</li>' +
        '<li><strong>HVAC Disconnect (440.14):</strong> Within sight (visible &amp; ≤ 50 ft) of condenser/air handler, readily accessible, never mounted on removable access panels or blocking nameplate.</li>' +
        '<li><strong>Service Receptacle (210.63):</strong> 125V 15/20A GFCI receptacle within 25 ft on same level as HVAC equipment.</li>' +
        '</ul>'
    },
    {
      id: 'sharma-rules',
      code: 'SHARMA RULES',
      title: 'Sharma House Standards',
      sub: 'Panels, gear & field checklist',
      kicker: 'Sharma Electric & HVAC · Field Standards',
      html: '' +
        '<ul class="ref-list">' +
        '<li><strong>Commercial branch minimum:</strong> <strong>20A / #12 Cu minimum</strong> on all commercial circuits (never #14 on commercial).</li>' +
        '<li><strong>New panels &amp; gear:</strong> <strong>Siemens</strong> on all new electrical gear and panels.</li>' +
        '<li><strong>Existing Square D panels:</strong> Always use matching <strong>Square D</strong> breakers (Homeline in Homeline, QO in QO — never mix brands).</li>' +
        '<li><strong>Trade separation:</strong> Electrical and HVAC scopes stay strictly separate. Zero Fire Alarm work.</li>' +
        '<li><strong>Before leaving every job:</strong> Label every circuit clearly in the panel, torque lugs, sweep work area, and upload jobsite photos in <strong>Roberto&#39;s Day</strong>.</li>' +
        '</ul>'
    }
  ];

  var state = {
    tab: 'home',
    day: FALLBACK_DAY,
    dayLive: false,
    search: ''
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function mapsUrl(addr) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(addr || '');
  }

  function iconSvg(name, size) {
    var sz = size || 22;
    var map = {
      calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      drawings: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
      zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
      book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
      wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
      shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      chevron: '<path d="M9 18l6-6-6-6"/>',
      pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
      external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
      search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'
    };
    return '<svg viewBox="0 0 24 24" width="' + sz + '" height="' + sz + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (map[name] || '') + '</svg>';
  }

  function getOwnStops() {
    var stops = (state.day && state.day.stops) || [];
    var own = stops.filter(function (s) { return !s.who || /roberto/i.test(s.who); });
    return own.length ? own : stops;
  }

  function renderHome() {
    var stops = getOwnStops();
    var first = stops[0] || null;
    var countText = stops.length === 1 ? '1 Stop Today' : (stops.length + ' Stops Today');
    var dayLabel = (state.day && state.day.dayLabel) || 'Today';

    return '' +
      '<section class="hero-card" aria-label="Roberto&#39;s Day">' +
        '<div class="hero-top">' +
          '<span class="hero-kicker">' + esc(dayLabel) + '</span>' +
          '<span class="hero-pill num">' + esc(countText) + '</span>' +
        '</div>' +
        '<h1 class="hero-title">Roberto&#39;s Day</h1>' +
        (first
          ? '<div class="hero-next">' +
              '<div class="hero-next-label">Next Stop</div>' +
              '<div class="hero-next-title">' + esc(first.title) + '</div>' +
              (first.address ? '<div class="hero-next-addr">' + esc(first.address) + '</div>' : '') +
            '</div>'
          : '<div class="hero-next"><div class="hero-next-title">Route, Checklist &amp; Photo Uploads</div></div>') +
        '<div class="hero-actions">' +
          '<a class="btn btn-gold" href="' + URLS.myDay + '" target="_blank" rel="noopener">' +
            iconSvg('calendar', 18) + '<span>Open My Day</span>' +
          '</a>' +
          '<a class="btn btn-glass" href="' + URLS.timeClock + '" target="_blank" rel="noopener">' +
            iconSvg('clock', 18) + '<span>Clock In / Out</span>' +
          '</a>' +
        '</div>' +
      '</section>' +

      '<div class="section-head">' +
        '<h2 class="section-title">Field Apps</h2>' +
        '<span class="section-meta">Zero PIN · Tap to open</span>' +
      '</div>' +

      '<div class="tile-grid">' +
        '<button class="tile" type="button" data-go="drawings">' +
          '<div class="tile-top">' +
            '<span class="tile-icon">' + iconSvg('drawings', 22) + '</span>' +
            '<span class="tile-badge">D10.1 · Plans</span>' +
          '</div>' +
          '<div>' +
            '<div class="tile-name">Drawings &amp; Prints</div>' +
            '<div class="tile-sub">Florence, Eunice, Marion Oaks &amp; active sets</div>' +
          '</div>' +
        '</button>' +

        '<a class="tile" href="' + URLS.necDrill + '" target="_blank" rel="noopener">' +
          '<div class="tile-top">' +
            '<span class="tile-icon gold">' + iconSvg('zap', 22) + '</span>' +
            '<span class="tile-badge">Due Today</span>' +
          '</div>' +
          '<div>' +
            '<div class="tile-name">Daily NEC Drill</div>' +
            '<div class="tile-sub">400 Qs · NEC 2023 + FL FBC</div>' +
          '</div>' +
        '</a>' +

        '<button class="tile" type="button" data-go="learn">' +
          '<div class="tile-top">' +
            '<span class="tile-icon">' + iconSvg('book', 22) + '</span>' +
            '<span class="tile-badge green">Offline Ref</span>' +
          '</div>' +
          '<div>' +
            '<div class="tile-name">Field Education</div>' +
            '<div class="tile-sub">Rough-In Guide + NEC quick cards</div>' +
          '</div>' +
        '</button>' +

        '<a class="tile" href="' + URLS.toolTracker + '" target="_blank" rel="noopener">' +
          '<div class="tile-top">' +
            '<span class="tile-icon">' + iconSvg('wrench', 22) + '</span>' +
            '<span class="tile-badge">Crew</span>' +
          '</div>' +
          '<div>' +
            '<div class="tile-name">Tools &amp; Specs</div>' +
            '<div class="tile-sub">Tool Tracker &amp; panel standards</div>' +
          '</div>' +
        '</a>' +
      '</div>' +

      '<div class="section-head">' +
        '<h2 class="section-title">Quick Field Standards</h2>' +
        '<span class="section-meta">Tap any card</span>' +
      '</div>' +

      '<div class="card-stack">' +
        '<button class="link-row" type="button" data-ref="sharma-rules">' +
          '<span class="link-row-left">' +
            '<span class="row-icon gold">' + iconSvg('shield', 20) + '</span>' +
            '<span><span class="row-title">Sharma House Rules &amp; Panel Standards</span><br><span class="row-sub">20A commercial min · Siemens new gear · Square D match</span></span>' +
          '</span>' +
          '<span class="chevron">' + iconSvg('chevron', 18) + '</span>' +
        '</button>' +
        '<a class="link-row" href="' + URLS.codeOfConduct + '" target="_blank" rel="noopener">' +
          '<span class="link-row-left">' +
            '<span class="row-icon">' + iconSvg('book', 20) + '</span>' +
            '<span><span class="row-title">Crew Code of Conduct (EN / ES)</span><br><span class="row-sub">Jobsite expectations &amp; crew standards</span></span>' +
          '</span>' +
          '<span class="chevron">' + iconSvg('external', 18) + '</span>' +
        '</a>' +
      '</div>';
  }

  function renderDay() {
    var stops = getOwnStops();
    var dayLabel = (state.day && state.day.dayLabel) || 'Today';

    var html = '' +
      '<div class="page-intro">' +
        '<h1 class="page-h1">My Day</h1>' +
        '<p class="page-p num">' + esc(dayLabel) + ' · ' + stops.length + ' stops scheduled</p>' +
      '</div>' +
      '<div class="hero-actions" style="margin-bottom:16px">' +
        '<a class="btn btn-navy" href="' + URLS.myDay + '" target="_blank" rel="noopener">' +
          iconSvg('calendar', 18) + '<span>Full Day App</span>' +
        '</a>' +
        '<a class="btn btn-outline" href="' + URLS.timeClock + '" target="_blank" rel="noopener">' +
          iconSvg('clock', 18) + '<span>Time Clock</span>' +
        '</a>' +
      '</div>' +
      '<div class="card-stack">';

    if (!stops.length) {
      html += '<div class="card"><div class="row-title">No stops loaded yet</div><div class="row-sub">Tap Full Day App above to view your live route.</div></div>';
    } else {
      stops.forEach(function (s, idx) {
        html += '' +
          '<article class="stop-card">' +
            '<div class="stop-head">' +
              '<span class="stop-num">' + (idx + 1) + '</span>' +
              '<div>' +
                '<div class="stop-title">' + esc(s.title) + '</div>' +
                (s.address ? '<div class="stop-addr">' + esc(s.address) + '</div>' : '') +
                (s.purpose ? '<div class="stop-purpose">' + esc(s.purpose) + '</div>' : '') +
              '</div>' +
            '</div>' +
            '<div class="stop-actions">' +
              (s.address
                ? '<a class="chip-btn" href="' + mapsUrl(s.address) + '" target="_blank" rel="noopener">' + iconSvg('pin', 14) + '<span>Directions</span></a>'
                : '') +
              '<a class="chip-btn gold" href="' + URLS.myDay + '" target="_blank" rel="noopener">' + iconSvg('external', 14) + '<span>Photos &amp; Notes</span></a>' +
            '</div>' +
          '</article>';
      });
    }

    html += '</div>';
    return html;
  }

  function renderDrawings() {
    var q = (state.search || '').trim().toLowerCase();
    var html = '' +
      '<div class="page-intro">' +
        '<h1 class="page-h1">Drawings &amp; Prints</h1>' +
        '<p class="page-p">Active electrical plan sets grouped by job (no pricing or bid sheets).</p>' +
      '</div>' +
      '<div class="search-box">' +
        iconSvg('search', 18) +
        '<input class="search-input" id="drawingSearch" type="search" placeholder="Search job, address, Florence, Eunice..." value="' + esc(state.search) + '" aria-label="Search drawings">' +
      '</div>';

    var totalShown = 0;
    DRAWING_GROUPS.forEach(function (grp) {
      var matched = grp.jobs.filter(function (j) {
        if (!q) return true;
        return (j.name + ' ' + j.builder + ' ' + j.address + ' ' + j.rev).toLowerCase().indexOf(q) !== -1;
      });
      if (!matched.length) return;
      totalShown += matched.length;
      html += '<div class="section-head"><h2 class="section-title">' + esc(grp.group) + '</h2></div><div class="card-stack">';
      matched.forEach(function (j) {
        html += '' +
          '<article class="job-card">' +
            '<div class="job-card-head">' +
              '<div>' +
                '<div class="job-name">' + esc(j.name) + '</div>' +
                '<div class="job-meta">' + esc(j.builder) + (j.address ? ' · ' + esc(j.address) : '') + '</div>' +
              '</div>' +
              '<span class="rev-pill num">' + esc(j.rev) + '</span>' +
            '</div>' +
            '<div class="job-links">' +
              j.links.map(function (l) {
                return '<a class="chip-btn' + (l.kind === 'gold' ? ' gold' : '') + '" href="' + l.url + '" target="_blank" rel="noopener">' +
                  iconSvg('drawings', 14) + '<span>' + esc(l.label) + '</span></a>';
              }).join('') +
            '</div>' +
          '</article>';
      });
      html += '</div>';
    });

    if (!totalShown) {
      html += '<div class="card"><div class="row-title">No matching jobs</div><div class="row-sub">Try clearing your search or open the full library below.</div></div>';
    }

    html += '' +
      '<div class="section-head"><h2 class="section-title">Full Plan Archive</h2></div>' +
      '<a class="link-row" href="' + URLS.drawings + '" target="_blank" rel="noopener">' +
        '<span class="link-row-left">' +
          '<span class="row-icon">' + iconSvg('drawings', 20) + '</span>' +
          '<span><span class="row-title">Open All 53 Jobs in Drawings App</span><br><span class="row-sub">Complete Sharma Electric &amp; HVAC drawing library</span></span>' +
        '</span>' +
        '<span class="chevron">' + iconSvg('external', 18) + '</span>' +
      '</a>';

    return html;
  }

  function renderLearn() {
    return '' +
      '<div class="page-intro">' +
        '<h1 class="page-h1">NEC &amp; Field Education</h1>' +
        '<p class="page-p">Daily drills, rough-in training, and offline NEC 2023 quick-reference cards.</p>' +
      '</div>' +

      '<div class="section-head"><h2 class="section-title">Training &amp; Drills</h2></div>' +
      '<div class="card-stack">' +
        '<a class="link-row" href="' + URLS.necDrill + '" target="_blank" rel="noopener">' +
          '<span class="link-row-left">' +
            '<span class="row-icon gold">' + iconSvg('zap', 20) + '</span>' +
            '<span><span class="row-title">Daily NEC Drill (400 Questions)</span><br><span class="row-sub">NEC 2023 + FL FBC · 4-step worked solutions</span></span>' +
          '</span>' +
          '<span class="tile-badge">Due Today</span>' +
        '</a>' +
        '<a class="link-row" href="' + URLS.roughInGuide + '" target="_blank" rel="noopener">' +
          '<span class="link-row-left">' +
            '<span class="row-icon">' + iconSvg('book', 20) + '</span>' +
            '<span><span class="row-title">Rough-In Guide &amp; Course</span><br><span class="row-sub">Step-by-step residential rough-in training</span></span>' +
          '</span>' +
          '<span class="chevron">' + iconSvg('external', 18) + '</span>' +
        '</a>' +
        '<a class="link-row" href="' + URLS.necFieldBook + '" target="_blank" rel="noopener">' +
          '<span class="link-row-left">' +
            '<span class="row-icon">' + iconSvg('book', 20) + '</span>' +
            '<span><span class="row-title">NEC Code Field Book</span><br><span class="row-sub">Searchable code lookup &amp; field calculators</span></span>' +
          '</span>' +
          '<span class="chevron">' + iconSvg('external', 18) + '</span>' +
        '</a>' +
        '<a class="link-row" href="' + URLS.toolTracker + '" target="_blank" rel="noopener">' +
          '<span class="link-row-left">' +
            '<span class="row-icon">' + iconSvg('wrench', 20) + '</span>' +
            '<span><span class="row-title">Tool Tracker</span><br><span class="row-sub">Crew tool check-out and check-in</span></span>' +
          '</span>' +
          '<span class="chevron">' + iconSvg('external', 18) + '</span>' +
        '</a>' +
      '</div>' +

      '<div class="section-head">' +
        '<h2 class="section-title">NEC 2023 Quick Reference</h2>' +
        '<span class="section-meta">Works offline</span>' +
      '</div>' +

      '<div class="ref-grid">' +
        NEC_REFS.map(function (r) {
          return '' +
            '<button class="ref-card" type="button" data-ref="' + esc(r.id) + '">' +
              '<span class="ref-code">' + esc(r.code) + '</span>' +
              '<div>' +
                '<div class="ref-title">' + esc(r.title) + '</div>' +
                '<div class="ref-sub">' + esc(r.sub) + '</div>' +
              '</div>' +
            '</button>';
        }).join('') +
      '</div>';
  }

  function render() {
    var main = document.getElementById('main');
    var pageSub = document.getElementById('pageSub');
    if (state.tab === 'home') {
      main.innerHTML = renderHome();
      pageSub.textContent = 'Field Hub · Electrical';
    } else if (state.tab === 'day') {
      main.innerHTML = renderDay();
      pageSub.textContent = 'Today&#39;s Route & Stops';
    } else if (state.tab === 'drawings') {
      main.innerHTML = renderDrawings();
      pageSub.textContent = 'Active Electrical Plans';
      var input = document.getElementById('drawingSearch');
      if (input) {
        input.addEventListener('input', function () {
          state.search = input.value;
          var pos = input.selectionStart || state.search.length;
          render();
          var next = document.getElementById('drawingSearch');
          if (next) {
            next.focus();
            next.setSelectionRange(pos, pos);
          }
        });
      }
    } else {
      main.innerHTML = renderLearn();
      pageSub.textContent = 'NEC 2023 · Field Reference';
    }

    document.querySelectorAll('.tab-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-tab') === state.tab;
      btn.classList.toggle('active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
  }

  function openSheet(refId) {
    var item = NEC_REFS.find(function (r) { return r.id === refId; });
    if (!item) return;
    document.getElementById('sheetKicker').textContent = item.kicker;
    document.getElementById('sheetTitle').textContent = item.title;
    document.getElementById('sheetBody').innerHTML = item.html;
    document.getElementById('sheetBackdrop').hidden = false;
    document.getElementById('sheet').hidden = false;
  }

  function closeSheet() {
    document.getElementById('sheetBackdrop').hidden = true;
    document.getElementById('sheet').hidden = true;
  }

  function toggleTheme() {
    var root = document.documentElement;
    var isDark = root.getAttribute('data-theme') === 'dark';
    if (isDark) {
      root.removeAttribute('data-theme');
      try { localStorage.setItem(THEME_KEY, 'light'); } catch (e) {}
    } else {
      root.setAttribute('data-theme', 'dark');
      try { localStorage.setItem(THEME_KEY, 'dark'); } catch (e) {}
    }
  }

  function loadLiveDay() {
    var urls = [
      '../sharma-roberto-day/day.json?t=' + Date.now(),
      'https://sharmaelechvac.github.io/sharma-roberto-day/day.json?t=' + Date.now()
    ];
    function tryNext(i) {
      if (i >= urls.length) return;
      fetch(urls[i], { cache: 'no-store' })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function (json) {
          var d = (json && json.live && json.live.data) || json.data || json;
          if (d && Array.isArray(d.stops) && d.stops.length) {
            state.day = d;
            state.dayLive = true;
            if (state.tab === 'home' || state.tab === 'day') render();
          }
        })
        .catch(function () { tryNext(i + 1); });
    }
    tryNext(0);
  }

  document.addEventListener('click', function (e) {
    var tabBtn = e.target.closest('[data-tab]');
    if (tabBtn) {
      state.tab = tabBtn.getAttribute('data-tab');
      render();
      window.scrollTo(0, 0);
      return;
    }
    var goBtn = e.target.closest('[data-go]');
    if (goBtn) {
      state.tab = goBtn.getAttribute('data-go');
      render();
      window.scrollTo(0, 0);
      return;
    }
    var refBtn = e.target.closest('[data-ref]');
    if (refBtn) {
      openSheet(refBtn.getAttribute('data-ref'));
      return;
    }
  });

  document.getElementById('themeBtn').addEventListener('click', toggleTheme);
  document.getElementById('sheetClose').addEventListener('click', closeSheet);
  document.getElementById('sheetBackdrop').addEventListener('click', closeSheet);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSheet();
  });

  render();
  loadLiveDay();
})();
