// Small working versions of three projects, using the same rules as the real ones.
(() => {
const form = document.querySelector("[data-demo]"); if (!form) return;
const field = form.querySelector("input"), result = form.querySelector("output");
const rupees = (n) => "₹" + Math.round(n).toLocaleString("en-IN"), safe = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt()};`);
const rows = (list) => list.map(([name, value]) => `<span><i>${name}</i><b>${safe(value)}</b></span>`).join("");

// Chit Settle Agent: 10 members paying ₹10,000 each, 5% commission, discount limited to 40% of the pot.
function chit() {
  const bid = +field.value, pot = 100000, members = 10, instalment = 10000, commission = 5000, limit = 40000;
  form.querySelector("[data-value]").textContent = rupees(bid);
  if (bid < commission) return `<strong class="no">Bid rejected</strong><p>It is below the commission of ${rupees(commission)}, so nothing is paid.</p>`;
  if (bid > limit) return `<strong class="no">Bid rejected</strong><p>It is above the 40% limit of ${rupees(limit)}, so nothing is paid.</p>`;
  const share = (bid - commission) / members;
  return `<strong>Waiting for a person to approve</strong>${rows([["Paid to the winner", rupees(pot - bid)], ["Each member’s share of the discount", rupees(share)], ["Each member pays this month", rupees(instalment - share)]])}`;
}

// ITC Recon Agent: credit is safe only up to the tax the supplier also reported.
function match() {
  let books = 0, safe = 0; const late = [], short = [];
  form.querySelectorAll("select").forEach((s) => { const tax = +s.dataset.tax; books += tax; if (s.value === "same") safe += tax; else if (s.value === "less") { safe += tax / 2; short.push(s.dataset.name); } else late.push(s.dataset.name); });
  const list = [["Tax in your own books", rupees(books)], ["At risk", rupees(books - safe)]];
  if (late.length) list.push(["Not reported", late.join(", ")]); if (short.length) list.push(["Reported too low", short.join(", ")]);
  return `<strong>${rupees(safe)} is safe to claim</strong>${rows(list)}<p>${late.length || short.length ? "The agent drafts a notice to each supplier with a problem. " : ""}Nothing is sent or claimed until a person approves.</p>`;
}

// DayFlow: the quick-add rules from the Android app.
const DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const dayOf = (w) => w && w.length > 2 ? DAYS.findIndex((d) => d.startsWith(w)) : -1;
function time(w, bare) {
  const m = /^(\d{1,2})(?::(\d{2}))?(am|pm|a|p)?$/.exec(w || ""); if (!m || (!m[2] && !m[3] && !bare)) return null;
  let h = +m[1]; const min = +(m[2] || 0); if (min > 59 || (m[3] && (h < 1 || h > 12))) return null;
  if (m[3]) h = h % 12 + (m[3][0] === "p" ? 12 : 0); else if (!m[2] && h > 0 && h < 8) h += 12;
  return h < 24 ? h * 60 + min : null;
}
function length(w) {
  let m; const ok = (n) => n >= 5 && n <= 1440 ? Math.floor(n) : null; w = w || "";
  if ((m = /^(\d{1,3})(m|min|mins|minute|minutes)$/.exec(w))) return ok(+m[1]);
  if ((m = /^(\d{1,2})h(\d{1,2})m?$/.exec(w))) return ok(m[1] * 60 + +m[2]);
  if ((m = /^(\d{1,2}(?:\.\d+)?)(h|hr|hrs|hour|hours)$/.exec(w))) return ok(m[1] * 60);
  return null;
}
function day() {
  const words = field.value.trim().split(/\s+/).filter(Boolean), title = [], tags = []; let add = 0, start = null, long = null, first = "", repeat = "";
  const today = new Date(), until = (d) => (d - today.getDay() + 7) % 7;
  for (let i = 0; i < words.length; i++) {
    const w = words[i].toLowerCase().replace(/[,.]+$/, ""), next = (words[i + 1] || "").toLowerCase().replace(/[,.]+$/, "");
    if (/^#./.test(w)) tags.push(w); else if (/^!(high|med|medium|low|[123])$/.test(w)) first = { h: "High", 1: "High", m: "Medium", 2: "Medium", l: "Low", 3: "Low" }[w[1]];
    else if (w === "today") add = 0; else if (["tomorrow", "tmr", "tmrw"].includes(w)) add = 1;
    else if (w === "daily" || w === "everyday") repeat = "Every day"; else if (w === "weekdays") repeat = "Every weekday"; else if (w === "weekly") repeat = "Every week";
    else if (w === "every" && ["day", "weekday", "week"].includes(next)) { repeat = "Every " + next; i++; }
    else if (w === "every" && dayOf(next) >= 0) { repeat = "Every week"; add = until(dayOf(next)); i++; }
    else if (w === "next" && dayOf(next) >= 0) { add = until(dayOf(next)) + 7; i++; }
    else if (dayOf(w) >= 0) add = until(dayOf(w)); else if (w === "noon") start = 720;
    else if (w === "at" && time(next, true) !== null) { start = time(next, true); i++; } else if (w === "for" && length(next) !== null) { long = length(next); i++; }
    else if (length(w) !== null) long = length(w); else if (time(w) !== null) start = time(w); else title.push(words[i]);
  }
  if (!title.length) return "<p>Type what you want to do, like “Read for 30m at 9”.</p>";
  const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + add), clock = (m) => new Date(2000, 0, 1, 0, m).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
  const list = [["Day", add === 0 ? "Today" : add === 1 ? "Tomorrow" : date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })], ["Time", start === null ? "Your next free slot" : clock(start) + (long ? " to " + clock(start + long) : "")]];
  if (long) list.push(["Length", (long >= 60 ? Math.floor(long / 60) + " h " : "") + (long % 60 ? long % 60 + " min" : "")]);
  if (repeat) list.push(["Repeats", repeat]); if (first) list.push(["Priority", first]); if (tags.length) list.push(["Tags", tags.join(" ")]);
  return `<strong>${safe(title.join(" "))}</strong>${rows(list)}`;
}

// Countless: the app's starting set of familiar things. You can change them in the app.
function price() {
  const amount = +field.value.replace(/[₹,\s]/g, ""); if (!(amount > 0) || amount > 1e7) return "<p>Type a price in rupees.</p>";
  const about = (n) => { const half = Math.round(n * 2) / 2; return half < .5 ? "less than half" : half === .5 ? "half" : half.toLocaleString("en-IN"); }, unit = (n, one, many) => `${about(n)} ${n < .75 ? "a " + one : n < 1.25 ? one : many}`;
  return `<strong>${rupees(amount)} is about ${unit(amount / 120, "lunch", "lunches")}</strong>${rows([["Cups of chai", about(amount / 15)], ["Auto rides", about(amount / 60)], ["Movie tickets", about(amount / 200)]])}`;
}

const run = () => { result.innerHTML = { chit, day, price, match }[form.dataset.demo](); };
form.addEventListener("submit", (e) => e.preventDefault()); form.addEventListener("input", run);
form.querySelectorAll("[data-example]").forEach((b) => b.addEventListener("click", () => { field.value = b.dataset.example; run(); }));
run();
})();
