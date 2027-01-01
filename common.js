import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig, SCRIPT_URL, SHOP_NAME, CURRENCY } from "./config.js";
export * from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
export * from "./config.js";

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const $ = s => document.querySelector(s);
export const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const money = n => CURRENCY + " " + Number(n || 0).toLocaleString("en-PK");
export const img = v => !v ? "" : /^https?:/.test(v) ? v : "https://drive.google.com/thumbnail?id=" + encodeURIComponent(v) + "&sz=w600";

document.querySelectorAll("[data-shop]").forEach(e => e.textContent = SHOP_NAME);

export function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
  (document.querySelector("dialog[open]") || document.body).append(t);
  setTimeout(() => t.remove(), 3500);
}

export async function api(data) {
  // text/plain avoids a CORS preflight with Apps Script
  let j;
  try {
    const r = await fetch(SCRIPT_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data), signal: AbortSignal.timeout(45000) });
    j = await r.json();
  } catch {
    throw new Error("No reply from the server. Confirm on WhatsApp before sending again.");
  }
  if (!j.ok) throw new Error(j.error || "Something went wrong. Please try again");
  return j;
}
