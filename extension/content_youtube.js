const api=globalThis.browser||chrome;
const style=document.createElement("style");
style.textContent="#comments,#related,ytd-reel-shelf-renderer,ytd-rich-shelf-renderer,ytd-watch-next-secondary-results-renderer,ytd-browse[page-subtype=home] #contents,a[href^='/shorts/'],.ytp-endscreen-content,.ytp-ce-element{display:none!important}";
document.head.append(style);
style.disabled=true;
setInterval(evaluateYouTubePage,5000);
let lastCheckedUrl = "";

function normalize(str) {
  return (str || "").trim().toLowerCase();
}

function isChannelAllowlisted(candidates, allowlist) {
  if (!allowlist || allowlist.length === 0) return false;
  const cleanAllow = allowlist.map((c) => normalize(c).replace(/^@/, "")).filter(Boolean);
  for (const cand of candidates) {
    const cleanCand = normalize(cand).replace(/^@/, "");
    if (!cleanCand) continue;
    for (const allowed of cleanAllow) {
      if (cleanCand === allowed) {
        return true;
      }
    }
  }
  return false;
}

function collectChannelCandidates() {
  const candidates = [];
  const path = window.location.pathname;
  if (path.startsWith("/@") || path.startsWith("/channel/") || path.startsWith("/c/")) {
    candidates.push(path.split("/")[1] || "");
  }

  const selectors = [
    "ytd-video-owner-renderer ytd-channel-name a",
    "ytd-video-owner-renderer a.yt-simple-endpoint",
    "#owner #channel-name a",
    "#channel-handle",
    "ytd-channel-name #text",
    'meta[itemprop="channelId"]'
  ];

  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (!el) continue;
    if (el.tagName === "META") {
      candidates.push(el.getAttribute("content") || "");
    } else {
      candidates.push(el.textContent || "");
      const href = el.getAttribute("href") || "";
      if (href) {
        candidates.push(href.replace(/^\//, "").split("/")[0]);
      }
    }
  }
  return candidates.filter(Boolean);
}

async function evaluateYouTubePage() {
  let state;
  try {
    state = await api.runtime.sendMessage({ type: "GET_STUDY_STATE" });
  } catch (_) {
    return;
  }
  const enabled=!!(state?.active && state.studyYT);
  style.disabled=!enabled;
  if(!enabled)return;

  const path = window.location.pathname;
  if (path === "/" || path === "" || path.startsWith("/shorts")) {
    api.runtime.sendMessage({
      type: "YOUTUBE_BLOCKED",
      reason: "YouTube Home Feed & Shorts are blocked during study sessions",
      detail: window.location.href
    });
    return;
  }

  if (!state.restricted)return;
  const target=location.href;
  if (path.startsWith("/watch") || path.startsWith("/@") || path.startsWith("/channel/") || path.startsWith("/c/")) {
    // Wait briefly for YouTube SPA DOM to render channel metadata
    setTimeout(() => {
      if(target!==location.href||style.disabled)return;
      const candidates = collectChannelCandidates();
      if (candidates.length === 0) return;
      if (!isChannelAllowlisted(candidates, state.allowed_youtube_channels || [])) {
        api.runtime.sendMessage({
          type: "YOUTUBE_BLOCKED",
          reason: `YouTube channel not in allowlist (${candidates[0]})`,
          detail: window.location.href
        });
      }
    }, 1200);
  }
}

window.addEventListener("yt-navigate-finish", evaluateYouTubePage);
const observer = new MutationObserver(() => {
  if (window.location.href !== lastCheckedUrl) {
    lastCheckedUrl = window.location.href;
    evaluateYouTubePage();
  }
});
observer.observe(document.documentElement, { childList: true, subtree: true });
evaluateYouTubePage();
