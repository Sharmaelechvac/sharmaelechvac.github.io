(function () {
  "use strict";

  var API_BASE = "https://sharma-budget-sheet-api.sharma-crew.workers.dev";
  var TOKEN_KEY = "sharmaBudgetSheet.token";
  var THEME_KEY = "sharmaBudgetSheet.theme";

  var state = {
    token: "",
    budgets: [],
    clientLogos: {},
    search: "",
    trade: "all",
    category: "all",
    builder: "all",
    openIds: new Set(),
    editTrade: "electrical",
    editCategory: "residential",
    deleteArmed: false,
  };

  var els = {
    gateView: document.getElementById("gateView"),
    mainView: document.getElementById("mainView"),
    addModelBtn: document.getElementById("addModelBtn"),
    settingsBtn: document.getElementById("settingsBtn"),
    loginForm: document.getElementById("loginForm"),
    passcodeInput: document.getElementById("passcodeInput"),
    togglePassBtn: document.getElementById("togglePassBtn"),
    gateError: document.getElementById("gateError"),
    unlockBtn: document.getElementById("unlockBtn"),
    searchInput: document.getElementById("searchInput"),
    searchClearBtn: document.getElementById("searchClearBtn"),
    pillRow: document.getElementById("pillRow"),
    builderPills: document.getElementById("builderPills"),
    listMeta: document.getElementById("listMeta"),
    budgetList: document.getElementById("budgetList"),
    emptyState: document.getElementById("emptyState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    settingsSheet: document.getElementById("settingsSheet"),
    lockSettingRow: document.getElementById("lockSettingRow"),
    lockNowBtn: document.getElementById("lockNowBtn"),
    editSheet: document.getElementById("editSheet"),
    editSheetTitle: document.getElementById("editSheetTitle"),
    editForm: document.getElementById("editForm"),
    editId: document.getElementById("editId"),
    editClient: document.getElementById("editClient"),
    clientDatalist: document.getElementById("clientDatalist"),
    editModel: document.getElementById("editModel"),
    editPrice: document.getElementById("editPrice"),
    editSqft: document.getElementById("editSqft"),
    editSpecs: document.getElementById("editSpecs"),
    editQuoteRef: document.getElementById("editQuoteRef"),
    editQuoteDate: document.getElementById("editQuoteDate"),
    editNotes: document.getElementById("editNotes"),
    drawRows: document.getElementById("drawRows"),
    adderRows: document.getElementById("adderRows"),
    addDrawRowBtn: document.getElementById("addDrawRowBtn"),
    addAdderRowBtn: document.getElementById("addAdderRowBtn"),
    editError: document.getElementById("editError"),
    deleteBudgetBtn: document.getElementById("deleteBudgetBtn"),
    saveBudgetBtn: document.getElementById("saveBudgetBtn"),
    toast: document.getElementById("toast"),
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function fmtMoney(n) {
    if (n === null || n === undefined || isNaN(Number(n))) return "TBD";
    var num = Number(n);
    var hasCents = Math.round(num * 100) % 100 !== 0;
    return "$" + num.toLocaleString("en-US", {
      minimumFractionDigits: hasCents ? 2 : 0,
      maximumFractionDigits: hasCents ? 2 : 0,
    });
  }

  function initialsOf(name) {
    var parts = String(name || "").replace(/[^A-Za-z0-9 ]+/g, " ").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "SE";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  var toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.classList.add("hidden");
    }, 2600);
  }

  /* ---------------- THEME ---------------- */
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(t) {
    var isDark = t === "dark";
    if (isDark) document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    try { localStorage.setItem(THEME_KEY, isDark ? "dark" : "light"); } catch (e) {}
    var meta = document.getElementById("themeColor");
    if (meta) meta.setAttribute("content", isDark ? "#111622" : "#162B5A");
    syncThemeButtons();
  }

  function syncThemeButtons() {
    var t = currentTheme();
    document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-theme-set") === t);
    });
  }

  /* ---------------- API CLIENT ---------------- */
  async function api(path, opts) {
    opts = opts || {};
    var headers = Object.assign({ "Content-Type": "application/json" }, opts.headers || {});
    if (state.token) headers["Authorization"] = "Bearer " + state.token;
    var res = await fetch(API_BASE + path, {
      method: opts.method || "GET",
      headers: headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined,
      cache: "no-store",
    });
    var data = null;
    try { data = await res.json(); } catch (e) {}
    if (res.status === 401 && path !== "/api/auth/login") {
      clearSession();
      showGate("Session expired. Enter passcode to unlock.");
    }
    return { ok: res.ok, status: res.status, data: data };
  }

  function saveToken(tok) {
    state.token = tok || "";
    try {
      if (tok) localStorage.setItem(TOKEN_KEY, tok);
      else localStorage.removeItem(TOKEN_KEY);
    } catch (e) {}
  }

  function clearSession() {
    saveToken("");
    state.budgets = [];
    state.clientLogos = {};
    state.openIds.clear();
  }

  function showGate(errMsg) {
    els.gateView.classList.remove("hidden");
    els.mainView.classList.add("hidden");
    els.addModelBtn.classList.add("hidden");
    els.lockSettingRow.classList.add("hidden");
    if (errMsg) {
      els.gateError.textContent = errMsg;
      els.gateError.classList.remove("hidden");
    } else {
      els.gateError.classList.add("hidden");
    }
    els.passcodeInput.value = "";
  }

  function showMain() {
    els.gateView.classList.add("hidden");
    els.mainView.classList.remove("hidden");
    els.addModelBtn.classList.remove("hidden");
    els.lockSettingRow.classList.remove("hidden");
  }

  async function loadBudgets() {
    var r = await api("/api/budgets");
    if (!r.ok || !r.data || !r.data.ok) {
      if (r.status !== 401) showToast("Could not load budget sheet.");
      return false;
    }
    state.budgets = r.data.budgets || [];
    state.clientLogos = r.data.clientLogos || {};
    rebuildBuilderPills();
    rebuildClientDatalist();
    renderList();
    return true;
  }

  /* ---------------- BUILDER PILLS & DATALIST ---------------- */
  function rebuildBuilderPills() {
    var counts = new Map();
    state.budgets.forEach(function (b) {
      counts.set(b.client, (counts.get(b.client) || 0) + 1);
    });
    var sorted = Array.from(counts.entries()).sort(function (a, b) {
      return b[1] - a[1] || a[0].localeCompare(b[0]);
    });
    var html = '<button type="button" class="pill' + (state.builder === "all" ? " active" : "") + '" data-builder="all">All Builders</button>';
    sorted.forEach(function (entry) {
      var name = entry[0];
      var active = state.builder === name ? " active" : "";
      html += '<button type="button" class="pill' + active + '" data-builder="' + esc(name) + '">' + esc(name) + "</button>";
    });
    els.builderPills.innerHTML = html;
  }

  function rebuildClientDatalist() {
    var names = Array.from(new Set(state.budgets.map(function (b) { return b.client; }))).sort();
    els.clientDatalist.innerHTML = names.map(function (n) {
      return '<option value="' + esc(n) + '">';
    }).join("");
  }

  /* ---------------- FILTER & RENDER ---------------- */
  function matchesFilter(b) {
    if (state.trade !== "all" && b.trade !== state.trade) return false;
    if (state.category !== "all" && b.category !== state.category) return false;
    if (state.builder !== "all" && b.client !== state.builder) return false;
    if (state.search) {
      var q = state.search.toLowerCase();
      var hay = [
        b.client, b.model, b.trade, b.category, b.sqft, b.specs, b.quoteRef, b.notes,
        (b.adders || []).map(function (a) { return a.label + " " + (a.note || ""); }).join(" "),
      ].join(" ").toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  }

  function renderTradeItem(b) {
    var isOpen = state.openIds.has(b.id);
    var tradeLabel = b.trade === "hvac" ? "HVAC" : "Electrical";
    var priceStr = fmtMoney(b.basePrice);
    var priceCls = b.basePrice === null || b.basePrice === undefined ? "trade-price tbd" : "trade-price";

    var hints = [];
    if (b.draws && b.draws.length) hints.push(b.draws.length + (b.draws.length === 1 ? " draw" : " draws"));
    if (b.adders && b.adders.length) hints.push(b.adders.length + (b.adders.length === 1 ? " option" : " options"));
    if (b.quoteRef) hints.push(b.quoteRef);

    var drawerBlocks = "";

    if (b.draws && b.draws.length) {
      drawerBlocks += '<div class="drawer-block"><div class="drawer-label">Draw Splits</div>';
      b.draws.forEach(function (d) {
        var lbl = String(d.label || "Progress Draw").replace(/\bdeposit\b/gi, "Mobilization");
        var pctTxt = d.pct !== null && d.pct !== undefined ? " (" + d.pct + "%)" : "";
        drawerBlocks += '<div class="kv-row"><span class="kv-left">' + esc(lbl + pctTxt) + '</span><span class="kv-val">' + esc(fmtMoney(d.amount)) + "</span></div>";
      });
      drawerBlocks += "</div>";
    }

    if (b.adders && b.adders.length) {
      drawerBlocks += '<div class="drawer-block"><div class="drawer-label">Options &amp; Adders</div>';
      b.adders.forEach(function (a) {
        var sub = a.note ? '<span class="kv-note">' + esc(a.note) + "</span>" : "";
        var pVal = a.price < 0 ? "-" + fmtMoney(Math.abs(a.price)) : fmtMoney(a.price);
        drawerBlocks += '<div class="kv-row"><span class="kv-left">' + esc(a.label) + sub + '</span><span class="kv-val">' + esc(pVal) + "</span></div>";
      });
      drawerBlocks += "</div>";
    }

    if (b.notes) {
      drawerBlocks += '<div class="drawer-block"><div class="drawer-label">Notes</div><p class="drawer-notes">' + esc(b.notes) + "</p></div>";
    }

    if (!drawerBlocks) {
      drawerBlocks = '<div class="drawer-block"><p class="drawer-notes">Verified base price on file. Tap Edit to add draw splits or options.</p></div>';
    }

    var footParts = [];
    if (b.quoteRef) footParts.push(b.quoteRef);
    if (b.quoteDate) footParts.push(b.quoteDate);
    footParts.push("0% Tax");

    return (
      '<div class="trade-item' + (isOpen ? " open" : "") + '" data-id="' + esc(b.id) + '">' +
        '<button type="button" class="trade-row" data-toggle-id="' + esc(b.id) + '" aria-expanded="' + (isOpen ? "true" : "false") + '">' +
          '<div class="trade-left">' +
            '<div class="trade-badge-line">' +
              '<span class="trade-badge ' + esc(b.trade) + '">' + tradeLabel + "</span>" +
              (b.specs ? '<span class="trade-spec">' + esc(b.specs) + "</span>" : "") +
            "</div>" +
            (hints.length ? '<span class="trade-meta-hint">' + esc(hints.join(" · ")) + "</span>" : "") +
          "</div>" +
          '<div class="trade-right">' +
            '<span class="' + priceCls + '">' + esc(priceStr) + "</span>" +
            '<svg class="trade-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>' +
          "</div>" +
        "</button>" +
        '<div class="trade-drawer">' +
          drawerBlocks +
          '<div class="drawer-footer">' +
            '<span class="quote-foot">' + esc(footParts.join(" · ")) + "</span>" +
            '<button type="button" class="btn-edit-row" data-edit-id="' + esc(b.id) + '">Edit</button>' +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function renderList() {
    var filtered = state.budgets.filter(matchesFilter);
    var elecCount = 0;
    var hvacCount = 0;
    filtered.forEach(function (b) {
      if (b.trade === "hvac") hvacCount++;
      else elecCount++;
    });

    if (!filtered.length) {
      els.listMeta.textContent = "0 matching entries";
      els.budgetList.innerHTML = "";
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");

    // Group by Client -> Model (Electrical & HVAC stay strictly separate rows inside each model card; NEVER summed!)
    var clientGroups = new Map();
    filtered.forEach(function (b) {
      if (!clientGroups.has(b.client)) clientGroups.set(b.client, new Map());
      var mMap = clientGroups.get(b.client);
      if (!mMap.has(b.model)) {
        mMap.set(b.model, { model: b.model, client: b.client, category: b.category, sqft: b.sqft || "", rows: [] });
      }
      var card = mMap.get(b.model);
      if (!card.sqft && b.sqft) card.sqft = b.sqft;
      card.rows.push(b);
    });

    var totalClients = clientGroups.size;
    els.listMeta.textContent = totalClients + " " + (totalClients === 1 ? "builder" : "builders") +
      " · " + elecCount + " Electrical · " + hvacCount + " HVAC";

    // Sort builders by verified model count descending, then alphabetically (zero hardcoded client names in static JS)
    var orderedClients = Array.from(clientGroups.keys()).sort(function (a, b) {
      var ca = clientGroups.get(a).size;
      var cb = clientGroups.get(b).size;
      if (cb !== ca) return cb - ca;
      return a.localeCompare(b);
    });

    var html = "";
    orderedClients.forEach(function (cname) {
      var mMap = clientGroups.get(cname);
      var models = Array.from(mMap.values()).sort(function (a, b) {
        return a.model.localeCompare(b.model);
      });
      var logoUri = state.clientLogos[cname];
      var avatarHtml = logoUri
        ? '<span class="builder-avatar"><img src="' + esc(logoUri) + '" alt="" loading="lazy"></span>'
        : '<span class="builder-avatar builder-initials">' + esc(initialsOf(cname)) + "</span>";

      html += '<section class="builder-group">' +
        '<div class="builder-hdr">' +
          avatarHtml +
          '<span class="builder-name">' + esc(cname) + "</span>" +
          '<span class="builder-count">' + models.length + (models.length === 1 ? " model" : " models") + "</span>" +
        "</div>" +
        '<div class="model-grid">';

      models.forEach(function (card) {
        // Always order Electrical row first, HVAC row second — strictly separated, never summed
        card.rows.sort(function (a, b) {
          if (a.trade === b.trade) return 0;
          return a.trade === "electrical" ? -1 : 1;
        });
        var subParts = [esc(card.client)];
        if (card.sqft) subParts.push(esc(card.sqft));
        var catBadge = card.category === "commercial" ? '<span class="cat-tag">Commercial</span>' : "";

        html += '<article class="model-card">' +
          '<div class="model-head">' +
            '<h3 class="model-name">' + esc(card.model) + "</h3>" +
            '<div class="model-sub"><span>' + subParts.join(" · ") + "</span>" + catBadge + "</div>" +
          "</div>" +
          '<div class="trade-rows">' +
            card.rows.map(renderTradeItem).join("") +
          "</div>" +
        "</article>";
      });

      html += "</div></section>";
    });

    els.budgetList.innerHTML = html;
  }

  /* ---------------- ADD / EDIT BOTTOM SHEET ---------------- */
  function syncEditSegs() {
    document.querySelectorAll("[data-edit-trade]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-edit-trade") === state.editTrade);
    });
    document.querySelectorAll("[data-edit-cat]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-edit-cat") === state.editCategory);
    });
  }

  function appendDrawRow(d) {
    d = d || {};
    var row = document.createElement("div");
    row.className = "sub-row";
    row.innerHTML =
      '<input type="text" class="dr-label" placeholder="Rough-In / Trim-Out" value="' + esc(d.label || "") + '">' +
      '<input type="text" class="dr-pct" inputmode="decimal" placeholder="%" value="' + esc(d.pct != null ? d.pct : "") + '">' +
      '<input type="text" class="dr-amt" inputmode="decimal" placeholder="$ Amount" value="' + esc(d.amount != null ? d.amount : "") + '">' +
      '<button type="button" class="sub-del" aria-label="Remove draw">&times;</button>';
    row.querySelector(".sub-del").addEventListener("click", function () { row.remove(); });
    els.drawRows.appendChild(row);
  }

  function appendAdderRow(a) {
    a = a || {};
    var row = document.createElement("div");
    row.className = "sub-row";
    row.innerHTML =
      '<input type="text" class="ad-label" placeholder="Option / Adder" value="' + esc(a.label || "") + '">' +
      '<input type="text" class="ad-unit" placeholder="each" value="' + esc(a.unit || "each") + '">' +
      '<input type="text" class="ad-price" inputmode="decimal" placeholder="$ Price" value="' + esc(a.price != null ? a.price : "") + '">' +
      '<button type="button" class="sub-del" aria-label="Remove option">&times;</button>';
    row.querySelector(".sub-del").addEventListener("click", function () { row.remove(); });
    els.adderRows.appendChild(row);
  }

  function openEditSheet(budget) {
    state.deleteArmed = false;
    els.editError.classList.add("hidden");
    els.drawRows.innerHTML = "";
    els.adderRows.innerHTML = "";

    if (budget) {
      els.editSheetTitle.textContent = "Edit Model Price";
      els.editId.value = budget.id;
      state.editTrade = budget.trade === "hvac" ? "hvac" : "electrical";
      state.editCategory = budget.category === "commercial" ? "commercial" : "residential";
      els.editClient.value = budget.client || "";
      els.editModel.value = budget.model || "";
      els.editPrice.value = budget.basePrice != null ? String(budget.basePrice) : "";
      els.editSqft.value = budget.sqft || "";
      els.editSpecs.value = budget.specs || "";
      els.editQuoteRef.value = budget.quoteRef || "";
      els.editQuoteDate.value = budget.quoteDate || "";
      els.editNotes.value = budget.notes || "";
      (budget.draws || []).forEach(appendDrawRow);
      (budget.adders || []).forEach(appendAdderRow);
      els.deleteBudgetBtn.textContent = "Delete";
      els.deleteBudgetBtn.classList.remove("hidden");
    } else {
      els.editSheetTitle.textContent = "Add Model Price";
      els.editId.value = "";
      state.editTrade = state.trade === "hvac" ? "hvac" : "electrical";
      state.editCategory = state.category === "commercial" ? "commercial" : "residential";
      els.editClient.value = state.builder !== "all" ? state.builder : "";
      els.editModel.value = "";
      els.editPrice.value = "";
      els.editSqft.value = "";
      els.editSpecs.value = "";
      els.editQuoteRef.value = "";
      els.editQuoteDate.value = new Date().toISOString().slice(0, 10);
      els.editNotes.value = "";
      els.deleteBudgetBtn.classList.add("hidden");
    }
    syncEditSegs();
    els.editSheet.classList.remove("hidden");
  }

  function closeSheet(id) {
    var el = document.getElementById(id);
    if (el) el.classList.add("hidden");
  }

  /* ---------------- EVENT LISTENERS ---------------- */
  els.togglePassBtn.addEventListener("click", function () {
    var isPass = els.passcodeInput.type === "password";
    els.passcodeInput.type = isPass ? "text" : "password";
    els.togglePassBtn.textContent = isPass ? "Hide" : "Show";
  });

  els.loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    var code = els.passcodeInput.value.trim();
    if (!code) return;
    els.unlockBtn.disabled = true;
    els.unlockBtn.textContent = "Unlocking...";
    els.gateError.classList.add("hidden");
    try {
      var r = await api("/api/auth/login", { method: "POST", body: { passcode: code } });
      if (!r.ok || !r.data || !r.data.token) {
        els.gateError.textContent = (r.data && r.data.error) || "Incorrect passcode.";
        els.gateError.classList.remove("hidden");
        return;
      }
      saveToken(r.data.token);
      showMain();
      await loadBudgets();
    } catch (err) {
      els.gateError.textContent = "Connection error. Check signal and try again.";
      els.gateError.classList.remove("hidden");
    } finally {
      els.unlockBtn.disabled = false;
      els.unlockBtn.textContent = "Unlock";
    }
  });

  els.searchInput.addEventListener("input", function () {
    state.search = els.searchInput.value.trim();
    els.searchClearBtn.classList.toggle("hidden", !state.search);
    renderList();
  });

  els.searchClearBtn.addEventListener("click", function () {
    els.searchInput.value = "";
    state.search = "";
    els.searchClearBtn.classList.add("hidden");
    els.searchInput.focus();
    renderList();
  });

  els.pillRow.addEventListener("click", function (e) {
    var btn = e.target.closest("button.pill");
    if (!btn) return;
    if (btn.hasAttribute("data-trade")) {
      state.trade = btn.getAttribute("data-trade");
      els.pillRow.querySelectorAll("[data-trade]").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
    } else if (btn.hasAttribute("data-cat")) {
      state.category = btn.getAttribute("data-cat");
      els.pillRow.querySelectorAll("[data-cat]").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
    } else if (btn.hasAttribute("data-builder")) {
      state.builder = btn.getAttribute("data-builder");
      els.builderPills.querySelectorAll("[data-builder]").forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });
    }
    renderList();
  });

  els.resetFiltersBtn.addEventListener("click", function () {
    state.search = "";
    state.trade = "all";
    state.category = "all";
    state.builder = "all";
    els.searchInput.value = "";
    els.searchClearBtn.classList.add("hidden");
    els.pillRow.querySelectorAll("[data-trade]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-trade") === "all");
    });
    els.pillRow.querySelectorAll("[data-cat]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-cat") === "all");
    });
    rebuildBuilderPills();
    renderList();
  });

  els.budgetList.addEventListener("click", function (e) {
    var editBtn = e.target.closest("[data-edit-id]");
    if (editBtn) {
      var id = editBtn.getAttribute("data-edit-id");
      var rec = state.budgets.find(function (b) { return b.id === id; });
      if (rec) openEditSheet(rec);
      return;
    }
    var toggleBtn = e.target.closest("[data-toggle-id]");
    if (toggleBtn) {
      var tid = toggleBtn.getAttribute("data-toggle-id");
      if (state.openIds.has(tid)) state.openIds.delete(tid);
      else state.openIds.add(tid);
      var item = toggleBtn.closest(".trade-item");
      if (item) {
        var nowOpen = state.openIds.has(tid);
        item.classList.toggle("open", nowOpen);
        toggleBtn.setAttribute("aria-expanded", nowOpen ? "true" : "false");
      }
    }
  });

  els.addModelBtn.addEventListener("click", function () { openEditSheet(null); });
  els.settingsBtn.addEventListener("click", function () {
    syncThemeButtons();
    els.settingsSheet.classList.remove("hidden");
  });

  document.querySelectorAll("[data-close-sheet]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      closeSheet(btn.getAttribute("data-close-sheet"));
    });
  });

  [els.settingsSheet, els.editSheet].forEach(function (backdrop) {
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) backdrop.classList.add("hidden");
    });
  });

  document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(btn.getAttribute("data-theme-set"));
    });
  });

  els.lockNowBtn.addEventListener("click", async function () {
    closeSheet("settingsSheet");
    try { await api("/api/auth/logout", { method: "POST" }); } catch (e) {}
    clearSession();
    showGate("");
    showToast("Budget Sheet locked.");
  });

  document.querySelectorAll("[data-edit-trade]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.editTrade = btn.getAttribute("data-edit-trade");
      syncEditSegs();
    });
  });

  document.querySelectorAll("[data-edit-cat]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.editCategory = btn.getAttribute("data-edit-cat");
      syncEditSegs();
    });
  });

  els.addDrawRowBtn.addEventListener("click", function () { appendDrawRow({}); });
  els.addAdderRowBtn.addEventListener("click", function () { appendAdderRow({}); });

  els.editForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    els.editError.classList.add("hidden");
    var priceRaw = els.editPrice.value.replace(/[$,\s]/g, "");
    var basePrice = priceRaw === "" ? null : Number(priceRaw);
    if (basePrice !== null && (!isFinite(basePrice) || basePrice < 0)) {
      els.editError.textContent = "Base price must be a valid number or blank for TBD.";
      els.editError.classList.remove("hidden");
      return;
    }

    var draws = [];
    els.drawRows.querySelectorAll(".sub-row").forEach(function (r) {
      var lbl = r.querySelector(".dr-label").value.trim().replace(/\bdeposit\b/gi, "Mobilization");
      var pct = r.querySelector(".dr-pct").value.replace(/[%\s]/g, "");
      var amt = r.querySelector(".dr-amt").value.replace(/[$,\s]/g, "");
      if (lbl) {
        draws.push({
          label: lbl,
          pct: pct !== "" && isFinite(Number(pct)) ? Number(pct) : null,
          amount: amt !== "" && isFinite(Number(amt)) ? Number(amt) : null,
        });
      }
    });

    var adders = [];
    els.adderRows.querySelectorAll(".sub-row").forEach(function (r) {
      var lbl = r.querySelector(".ad-label").value.trim();
      var unit = r.querySelector(".ad-unit").value.trim() || "each";
      var pr = r.querySelector(".ad-price").value.replace(/[$,\s]/g, "");
      if (lbl) {
        adders.push({
          label: lbl,
          unit: unit,
          price: pr !== "" && isFinite(Number(pr)) ? Number(pr) : 0,
          note: "",
        });
      }
    });

    var payload = {
      client: els.editClient.value.trim(),
      category: state.editCategory,
      model: els.editModel.value.trim(),
      trade: state.editTrade,
      basePrice: basePrice,
      sqft: els.editSqft.value.trim(),
      specs: els.editSpecs.value.trim(),
      quoteRef: els.editQuoteRef.value.trim(),
      quoteDate: els.editQuoteDate.value.trim(),
      notes: els.editNotes.value.trim(),
      draws: draws,
      adders: adders,
    };

    els.saveBudgetBtn.disabled = true;
    els.saveBudgetBtn.textContent = "Saving...";
    try {
      var id = els.editId.value;
      var r = id
        ? await api("/api/budgets/" + encodeURIComponent(id), { method: "PUT", body: payload })
        : await api("/api/budgets", { method: "POST", body: payload });
      if (!r.ok || !r.data || !r.data.ok) {
        els.editError.textContent = (r.data && r.data.error) || "Could not save price.";
        els.editError.classList.remove("hidden");
        return;
      }
      closeSheet("editSheet");
      await loadBudgets();
      showToast(id ? "Model price updated." : "Model price added.");
    } catch (err) {
      els.editError.textContent = "Network error while saving.";
      els.editError.classList.remove("hidden");
    } finally {
      els.saveBudgetBtn.disabled = false;
      els.saveBudgetBtn.textContent = "Save Price";
    }
  });

  els.deleteBudgetBtn.addEventListener("click", async function () {
    var id = els.editId.value;
    if (!id) return;
    if (!state.deleteArmed) {
      state.deleteArmed = true;
      els.deleteBudgetBtn.textContent = "Tap again to Delete";
      return;
    }
    els.deleteBudgetBtn.disabled = true;
    try {
      var r = await api("/api/budgets/" + encodeURIComponent(id), { method: "DELETE" });
      if (!r.ok) {
        els.editError.textContent = (r.data && r.data.error) || "Could not delete record.";
        els.editError.classList.remove("hidden");
        return;
      }
      closeSheet("editSheet");
      await loadBudgets();
      showToast("Model entry deleted.");
    } finally {
      els.deleteBudgetBtn.disabled = false;
      state.deleteArmed = false;
    }
  });

  /* ---------------- BOOT ---------------- */
  async function boot() {
    syncThemeButtons();
    var saved = "";
    try { saved = localStorage.getItem(TOKEN_KEY) || ""; } catch (e) {}
    if (!saved) {
      showGate("");
      return;
    }
    state.token = saved;
    var me = await api("/api/auth/me");
    if (!me.ok) {
      clearSession();
      showGate("");
      return;
    }
    showMain();
    await loadBudgets();
  }

  boot();
})();
