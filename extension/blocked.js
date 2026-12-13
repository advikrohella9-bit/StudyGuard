const params = new URLSearchParams(window.location.search);
const reason = params.get("reason");
const target = params.get("target");
if (reason) document.getElementById("reason").textContent = reason;
if (target) document.getElementById("target").textContent = target;
