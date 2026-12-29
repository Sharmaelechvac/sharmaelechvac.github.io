// Sharma Daily NEC Drill — local storage plus dedicated cross-device sync.
// Isolated from Tool Tracker and CRM storage.
(function () {
  var STORAGE_KEY = "sharmaNecDrill.state.v1";
  var THEME_KEY = "sharmaNecDrill.theme";
  var VERSION_KEY = "sharmaNecDrill.remoteVersion";
  var ENDPOINT = "https://sharma-nec-drill-sync.sharma-crew.workers.dev";
  var pushTimer = null;
  var pushing = false;
  var onRemote = null;

  function todayKey() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function defaultMemberState(name) {
    return {
      name: name,
      streak: 0,
      bestStreak: 0,
      lastCompletedDate: null,
      history: [],
      sectionStats: {},
      questionStats: {},
      inProgress: null
    };
  }

  function createDefaultState() {
    return {
      version: 1,
      activeMember: null,
      members: { "Roberto": defaultMemberState("Roberto") },
      customQuestions: []
    };
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return createDefaultState();
      if (!parsed.members || typeof parsed.members !== "object") {
        parsed.members = { "Roberto": defaultMemberState("Roberto") };
      }
      if (!parsed.members["Roberto"]) parsed.members["Roberto"] = defaultMemberState("Roberto");
      if (!Array.isArray(parsed.customQuestions)) parsed.customQuestions = [];
      return parsed;
    } catch (e) {
      return createDefaultState();
    }
  }

  function persistLocal(state) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function historyKey(h) {
    return [h.date || "", h.mode || "", h.summary || "", h.score || 0, h.total || 0].join("|");
  }

  function mergeStats(a, b) {
    var out = {};
    [a || {}, b || {}].forEach(function (src) {
      Object.keys(src).forEach(function (k) {
        if (!out[k]) out[k] = { seen: 0, missed: 0, topic: src[k].topic, lastSeen: src[k].lastSeen || null };
        out[k].seen = Math.max(out[k].seen || 0, src[k].seen || 0);
        out[k].missed = Math.max(out[k].missed || 0, src[k].missed || 0);
        if (src[k].topic) out[k].topic = src[k].topic;
        if (src[k].lastSeen && (!out[k].lastSeen || src[k].lastSeen > out[k].lastSeen)) out[k].lastSeen = src[k].lastSeen;
      });
    });
    return out;
  }

  function mergeMember(local, remote) {
    var base = defaultMemberState((local && local.name) || (remote && remote.name) || "Crew");
    var a = local || base;
    var b = remote || base;
    var seen = {};
    var history = [];
    (a.history || []).concat(b.history || []).forEach(function (h) {
      var k = historyKey(h);
      if (seen[k]) return;
      seen[k] = true;
      history.push(h);
    });
    history.sort(function (x, y) { return String(y.date).localeCompare(String(x.date)); });
    var lastA = a.lastCompletedDate || "";
    var lastB = b.lastCompletedDate || "";
    return {
      name: a.name || b.name,
      streak: Math.max(a.streak || 0, b.streak || 0),
      bestStreak: Math.max(a.bestStreak || 0, b.bestStreak || 0),
      lastCompletedDate: lastA > lastB ? lastA : (lastB || null),
      history: history,
      sectionStats: mergeStats(a.sectionStats, b.sectionStats),
      questionStats: mergeStats(a.questionStats, b.questionStats),
      inProgress: a.inProgress || null,
      randomPractice: a.randomPractice || null
    };
  }

  function mergeRemote(local, remote) {
    if (!remote || !remote.members) return local;
    var names = {};
    Object.keys(local.members || {}).forEach(function (n) { names[n] = true; });
    Object.keys(remote.members || {}).forEach(function (n) { names[n] = true; });
    var members = {};
    Object.keys(names).forEach(function (n) {
      members[n] = mergeMember(local.members[n], remote.members[n]);
    });
    var ids = {};
    var custom = [];
    (local.customQuestions || []).concat(remote.customQuestions || []).forEach(function (q) {
      if (!q || !q.id || ids[q.id]) return;
      ids[q.id] = true;
      custom.push(q);
    });
    local.members = members;
    local.customQuestions = custom;
    return local;
  }

  function sharedPayload(state) {
    var members = {};
    Object.keys(state.members || {}).forEach(function (n) {
      var m = state.members[n] || {};
      members[n] = {
        name: m.name || n,
        streak: m.streak || 0,
        bestStreak: m.bestStreak || 0,
        lastCompletedDate: m.lastCompletedDate || null,
        history: m.history || [],
        sectionStats: m.sectionStats || {},
        questionStats: m.questionStats || {}
      };
    });
    return { members: members, customQuestions: state.customQuestions || [] };
  }

  function getRemoteVersion() {
    try { return Number(localStorage.getItem(VERSION_KEY) || 0) || 0; } catch (e) { return 0; }
  }
  function setRemoteVersion(v) {
    try { localStorage.setItem(VERSION_KEY, String(v || 0)); } catch (e) {}
  }

  function pull() {
    return fetch(ENDPOINT + "/state", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (remote) {
      if (!remote || !remote.ok) return null;
      setRemoteVersion(remote.version || 0);
      var local = loadState();
      mergeRemote(local, remote);
      persistLocal(local);
      if (typeof onRemote === "function") onRemote(local);
      return local;
    }).catch(function () { return null; });
  }

  function push(state) {
    if (pushing) return Promise.resolve();
    pushing = true;
    return fetch(ENDPOINT + "/state", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (remote) {
      var merged = mergeRemote(state, remote && remote.ok ? remote : null);
      persistLocal(merged);
      var body = sharedPayload(merged);
      body.baseVersion = remote && typeof remote.version === "number" ? remote.version : 0;
      return fetch(ENDPOINT + "/state", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      }).then(function (r) { return r.json().then(function (j) { return { status: r.status, body: j }; }); });
    }).then(function (res) {
      if (res && res.body && res.body.ok) setRemoteVersion(res.body.version);
      if (res && res.status === 409 && res.body && res.body.current) {
        mergeRemote(state, res.body.current);
        persistLocal(state);
        pushing = false;
        return push(state);
      }
    }).catch(function () {}).then(function () { pushing = false; });
  }

  function saveState(state) {
    persistLocal(state);
    clearTimeout(pushTimer);
    pushTimer = setTimeout(function () { push(state); }, 400);
  }

  function exportJson(state) { return JSON.stringify(state, null, 2); }

  function importJson(jsonText) {
    var parsed = JSON.parse(jsonText);
    if (!parsed || !parsed.members || typeof parsed.members !== "object") throw new Error("Invalid NEC Drill backup file");
    saveState(parsed);
    return parsed;
  }

  function getTheme() {
    try { return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light"; } catch (e) { return "light"; }
  }

  function setTheme(theme) {
    var t = theme === "dark" ? "dark" : "light";
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    if (t === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    var meta = document.getElementById("themeColor");
    if (meta) meta.setAttribute("content", "#162B5A");
  }

  window.NecSync = {
    STORAGE_KEY: STORAGE_KEY,
    ENDPOINT: ENDPOINT,
    todayKey: todayKey,
    defaultMemberState: defaultMemberState,
    createDefaultState: createDefaultState,
    loadState: loadState,
    saveState: saveState,
    pull: pull,
    push: push,
    onRemote: function (fn) { onRemote = fn; },
    exportJson: exportJson,
    importJson: importJson,
    getTheme: getTheme,
    setTheme: setTheme
  };
})();
