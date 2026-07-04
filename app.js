// OneSignal Initialization
window.OneSignalDeferred = window.OneSignalDeferred || [];
OneSignalDeferred.push(async function(OneSignal) {
    await OneSignal.init({
        appId: "ca5b0348-4786-446b-b611-437288a0433f",
        safari_web_id: "",
        notifyButton: {
            enable: true,
            colors: {
                'circle.background': '#d64539',
                'circle.foreground': 'white',
            }
        },
    });
});

// Add OneSignal SDK to head dynamically
const script = document.createElement('script');
script.src = "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js";
script.defer = true;
document.head.appendChild(script);

// Navigation helper function
window.goToPage = function(pageName) {
    window.location.href = pageName;
};
/* ============================================================
   app.js  –  M7S ESPORTS
   Shared utilities used by all pages.
   Requires firebase.js to be loaded first.
   ============================================================ */

/* ─── Toast ─────────────────────────────────────────────── */
function showToast(msg, color) {
  const el = document.getElementById("toastMsg");
  if (!el) return;

  el.querySelector("span").textContent = msg;
  el.className =
    "fixed bottom-8 left-1/2 z-[200] px-5 py-3 rounded-full font-bold shadow-2xl " +
    "flex items-center gap-2 text-sm toast-anim " +
    (color === "red" ? "bg-red-500 text-white" : "bg-emerald-500 text-white");
  el.classList.remove("hidden");
  setTimeout(() => el.classList.add("hidden"), 3000);
}

/* ─── Wallet Balance ─────────────────────────────────────── */
function calcTotalBalance(userData) {
  const deposit  = parseFloat(userData?.depositBalance  || 0);
  const winning  = parseFloat(userData?.winningBalance  || 0);
  return deposit + winning;
}

function updateHeaderBalance(userData) {
  const balEl = document.querySelector(".total-balance");
  if (balEl) balEl.textContent = Math.floor(calcTotalBalance(userData));
}

/* ─── Auth Guard ─────────────────────────────────────────── */
/**
 * Attaches an onAuthStateChanged listener.
 * @param {function(user): void} onSignedIn  – called when user is logged in
 * @param {string} [redirectTo='login.html'] – redirect target when not logged in
 */
function requireAuth(onSignedIn, redirectTo = "login.html") {
  auth.onAuthStateChanged((user) => {
    if (!user) {
      console.warn("⚠️ Not logged in, redirecting to", redirectTo);
      setTimeout(() => { window.location.href = redirectTo; }, 1000);
      return;
    }
    console.log("✅ User authenticated:", user.uid);
    onSignedIn(user);
  });
}

/* ─── Load User Data ─────────────────────────────────────── */
/**
 * Loads user data from /users/{uid} once.
 * @param {string}   uid
 * @param {function(userData): void} onLoaded
 */
function loadUserData(uid, onLoaded) {
  db.ref(`users/${uid}`).once(
    "value",
    (snap) => {
      if (snap.exists()) {
        console.log("✅ User data loaded");
        onLoaded(snap.val());
      } else {
        console.warn("⚠️ User data not found for uid:", uid);
        onLoaded(null);
      }
    },
    (error) => {
      console.error("❌ Error loading user data:", error);
      onLoaded(null);
    }
  );
}

/* ─── Copy to Clipboard ──────────────────────────────────── */
function copyText(id, btn) {
  const el = document.getElementById(id);
  const t  = el ? el.textContent.trim() : "";
  if (!t || t === "Updating Soon") { showToast("Not available!", "red"); return; }
  navigator.clipboard.writeText(t).then(() => {
    showToast("Copied!", "green");
    const i = btn ? btn.querySelector("i") : null;
    if (i) {
      i.className = "fas fa-check";
      setTimeout(() => { i.className = "far fa-copy"; }, 2000);
    }
  });
}

/* ─── LocalStorage helpers ───────────────────────────────── */
function isMatchJoined(matchTitle) {
  try {
    const joined = JSON.parse(localStorage.getItem("joinedMatches") || "{}");
    return joined[matchTitle] === true;
  } catch { return false; }
}

function markMatchJoined(matchTitle) {
  try {
    const joined = JSON.parse(localStorage.getItem("joinedMatches") || "{}");
    joined[matchTitle] = true;
    localStorage.setItem("joinedMatches", JSON.stringify(joined));
  } catch (e) { console.error("❌ markMatchJoined error:", e); }
}

/* ─── Escape for inline onclick strings ─────────────────── */
function esc(s) { return (s || "").replace(/'/g, "\\'"); }

/* Expose globally so inline onclick="" attributes can call them */
window.showToast   = showToast;
window.copyText    = copyText;
window.isMatchJoined  = isMatchJoined;
window.markMatchJoined = markMatchJoined;
window.loadUserData   = loadUserData;
window.requireAuth    = requireAuth;
window.updateHeaderBalance = updateHeaderBalance;
window.calcTotalBalance    = calcTotalBalance;
window.esc = esc;
