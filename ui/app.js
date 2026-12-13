let cachedRunningApps = [];
let appState = {
  timer_active: false,
  remaining_seconds: 0,
  duration_minutes: 45,
};
let lastSigs = { logs: "", blocked: "", webs: "", yts: "", apps: "" };

async function callApi(method, ...args) {
  const resp = await fetch(`/api/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ args }),
  });
  const data = await resp.json();
  return data.result;
}

function toast(msg) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

document.querySelectorAll(".nav-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-pill").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.querySelector("nav [aria-current]")?.removeAttribute("aria-current");
    btn.setAttribute("aria-current","page");
    btn.classList.add("active");
    $('workspace').scrollTo(0,0);
    if(btn.dataset.tab==="plan") $("duration").value=$("minutesInput").value;
    if(btn.dataset.tab==="apps" && !scanning && !cachedRunningApps.length) catalog();
    document.getElementById(`view-${btn.dataset.tab}`).classList.add("active");
  });
});

document.querySelectorAll(".preset-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".preset-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    document.getElementById("minutesInput").value = chip.dataset.mins;
    updateTimerVisuals();
  });
});

function formatHMS(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
}

function renderState(s) {
  if (appState.timer_active !== Boolean(s.timer_active)) lastSigs.blocked = "";
  appState.session=s.session;
  appState.timer_active = Boolean(s.timer_active);
  updateStudio(s);
  appState.remaining_seconds = Number(s.remaining_seconds || 0);
  appState.duration_minutes = Number(s.duration_minutes || 45);
  updateTimerVisuals();

  const alarmOverlay = document.getElementById("alarmOverlay");
  if (s.alarm_ringing) {
    alarmOverlay.classList.remove("hidden");
    document.getElementById("alarmReasonText").textContent = s.alarm_reason || "Distraction detected.";
  } else {
    alarmOverlay.classList.add("hidden");
  }

  // Only re-render DOM lists when their serialized content actually changes
  const logs = s.slack_events || [];
  const logSig = JSON.stringify(logs);
  if (logSig !== lastSigs.logs) {
    lastSigs.logs = logSig;
    $("slackCount").textContent = logs.length;
    const logList = document.getElementById("slackLogList");
    logList.innerHTML = logs.length === 0
      ? `<div class="empty-state">${svg(icons[1])}<b>No distractions yet</b>Blocked attempts will appear here.</div>`
      : [...logs].reverse().map((ev) => `
          <div class="log-entry">
            <span class="log-time">${ev.timestamp}</span>
            <span class="log-reason">${String(ev.reason).replaceAll("<","&lt;")}</span>
            <span> — ${String(ev.detail || "").replaceAll("<","&lt;")}</span>
          </div>
        `).join("");
  }

  const blocked = s.blocked_apps || [];
  const blockedSig = JSON.stringify(blocked);
  if (blockedSig !== lastSigs.blocked) {
    lastSigs.blocked = blockedSig;
    renderBlocked(blocked);
    renderRunningApps();
  }

  for(const [key,items,parent,remove] of [['webs',s.allowed_websites,'allowedWebList',removeAllowedWeb],['yts',s.allowed_youtube_channels,'allowedYtList',removeAllowedYt]]){
    const sig=JSON.stringify(items);
    if(sig===lastSigs[key])continue;
    lastSigs[key]=sig;
    $(parent).replaceChildren();
    for(const item of items){
      const row=line(parent,item,'');
      const btn=document.createElement('button');
      btn.textContent='Remove';btn.onclick=()=>remove(item);row.append(btn);
    }
  }
}

async function syncLoop() {
  if (document.hidden) return;
  try {
    const s = await callApi("get_ui_state");
    renderState(s);
  } catch (_) {}
}

function displayVolume(value) {
  for (const id of ['alarmVolume','ringVolume']) {
    $(id).value = value;
    $(id+'Value').value = value+'%';
    $(id).setAttribute('aria-valuetext', value ? value+'%' : 'Muted');
  }
  $('previewAlarm').disabled = !value;
}

let volumeSave = Promise.resolve();
for (const id of ['alarmVolume','ringVolume']) {
  const slider = $(id);
  slider.oninput = () => displayVolume(slider.valueAsNumber);
  slider.onchange = () => {
    const level = slider.valueAsNumber;
    volumeSave = volumeSave.then(async () => {
      if (await callApi('set_alarm_volume',level) !== level) throw Error();
    }).catch(() => toast('Could not save alarm volume.'));
  };
}
$('previewAlarm').onclick = async () => {
  await volumeSave;
  if (!await callApi('preview_alarm')) toast('Could not play preview.');
};

async function initApp() {
  const s = await callApi("get_ui_state");
  document.getElementById("minutesInput").value = s.duration_minutes || 45;
  initStudio(s);
  document.getElementById("ntfyTopicInput").value = s.ntfy_topic || "";
  displayVolume(s.alarm_volume ?? 100);
  renderState(s);
  // Lightweight local 1s countdown tick (zero IPC cost)
  setInterval(() => {
    if (document.hidden || !appState.timer_active) return;
    if (appState.session?.pause_at) return;
    if (appState.remaining_seconds > 1) {
      appState.remaining_seconds -= 1;
      updateTimerVisuals();
    } else {
      syncLoop();
    }
  }, 1000);

  // Low-frequency Python state sync (every 5s, skipped when minimized/hidden)
  setInterval(syncLoop, 5000);
}

document.addEventListener("visibilitychange", () => {
  updateTimerVisuals();
  if (!document.hidden) syncLoop();
});

window.blockApp = async (exe, label) => {
  const result = await callApi("add_blocked_app", exe);
  if (!result.ok) return toast(result.error);
  toast(`Added ${label || exe}`);
  syncLoop();
};

window.removeBlockedApp = async (exe) => {
  await callApi("remove_blocked_app", exe);
  syncLoop();
};

window.removeAllowedWeb = async (d) => {
  await callApi("remove_allowed_website", d);
  syncLoop();
};

window.removeAllowedYt = async (c) => {
  await callApi("remove_allowed_yt", c);
  syncLoop();
};

function clickOrigin(event) {
  if (event.detail) return [event.clientX, event.clientY];
  const box = event.currentTarget.getBoundingClientRect();
  return [box.left + box.width / 2, box.top + box.height / 2];
}

function enterClock([x, y]) {
  const root = document.body;
  if (!appState.timer_active || !$('immersive').hidden) return;
  const bounds = $('workspace').getBoundingClientRect();
  root.style.setProperty('--mask-offset', -bounds.left+'px '+(-bounds.top)+'px');
  root.style.setProperty('--origin', x+'px '+y+'px');
  root.style.setProperty('--reach', Math.hypot(Math.max(x,innerWidth-x), Math.max(y,innerHeight-y))+10+'px');
  $('workspace').inert = true;
  $('immersive').hidden = false;
  root.classList.add('timerOnly');
  if ($('alarmOverlay').classList.contains('hidden')) $('focusClock').focus({preventScroll:true});
}

function closeImmPark() {
  $('immParkForm').hidden = true;
  $('immParkToggle').hidden = false;
  $('immParkInput').value = '';
}
function leaveClock() {
  closeImmPark();
  if ($('immersive').hidden) return;
  document.body.classList.remove('timerOnly');
  $('workspace').inert = false;
  $('immersive').hidden = true;
  if ($('alarmOverlay').classList.contains('hidden')) {
    $(appState.timer_active ? 'showClock' : 'startTimerBtn').focus({preventScroll:true});
  }
}

$('focusClock').onclick = leaveClock;
$('showClock').onclick = event => enterClock(clickOrigin(event));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape'&&!$('palette').open) {
    if (!$('immParkForm').hidden) { closeImmPark(); $('focusClock').focus({preventScroll:true}); return; }
    leaveClock();
  }
});

async function startFocus(origin = [innerWidth / 2, innerHeight / 2]) {
  const mins = $('minutesInput').valueAsNumber;
  if (!$('minutesInput').reportValidity() || !mins) { toast("Choose 1 to 480 minutes."); return false; }
  $('reflectCard').hidden = true;
  $('startTimerBtn').disabled = true;
  try {
    const result = await callApi('start_timer', mins, preferences());
    if (!result?.ok) { toast(result?.message || 'Could not start focus.'); return false; }
    renderState(await callApi('get_ui_state'));
    enterClock(origin);
    return true;
  } catch {
    toast('Could not start focus. Check the connection.');
    return false;
  } finally {
    $('startTimerBtn').disabled = false;
  }
}

$('startTimerBtn').onclick = event => startFocus(clickOrigin(event));

document.getElementById("stopTimerBtn").addEventListener("click", async () => {
  const strict=latest.rules.strict;
  if(strict && await ask("Emergency exit","Type END to stop early")!=="END")return;
  if(!(await callApi("stop_timer",!!strict))?.ok)return toast("Unable to end session.");

  toast("Study session ended.");
  syncLoop();
});

document.getElementById("testRingBtn").addEventListener("click", async () => {
  await callApi("trigger_test_ring");
  syncLoop();
});

document.getElementById("silenceAlarmBtn").addEventListener("click", async () => {
  await callApi("silence_alarm");
  syncLoop();
});

document.getElementById("closeBlockedNowBtn").addEventListener("click", async () => {
  if (!confirm("Force-close all listed apps now? Unsaved work may be lost.")) return;
  const closed = await callApi("enforce_blocked_now");
  toast(closed && closed.length ? `Closed: ${closed.join(", ")}` : "No blocked apps currently running.");
});

document.getElementById("addWebBtn").addEventListener("click", async () => {
  const val = document.getElementById("allowedWebInput").value.trim();
  if (!val) return;
  await callApi("add_allowed_website", val);
  document.getElementById("allowedWebInput").value = "";
  syncLoop();
});

document.getElementById("addYtBtn").addEventListener("click", async () => {
  const val = document.getElementById("allowedYtInput").value.trim();
  if (!val) return;
  await callApi("add_allowed_yt", val);
  document.getElementById("allowedYtInput").value = "";
  syncLoop();
});

document.getElementById("saveKeysBtn").addEventListener("click", async () => {
  const ntfy = document.getElementById("ntfyTopicInput").value.trim();
  await callApi("save_keys", ntfy);
  toast("Phone alerts saved.");
});

document.getElementById("registerFirefoxBtn").addEventListener("click", async () => {
  const res = await callApi("register_firefox_host");
  toast(res.message);
});

window.addEventListener("DOMContentLoaded", initApp);
