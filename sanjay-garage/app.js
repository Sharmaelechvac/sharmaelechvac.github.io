(function () {
  "use strict";

  const API_BASE = "https://sanjay-garage-api.sharma-crew.workers.dev";
  const LOGOS_BASE = API_BASE + "/logos";

  const state = {
    vehicles: [],
    activeId: localStorage.getItem("sg_active_vehicle") || "bmw-x5-2023",
    tab: "garage",
    recalls: {},
    theme: localStorage.getItem("sg_theme") || "light"
  };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmtNum(n) {
    if (n == null || isNaN(n)) return "—";
    return Number(n).toLocaleString("en-US");
  }

  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.remove("show"), 2300);
  }

  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("sg_theme", state.theme);
    const btn = document.getElementById("themeBtn");
    if (btn) btn.textContent = state.theme === "dark" ? "Light" : "Dark";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.theme === "dark" ? "#000000" : "#FFFFFF");
  }

  function logoFor(v) {
    const m = ((v.make || "") + " " + (v.model || "") + " " + (v.id || "")).toLowerCase();
    if (m.includes("bmw")) return LOGOS_BASE + "/bmw.svg";
    if (m.includes("tesla")) return LOGOS_BASE + "/tesla-t.svg";
    if (m.includes("ford") || m.includes("f-150")) return LOGOS_BASE + "/ford.svg";
    if (m.includes("land rover") || m.includes("range rover")) return LOGOS_BASE + "/landrover.svg";
    return LOGOS_BASE + "/sharma-crest.svg";
  }

  function shortTitle(v) {
    if (v.id === "bmw-x5-2023") return "X5 xDrive45e";
    if (v.id === "bmw-330i-2025") return "330i xDrive";
    if (v.id === "tesla-model3-2023") return "Model 3";
    if (v.id === "ford-f150-2015") return "F-150 Platinum";
    if (v.id === "range-rover") return "Range Rover Sport";
    return [v.make, v.model].filter(Boolean).join(" ") || v.name || "Vehicle";
  }

  function carImageFor(v) {
    const cutouts = {
      "bmw-x5-2023": "/cars/bmw-x5.png",
      "bmw-330i-2025": "/cars/bmw-330i.png",
      "tesla-model3-2023": "/cars/tesla-model3.png",
      "ford-f150-2015": "/cars/ford-f150.png",
      "range-rover": "/cars/rr-sport.png"
    };
    if (cutouts[v.id]) return { src: API_BASE + cutouts[v.id] + "?v=6.2.0", cutout: true };
    const key = v.image_key || "";
    if (key.startsWith("http")) return { src: key, cutout: false };
    if (key) return { src: API_BASE + "/assets/" + encodeURIComponent(key), cutout: false };
    return { src: API_BASE + "/cars/bmw-x5.png", cutout: true };
  }

  function buyUrl(q) {
    return "https://www.amazon.com/s?k=" + encodeURIComponent(String(q || "").trim());
  }

  function partOf(sp) {
    if (sp.part_number) return sp.part_number;
    const m = String(sp.value || "").match(/\b(ZF\s+[A-Z0-9.\-]+|24\s*11\s*8\s*632\s*189|Mann\s+[A-Z0-9 ]+|Motorcraft\s+[A-Z0-9\-]+|LR[0-9]{6}|BMW\s+DTF-1|MERCON\s+LV|Liqui\s+Moly[^·(]+)\b/i);
    return m ? m[0].trim() : "";
  }

  function criticalWarning(v) {
    const id = v.id || "";
    if (id === "bmw-x5-2023") return "HYBRID 1 ONLY — Use ZF LifeguardFluid Hybrid 1 (AA02.836.455). Never use ZF Lifeguard 8 in this hybrid gearbox.";
    if (id === "range-rover") return "LOW-SAPS DIESEL OIL ONLY — STJLR.03.5005 / ACEA C1 5W-30 required to protect the DPF. Keep ISO 22241 DEF topped up.";
    if (id === "bmw-330i-2025") return "ACTIVE MY BMW NOTICE — Tire change recognized. Check tire pressure and reset TPMS in iDrive after service.";
    return "";
  }

  function criticalTile(v) {
    if (v.id === "bmw-x5-2023") return { title: "Specs", sub: "Hybrid 1 Only" };
    if (v.id === "range-rover") return { title: "Specs", sub: "Td6 Diesel" };
    if (v.id === "bmw-330i-2025") return { title: "Specs", sub: "B48 Turbo" };
    if (v.id === "ford-f150-2015") return { title: "Specs", sub: "3.5L EcoBoost" };
    if (v.id === "tesla-model3-2023") return { title: "Specs", sub: "EV Cabin" };
    return { title: "Specs", sub: "OEM fluids" };
  }

  function nextReminderFor(v) {
    const list = (v.reminders || []).slice();
    if (!list.length) return null;
    const odo = Number(v.odometer || 0);
    list.sort((a, b) => {
      const da = (a.due_miles ?? a.next_due_miles) != null && odo ? Number(a.due_miles ?? a.next_due_miles) - odo : 999999;
      const db = (b.due_miles ?? b.next_due_miles) != null && odo ? Number(b.due_miles ?? b.next_due_miles) - odo : 999999;
      return da - db;
    });
    return list[0];
  }

  function activeVehicle() {
    return state.vehicles.find((v) => v.id === state.activeId) || state.vehicles[0] || null;
  }

  async function api(path, opts) {
    const res = await fetch(API_BASE + path, opts);
    if (!res.ok) throw new Error("Request failed (" + res.status + ")");
    return res.json();
  }

  async function loadVehicles() {
    const data = await api("/api/garage");
    state.vehicles = data.vehicles || [];
    if (!state.vehicles.some((v) => v.id === state.activeId) && state.vehicles[0]) {
      state.activeId = state.vehicles[0].id;
    }
    renderAll();
    const v = activeVehicle();
    if (v && v.vin) fetchRecalls(v);
  }

  async function fetchRecalls(v) {
    if (!v || !v.vin || state.recalls[v.id]) return;
    try {
      const r = await api("/api/recalls?vin=" + encodeURIComponent(v.vin));
      state.recalls[v.id] = r;
      if (activeVehicle() && activeVehicle().id === v.id) renderAll();
    } catch (_) {}
  }

  function setTab(tab) {
    state.tab = tab;
    document.querySelectorAll(".view").forEach((el) => el.classList.remove("active"));
    const map = { garage: "garageView", vault: "vaultView", mechanic: "mechanicView", history: "historyView" };
    const target = document.getElementById(map[tab] || "garageView");
    if (target) target.classList.add("active");
    document.querySelectorAll(".btab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    window.scrollTo(0, 0);
  }

  function renderAll() {
    const v = activeVehicle();
    if (!v) return;
    renderHeroAndHome(v);
    renderVault(v);
    renderMechanic(v);
    renderHistory(v);
    renderPicker();
  }

  function renderHeroAndHome(v) {
    const x = v.vault || {};
    const rec = state.recalls[v.id];
    const recCount = rec ? (rec.count || 0) : (v.id === "bmw-x5-2023" ? 4 : v.id === "bmw-330i-2025" ? 1 : 0);
    const odo = v.odometer ? fmtNum(v.odometer) + " mi" : "Mileage not set";

    document.getElementById("topCarName").textContent = shortTitle(v);
    document.getElementById("heroUpdated").textContent = odo + " · Synced Jan 1, 2027";

    const badge = document.getElementById("recallBadge");
    if (recCount > 0) {
      badge.textContent = String(recCount);
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }

    const nextR = nextReminderFor(v);
    const remain = nextR && (nextR.due_miles ?? nextR.next_due_miles) != null && v.odometer ? Number(nextR.due_miles ?? nextR.next_due_miles) - Number(v.odometer) : null;
    const overdue = remain != null && remain < 0;
    document.getElementById("heroBgWord").innerHTML = overdue ? "DUE<br>NOW" : "ALL<br>GOOD";

    const imgInfo = carImageFor(v);
    const imgEl = document.getElementById("heroCarImg");
    imgEl.src = imgInfo.src;
    imgEl.alt = ((v.year ? v.year + ' ' : '') + [v.make, v.model].filter(Boolean).join(' ')).trim() || shortTitle(v);
    imgEl.classList.toggle("studio-photo", !imgInfo.cutout);

    const crit = criticalTile(v);
    const tirePsi = x.tire_psi_front != null ? x.tire_psi_front + "F / " + (x.tire_psi_rear || x.tire_psi_front) + "R" : "Set PSI";
    const segs = remain == null ? 3 : remain <= 0 ? 4 : remain < 1500 ? 3 : remain < 4000 ? 3 : 2;
    const segHtml = [0, 1, 2, 3].map((i) => '<i class="' + (i < segs ? "on" : "") + '"></i>').join("");

    const insurer = x.insurance_carrier ? String(x.insurance_carrier).replace(/\s*insurance/i, "").trim() : "";
    const vaultBits = [
      recCount ? recCount + " Recall" + (recCount === 1 ? "" : "s") : "0 Recalls",
      insurer ? insurer + (String(x.insurance_carrier).includes("FL") ? "" : " FL") : null
    ].filter(Boolean).join(" · ");

    document.getElementById("homeTiles").innerHTML =
      '<div class="tile-row">' +
        '<button class="tile" type="button" data-go="history">' +
          '<div><div class="tile-title">Service</div><div class="tile-sub">' + (overdue ? "Service overdue" : "All good") + '</div></div>' +
          '<div class="tile-bottom">' +
            '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>' +
          '</div>' +
        '</button>' +
        '<button class="tile" type="button" data-action="log">' +
          '<div><div class="tile-title">' + esc(nextR && /oil/i.test(nextR.title || "") ? "Next Oil" : (nextR ? nextR.title : "Next Oil")) + '</div><div class="tile-sub">' + esc(nextR && (nextR.due_miles ?? nextR.next_due_miles) ? "Due " + fmtNum(nextR.due_miles ?? nextR.next_due_miles) + " mi" : (nextR && (nextR.due_date || nextR.next_due_date) ? "Due " + (nextR.due_date || nextR.next_due_date) : "Tap to log")) + '</div></div>' +
          '<div class="tile-bottom"><div>' +
            '<div class="tile-big-num">' + (remain != null ? fmtNum(Math.abs(remain)) + '<span>mi</span>' : '—') + '</div>' +
            '<div class="seg-bar">' + segHtml + '</div>' +
          '</div></div>' +
        '</button>' +
      '</div>' +

      '<div class="action-strip">' +
        '<button class="act-btn primary" type="button" data-action="log" aria-label="Log Service" title="Log Service">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>' +
          '' +
        '</button>' +
        '<button class="act-btn" type="button" data-action="miles" aria-label="Odometer" title="Odometer">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 12l3-2"/></svg>' +
          '' +
        '</button>' +
        '<button class="act-btn" type="button" data-go="mechanic" aria-label="Hand to Mechanic" title="Hand to Mechanic">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>' +
          '' +
        '</button>' +
        '<button class="act-btn" type="button" data-action="receipt" aria-label="Upload Receipt" title="Upload Receipt">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>' +
          '' +
        '</button>' +
      '</div>' +

      '<div class="tile-row">' +
        '<button class="tile" type="button" data-go="mechanic">' +
          '<div><div class="tile-title">' + esc(crit.title) + '</div><div class="tile-sub">' + esc(crit.sub) + '</div></div>' +
          '<div class="tile-bottom">' +
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>' +
          '</div>' +
        '</button>' +
        '<button class="tile" type="button" data-go="vault">' +
          '<div><div class="tile-title">Tires</div><div class="tile-sub">' + esc(tirePsi) + ' PSI</div></div>' +
          '<div class="tile-bottom">' +
            '<span class="tile-meta">' + esc(x.lug_torque || "") + '</span>' +
          '</div>' +
        '</button>' +
      '</div>' +

      '<button class="wide-tile" type="button" data-go="vault">' +
        '<div><div class="tile-title">Ownership Vault</div><div class="tile-sub">' + esc(vaultBits || "VIN, Insurance, Dealer & Recalls") + '</div></div>' +
        '<span class="wide-chev">&#8250;</span>' +
      '</button>';
  }

  function ccHeader(title, v) {
    return '<div class="cc-top">' +
      '<div><div class="cc-h1">' + esc(title) + '</div><div class="cc-sub">' + esc(((v.year ? v.year + ' ' : '') + [v.make, v.model].filter(Boolean).join(' ')).trim() || shortTitle(v)) + (v.odometer ? " · " + fmtNum(v.odometer) + " mi" : "") + '</div></div>' +
      '<button class="cc-switch-btn" type="button" data-open-picker="1"><img src="' + esc(logoFor(v)) + '" alt="" /><span>' + esc(shortTitle(v)) + '</span></button>' +
    '</div>';
  }

  function renderVault(v) {
    const x = v.vault || {};
    const rec = state.recalls[v.id];
    const recCount = rec ? (rec.count || 0) : 0;
    const docs = v.docs || [];

    const docHtml = docs.length
      ? '<div class="doc-grid">' + docs.map((d) =>
          '<div class="doc-card">' +
            '<a href="' + esc(API_BASE + "/api/docs/" + d.id) + '" target="_blank" rel="noopener"><img src="' + esc(API_BASE + "/api/docs/" + d.id) + '" alt="' + esc(d.title || "Receipt") + '" /></a>' +
            '<div class="doc-meta"><span>' + esc(d.title || "Receipt") + '</span><button class="cc-link" type="button" data-del-doc="' + esc(d.id) + '">Remove</button></div>' +
          '</div>'
        ).join("") + '</div>'
      : '<div class="cc-row"><div class="cc-row-l"><div class="cc-v" style="color:var(--muted)">No receipts or cards uploaded yet</div></div><button class="cc-link" type="button" data-action="receipt">Upload</button></div>';

    document.getElementById("vaultView").innerHTML =
      ccHeader("Ownership Vault", v) +
      '<div class="cc-sec">Vehicle Information</div>' +
      '<div class="cc-row"><div class="cc-row-l"><div class="cc-k">VIN</div><div class="cc-v">' + esc(v.vin || "Not set") + '</div></div>' +
        (v.vin ? '<button class="cc-link" type="button" data-copy="' + esc(v.vin) + '">Copy</button>' : '<button class="cc-link" type="button" data-action="edit-vault">Add</button>') + '</div>' +
      '<div class="cc-row"><div class="cc-row-l"><div class="cc-k">License Plate</div><div class="cc-v">' + esc(x.license_plate || "Not set") + '</div></div><button class="cc-link" type="button" data-action="edit-vault">Edit</button></div>' +
      '<div class="cc-row"><div class="cc-row-l"><div class="cc-k">NHTSA Recalls</div><div class="cc-v">' + (rec ? (recCount + " Open Recall" + (recCount === 1 ? "" : "s")) : (v.vin ? "Checking federal database…" : "Add VIN to check")) + '</div></div>' +
        (rec && recCount > 0 ? '<button class="cc-link" type="button" data-action="recalls">View &#8250;</button>' : '') + '</div>' +

      '<div class="cc-sec">Insurance &amp; Registration</div>' +
      '<div class="cc-row"><div class="cc-row-l"><div class="cc-k">Policy</div><div class="cc-v">' + esc([x.insurance_carrier, x.insurance_policy].filter(Boolean).join(" · ") || "Not set") + '</div></div><button class="cc-link" type="button" data-action="edit-vault">Edit</button></div>' +
      '<div class="cc-row"><div class="cc-row-l"><div class="cc-k">Coverage / Renewal</div><div class="cc-v">' + esc([x.insurance_notes, x.insurance_renewal].filter(Boolean).join(" · ") || "—") + '</div></div></div>' +
      '<div class="cc-row"><div class="cc-row-l"><div class="cc-k">Lienholder</div><div class="cc-v">' + esc(x.lienholder || "Owned / None listed") + '</div></div></div>' +

      '<div class="cc-sec">Preferred Dealer &amp; Tires</div>' +
      '<div class="cc-row"><div class="cc-row-l"><div class="cc-k">Dealer / Shop</div><div class="cc-v">' + esc([x.dealer_name, x.dealer_address].filter(Boolean).join(" · ") || "Not set") + '</div></div><button class="cc-link" type="button" data-action="edit-vault">Edit</button></div>' +
      '<div class="cc-row"><div class="cc-row-l"><div class="cc-k">Tires &amp; Torque</div><div class="cc-v">' + esc([x.tire_size, x.tire_psi_front != null ? x.tire_psi_front + "F / " + (x.tire_psi_rear || x.tire_psi_front) + "R PSI" : null, x.lug_torque].filter(Boolean).join(" · ") || "Not set") + '</div></div></div>' +

      '<div class="cc-sec">Receipts &amp; Documents</div>' +
      docHtml +
      '<div class="cc-action-row">' +
        '<button class="cc-btn primary" type="button" data-action="edit-vault">Edit Vault</button>' +
        '<button class="cc-btn" type="button" data-action="receipt">Upload Receipt</button>' +
      '</div>';
  }

  function renderMechanic(v) {
    const x = v.vault || {};
    const warn = criticalWarning(v);
    const rows = (v.specs || []).map((sp) => {
      const part = partOf(sp);
      const q = [part || sp.value, v.make, v.model].filter(Boolean).join(" ");
      return '<div class="cc-row">' +
        '<div class="cc-row-l"><div class="cc-k">' + esc(sp.label) + '</div><div class="cc-v">' + esc(sp.value) + '</div></div>' +
        '<div class="cc-r">' +
          (part ? '<button class="cc-code" type="button" data-copy="' + esc(part) + '">' + esc(part) + '</button>' : '') +
          '<a class="cc-link" href="' + esc(buyUrl(q)) + '" target="_blank" rel="noopener">Amazon &#8599;</a>' +
        '</div>' +
      '</div>';
    }).join("");

    const tireRow = x.tire_psi_front != null
      ? '<div class="cc-row"><div class="cc-row-l"><div class="cc-k">Tires &amp; Alignment</div><div class="cc-v">' + esc([x.tire_size, x.tire_psi_front + "F / " + (x.tire_psi_rear || x.tire_psi_front) + "R PSI"].filter(Boolean).join(" · ")) + '</div></div>' +
        '<div class="cc-r">' + (x.lug_torque ? '<span class="cc-val">' + esc(x.lug_torque) + '</span>' : '') + '</div></div>'
      : "";

    document.getElementById("mechanicView").innerHTML =
      ccHeader("Hand to Mechanic", v) +
      (warn ? '<div class="cc-warn">' + esc(warn) + '</div>' : '') +
      '<div class="cc-sec">Verified Fluids &amp; OEM Parts</div>' +
      rows + tireRow +
      '<div class="cc-action-row">' +
        '<button class="cc-btn primary" type="button" data-action="copy-sheet">Copy Shop Sheet</button>' +
        '<button class="cc-btn" type="button" data-action="log">Log Service</button>' +
      '</div>';
  }

  function renderHistory(v) {
    const logs = (v.services || v.service_logs || []).slice().sort((a, b) => String(b.service_date || "").localeCompare(String(a.service_date || "")));
    const rems = v.reminders || [];

    const remHtml = rems.length
      ? rems.map((r) => {
          const rem = (r.due_miles ?? r.next_due_miles) != null && v.odometer ? Number(r.due_miles ?? r.next_due_miles) - Number(v.odometer) : null;
          return '<div class="cc-row"><div class="cc-row-l"><div class="cc-k">' + esc((r.due_miles ?? r.next_due_miles) ? "Due " + fmtNum(r.due_miles ?? r.next_due_miles) + " mi" : (r.due_date || r.next_due_date || "Upcoming")) + '</div><div class="cc-v">' + esc(r.title) + '</div></div>' +
            '<div class="cc-r"><span class="cc-val">' + (rem != null ? (rem < 0 ? fmtNum(Math.abs(rem)) + " overdue" : fmtNum(rem) + " mi left") : "") + '</span></div></div>';
        }).join("")
      : '<div class="cc-row"><div class="cc-row-l"><div class="cc-v" style="color:var(--muted)">No upcoming reminders</div></div></div>';

    const logHtml = logs.length
      ? logs.map((lg) =>
          '<div class="cc-row"><div class="cc-row-l"><div class="cc-k">' + esc([lg.service_date, lg.shop].filter(Boolean).join(" · ")) + '</div><div class="cc-v">' + esc(lg.title) + '</div>' +
          (lg.notes ? '<div class="tile-sub">' + esc(lg.notes) + '</div>' : '') + '</div>' +
          '<div class="cc-r">' +
            (lg.cost != null && lg.cost > 0 ? '<span class="cc-val">$' + fmtNum(lg.cost) + '</span>' : '') +
            (lg.odometer ? '<span class="tile-meta">' + fmtNum(lg.odometer) + ' mi</span>' : '') +
          '</div></div>'
        ).join("")
      : '<div class="cc-row"><div class="cc-row-l"><div class="cc-v" style="color:var(--muted)">No service logged yet</div></div></div>';

    document.getElementById("historyView").innerHTML =
      ccHeader("Maintenance Log", v) +
      '<div class="cc-sec">Upcoming Schedule</div>' + remHtml +
      '<div class="cc-sec">Completed Service</div>' + logHtml +
      '<div class="cc-action-row">' +
        '<button class="cc-btn primary" type="button" data-action="log">+ Log Service</button>' +
        '<button class="cc-btn" type="button" data-action="dossier">Export Resale Dossier</button>' +
      '</div>';
  }

  function renderPicker() {
    document.getElementById("pickerCount").textContent = state.vehicles.length + " Vehicles";
    document.getElementById("pickerList").innerHTML = state.vehicles.map((v) => {
      const active = v.id === state.activeId;
      const sub = [v.odometer ? fmtNum(v.odometer) + " mi" : null, v.trim || v.engine || null].filter(Boolean).join(" · ");
      return '<button class="car-opt" type="button" data-pick="' + esc(v.id) + '">' +
        '<div class="car-opt-l"><img class="car-opt-logo" src="' + esc(logoFor(v)) + '" alt="" />' +
        '<div><div class="car-opt-name">' + esc(((v.year ? v.year + ' ' : '') + [v.make, v.model].filter(Boolean).join(' ')).trim() || shortTitle(v)) + '</div><div class="car-opt-sub">' + esc(sub || "Tap to open") + '</div></div></div>' +
        '<span class="car-opt-check">' + (active ? "&#10003;" : "&#8250;") + '</span>' +
      '</button>';
    }).join("");
  }

  function openPicker() {
    document.getElementById("pickerBackdrop").hidden = false;
  }
  function closePicker() {
    document.getElementById("pickerBackdrop").hidden = true;
  }
  function openModal(title, html) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = html;
    document.getElementById("modalBackdrop").hidden = false;
  }
  function closeModal() {
    document.getElementById("modalBackdrop").hidden = true;
  }

  function openMilesModal(v) {
    openModal("Update Mileage",
      '<form id="milesForm" class="form-stack">' +
        '<div class="field"><label>Current Odometer (mi)</label><input name="odometer" type="number" required value="' + esc(v.odometer || "") + '" /></div>' +
        '<button class="cc-btn primary" type="submit">Save Mileage</button>' +
      '</form>'
    );
    document.getElementById("milesForm").onsubmit = async (e) => {
      e.preventDefault();
      const odo = Number(new FormData(e.target).get("odometer"));
      await api("/api/vehicles/" + encodeURIComponent(v.id), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ odometer: odo })
      });
      closeModal();
      toast("Mileage updated");
      await loadVehicles();
    };
  }

  function openLogModal(v) {
    const today = new Date().toISOString().slice(0, 10);
    openModal("Log Service",
      '<form id="logForm" class="form-stack">' +
        '<div class="field"><label>Service Performed</label><input name="title" required placeholder="Oil & Filter Change" /></div>' +
        '<div class="field-grid">' +
          '<div class="field"><label>Date</label><input name="service_date" type="date" value="' + today + '" /></div>' +
          '<div class="field"><label>Mileage</label><input name="odometer" type="number" value="' + esc(v.odometer || "") + '" /></div>' +
        '</div>' +
        '<div class="field-grid">' +
          '<div class="field"><label>Shop / Dealer</label><input name="shop" placeholder="Fields BMW Winter Park" /></div>' +
          '<div class="field"><label>Cost ($)</label><input name="cost" type="number" step="0.01" placeholder="0" /></div>' +
        '</div>' +
        '<div class="field"><label>Notes</label><textarea name="notes" rows="2" placeholder="Fluids, parts, advisor notes"></textarea></div>' +
        '<button class="cc-btn primary" type="submit">Save Service</button>' +
      '</form>'
    );
    document.getElementById("logForm").onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      await api("/api/vehicles/" + encodeURIComponent(v.id) + "/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: fd.get("title"),
          service_date: fd.get("service_date"),
          odometer: fd.get("odometer") ? Number(fd.get("odometer")) : null,
          shop: fd.get("shop"),
          cost: fd.get("cost") ? Number(fd.get("cost")) : null,
          notes: fd.get("notes")
        })
      });
      closeModal();
      toast("Service logged");
      await loadVehicles();
    };
  }

  function openVaultModal(v) {
    const x = v.vault || {};
    openModal("Edit Ownership Vault",
      '<form id="vaultForm" class="form-stack">' +
        '<div class="field-grid">' +
          '<div class="field"><label>License Plate</label><input name="license_plate" value="' + esc(x.license_plate || "") + '" /></div>' +
          '<div class="field"><label>Carrier</label><input name="insurance_carrier" value="' + esc(x.insurance_carrier || "") + '" /></div>' +
        '</div>' +
        '<div class="field-grid">' +
          '<div class="field"><label>Policy #</label><input name="insurance_policy" value="' + esc(x.insurance_policy || "") + '" /></div>' +
          '<div class="field"><label>Renewal</label><input name="insurance_renewal" value="' + esc(x.insurance_renewal || "") + '" /></div>' +
        '</div>' +
        '<div class="field"><label>Preferred Dealer / Shop</label><input name="dealer_name" value="' + esc(x.dealer_name || "") + '" /></div>' +
        '<div class="field"><label>Dealer Address</label><input name="dealer_address" value="' + esc(x.dealer_address || "") + '" /></div>' +
        '<div class="field-grid">' +
          '<div class="field"><label>Front PSI</label><input name="tire_psi_front" type="number" value="' + esc(x.tire_psi_front || "") + '" /></div>' +
          '<div class="field"><label>Rear PSI</label><input name="tire_psi_rear" type="number" value="' + esc(x.tire_psi_rear || "") + '" /></div>' +
        '</div>' +
        '<button class="cc-btn primary" type="submit">Save Vault</button>' +
      '</form>'
    );
    document.getElementById("vaultForm").onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      await api("/api/vehicles/" + encodeURIComponent(v.id) + "/vault", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          license_plate: fd.get("license_plate"),
          insurance_carrier: fd.get("insurance_carrier"),
          insurance_policy: fd.get("insurance_policy"),
          insurance_renewal: fd.get("insurance_renewal"),
          dealer_name: fd.get("dealer_name"),
          dealer_address: fd.get("dealer_address"),
          tire_psi_front: fd.get("tire_psi_front") ? Number(fd.get("tire_psi_front")) : null,
          tire_psi_rear: fd.get("tire_psi_rear") ? Number(fd.get("tire_psi_rear")) : null
        })
      });
      closeModal();
      toast("Vault saved");
      await loadVehicles();
    };
  }


  function openHotspotModal(v, zone) {
    const x = v.vault || {};
    const specs = v.specs || [];
    let title = "Vehicle Specs";
    let matched = [];
    let warn = "";

    if (zone === "engine") {
      title = v.id === "tesla-model3-2023" ? "EV Front & Cabin" : "Engine, Oil & Filter";
      matched = specs.filter((s) => /oil|filter|engine|fuel|cabin|def|coolant|spark|charge/i.test(s.label + " " + s.value));
      if (!matched.length) matched = specs.slice(0, 3);
      if (v.id === "range-rover") warn = criticalWarning(v);
    } else if (zone === "tires") {
      title = "Tires, PSI & Torque";
      matched = specs.filter((s) => /tire|wheel|brake|align/i.test(s.label + " " + s.value));
      if (x.tire_size || x.tire_psi_front != null) {
        matched = [{
          label: "Tire Size & Pressure",
          value: [x.tire_size, x.tire_psi_front != null ? x.tire_psi_front + "F / " + (x.tire_psi_rear || x.tire_psi_front) + "R PSI" : null].filter(Boolean).join(" · ")
        }].concat(x.lug_torque ? [{ label: "Lug Nut Torque", value: x.lug_torque }] : []).concat(matched);
      }
      if (v.id === "bmw-330i-2025") warn = criticalWarning(v);
    } else {
      title = "Transmission & Drivetrain";
      matched = specs.filter((s) => /trans|pan|transfer|diff|hybrid|battery|drive|fluid/i.test(s.label + " " + s.value));
      if (!matched.length) matched = specs.slice(0, 3);
      if (v.id === "bmw-x5-2023") warn = criticalWarning(v);
    }

    const rowsHtml = matched.map((sp) => {
      const part = partOf(sp);
      const q = [part || sp.value, v.make, v.model].filter(Boolean).join(" ");
      return '<div class="cc-row">' +
        '<div class="cc-row-l"><div class="cc-k">' + esc(sp.label) + '</div><div class="cc-v">' + esc(sp.value) + '</div></div>' +
        '<div class="cc-r">' +
          (part ? '<button class="cc-code" type="button" data-copy="' + esc(part) + '">' + esc(part) + '</button>' : '') +
          '<a class="cc-link" href="' + esc(buyUrl(q)) + '" target="_blank" rel="noopener">Amazon &#8599;</a>' +
        '</div></div>';
    }).join("");

    openModal(title + " · " + shortTitle(v),
      (warn ? '<div class="cc-warn">' + esc(warn) + '</div>' : '') +
      rowsHtml +
      '<div class="cc-action-row">' +
        '<button class="cc-btn primary" type="button" data-action="log">Log Service</button>' +
        '<button class="cc-btn" type="button" data-go-from-modal="mechanic">Full Shop Sheet</button>' +
      '</div>'
    );
  }

  function openRecallsModal(v) {
    const rec = state.recalls[v.id];
    const items = (rec && (rec.recalls || rec.results)) || [];
    const html = items.length
      ? items.map((r) =>
          '<div class="cc-row"><div class="cc-row-l"><div class="cc-k">' + esc(r.campaign || r.NHTSACampaignNumber || "Recall") + ' · ' + esc(r.component || r.Component || "") + '</div><div class="cc-v">' + esc(r.summary || r.Summary || "") + '</div></div></div>'
        ).join("")
      : '<div class="cc-v" style="color:var(--muted)">No open federal NHTSA recalls for this VIN.</div>';
    openModal("NHTSA Federal Recalls", html);
  }

  function openAddCarModal() {
    closePicker();
    openModal("Add Vehicle",
      '<form id="addCarForm" class="form-stack">' +
        '<div class="field-grid">' +
          '<div class="field"><label>Year</label><input name="year" type="number" required placeholder="2025" /></div>' +
          '<div class="field"><label>Make</label><input name="make" required placeholder="BMW" /></div>' +
        '</div>' +
        '<div class="field"><label>Model</label><input name="model" required placeholder="X5 xDrive45e" /></div>' +
        '<div class="field-grid">' +
          '<div class="field"><label>VIN</label><input name="vin" placeholder="17-digit VIN" /></div>' +
          '<div class="field"><label>Mileage</label><input name="odometer" type="number" placeholder="0" /></div>' +
        '</div>' +
        '<button class="cc-btn primary" type="submit">Add to Garage</button>' +
      '</form>'
    );
    document.getElementById("addCarForm").onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await api("/api/vehicles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          year: Number(fd.get("year")),
          make: fd.get("make"),
          model: fd.get("model"),
          vin: fd.get("vin"),
          odometer: fd.get("odometer") ? Number(fd.get("odometer")) : null
        })
      });
      if (res && res.id) {
        state.activeId = res.id;
        localStorage.setItem("sg_active_vehicle", res.id);
      }
      closeModal();
      toast("Vehicle added");
      await loadVehicles();
    };
  }


  function exportDossier(v) {
    const x = v.vault || {};
    const logs = (v.services || v.service_logs || []).slice().sort((a, b) => String(b.service_date || "").localeCompare(String(a.service_date || "")));
    const specs = v.specs || [];
    const title = ((v.year ? v.year + " " : "") + [v.make, v.model].filter(Boolean).join(" ")).trim() || shortTitle(v);
    const rows = logs.map((lg) => "<tr><td>" + esc(lg.service_date || "") + "</td><td>" + esc(lg.title || "") + "</td><td>" + esc(lg.odometer ? fmtNum(lg.odometer) + " mi" : "") + "</td><td>" + esc(lg.shop || "") + "</td><td>" + esc(lg.cost != null && lg.cost > 0 ? "$" + fmtNum(lg.cost) : "") + "</td></tr>").join("");
    const specRows = specs.map((sp) => "<tr><td>" + esc(sp.label || "") + "</td><td>" + esc(sp.value || "") + "</td></tr>").join("");
    const html = "<!DOCTYPE html><html><head><meta charset='utf-8'><title>Resale Dossier · " + esc(title) + "</title><style>body{font-family:-apple-system,BlinkMacSystemFont,sans-serif;color:#111;margin:36px;}h1{font-size:26px;margin:0 0 4px;}p{color:#555;margin:0 0 18px;}table{width:100%;border-collapse:collapse;margin:8px 0 22px;}th,td{text-align:left;padding:8px 6px;border-bottom:1px solid #e5e7eb;font-size:13px;}th{color:#6b7280;font-weight:600;}</style></head><body>" +
      "<h1>" + esc(title) + "</h1><p>Resale Dossier · " + esc(v.odometer ? fmtNum(v.odometer) + " mi" : "") + (v.vin ? " · VIN " + esc(v.vin) : "") + (v.color ? " · " + esc(v.color) : "") + "</p>" +
      "<h2>Vehicle</h2><table><tr><th>VIN</th><td>" + esc(v.vin || "") + "</td></tr><tr><th>Plate</th><td>" + esc(x.license_plate || x.plate || "") + "</td></tr><tr><th>Color</th><td>" + esc(v.color || "") + "</td></tr><tr><th>Insurance</th><td>" + esc(x.insurance_carrier || "") + "</td></tr></table>" +
      "<h2>Service history</h2><table><thead><tr><th>Date</th><th>Service</th><th>Mileage</th><th>Shop</th><th>Cost</th></tr></thead><tbody>" + (rows || "<tr><td colspan='5'>No service logged yet</td></tr>") + "</tbody></table>" +
      "<h2>Specs</h2><table><tbody>" + (specRows || "<tr><td>No specs saved</td></tr>") + "</tbody></table>" +
      "<script>window.onload=function(){window.print()}<\/script></body></html>";
    const w = window.open("", "_blank");
    if (!w) { toast("Allow pop-ups to export the dossier"); return; }
    w.document.open();
    w.document.write(html);
    w.document.close();
  }

  function copyShopSheet(v) {
    const lines = [
      (((v.year ? v.year + ' ' : '') + [v.make, v.model].filter(Boolean).join(' ')).trim() || shortTitle(v)) + (v.vin ? " | VIN: " + v.vin : "") + (v.odometer ? " | " + fmtNum(v.odometer) + " mi" : ""),
      criticalWarning(v) ? "WARNING: " + criticalWarning(v) : "",
      ...(v.specs || []).map((s) => s.label + ": " + s.value + (partOf(s) ? " [" + partOf(s) + "]" : ""))
    ].filter(Boolean).join("\n");
    navigator.clipboard && navigator.clipboard.writeText(lines);
    toast("Shop sheet copied");
  }

  // Event delegation
  document.addEventListener("click", async (e) => {
    const tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) { setTab(tabBtn.dataset.tab); return; }

    const hsBtn = e.target.closest("[data-hotspot]");
    if (hsBtn) { const v = activeVehicle(); if (v) openHotspotModal(v, hsBtn.dataset.hotspot); return; }

    const goModal = e.target.closest("[data-go-from-modal]");
    if (goModal) { closeModal(); setTab(goModal.dataset.goFromModal); return; }

    const goBtn = e.target.closest("[data-go]");
    if (goBtn) { setTab(goBtn.dataset.go); return; }

    if (e.target.closest("#pickerBtn") || e.target.closest("#topCarTitleBtn") || e.target.closest("[data-open-picker]")) {
      openPicker(); return;
    }
    if (e.target.closest("#recallBellBtn")) {
      const v = activeVehicle();
      if (v) openRecallsModal(v);
      return;
    }
    if (e.target.closest("#themeBtn")) {
      applyTheme(state.theme === "dark" ? "light" : "dark");
      return;
    }
    if (e.target.closest("#addCarBtn")) {
      openAddCarModal();
      return;
    }
    if (e.target.closest("#modalClose") || e.target.id === "modalBackdrop") {
      closeModal(); return;
    }
    if (e.target.id === "pickerBackdrop") {
      closePicker(); return;
    }

    const pick = e.target.closest("[data-pick]");
    if (pick) {
      state.activeId = pick.dataset.pick;
      localStorage.setItem("sg_active_vehicle", state.activeId);
      closePicker();
      renderAll();
      const v = activeVehicle();
      if (v && v.vin) fetchRecalls(v);
      return;
    }

    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      navigator.clipboard && navigator.clipboard.writeText(copyBtn.dataset.copy);
      toast("Copied " + copyBtn.dataset.copy);
      return;
    }

    const delDoc = e.target.closest("[data-del-doc]");
    if (delDoc) {
      await api("/api/docs/" + encodeURIComponent(delDoc.dataset.delDoc), { method: "DELETE" });
      toast("Document removed");
      await loadVehicles();
      return;
    }

    const act = e.target.closest("[data-action]");
    if (act) {
      const v = activeVehicle();
      if (!v) return;
      const a = act.dataset.action;
      if (a === "miles") openMilesModal(v);
      else if (a === "log") openLogModal(v);
      else if (a === "edit-vault") openVaultModal(v);
      else if (a === "recalls") openRecallsModal(v);
      else if (a === "copy-sheet") copyShopSheet(v);
      else if (a === "dossier") exportDossier(v);
      else if (a === "receipt") document.getElementById("receiptFileInput").click();
    }
  });

  document.getElementById("receiptFileInput").addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    const v = activeVehicle();
    if (!file || !v) return;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("title", file.name.replace(/\.[^.]+$/, ""));
    try {
      await fetch(API_BASE + "/api/vehicles/" + encodeURIComponent(v.id) + "/docs", { method: "POST", body: fd });
      toast("Receipt uploaded");
      await loadVehicles();
    } catch (_) {
      toast("Upload failed");
    }
    e.target.value = "";
  });

  // Swipe left/right on hero stage to cycle cars
  let touchX = null;
  const stage = document.getElementById("heroStage");
  stage.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (touchX == null || state.vehicles.length < 2) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) < 55) return;
    const idx = state.vehicles.findIndex((x) => x.id === state.activeId);
    const nextIdx = (idx + (dx < 0 ? 1 : -1) + state.vehicles.length) % state.vehicles.length;
    state.activeId = state.vehicles[nextIdx].id;
    localStorage.setItem("sg_active_vehicle", state.activeId);
    renderAll();
    const v = activeVehicle();
    if (v && v.vin) fetchRecalls(v);
  }, { passive: true });

  applyTheme(state.theme);
  loadVehicles().catch(() => toast("Could not load garage"));
})();
