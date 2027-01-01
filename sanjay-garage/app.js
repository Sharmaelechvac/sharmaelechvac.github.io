(() => {
  const API = "https://sanjay-garage-api.sharma-crew.workers.dev";

  const state = {
    vehicles: [],
    activeId: localStorage.getItem("sg_active_vehicle") || null,
    tab: "showroom",
    recallsByVehicle: {},
    theme: localStorage.getItem("sg_theme") || "dark",
  };

  const LOGOS = {
    bmw: "https://sanjay-garage-api.sharma-crew.workers.dev/logos/bmw.svg",
    ford: "https://sanjay-garage-api.sharma-crew.workers.dev/logos/ford.svg",
    tesla: "https://sanjay-garage-api.sharma-crew.workers.dev/logos/tesla-t.svg",
    rover: "https://sanjay-garage-api.sharma-crew.workers.dev/logos/landrover.svg",
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/\x26/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmtNum(n) {
    return n === null || n === undefined || n === "" || Number.isNaN(Number(n))
      ? null
      : Number(n).toLocaleString("en-US");
  }

  function partOf(sp) {
    return sp.partNumber || sp.part || "";
  }

  function marqueKey(make = "", model = "") {
    const m = (make + " " + model).toLowerCase();
    if (m.includes("bmw")) return "bmw";
    if (m.includes("ford")) return "ford";
    if (m.includes("tesla")) return "tesla";
    if (m.includes("rover") || m.includes("land")) return "rover";
    return "other";
  }

  function logoFor(v) {
    const k = marqueKey(v.make, v.model);
    return LOGOS[k] || "";
  }

  function logoClass(v) {
    const k = marqueKey(v.make, v.model);
    if (k === "ford") return "ford";
    if (k === "rover") return "invert";
    return "";
  }

  function dockLabel(v) {
    if (v.id === "bmw-x5-2023") return "X5 45e";
    if (v.id === "bmw-330i-2025") return "330i";
    if (v.id === "ford-f150-2015") return "F-150";
    if (v.id === "tesla-model3-2023") return "Model 3";
    if (v.id === "range-rover") return "RR Sport";
    const model = v.model || v.make || "Car";
    return model.length > 12 ? model.slice(0, 12) : model;
  }

  function accentFor(v) {
    const k = marqueKey(v.make, v.model);
    if (k === "bmw") return { accent: "#2E7CF6", glow: "rgba(46, 124, 246, 0.25)" };
    if (k === "ford") return { accent: "#3B82F6", glow: "rgba(59, 130, 246, 0.24)" };
    if (k === "tesla") return { accent: "#EF4444", glow: "rgba(239, 68, 68, 0.22)" };
    if (k === "rover") return { accent: "#D4AF37", glow: "rgba(212, 175, 55, 0.22)" };
    return { accent: "#2E7CF6", glow: "rgba(46, 124, 246, 0.24)" };
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2400);
  }

  async function copyText(val, label) {
    try {
      await navigator.clipboard.writeText(val);
      showToast("Copied " + (label || "text"));
    } catch {
      showToast(val);
    }
  }

  function applyTheme(t) {
    state.theme = t;
    document.documentElement.setAttribute("data-theme", t);
    localStorage.setItem("sg_theme", t);
    const btn = document.getElementById("themeBtn");
    if (btn) btn.textContent = t === "dark" ? "☀" : "☾";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#050609" : "#F3F5F9");
  }

  function activeVehicle() {
    return state.vehicles.find((v) => v.id === state.activeId) || state.vehicles[0] || null;
  }

  function vehicleName(v) {
    return [v.year, v.make === "Land Rover" && /range rover/i.test(v.model || "") ? "" : v.make, v.model].filter(Boolean).join(" ");
  }

  function heroTitle(v) {
    if (v.id === "bmw-x5-2023") return "2023 BMW X5";
    if (v.id === "bmw-330i-2025") return "2025 BMW 330i";
    return vehicleName(v);
  }

  function heroSub(v) {
    if (v.id === "bmw-x5-2023") return "xDrive45e · M Sport";
    if (v.id === "bmw-330i-2025") return "xDrive · M Sport · Alpine White / Cognac";
    return v.subtitle || [v.trim, v.engine].filter(Boolean).join(" · ");
  }

  function calcDial(r, odo) {
    if (odo !== null && odo !== undefined && r.next_due_miles) {
      const left = r.next_due_miles - odo;
      const span = r.interval_miles || 5000;
      const pct = Math.max(4, Math.min(100, Math.round((left / span) * 100)));
      let tone = "emerald";
      if (left <= 0) tone = "crimson";
      else if (left <= Math.min(1000, span * 0.2)) tone = "amber";
      else if (/trans|transfer/i.test(r.title)) tone = "amber";
      return {
        pct,
        tone,
        valText: left <= 0 ? fmtNum(Math.abs(left)) + " mi over" : fmtNum(left) + " mi",
        subText: r.notes ? r.notes : ("Due " + fmtNum(r.next_due_miles) + " mi"),
      };
    }
    if (r.next_due_date) {
      return { pct: 100, tone: "sky", valText: r.next_due_date, subText: r.interval_label };
    }
    return {
      pct: 100,
      tone: /trans/i.test(r.title) ? "amber" : "emerald",
      valText: r.interval_miles ? fmtNum(r.interval_miles) + " mi" : r.interval_label,
      subText: r.notes || r.interval_label,
    };
  }

  function toneHex(tone) {
    if (tone === "crimson") return "#F87171";
    if (tone === "amber") return "#F59E0B";
    if (tone === "sky") return "#38BDF8";
    return "#34D399";
  }

  function hotspotDefs(v) {
    const k = marqueKey(v.make, v.model);
    const vault = v.vault || {};
    const psi = vault.tire_psi_front
      ? vault.tire_psi_front + "/" + (vault.tire_psi_rear || vault.tire_psi_front) + " PSI"
      : "";
    if (v.id === "bmw-330i-2025") {
      return [
        { key: "oil", label: "Oil", x: 24, y: 42, color: "#34D399", match: /oil/i },
        { key: "tires", label: "Tires", val: psi || "33/38 PSI", x: 50, y: 74, color: "#38BDF8", match: /tire|align/i },
        { key: "trans", label: "Trans", val: "ZF 8", x: 70, y: 48, color: "#F59E0B", left: true, match: /trans/i },
      ];
    }
    if (k === "bmw") {
      return [
        { key: "oil", label: "Oil", x: 26, y: 40, color: "#34D399", match: /oil/i },
        { key: "tires", label: "Tires", val: psi || "35/42 PSI", x: 52, y: 74, color: "#38BDF8", match: /tire|align/i },
        { key: "trans", label: "Trans", val: "HYBRID 1", x: 69, y: 48, color: "#F59E0B", left: true, match: /trans|transfer/i },
      ];
    }
    if (k === "ford") {
      return [
        { key: "oil", label: "Oil", val: "FL-500S", x: 28, y: 44, color: "#34D399", match: /oil/i },
        { key: "tires", label: "Tires", val: psi, x: 50, y: 74, color: "#38BDF8", match: /tire/i },
        { key: "trans", label: "6R80", val: "MERCON LV", x: 68, y: 50, color: "#F59E0B", left: true, match: /trans/i },
      ];
    }
    if (k === "tesla") {
      return [
        { key: "tires", label: "Tires", val: psi || "42 PSI", x: 52, y: 72, color: "#34D399", match: /tire/i },
        { key: "brake", label: "Brakes", val: "DOT 3/4", x: 74, y: 46, color: "#EF4444", left: true, match: /brake|caliper/i },
      ];
    }
    if (k === "rover") {
      return [
        { key: "oil", label: "Engine", x: 28, y: 44, color: "#D4AF37", match: /oil|engine/i },
        { key: "susp", label: "Air Susp", val: "Annual", x: 54, y: 74, color: "#34D399", match: /susp|tire/i },
        { key: "trans", label: "Trans", val: "ZF 8", x: 70, y: 48, color: "#38BDF8", left: true, match: /trans/i },
      ];
    }
    return [
      { key: "oil", label: "Oil", x: 28, y: 44, color: "#34D399", match: /oil/i },
      { key: "tires", label: "Tires", val: psi, x: 52, y: 74, color: "#38BDF8", match: /tire/i },
    ];
  }

  function hotspotValue(v, hs) {
    if (hs.val) return hs.val;
    const rem = (v.reminders || []).find((r) => hs.match.test(r.title));
    if (!rem) return "";
    const d = calcDial(rem, v.odometer);
    return d.valText;
  }

  async function loadGarage() {
    const res = await fetch(API + "/api/garage");
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Failed to load garage");
    state.vehicles = data.vehicles || [];
    if (!state.activeId || !state.vehicles.some((v) => v.id === state.activeId)) {
      state.activeId = state.vehicles[0]?.id || null;
    }
    render();
    const v = activeVehicle();
    if (v && (v.year || v.vin) && !state.recallsByVehicle[v.id]) fetchRecalls(v, true);
  }

  async function fetchRecalls(v, silent = false) {
    if (!v) return null;
    if (!v.year && !v.vin) {
      if (!silent) showToast("Add a year or VIN first to run the NHTSA check");
      return null;
    }
    const qs = new URLSearchParams();
    if (v.vin) qs.set("vin", v.vin);
    if (v.make) qs.set("make", v.make);
    if (v.model) qs.set("model", v.model);
    if (v.year) qs.set("year", String(v.year));
    try {
      const res = await fetch(API + "/api/recalls?" + qs.toString());
      const data = await res.json();
      if (data.ok) {
        state.recallsByVehicle[v.id] = data;
        render();
        return data;
      }
    } catch {}
    return null;
  }

  function recallLabel(v) {
    const recalls = state.recallsByVehicle[v.id];
    if (!v.year && !v.vin) return { text: "Add VIN", cls: "pending" };
    if (!recalls) return { text: "Checking recalls", cls: "pending" };
    if (recalls.count === 0) return { text: "0 NHTSA Recalls", cls: "clear" };
    return { text: recalls.count + " NHTSA Recall" + (recalls.count === 1 ? "" : "s"), cls: "" };
  }

  function fmtDate(iso) {
    if (!iso) return "";
    const d = new Date(iso + (iso.length === 10 ? "T12:00:00" : ""));
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function renderDock(v) {
    const dock = document.getElementById("marqueDock");
    dock.innerHTML = state.vehicles.map((veh) => {
      const src = logoFor(veh);
      const cls = logoClass(veh);
      const img = src
        ? '<img class="marque-logo ' + cls + '" src="' + esc(src) + '" alt="' + esc(dockLabel(veh)) + '" />'
        : '<span class="marque-label">' + esc((veh.make || "V").slice(0, 2).toUpperCase()) + "</span>";
      return '<button class="marque-btn ' + (veh.id === v?.id ? "active" : "") + '" type="button" data-select-veh="' + esc(veh.id) + '">' +
        img + '<span class="marque-label">' + esc(dockLabel(veh)) + "</span></button>";
    }).join("");
  }

  function renderBadge(v) {
    const badge = document.getElementById("recallBadge");
    if (!v) {
      badge.className = "recall-badge pending";
      badge.innerHTML = '<span class="recall-dot"></span>No vehicles';
      return;
    }
    const lab = recallLabel(v);
    badge.className = "recall-badge" + (lab.cls ? " " + lab.cls : "");
    badge.innerHTML = '<span class="recall-dot"></span>' + esc(lab.text);
  }

  function gaugeHtml(v) {
    const dials = (v.reminders || []).slice(0, 4);
    const r = 19;
    const circ = 2 * Math.PI * r;
    if (!dials.length) return '<div class="spec-row-note">No service reminders yet.</div>';
    return dials.map((rem) => {
      const d = calcDial(rem, v.odometer);
      const dash = circ * (1 - d.pct / 100);
      const color = toneHex(d.tone);
      const warn = d.tone === "amber" || d.tone === "crimson" ? " warn" : "";
      return '<button class="gauge' + warn + '" type="button" data-reminder="' + esc(rem.id) + '">' +
        '<div class="ring"><svg viewBox="0 0 48 48">' +
        '<circle class="ring-bg" cx="24" cy="24" r="' + r + '"></circle>' +
        '<circle class="ring-fg" cx="24" cy="24" r="' + r + '" stroke="' + color + '" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + dash.toFixed(1) + '"></circle>' +
        '</svg><div class="ring-val">' + d.pct + '%</div></div>' +
        '<div><div class="g-name">' + esc(rem.title) + '</div>' +
        '<div class="g-rem" style="color:' + color + '">' + esc(d.valText) + '</div>' +
        '<div class="g-sub">' + esc(d.subText) + '</div></div></button>';
    }).join("");
  }

  function renderShowroom(v) {
    const root = document.getElementById("showroomView");
    const mk = marqueKey(v.make, v.model);
    const imgUrl = v.image_key ? API + "/assets/" + encodeURIComponent(v.image_key) : API + "/assets/bmw-x5.webp";
    const primary = (v.reminders || [])[0];
    const primaryDial = primary ? calcDial(primary, v.odometer) : null;
    const vault = v.vault || {};
    const recalls = state.recallsByVehicle[v.id];
    const logo = logoFor(v);
    const lcls = logoClass(v);
    const odo = v.odometer !== null && v.odometer !== undefined
      ? fmtNum(v.odometer) + "<span>mi</span>"
      : '<span style="font-size:15px;color:#94A3B8;font-weight:600;">Set Miles</span>';
    const status = primaryDial
      ? "● " + primary.title.split(" ")[0] + " " + (primaryDial.valText.indexOf("over") >= 0 ? primaryDial.valText : "in " + primaryDial.valText)
      : (v.odometer ? esc(v.powertrain_badge || "") : "Tap to set odometer");
    const spots = hotspotDefs(v).map((h) => {
      const val = hotspotValue(v, h);
      return '<button class="hotspot ' + (h.left ? "left" : "") + '" type="button" data-hotspot="' + esc(h.key) + '" style="left:' + h.x + "%;top:" + h.y + "%;--hs-color:" + h.color + ';">' +
        '<span class="hs-dot"></span><span class="hs-pill">' + esc(h.label) + (val ? "<span>" + esc(val) + "</span>" : "") + "</span></button>";
    }).join("");

    const insTitle = vault.insurance_policy
      ? (vault.insurance_carrier || "Insurance") + " · #" + vault.insurance_policy
      : "Add insurance policy";
    const insSub = [
      vault.insurance_expires ? "Valid thru " + fmtDate(vault.insurance_expires) : "",
      recalls ? recalls.count + " Live NHTSA Recall" + (recalls.count === 1 ? "" : "s") : "",
    ].filter(Boolean).join(" · ") || "Tap to open the ownership vault";

    root.innerHTML =
      '<section>' +
        '<div class="hero-head">' +
          '<div class="hero-left">' +
            (logo ? '<img class="hero-emblem ' + lcls + '" src="' + esc(logo) + '" alt="" />' : "") +
            '<div>' +
              '<h1 class="hero-title">' + esc(heroTitle(v)) + "</h1>" +
              '<div class="hero-sub">' + esc(heroSub(v)) + "</div>" +
            "</div>" +
          "</div>" +
          '<button class="hero-odo" type="button" data-action="miles">' +
            '<div class="odo-num">' + odo + "</div>" +
            '<div class="odo-sub">' + esc(status) + "</div>" +
          "</button>" +
        "</div>" +
        '<div class="car-stage' + (mk === "bmw" ? " bmw-bay" : "") + '" id="carStage">' +
          '<div class="stage-spotlight"></div>' +
          '<img class="car-img" id="carImg" src="' + esc(imgUrl) + '" alt="' + esc(vehicleName(v)) + '" />' +
          '<div class="m-stripes" aria-hidden="true"></div>' +
          '<div id="hotspotsLayer">' + spots + "</div>" +
          '<div class="stage-hint">Tap any glowing hotspot on the vehicle</div>' +
        "</div>" +
        '<div class="action-dock">' +
          '<button class="dock-btn primary" type="button" data-action="log"><span class="dock-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span><span class="dock-lbl">Log Service</span></button>' +
          '<button class="dock-btn" type="button" data-action="mechanic-tab"><span class="dock-icon"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg></span><span class="dock-lbl">Mechanic Card</span></button>' +
          '<button class="dock-btn" type="button" data-action="vault-tab"><span class="dock-icon"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><span class="dock-lbl">Vault &amp; Recalls</span></button>' +
          '<button class="dock-btn" type="button" data-action="scan"><span class="dock-icon"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></span><span class="dock-lbl">Scan Receipt</span></button>' +
        "</div>" +
      "</section>" +
      '<section class="console">' +
        '<div class="sec-row"><span class="sec-title">Service Telemetry</span><button class="sec-link" type="button" data-action="all-specs">Buy Parts · Log ›</button></div>' +
        '<div class="gauges" id="gaugeGrid">' + gaugeHtml(v) + "</div>" +
        '<button class="vault-card vault-open" type="button" data-action="vault-tab" style="padding:13px 14px;">' +
          '<div class="v-head" style="margin-bottom:4px;"><span class="v-kicker">Ownership Vault · Pre-Loaded</span><span class="v-pill">' + (vault.insurance_policy ? "Active" : "Open") + "</span></div>" +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
            "<div><div style=\"font-size:13.5px;font-weight:650;\">" + esc(insTitle) + "</div>" +
            '<div style="font-size:11.5px;color:var(--text-2);margin-top:1px;">' + esc(insSub) + "</div></div>" +
            '<span style="font-size:12px;color:var(--accent);font-weight:600;">Open ›</span>' +
          "</div>" +
        "</button>" +
      "</section>";
    attachSwipe();
  }

  function renderVault(v) {
    const el = document.getElementById("vaultView");
    const vault = v.vault || {};
    const recalls = state.recallsByVehicle[v.id];
    const docs = v.docs || [];
    const count = recalls ? recalls.count : null;
    const recallPill = count === null ? (v.year || v.vin ? "Checking" : "Add year") : count + " Open Recall" + (count === 1 ? "" : "s");
    const checked = recalls?.checkedAt
      ? new Date(recalls.checkedAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/New_York" }) + " ET"
      : "";
    const psiF = vault.tire_psi_front != null ? vault.tire_psi_front + " PSI" : "—";
    const psiR = vault.tire_psi_rear != null ? vault.tire_psi_rear + " PSI" : "—";
    const dealer = vault.warranty_summary || "";
    const notice = (v.notes || "").includes("Tire change recognized") || dealer.includes("Tire change recognized");

    el.innerHTML =
      '<div class="vault-card alert">' +
        '<div class="v-head"><span class="v-kicker">Live NHTSA VIN Recall Check</span><span class="v-pill amber">' + esc(recallPill) + "</span></div>" +
        '<div class="v-title">' + esc(vehicleName(v)) + "</div>" +
        '<div class="v-sub">' + (v.vin ? "VIN " + esc(v.vin) + " synced live with NHTSA." : "Checked live with NHTSA by year, make, and model.") + " Tap to view remedy details.</div>" +
        '<div class="upload-row"><span style="font-size:11.5px;color:#FCD34D;font-weight:600;">' + (checked ? "Last checked: Today, " + esc(checked) : "Live federal database") + '</span>' +
        '<button class="mini-cta" type="button" data-action="recalls">' + (count ? "View " + count + " Recall" + (count === 1 ? "" : "s") : "Check Recalls") + "</button></div>" +
      "</div>" +
      (notice ? '<div class="vault-card notice-card"><div class="v-head"><span class="v-kicker">My BMW Notice</span><span class="v-pill amber">Check</span></div><div class="v-title">Tire change recognized</div><div class="v-sub">Check at your convenience.</div></div>' : "") +
      '<div class="vault-card">' +
        '<div class="v-head"><span class="v-kicker">Auto Insurance · Florida</span><span class="v-pill">' + (vault.insurance_policy ? "Active" : "Add") + "</span></div>" +
        '<div class="v-title">' + esc(vault.insurance_policy ? ((vault.insurance_carrier || "Policy") + " #" + vault.insurance_policy) : "No policy saved") + "</div>" +
        '<div class="v-sub">' + esc([vault.insurance_effective && vault.insurance_expires ? fmtDate(vault.insurance_effective) + " – " + fmtDate(vault.insurance_expires) : "", vault.insurance_coverage || ""].filter(Boolean).join(" · ") || "Tap Edit Vault to save insurance.") + "</div>" +
        '<div class="v-grid">' +
          '<div class="v-stat"><div class="v-stat-k">Coverage</div><div class="v-stat-v">' + esc(vault.insurance_coverage ? vault.insurance_coverage.split("·")[0].trim() : "—") + "</div></div>" +
          '<div class="v-stat"><div class="v-stat-k">State</div><div class="v-stat-v">' + esc(vault.registration_state || "FL") + "</div></div>" +
          '<div class="v-stat"><div class="v-stat-k">Renewal</div><div class="v-stat-v">' + esc(vault.insurance_expires ? fmtDate(vault.insurance_expires).replace(/, \d{4}$/, "") : "—") + "</div></div>" +
        "</div>" +
        '<div class="upload-row"><span style="font-size:11.5px;color:var(--text-2);">Insurance, plate, lienholder, warranty</span><button class="mini-cta" type="button" data-action="vault">Edit Vault</button></div>' +
      "</div>" +
      '<div class="vault-card">' +
        '<div class="v-head"><span class="v-kicker">Tires, PSI &amp; Wheel Torque</span><span class="v-pill">' + esc(vault.tire_size ? "Saved" : "PSI") + "</span></div>" +
        '<div class="v-title">' + esc(vault.tire_size || "Tire size not set") + "</div>" +
        '<div class="v-grid">' +
          '<div class="v-stat"><div class="v-stat-k">Front PSI</div><div class="v-stat-v">' + esc(psiF) + "</div></div>" +
          '<div class="v-stat"><div class="v-stat-k">Rear PSI</div><div class="v-stat-v">' + esc(psiR) + "</div></div>" +
          '<div class="v-stat"><div class="v-stat-k">Lug Torque</div><div class="v-stat-v">' + esc(vault.lug_torque || "—") + "</div></div>" +
        "</div>" +
      "</div>" +
      '<div class="vault-card">' +
        '<div class="v-head"><span class="v-kicker">Registration &amp; Tag</span><span class="v-pill">' + esc(vault.registration_state || "FL") + "</span></div>" +
        '<div class="v-title">' + esc(vault.plate_number || "Plate not saved") + "</div>" +
        '<div class="v-sub">' + esc([vault.registration_expires ? "Tag expires " + fmtDate(vault.registration_expires) : "Tag renewal not saved", vault.lienholder ? "Lienholder: " + vault.lienholder : ""].filter(Boolean).join(" · ")) + "</div>" +
      "</div>" +
      (dealer ? '<div class="vault-card"><div class="v-head"><span class="v-kicker">Warranty &amp; Service</span></div><div class="v-sub">' + esc(dealer) + "</div></div>" : "") +
      '<div class="vault-card">' +
        '<div class="v-head"><span class="v-kicker">Receipts &amp; Tag Registration</span><span class="v-pill">Cloud Sync</span></div>' +
        '<div class="v-sub">Snap shop invoices, alignment sheets, or FL tag renewals straight from your phone camera.</div>' +
        '<div class="upload-row"><span style="font-size:11.5px;color:var(--text-2);">' + docs.length + " document" + (docs.length === 1 ? "" : "s") + ' uploaded</span>' +
        '<button class="mini-cta" type="button" data-action="scan">+ Upload Photo</button></div>' +
        docs.map((d) => '<div class="doc-item" style="margin-top:8px;"><div><div class="spec-row-val">' + esc(d.title) + '</div><div class="spec-row-note">' + esc(d.category) + "</div></div>" +
          '<div style="display:flex;gap:6px;"><a class="copy-pill" href="' + API + esc(d.url) + '" target="_blank" rel="noopener">View</a><button class="copy-pill" type="button" data-del-doc="' + esc(d.id) + '">✕</button></div></div>').join("") +
      "</div>" +
      '<button class="btn-secondary" type="button" data-action="edit-veh">Edit Vehicle</button>';
  }

  function criticalWarning(v) {
    const hit = (v.specs || []).find((s) => s.warning);
    if (hit) return hit.warning;
    if (v.id === "bmw-x5-2023") return "ZF GA8P75HZ Hybrid Gearbox: Use ZF LifeguardFluid Hybrid 1 ONLY. Never use Lifeguard 8.";
    if (v.id === "bmw-330i-2025") return "ZF 8HP51: use ZF LifeguardFluid 8. This is not the X5 hybrid gearbox.";
    return "";
  }

  function mechanicText(v) {
    const x = v.vault || {};
    const warn = criticalWarning(v);
    return [
      "SANJAY'S GARAGE — HAND TO MECHANIC",
      "Vehicle: " + [vehicleName(v), v.trim].filter(Boolean).join(" "),
      v.vin ? "VIN: " + v.vin : null,
      v.odometer != null ? "Odometer: " + fmtNum(v.odometer) + " mi" : null,
      v.engine ? "Engine: " + v.engine : null,
      x.tire_psi_front != null ? "Tires: " + (x.tire_size ? x.tire_size + " · " : "") + x.tire_psi_front + "F / " + (x.tire_psi_rear || x.tire_psi_front) + "R PSI · Lug " + (x.lug_torque || "check") : null,
      x.warranty_summary ? x.warranty_summary : null,
      warn ? "CRITICAL: " + warn : null,
      "",
      "REQUIRED FLUIDS & OEM PARTS:",
      ...(v.specs || []).map((sp) => "• " + sp.label + ": " + sp.value + (partOf(sp) ? " [Part: " + partOf(sp) + "]" : "") + (sp.note ? " (" + sp.note + ")" : "")),
    ].filter((line) => line !== null).join("\n");
  }

  function renderMechanic(v) {
    const el = document.getElementById("mechView");
    const x = v.vault || {};
    const logo = logoFor(v);
    const warn = criticalWarning(v);
    const rows = (v.specs || []).map((sp) =>
      '<div class="mech-row"><div><div class="mech-k">' + esc(sp.label) + '</div><div class="mech-v">' + esc(sp.value) + "</div></div>" +
      (partOf(sp) ? '<button class="mech-code" type="button" data-copy="' + esc(partOf(sp)) + '" data-copy-label="' + esc(sp.label) + '">' + esc(partOf(sp)) + "</button>" : "") +
      "</div>"
    ).join("");
    const tireLine = x.tire_psi_front != null
      ? '<div class="mech-row"><div><div class="mech-k">Tires &amp; Alignment</div><div class="mech-v">' + esc([x.tire_size, x.tire_psi_front + "F / " + (x.tire_psi_rear || x.tire_psi_front) + "R PSI"].filter(Boolean).join(" · ")) + "</div></div>" +
        (x.lug_torque ? '<span class="mech-code">' + esc(x.lug_torque) + "</span>" : "") + "</div>"
      : "";
    const buy = "https://www.amazon.com/s?k=" + encodeURIComponent([v.year || "", v.make, v.model, "OEM parts"].join(" "));
    el.innerHTML =
      '<div class="mech-sheet">' +
        '<div class="mech-top"><div class="mech-brand">' +
          (logo ? '<img src="' + esc(logo) + '" class="' + logoClass(v) + '" style="width:34px;height:34px;object-fit:contain;" alt="" />' : "") +
          "<div><div style=\"font-size:16px;font-weight:700;\">Hand to Mechanic</div>" +
          '<div style="font-size:11.5px;color:var(--text-2);">' + esc(vehicleName(v)) + (v.odometer != null ? " · " + fmtNum(v.odometer) + " mi" : "") + "</div></div>" +
        "</div>" +
        (v.vin ? '<button class="mech-code" type="button" data-copy="' + esc(v.vin) + '" data-copy-label="VIN">···' + esc(v.vin.slice(-6)) + "</button>" : "") +
        "</div>" +
        (warn ? '<div class="mech-stop"><div class="mech-stop-k">Critical Shop Warning</div><div class="mech-stop-v">' + esc(warn) + "</div></div>" : "") +
        rows + tireLine +
        '<button class="buy-btn" type="button" data-copy="' + esc(mechanicText(v)) + '" data-copy-label="Mechanic Spec Card">Copy Full Mechanic Spec Card</button>' +
        '<a class="btn-secondary" style="margin-top:8px;" href="' + esc(buy) + '" target="_blank" rel="noopener">Buy Verified OEM Parts Kit ›</a>' +
      "</div>";
  }

  function renderHistory(v) {
    const el = document.getElementById("historyView");
    const logs = v.service_logs || [];
    const docs = v.docs || [];
    el.innerHTML =
      '<div class="vault-card">' +
        '<div class="v-head"><span class="v-kicker">Service History</span><span class="v-pill">' + logs.length + "</span></div>" +
        '<div class="v-title">' + esc(vehicleName(v)) + "</div>" +
        (logs.length ? logs.map((l) =>
          '<div class="hist-item"><div>' +
            '<div class="hist-date">' + esc(fmtDate(l.service_date)) + "</div>" +
            '<div class="hist-title">' + esc(l.service_type) + "</div>" +
            '<div class="hist-sub">' + esc([l.shop_name, l.notes, l.mileage ? fmtNum(l.mileage) + " mi" : "", l.cost_cents ? "$" + (l.cost_cents / 100).toFixed(2) : ""].filter(Boolean).join(" · ")) + "</div>" +
          "</div>" +
          '<button class="copy-pill" type="button" data-del-svc="' + esc(l.id) + '">✕</button></div>'
        ).join("") : '<div class="v-sub" style="margin-top:8px;">No services logged yet.</div>') +
        '<div class="upload-row"><span style="font-size:11.5px;color:var(--text-2);">Add a shop visit or receipt</span><button class="mini-cta" type="button" data-action="log">Log Service</button></div>' +
      "</div>" +
      '<div class="vault-card">' +
        '<div class="v-head"><span class="v-kicker">Receipts &amp; Documents</span><span class="v-pill">Cloud Sync</span></div>' +
        (docs.length ? docs.map((d) =>
          '<div class="hist-item">' +
            (String(d.mime_type || "").startsWith("image/") ? '<img class="doc-thumb" src="' + API + esc(d.url) + '" alt="" />' : "") +
            '<div style="flex:1;min-width:0;"><div class="hist-title">' + esc(d.title) + '</div><div class="hist-sub">' + esc(d.category) + " · " + esc((d.created_at || "").slice(0, 10)) + "</div></div>" +
            '<div style="display:flex;gap:6px;"><a class="copy-pill" href="' + API + esc(d.url) + '" target="_blank" rel="noopener">View</a><button class="copy-pill" type="button" data-del-doc="' + esc(d.id) + '">✕</button></div>' +
          "</div>"
        ).join("") : '<div class="v-sub">No documents uploaded yet.</div>') +
        '<div class="upload-row"><span style="font-size:11.5px;color:var(--text-2);">Camera or photo library</span><button class="mini-cta" type="button" data-action="scan">+ Upload Photo</button></div>' +
      "</div>";
  }

  function setTab(t) {
    state.tab = t;
    const show = document.getElementById("showroomView");
    show.style.display = t === "showroom" ? "" : "none";
    document.getElementById("vaultView").className = "vault-view" + (t === "vault" ? " active" : "");
    document.getElementById("mechView").className = "mech-view" + (t === "mechanic" ? " active" : "");
    document.getElementById("historyView").className = "history-view" + (t === "history" ? " active" : "");
    document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === t));
  }

  function render() {
    const v = activeVehicle();
    renderDock(v);
    renderBadge(v);
    if (!v) {
      document.getElementById("showroomView").innerHTML = '<div class="loading-stage">No vehicles yet. Tap + to add one.</div>';
      return;
    }
    const acc = accentFor(v);
    document.documentElement.style.setProperty("--accent", acc.accent);
    document.documentElement.style.setProperty("--accent-glow", acc.glow);
    renderShowroom(v);
    renderVault(v);
    renderMechanic(v);
    renderHistory(v);
    setTab(state.tab);
  }

  function attachSwipe() {
    const stage = document.getElementById("carStage");
    if (!stage || state.vehicles.length < 2) return;
    let startX = 0;
    let startY = 0;
    stage.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
      const idx = state.vehicles.findIndex((veh) => veh.id === state.activeId);
      const next = dx < 0
        ? (idx + 1) % state.vehicles.length
        : (idx - 1 + state.vehicles.length) % state.vehicles.length;
      selectVehicle(state.vehicles[next].id);
    }, { passive: true });
  }

  function selectVehicle(id) {
    state.activeId = id;
    localStorage.setItem("sg_active_vehicle", id);
    render();
    const v = activeVehicle();
    if (v && (v.year || v.vin) && !state.recallsByVehicle[v.id]) fetchRecalls(v, true);
  }

  function openSheet(eyebrow, title, html) {
    document.getElementById("sheetEyebrow").textContent = eyebrow;
    document.getElementById("sheetTitle").textContent = title;
    document.getElementById("sheetBody").innerHTML = html;
    document.getElementById("sheetBackdrop").hidden = false;
  }

  function closeSheet() {
    document.getElementById("sheetBackdrop").hidden = true;
  }

  function buyUrl(query) {
    return "https://www.amazon.com/s?k=" + encodeURIComponent(query);
  }

  function specRows(specs) {
    return (specs || []).map((sp) =>
      (sp.warning ? '<div class="warn-banner">⚠ ' + esc(sp.warning) + "</div>" : "") +
      '<div class="spec-row"><div><div class="spec-row-label">' + esc(sp.label) + '</div><div class="spec-row-val">' + esc(sp.value) + "</div>" +
      (sp.note ? '<div class="spec-row-note">' + esc(sp.note) + "</div>" : "") + "</div>" +
      (partOf(sp) ? '<button class="copy-pill" type="button" data-copy="' + esc(partOf(sp)) + '" data-copy-label="' + esc(sp.label) + '">' + esc(partOf(sp)) + " ⧉</button>" : "") +
      "</div>"
    ).join("");
  }

  function openReminderSheet(remId) {
    const v = activeVehicle();
    const r = (v.reminders || []).find((x) => x.id === remId);
    if (!r) return;
    const d = calcDial(r, v.odometer);
    const matching = (v.specs || []).filter((sp) => {
      const hay = (sp.label + " " + sp.value + " " + partOf(sp) + " " + (sp.note || "")).toLowerCase();
      const words = r.title.toLowerCase().split(/\W+/).filter((w) => w.length > 2);
      return words.some((w) => hay.includes(w));
    });
    const specsToShow = matching.length ? matching : (v.specs || []).slice(0, 3);
    const warn = specsToShow.find((s) => s.warning) || (criticalWarning(v) && /trans/i.test(r.title) ? { warning: criticalWarning(v) } : null);
    openSheet(
      d.subText.toUpperCase() + " · " + d.valText.toUpperCase(),
      r.title,
      (warn ? '<div class="warn-banner">⚠ ' + esc(warn.warning) + "</div>" : "") +
      specRows(specsToShow) +
      '<div class="btn-row">' +
        '<a class="btn-secondary" href="' + esc(buyUrl([v.year || "", v.make, v.model, partOf(specsToShow[0] || {}) || r.title].join(" "))) + '" target="_blank" rel="noopener">Order Parts ↗</a>' +
        '<button class="btn-secondary" type="button" data-action="mechanic-tab">Mechanic Card</button>' +
      "</div>" +
      '<button class="btn-primary" type="button" data-mark-done="' + esc(r.id) + '">Mark Done' + (v.odometer ? " at " + fmtNum(v.odometer) + " mi" : "") + "</button>"
    );
  }

  function openHotspotSheet(key) {
    const v = activeVehicle();
    const hs = hotspotDefs(v).find((h) => h.key === key);
    if (!hs) return openAllSpecsSheet();
    const rem = (v.reminders || []).find((r) => hs.match.test(r.title));
    if (rem) return openReminderSheet(rem.id);
    openAllSpecsSheet();
  }

  function openAllSpecsSheet() {
    const v = activeVehicle();
    openSheet(vehicleName(v), "Fluids, Parts & Specs", specRows(v.specs || []) +
      '<a class="btn-secondary" href="' + esc(buyUrl([v.year || "", v.make, v.model, "OEM parts"].join(" "))) + '" target="_blank" rel="noopener">Order Parts ↗</a>');
  }

  function openMilesSheet() {
    const v = activeVehicle();
    openSheet(vehicleName(v), "Update Odometer",
      '<form id="milesForm" style="display:flex;flex-direction:column;gap:12px;">' +
        '<div class="field"><label for="odoInput">Current Mileage</label>' +
        '<input id="odoInput" type="number" inputmode="numeric" min="0" required value="' + esc(v.odometer ?? "") + '" placeholder="e.g. 47500" /></div>' +
        '<button class="btn-primary" type="submit">Save Odometer</button></form>');
  }

  function openLogServiceSheet(presetRemId = "") {
    const v = activeVehicle();
    const today = new Date().toISOString().slice(0, 10);
    const preset = (v.reminders || []).find((r) => r.id === presetRemId);
    openSheet(vehicleName(v), "Log Service & Receipt",
      '<form id="logServiceForm" style="display:flex;flex-direction:column;gap:11px;">' +
        '<div class="field"><label for="svcRem">Service Item</label><select id="svcRem"><option value="">Custom service</option>' +
        (v.reminders || []).map((r) => '<option value="' + esc(r.id) + '"' + (r.id === presetRemId ? " selected" : "") + ">" + esc(r.title) + "</option>").join("") +
        "</select></div>" +
        '<div class="field"><label for="svcType">Description</label><input id="svcType" type="text" required placeholder="e.g. Oil &amp; Filter Change" value="' + esc(preset?.title || "") + '" /></div>' +
        '<div class="field-grid"><div class="field"><label for="svcDate">Date</label><input id="svcDate" type="date" required value="' + today + '" /></div>' +
        '<div class="field"><label for="svcMiles">Odometer</label><input id="svcMiles" type="number" inputmode="numeric" value="' + esc(v.odometer ?? "") + '" placeholder="Miles" /></div></div>' +
        '<div class="field-grid"><div class="field"><label for="svcCost">Cost ($)</label><input id="svcCost" type="number" step="0.01" min="0" placeholder="0.00" /></div>' +
        '<div class="field"><label for="svcShop">Shop / DIY</label><input id="svcShop" type="text" placeholder="e.g. Dealer" /></div></div>' +
        '<div class="field"><label for="svcReceipt">Attach Receipt Photo (optional)</label><input id="svcReceipt" type="file" accept="image/*,application/pdf" capture="environment" /></div>' +
        '<div class="field"><label for="svcNotes">Notes</label><textarea id="svcNotes" rows="2" placeholder="Parts used, torque checked, etc."></textarea></div>' +
        '<button class="btn-primary" type="submit">Save Service</button></form>');
  }

  function openVaultSheet() {
    const v = activeVehicle();
    const x = v.vault || {};
    openSheet("INSURANCE · TIRES · REGISTRATION", vehicleName(v) + " Vault",
      '<form id="vaultForm" style="display:flex;flex-direction:column;gap:11px;">' +
        '<div class="field-grid"><div class="field"><label>Insurance Carrier</label><input name="insurance_carrier" value="' + esc(x.insurance_carrier || "") + '" /></div>' +
        '<div class="field"><label>Policy #</label><input name="insurance_policy" value="' + esc(x.insurance_policy || "") + '" /></div></div>' +
        '<div class="field-grid"><div class="field"><label>Policy Effective</label><input name="insurance_effective" value="' + esc(x.insurance_effective || "") + '" placeholder="YYYY-MM-DD" /></div>' +
        '<div class="field"><label>Policy Expires</label><input name="insurance_expires" value="' + esc(x.insurance_expires || "") + '" placeholder="YYYY-MM-DD" /></div></div>' +
        '<div class="field"><label>Coverage Notes</label><input name="insurance_coverage" value="' + esc(x.insurance_coverage || "") + '" /></div>' +
        '<div class="field-grid"><div class="field"><label>Registration State</label><input name="registration_state" value="' + esc(x.registration_state || "FL") + '" /></div>' +
        '<div class="field"><label>License Plate</label><input name="plate_number" value="' + esc(x.plate_number || "") + '" /></div></div>' +
        '<div class="field-grid"><div class="field"><label>Tag Expires</label><input name="registration_expires" value="' + esc(x.registration_expires || "") + '" placeholder="YYYY-MM-DD" /></div>' +
        '<div class="field"><label>Lienholder / Title</label><input name="lienholder" value="' + esc(x.lienholder || "") + '" /></div></div>' +
        '<div class="field"><label>Tire Size</label><input name="tire_size" value="' + esc(x.tire_size || "") + '" /></div>' +
        '<div class="field-grid"><div class="field"><label>Front PSI</label><input name="tire_psi_front" type="number" value="' + esc(x.tire_psi_front ?? "") + '" /></div>' +
        '<div class="field"><label>Rear PSI</label><input name="tire_psi_rear" type="number" value="' + esc(x.tire_psi_rear ?? "") + '" /></div></div>' +
        '<div class="field-grid"><div class="field"><label>Lug Torque</label><input name="lug_torque" value="' + esc(x.lug_torque || "") + '" /></div>' +
        '<div class="field"><label>Last Alignment</label><input name="last_alignment_date" value="' + esc(x.last_alignment_date || "") + '" placeholder="YYYY-MM-DD" /></div></div>' +
        '<div class="field"><label>Warranty Notes</label><input name="warranty_summary" value="' + esc(x.warranty_summary || "") + '" /></div>' +
        '<button class="btn-primary" type="submit">Save Ownership Vault</button></form>');
  }

  async function openRecallsSheet() {
    const v = activeVehicle();
    openSheet("LIVE FEDERAL NHTSA CHECK", vehicleName(v) + " Recalls", '<div class="loading-stage">Checking NHTSA federal database…</div>');
    const data = await fetchRecalls(v, false);
    const body = document.getElementById("sheetBody");
    if (!data) {
      body.innerHTML = '<div class="spec-row"><div><div class="spec-row-val">Add Year &amp; Model to Check Recalls</div><div class="spec-row-note">Tap Edit Vehicle to set the year or VIN.</div></div></div>';
      return;
    }
    if (data.count === 0) {
      body.innerHTML = '<div class="spec-row"><div><div class="spec-row-val" style="color:var(--emerald)">0 Open Recalls Found</div><div class="spec-row-note">Checked live against NHTSA for ' + esc(data.year) + " " + esc(data.make) + " " + esc(data.model) + ".</div></div></div>";
      return;
    }
    body.innerHTML = data.recalls.map((rc) =>
      '<div class="recall-card"><div class="recall-num">CAMPAIGN ' + esc(rc.campaign) + " · " + esc(rc.date) + "</div>" +
      '<div class="spec-row-val">' + esc(rc.component) + "</div>" +
      '<div class="spec-row-note">' + esc(rc.summary) + "</div>" +
      (rc.remedy ? '<div class="spec-row-note" style="color:var(--emerald)"><strong>Remedy:</strong> ' + esc(rc.remedy) + "</div>" : "") +
      "</div>"
    ).join("");
  }

  function openScanSheet() {
    const v = activeVehicle();
    openSheet("CLOUD RECEIPTS", "Scan Receipt",
      '<form id="docUploadForm" style="display:flex;flex-direction:column;gap:8px;">' +
        '<div class="field"><label>Document Title</label><input id="docTitle" required placeholder="e.g. Tire Receipt" /></div>' +
        '<div class="field"><label>Category</label><select id="docCat"><option>Receipt</option><option>Insurance</option><option>Registration</option><option>Window Sticker</option></select></div>' +
        '<div class="field"><label>Photo or PDF (max 6 MB)</label><input id="docFile" type="file" accept="image/*,application/pdf" capture="environment" required /></div>' +
        '<button class="btn-primary" type="submit">Upload to Cloud Vault</button></form>' +
      '<div class="spec-row-note">' + esc(vehicleName(v)) + "</div>");
  }

  function openEditVehicleSheet(isNew = false) {
    const v = isNew ? {} : activeVehicle();
    openSheet(isNew ? "ADD TO COLLECTION" : "VEHICLE PROFILE", isNew ? "Add Vehicle" : "Edit " + vehicleName(v),
      '<form id="vehicleForm" data-is-new="' + (isNew ? "1" : "0") + '" style="display:flex;flex-direction:column;gap:10px;">' +
        '<div class="field-grid"><div class="field"><label>Year</label><input name="year" type="number" value="' + esc(v.year || "") + '" /></div>' +
        '<div class="field"><label>Make</label><input name="make" required value="' + esc(v.make || "") + '" /></div></div>' +
        '<div class="field-grid"><div class="field"><label>Model</label><input name="model" required value="' + esc(v.model || "") + '" /></div>' +
        '<div class="field"><label>Trim</label><input name="trim" value="' + esc(v.trim || "") + '" /></div></div>' +
        '<div class="field-grid"><div class="field"><label>Engine / Powertrain</label><input name="engine" value="' + esc(v.engine || "") + '" /></div>' +
        '<div class="field"><label>Odometer</label><input name="odometer" type="number" value="' + esc(v.odometer ?? "") + '" /></div></div>' +
        '<div class="field"><label>VIN</label><input name="vin" value="' + esc(v.vin || "") + '" /></div>' +
        '<button class="btn-primary" type="submit">' + (isNew ? "Add to Garage" : "Save Changes") + "</button></form>");
  }

  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result || ""));
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }

  document.addEventListener("click", async (e) => {
    const tab = e.target.closest("[data-tab]");
    if (tab) { setTab(tab.dataset.tab); return; }

    const selVeh = e.target.closest("[data-select-veh]");
    if (selVeh) { selectVehicle(selVeh.dataset.selectVeh); return; }

    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) { copyText(copyBtn.dataset.copy, copyBtn.dataset.copyLabel); return; }

    const hsBtn = e.target.closest("[data-hotspot]");
    if (hsBtn) { openHotspotSheet(hsBtn.dataset.hotspot); return; }

    const remBtn = e.target.closest("[data-reminder]");
    if (remBtn) { openReminderSheet(remBtn.dataset.reminder); return; }

    const markBtn = e.target.closest("[data-mark-done]");
    if (markBtn) { openLogServiceSheet(markBtn.dataset.markDone); return; }

    const delDoc = e.target.closest("[data-del-doc]");
    if (delDoc) {
      await fetch(API + "/api/docs/" + encodeURIComponent(delDoc.dataset.delDoc), { method: "DELETE" });
      await loadGarage();
      showToast("Document removed");
      return;
    }

    const delSvc = e.target.closest("[data-del-svc]");
    if (delSvc) {
      await fetch(API + "/api/services/" + encodeURIComponent(delSvc.dataset.delSvc), { method: "DELETE" });
      await loadGarage();
      showToast("Service removed");
      return;
    }

    const actBtn = e.target.closest("[data-action]");
    if (!actBtn) return;
    const a = actBtn.dataset.action;
    if (a === "log") openLogServiceSheet();
    else if (a === "miles") openMilesSheet();
    else if (a === "vault") openVaultSheet();
    else if (a === "recalls") openRecallsSheet();
    else if (a === "scan") openScanSheet();
    else if (a === "all-specs") openAllSpecsSheet();
    else if (a === "edit-veh") openEditVehicleSheet(false);
    else if (a === "vault-tab") setTab("vault");
    else if (a === "mechanic-tab") { closeSheet(); setTab("mechanic"); }
    else if (a === "shopcard") { closeSheet(); setTab("mechanic"); }
  });

  document.addEventListener("submit", async (e) => {
    const v = activeVehicle();
    if (e.target.id === "milesForm") {
      e.preventDefault();
      const odo = Number(document.getElementById("odoInput").value);
      await fetch(API + "/api/vehicles/" + encodeURIComponent(v.id), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ odometer: odo }),
      });
      closeSheet();
      await loadGarage();
      showToast("Odometer updated to " + fmtNum(odo) + " mi");
    } else if (e.target.id === "logServiceForm") {
      e.preventDefault();
      const remId = document.getElementById("svcRem").value || null;
      const service_type = document.getElementById("svcType").value.trim();
      const service_date = document.getElementById("svcDate").value;
      const mileageRaw = document.getElementById("svcMiles").value;
      const costRaw = document.getElementById("svcCost").value;
      const shop_name = document.getElementById("svcShop").value.trim();
      const notes = document.getElementById("svcNotes").value.trim();
      const file = document.getElementById("svcReceipt").files?.[0];
      await fetch(API + "/api/vehicles/" + encodeURIComponent(v.id) + "/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reminder_id: remId,
          service_type,
          service_date,
          mileage: mileageRaw ? Number(mileageRaw) : null,
          cost_cents: costRaw ? Math.round(Number(costRaw) * 100) : 0,
          shop_name,
          notes,
        }),
      });
      if (file) {
        const b64 = await fileToBase64(file);
        await fetch(API + "/api/vehicles/" + encodeURIComponent(v.id) + "/docs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: service_type + " (" + service_date + ")", category: "Receipt", mimeType: file.type || "image/jpeg", dataBase64: b64 }),
        });
      }
      closeSheet();
      await loadGarage();
      setTab("history");
      showToast("Service saved");
    } else if (e.target.id === "vaultForm") {
      e.preventDefault();
      const payload = Object.fromEntries(new FormData(e.target).entries());
      await fetch(API + "/api/vehicles/" + encodeURIComponent(v.id) + "/vault", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      closeSheet();
      await loadGarage();
      showToast("Ownership vault saved");
    } else if (e.target.id === "docUploadForm") {
      e.preventDefault();
      const title = document.getElementById("docTitle").value.trim() || "Receipt";
      const category = document.getElementById("docCat").value;
      const file = document.getElementById("docFile").files?.[0];
      if (!file) return;
      const b64 = await fileToBase64(file);
      await fetch(API + "/api/vehicles/" + encodeURIComponent(v.id) + "/docs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, category, mimeType: file.type || "image/jpeg", dataBase64: b64 }),
      });
      closeSheet();
      await loadGarage();
      setTab("history");
      showToast("Document saved to cloud");
    } else if (e.target.id === "vehicleForm") {
      e.preventDefault();
      const isNew = e.target.dataset.isNew === "1";
      const payload = Object.fromEntries(new FormData(e.target).entries());
      const url = isNew ? API + "/api/vehicles" : API + "/api/vehicles/" + encodeURIComponent(v.id);
      const res = await fetch(url, {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      closeSheet();
      if (isNew && data.vehicle?.id) state.activeId = data.vehicle.id;
      await loadGarage();
      showToast(isNew ? "Vehicle added" : "Vehicle updated");
    }
  });

  document.getElementById("themeBtn").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });
  document.getElementById("addVehicleBtn").addEventListener("click", () => openEditVehicleSheet(true));
  document.getElementById("sheetClose").addEventListener("click", closeSheet);
  document.getElementById("sheetBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "sheetBackdrop") closeSheet();
  });

  applyTheme(state.theme);
  loadGarage().catch((err) => {
    document.getElementById("showroomView").innerHTML = '<div class="loading-stage">Could not load garage: ' + esc(err.message) + "</div>";
  });
})();
