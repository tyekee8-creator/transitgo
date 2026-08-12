// ============================================================
// UTILITY FUNCTIONS — TransitGo
// ============================================================

function generateTicketCode() {
  const prefix    = "TKT";
  const timestamp = Date.now().toString(36).toUpperCase();
  const random    = Math.random().toString(36).substr(2, 5).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
}

function formatCurrency(amount) {
  return `RWF ${Number(amount).toLocaleString("en-RW")}`;
}

function formatDate(dateStr) {
  if (!dateStr) return "—";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit", month: "short", year: "numeric"
  });
}

function formatTimestamp(ts) {
  if (!ts) return "—";
  const date = ts.toDate ? ts.toDate() : new Date(ts);
  return date.toLocaleString("en-GB", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit"
  });
}

function showToast(message, type = "info") {
  const existing = document.getElementById("toast");
  if (existing) existing.remove();

  const colors = { success:"#22c55e", error:"#ef4444", info:"#3b82f6", warning:"#f59e0b" };
  const icons  = { success:"✓", error:"✕", info:"ℹ", warning:"⚠" };

  const toast = document.createElement("div");
  toast.id = "toast";
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  toast.style.cssText = `
    position:fixed; bottom:24px; right:24px; z-index:9999;
    background:${colors[type]}; color:white;
    padding:12px 20px; border-radius:12px;
    display:flex; align-items:center; gap:10px;
    font-family:'Sora',sans-serif; font-size:14px; font-weight:600;
    box-shadow:0 8px 32px rgba(0,0,0,0.2);
    animation:slideIn 0.3s ease; max-width:360px;
  `;
  document.body.appendChild(toast);
  const s = document.createElement("style");
  s.textContent = `@keyframes slideIn{from{transform:translateX(120%);opacity:0}to{transform:translateX(0);opacity:1}}`;
  document.head.appendChild(s);
  setTimeout(() => toast.remove(), 4000);
}

function showLoading(message = "Loading...") {
  if (document.getElementById("loadingOverlay")) return;
  const el = document.createElement("div");
  el.id = "loadingOverlay";
  el.style.cssText = `
    position:fixed; inset:0; background:rgba(8,13,27,0.85);
    display:flex; align-items:center; justify-content:center;
    z-index:9998; backdrop-filter:blur(4px);
  `;
  el.innerHTML = `
    <div style="background:#131929;border:1px solid rgba(255,255,255,0.1);
      border-radius:16px;padding:32px 40px;text-align:center;
      color:white;font-family:'Sora',sans-serif;">
      <div style="width:40px;height:40px;border:3px solid rgba(255,255,255,0.1);
        border-top-color:#f97316;border-radius:50%;
        animation:spin 0.8s linear infinite;margin:0 auto 16px;"></div>
      <p style="margin:0;font-size:14px;color:#94a3b8;">${message}</p>
    </div>
  `;
  const s = document.createElement("style");
  s.textContent = `@keyframes spin{to{transform:rotate(360deg)}}`;
  document.head.appendChild(s);
  document.body.appendChild(el);
}

function hideLoading() {
  const el = document.getElementById("loadingOverlay");
  if (el) el.remove();
}

function generateQRDataURL(text) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(text)}&bgcolor=ffffff&color=000000&margin=2`;
}

async function getCurrentUserRole(uid) {
  try {
    const doc = await db.collection("users").doc(uid).get();
    if (doc.exists) return doc.data().role || null;
    return null;
  } catch (e) { return null; }
}

function redirectByRole(role) {
  const inPages = window.location.pathname.includes("/pages/");
  if (role === "admin") {
    window.location.href = inPages ? "admin-dashboard.html" : "pages/admin-dashboard.html";
  } else {
    window.location.href = inPages ? "passenger-dashboard.html" : "pages/passenger-dashboard.html";
  }
}

function requireAuth(requiredRole = null) {
  return new Promise((resolve, reject) => {
    auth.onAuthStateChanged(async (user) => {
      if (!user) {
        window.location.href = "../index.html";
        reject("Not authenticated");
        return;
      }
      try {
        const doc = await db.collection("users").doc(user.uid).get();
        if (!doc.exists) {
          const defaultRole = requiredRole || "passenger";
          await db.collection("users").doc(user.uid).set({
            uid: user.uid, name: user.displayName || user.email,
            email: user.email, phone: "", role: defaultRole,
            bookingCount: 0,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
          });
          resolve({ user, role: defaultRole });
          return;
        }
        const role = doc.data().role;
        if (!requiredRole) { resolve({ user, role }); return; }
        if (role === requiredRole) { resolve({ user, role }); return; }
        // Wrong role — redirect silently
        if (role === "admin") window.location.replace("admin-dashboard.html");
        else window.location.replace("passenger-dashboard.html");
        reject("Wrong role");
      } catch (e) {
        console.error("requireAuth error:", e);
        resolve({ user, role: requiredRole || "passenger" });
      }
    });
  });
}

function formatSeats(seats) {
  if (!seats || seats.length === 0) return "—";
  return seats.map(s => `S${s}`).join(", ");
}

function statusBadge(status) {
  const map = {
    confirmed:  { bg:"#052e16", color:"#4ade80",  label:"Confirmed"  },
    cancelled:  { bg:"#450a0a", color:"#f87171",  label:"Cancelled"  },
    used:       { bg:"#1e1b4b", color:"#a78bfa",  label:"Used"       },
    pending:    { bg:"#431407", color:"#fb923c",  label:"Pending"    },
    paid:       { bg:"#052e16", color:"#4ade80",  label:"Paid"       },
    refunded:   { bg:"#1e1b4b", color:"#a78bfa",  label:"Refunded"   },
    scheduled:  { bg:"#082f49", color:"#38bdf8",  label:"Scheduled"  },
    departed:   { bg:"#431407", color:"#fb923c",  label:"Departed"   },
    arrived:    { bg:"#052e16", color:"#4ade80",  label:"Arrived"    },
    active:     { bg:"#052e16", color:"#4ade80",  label:"Active"     },
    inactive:   { bg:"#1c1917", color:"#78716c",  label:"Inactive"   },
    admin:      { bg:"#1e1b4b", color:"#a78bfa",  label:"Admin"      },
    passenger:  { bg:"#082f49", color:"#38bdf8",  label:"Passenger"  },
  };
  const s = map[status] || { bg:"#1c1917", color:"#d6d3d1", label: status };
  return `<span style="background:${s.bg};color:${s.color};padding:3px 10px;border-radius:6px;font-size:12px;font-weight:700;letter-spacing:0.5px;">${s.label}</span>`;
}
