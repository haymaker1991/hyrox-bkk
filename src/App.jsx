import { useState, useEffect } from "react";

const FONTS = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=Outfit:wght@300;400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #080D1A; }
  ::-webkit-scrollbar { width: 0; height: 0; }
`;

const C = {
  bg: "#080D1A",
  surface: "#0D1424",
  surfaceHigh: "#111929",
  border: "#1C2535",
  borderHi: "#2A3A52",
  text: "#E8EDF8",
  muted: "#5A6A82",
  dim: "#3A4A62",
  lime: "#C8FF00",
  limeD: "#9AC400",
};

const SESSION = {
  "Run":         { stripe: "#3B8BF0", bg: "#0A1428", badge: "#3B8BF0", label: "RUN" },
  "Strength #1": { stripe: "#7C3AED", bg: "#0E0A28", badge: "#7C3AED", label: "STRENGTH" },
  "Strength #2": { stripe: "#A855F7", bg: "#120A2A", badge: "#A855F7", label: "STRENGTH II" },
  "Hyrox":       { stripe: "#EF4444", bg: "#1A0A0A", badge: "#EF4444", label: "HYROX" },
  "Hyrox+Run":   { stripe: "#F97316", bg: "#1A0E0A", badge: "#F97316", label: "HYROX + RUN" },
  "Recovery":    { stripe: "#84CC16", bg: "#0A1A08", badge: "#84CC16", label: "ZONE 2" },
  "Rest":        { stripe: "#3A4A62", bg: "#0D1424", badge: "#3A4A62", label: "REST" },
  "Travel":      { stripe: "#F59E0B", bg: "#1A1408", badge: "#F59E0B", label: "TRAVEL" },
  "Race":        { stripe: "#C8FF00", bg: "#0A1008", badge: "#C8FF00", label: "RACE DAY" },
};

const PHASES = [
  {
    id: 0, num: "01", name: "Foundation", weekLabel: "Wks 1–4", dates: "May 4 – Jun 1",
    color: "#3B8BF0", tagline: "Build the engine",
    goal: "Master all 8 stations. Establish two-session strength habit. Build running base to 6×1km @ 4:10/km.",
    benchmarks: ["6×1km avg @ 4:10/km", "2× strength/week", "All stations: clean form"],
    weeks: [
      { n: 1, label: "Week 1", dates: "May 4–10", sessions: [
        { day: "MON", type: "Strength #1", name: "Station Strength Intro", detail: "Wall balls 4×15 (6kg) · SkiErg 4×250m · Row 4×250m · Farmer's carry 4×50m (2×24kg). Rest 90s. Perfect form before speed." },
        { day: "TUE", type: "Run", name: "1km Repeats — Entry", detail: "Warm-up 10 min. 5×1km @ 4:20/km, 2 min rest. Cool-down 10 min. Log every split — this is your baseline." },
        { day: "WED", type: "Hyrox", name: "Station Circuit A", detail: "400m run → SkiErg 250m → 400m run → Row 250m → 400m run → Wall balls 25 → 400m run. Race-pace effort on stations, controlled on runs." },
        { day: "THU", type: "Strength #2", name: "Unilateral + Core Intro", detail: "Bulgarian split squats 4×8 each leg · Single-leg RDL 3×10 · Plank 4×45s · Dead bugs 3×12 · Copenhagen plank 3×20s." },
        { day: "FRI", type: "Rest", name: "Full Rest", detail: "" },
        { day: "SAT", type: "Recovery", name: "Zone 2 Ride", detail: "60 min Zwift easy spin. HR <65% max. Protected cycling day — every week without exception." },
        { day: "SUN", type: "Run", name: "Easy Aerobic Run", detail: "45 min easy @ 5:00–5:30/km. Conversational pace. Partner run if possible." },
      ]},
      { n: 2, label: "Week 2", dates: "May 11–17", sessions: [
        { day: "MON", type: "Strength #1", name: "Loaded Carries + Wall Balls", detail: "Sandbag lunges 4×25m (20kg) · Farmer's carry 4×50m · Wall balls 4×20 · Sled push 4×20m. Heavy and deliberate." },
        { day: "TUE", type: "Run", name: "1km Repeats", detail: "6×1km @ 4:15/km, 90s rest. Push final 2 reps to 4:05/km. Volume up from Week 1." },
        { day: "WED", type: "Hyrox+Run", name: "Station Circuit B + Threshold Finisher", detail: "Station Circuit B: 400m run → Sled push 25m → Sled pull 25m → 400m run → Burpee BJ 20m → Sandbag lunges 25m → 400m run. Then immediately: 15 min threshold run." },
        { day: "THU", type: "Strength #2", name: "Olympic + Power", detail: "Power cleans 4×4 (technique focus) · Box jumps 4×6 · Weighted step-ups 4×10 · KB swings 4×15." },
        { day: "FRI", type: "Rest", name: "Full Rest", detail: "" },
        { day: "SAT", type: "Recovery", name: "Zone 2 Ride", detail: "60–75 min easy spin." },
        { day: "SUN", type: "Run", name: "Easy Run + Strides", detail: "45 min easy + 6×80m strides at finish." },
      ]},
      { n: 3, label: "Week 3", dates: "May 18–24", sessions: [
        { day: "MON", type: "Strength #1", name: "All 8 Stations Circuit", detail: "3 rounds of all 8 stations at half reps. SkiErg 250m · Row 250m · Sled push 25m · Sled pull 25m · Burpee BJ 20m · Farmer's carry 50m · Sandbag lunges 25m · Wall balls 25. No running." },
        { day: "TUE", type: "Run", name: "Threshold Run", detail: "10 min warm-up · 25 min @ threshold (HR ~85%) · 10 min cool-down." },
        { day: "WED", type: "Hyrox", name: "Short Full Circuit", detail: "8×400m run + 1 station between each (half reps). 80% effort. Note total time — early baseline." },
        { day: "THU", type: "Strength #2", name: "Heavy Unilateral", detail: "Bulgarian split squats 5×5 (heavier) · Single-leg press 4×8 · Hip thrusts 4×10 · Copenhagen planks 3×25s · Pallof press 3×12." },
        { day: "FRI", type: "Rest", name: "Full Rest", detail: "" },
        { day: "SAT", type: "Recovery", name: "Zone 2 Ride", detail: "75 min easy spin." },
        { day: "SUN", type: "Run", name: "Easy Long Run", detail: "55 min easy. Partner run — build the pacing habit you'll rely on race day." },
      ]},
      { n: 4, label: "Week 4", dates: "May 25–Jun 1", sessions: [
        { day: "MON", type: "Strength #1", name: "Power + Carries", detail: "Sandbag lunges 5×25m · Farmer's carry 5×50m @ 2×28kg · Wall balls 5×20 · Sled push 4×25m." },
        { day: "TUE", type: "Run", name: "Phase 1 Benchmark — 6×1km", detail: "★ BENCHMARK. 6×1km, target avg 4:10/km. Record every split. Phase 1 checkpoint — log in Tracker.", key: true },
        { day: "WED", type: "Hyrox", name: "Partner Half Hyrox", detail: "With race partner: 4×1km run + 4 stations (SkiErg, Sled Push, Row, Wall Balls). Lock split strategy." },
        { day: "THU", type: "Strength #2", name: "Core + Accessory", detail: "Weighted farmer's carry 4×60m · Suitcase carry 3×40m each side · Ab wheel rollouts 3×10 · Hanging knee raises 3×15 · Glute-ham raise 3×8." },
        { day: "FRI", type: "Rest", name: "Full Rest", detail: "" },
        { day: "SAT", type: "Recovery", name: "Zone 2 Ride", detail: "60 min easy spin." },
        { day: "SUN", type: "Run", name: "Long Easy Run", detail: "60 min easy. Longest aerobic run so far." },
      ]},
    ]
  },
  {
    id: 1, num: "02", name: "Build", weekLabel: "Wks 5–9", dates: "Jun 2 – Jul 6",
    color: "#F97316", tagline: "Apply the pressure",
    goal: "Race-specific intervals under fatigue. Full simulations. Running volume peaks. Sub-60 min full sim.",
    benchmarks: ["6–7×1km avg @ 4:00/km", "Half sim < 28 min", "Full sim < 60 min"],
    weeks: [
      { n: 5, label: "Week 5", dates: "Jun 2–8", sessions: [
        { day: "MON", type: "Strength #1", name: "Heavy Sled + Power", detail: "Sled push 6×25m · Sled pull 6×25m · Weighted pull-ups 4×6 · Sandbag lunges 4×30m. 90s rests." },
        { day: "TUE", type: "Hyrox", name: "Run–Station Intervals", detail: "★ KEY SESSION. 4 rounds: 1km @ 3:55/km → SkiErg 300m → 1km → Row 300m. 2 min rest. This is where race fitness is built.", key: true },
        { day: "WED", type: "Run", name: "Threshold Run", detail: "10 min warm-up · 30 min @ threshold · 10 min easy. Dedicated run day — no stations." },
        { day: "THU", type: "Strength #2", name: "Olympic + Unilateral", detail: "Power cleans 4×4 · Bulgarian split squats 4×8 · Single-leg RDL 4×8 · Hip thrusts 4×12 · Dead bugs 3×12." },
        { day: "FRI", type: "Rest", name: "Full Rest", detail: "" },
        { day: "SAT", type: "Recovery", name: "Zone 2 Ride", detail: "60 min easy. Primer before Sunday's sim." },
        { day: "SUN", type: "Hyrox", name: "Half Hyrox Sim A", detail: "★★ SIM. Partner sim: 4km + Stations 1–4. Full effort. Target 26–28 min. Log in Tracker.", sim: true },
      ]},
      { n: 6, label: "Week 6", dates: "Jun 9–15", sessions: [
        { day: "MON", type: "Strength #1", name: "Station Endurance Circuit", detail: "Wall balls 5×25 · Farmer's carry 5×60m · Sandbag lunges 5×30m · KB swings 4×20. 60s rests." },
        { day: "TUE", type: "Run", name: "1km Repeats – Build", detail: "6×1km @ 4:05/km, 90s rest. Push last 2 reps to 3:55/km if strong." },
        { day: "WED", type: "Hyrox", name: "Run–Station Intervals", detail: "5 rounds: 1km @ 4:00/km → Wall balls 25 → 1km → Sandbag lunges 25m. 90s rest." },
        { day: "THU", type: "Strength #2", name: "Heavy Unilateral + Core", detail: "Bulgarian split squats 5×6 (heavier) · Weighted step-ups 4×10 · Copenhagen planks 3×30s · Pallof press 3×12 · Cable woodchops 3×12." },
        { day: "FRI", type: "Rest", name: "Full Rest", detail: "" },
        { day: "SAT", type: "Recovery", name: "Zone 2 Ride", detail: "60 min easy spin." },
        { day: "SUN", type: "Hyrox", name: "Half Hyrox Sim B", detail: "★★ SIM. Partner sim: 4km + Stations 5–8. Target sub 27 min. Log in Tracker.", sim: true },
      ]},
      { n: 7, label: "Week 7", dates: "Jun 16–22", sessions: [
        { day: "MON", type: "Strength #1", name: "Sled Power + Core", detail: "Sled push 8×25m · Sled pull 8×25m · Plank 4×60s · Dead bugs 3×12." },
        { day: "TUE", type: "Hyrox", name: "Descending Run Intervals", detail: "★ KEY SESSION. 1km @ 4:10 → station → 1km @ 4:05 → station → 1km @ 4:00 → station → 1km @ 3:55. Stations: SkiErg, Row, Wall Balls, Burpee BJ.", key: true },
        { day: "WED", type: "Run", name: "Threshold Run", detail: "30 min @ threshold. Dedicated run day this week — no stations." },
        { day: "THU", type: "Strength #2", name: "Power + Plyometrics", detail: "Hang power cleans 4×4 · Box jumps 4×8 · Lateral bounds 3×10 · Single-leg box jumps 3×6 · KB swings 4×15." },
        { day: "FRI", type: "Rest", name: "Full Rest", detail: "" },
        { day: "SAT", type: "Recovery", name: "Zone 2 Ride", detail: "75 min easy. Flush the legs before Sunday's first full sim." },
        { day: "SUN", type: "Hyrox", name: "First Full Race Sim", detail: "★★ SIM. Full 8km + all 8 stations with partner. 85% effort. Record total time + every km split. Log in Tracker.", sim: true },
      ]},
      { n: 8, label: "Week 8", dates: "Jun 23–29", sessions: [
        { day: "MON", type: "Rest", name: "Active Recovery", detail: "Light walk or easy swim. Absorb the Week 7 simulation." },
        { day: "TUE", type: "Run", name: "1km Repeats – Volume Push", detail: "★ 7×1km @ 3:55–4:00/km, 90s rest. Volume jump — one extra rep vs Phase 1.", key: true },
        { day: "WED", type: "Hyrox", name: "Weak Station Focus", detail: "Your 2–3 weakest stations from Week 7 sim. 4 focused sets each. Technique and capacity." },
        { day: "THU", type: "Run", name: "Tempo + Strides", detail: "25 min threshold + 8×80m strides. THU transitions toward running as strength base matures." },
        { day: "FRI", type: "Rest", name: "Full Rest", detail: "" },
        { day: "SAT", type: "Recovery", name: "Zone 2 Ride", detail: "60 min easy spin." },
        { day: "SUN", type: "Hyrox", name: "Half Hyrox — Race Pace", detail: "★★ SIM. Partner sim: 4km + 4 stations at TRUE race pace. Target best half-split yet. Log in Tracker.", sim: true },
      ]},
      { n: 9, label: "Week 9", dates: "Jun 30–Jul 6", sessions: [
        { day: "MON", type: "Strength #1", name: "Final Heavy Strength Day", detail: "Last heavy Strength #1 session. All 8 stations, full reps, 3 rounds." },
        { day: "TUE", type: "Run", name: "Threshold Intervals", detail: "5×2km @ threshold, 2 min rest. Longest sustained run in the plan." },
        { day: "WED", type: "Hyrox", name: "Race Pace Station Intervals", detail: "8 rounds: 500m run @ race pace → station quarter-reps → 500m run." },
        { day: "THU", type: "Strength #2", name: "Power Maintenance", detail: "Power cleans 3×4 · Bulgarian split squats 3×8 · Hip thrusts 3×10. Final Strength #2 session." },
        { day: "FRI", type: "Rest", name: "Full Rest", detail: "" },
        { day: "SAT", type: "Recovery", name: "Zone 2 Ride", detail: "60 min easy spin." },
        { day: "SUN", type: "Hyrox", name: "Full Race Sim #2", detail: "★★ SIM. Full 8km + all 8 stations. 90–95% effort. Record everything. Debrief with partner. Log in Tracker.", sim: true },
      ]},
    ]
  },
  {
    id: 2, num: "03", name: "Peak", weekLabel: "Wks 10–13", dates: "Jul 7 – Aug 3",
    color: "#EF4444", tagline: "Sharpen the blade",
    goal: "Sub-57 min in simulation. THU strength ends — replaced by easy run. Interval volume peaks at 8×1km.",
    benchmarks: ["Full sim < 57 min", "8×1km @ 3:50–3:55/km", "3 runs/week"],
    weeks: [
      { n: 10, label: "Week 10", dates: "Jul 7–13", sessions: [
        { day: "MON", type: "Rest", name: "Full Rest", detail: "Complete day off. You've built the engine — now sharpen it." },
        { day: "TUE", type: "Run", name: "Sharp 1km Repeats", detail: "★ PEAK SESSION. 8×1km @ 3:50–3:55/km, 90s rest. Best interval session of the entire plan.", key: true },
        { day: "WED", type: "Hyrox", name: "Station Efficiency Drill", detail: "3 weakest stations. 3 max-effort sets each. Focus: breathing + partner handoff timing." },
        { day: "THU", type: "Run", name: "Easy Run + Strides", detail: "35 min easy + 6 strides. THU is now a run — strength drops to maintenance only." },
        { day: "FRI", type: "Rest", name: "Rest / Mobility", detail: "Full mobility session 30–40 min. Hips, glutes, thoracic, ankles." },
        { day: "SAT", type: "Recovery", name: "Zone 2 Ride", detail: "75 min easy spin." },
        { day: "SUN", type: "Hyrox", name: "Full Race Sim #3 — A-Race", detail: "★★ SIM. Full 8km + all 8 stations. GO. Full effort. Target sub 58 min. Log in Tracker.", sim: true },
      ]},
      { n: 11, label: "Week 11", dates: "Jul 14–20", sessions: [
        { day: "MON", type: "Rest", name: "Active Recovery", detail: "Walk, gentle swim, or foam roll." },
        { day: "TUE", type: "Run", name: "1km Repeats", detail: "7×1km @ 3:50/km. Should start to feel achievable." },
        { day: "WED", type: "Hyrox", name: "Partner Strategy Session", detail: "★ Half Hyrox (4km + 4 stations) — 100% focus on execution: station order, comms, breathing cues, split counting. Fitness second, strategy first.", key: true },
        { day: "THU", type: "Run", name: "Easy Run", detail: "30 min easy. Three-run week building running economy." },
        { day: "FRI", type: "Rest", name: "Rest", detail: "" },
        { day: "SAT", type: "Recovery", name: "Zone 2 Ride", detail: "60 min easy spin." },
        { day: "SUN", type: "Hyrox", name: "Full Race Sim #4", detail: "★★ SIM. Chase sub 57. Record every individual station time. Log in Tracker.", sim: true },
      ]},
      { n: 12, label: "Week 12", dates: "Jul 21–27", sessions: [
        { day: "MON", type: "Rest", name: "Full Rest", detail: "" },
        { day: "TUE", type: "Run", name: "Race Pace Run Sets", detail: "4 sets: 2 min easy → 10 min @ race run pace (3:55–4:05/km) → 2 min easy." },
        { day: "WED", type: "Hyrox", name: "Weak Stations — Final Push", detail: "Last heavy station session. 4 max-effort sets of your weakest 2–3." },
        { day: "THU", type: "Run", name: "Short Threshold", detail: "25 min @ threshold. Volume drops, intensity stays." },
        { day: "FRI", type: "Rest", name: "Rest", detail: "" },
        { day: "SAT", type: "Recovery", name: "Zone 2 Ride", detail: "60 min easy spin." },
        { day: "SUN", type: "Hyrox", name: "Final Full Sim", detail: "★★ SIM. Last full race simulation. Race kit, warm-up, race mindset. Bank the confidence. Log in Tracker.", sim: true },
      ]},
      { n: 13, label: "Week 13", dates: "Jul 28–Aug 3", sessions: [
        { day: "MON", type: "Rest", name: "Full Rest", detail: "" },
        { day: "TUE", type: "Run", name: "Easy + Strides", detail: "20 min easy + 4 strides. If legs feel electric, that's the taper working. Trust it." },
        { day: "WED", type: "Hyrox", name: "Light Station Circuit", detail: "5 stations at 30% normal reps. Feel, not fitness. 30 min max." },
        { day: "THU", type: "Run", name: "Shakeout Jog", detail: "15 min very easy jog." },
        { day: "FRI", type: "Rest", name: "Rest", detail: "" },
        { day: "SAT", type: "Recovery", name: "Zone 2 Ride", detail: "45 min easy — short and relaxed. Taper week." },
        { day: "SUN", type: "Hyrox", name: "Mini Race Rehearsal", detail: "2km run + 2 stations at race pace. 15–20 min total." },
      ]},
    ]
  },
  {
    id: 3, num: "04", name: "Race", weekLabel: "Wk 14", dates: "Aug 4–16",
    color: "#C8FF00", tagline: "Trust the work",
    goal: "Arrive at QSNCC rested, sharp, and ready. Top 10. Sub 57 min.",
    benchmarks: ["Sleep 8+ hrs nightly", "Electrolytes every day", "Arrive Bangkok by Aug 8"],
    weeks: [
      { n: 14, label: "Race Week", dates: "Aug 4–16", sessions: [
        { day: "MON 4", type: "Run", name: "Last Easy Run", detail: "20 min easy. Final structured run of prep." },
        { day: "TUE 5", type: "Hyrox", name: "Shakeout + 2 Stations", detail: "10 min easy jog + 2 stations at race pace, quarter reps. Last station work before race." },
        { day: "WED 6", type: "Rest", name: "Full Rest", detail: "Legs up. Nothing." },
        { day: "THU 7", type: "Run", name: "15 min Gentle Jog", detail: "Movement only. No intensity." },
        { day: "FRI 8", type: "Rest", name: "Rest + Pack Kit", detail: "Confirm wave time. Pack race kit. Sleep well." },
        { day: "SAT–SUN 9–10", type: "Travel", name: "Fly to Bangkok", detail: "Hydrate aggressively. Move every hour on the plane. Avoid alcohol. Land and walk." },
        { day: "MON–WED 11–13", type: "Recovery", name: "Acclimatize to Heat", detail: "~32°C, 70–85% humidity. 2–3 short 15 min runs outdoors to adapt. Electrolytes constantly. AC otherwise." },
        { day: "THU 13", type: "Rest", name: "Venue Walk + Rest", detail: "Visit QSNCC if possible. Walk the course. Visualize. Eat well. In bed early." },
        { day: "FRI–SUN 14–16", type: "Race", name: "BYD HYROX Bangkok 🏁", detail: "Wake 2–3 hrs before wave. Carb-rich breakfast. Dynamic warm-up 20 min. First 2km CONSERVATIVE. Communicate constantly. Dig deep on Stations 6–8. Finish strong. TOP 10.", sim: true },
      ]},
    ]
  },
];

const BENCHMARK_TYPES = [
  { id: "intervals", label: "1km Intervals", unit: "avg pace", placeholder: "e.g. 4:08", color: "#3B8BF0", target: "< 3:55/km by peak" },
  { id: "half_sim",  label: "Half Sim",      unit: "total time", placeholder: "e.g. 27:30", color: "#F97316", target: "< 27 min by Wk 9" },
  { id: "full_sim",  label: "Full Sim",       unit: "total time", placeholder: "e.g. 58:20", color: "#EF4444", target: "< 57 min by Wk 12" },
  { id: "5km",       label: "5km Run",        unit: "avg pace",   placeholder: "e.g. 4:45",  color: "#84CC16", target: "< 4:10/km by Wk 8" },
];

// localStorage adapter — mirrors the window.storage API used in the native build
const storage = {
  list: async (prefix) => {
    const keys = Object.keys(localStorage).filter(k => k.startsWith(prefix));
    return { keys };
  },
  get: async (key) => {
    const value = localStorage.getItem(key);
    return { value };
  },
  set: async (key, value) => {
    localStorage.setItem(key, value);
  },
  delete: async (key) => {
    localStorage.removeItem(key);
  },
};

function toSec(str) {
  if (!str) return null;
  const p = str.trim().split(":");
  if (p.length === 2) { const m = parseInt(p[0]), s = parseInt(p[1]); if (!isNaN(m) && !isNaN(s)) return m*60+s; }
  return null;
}
function fmtDiff(diff) {
  const abs = Math.abs(diff);
  return `${Math.floor(abs/60)}:${String(abs%60).padStart(2,"0")}`;
}

// ── Session Card ──────────────────────────────────────────────────────────────
function SessionCard({ s, isExpanded, onClick }) {
  const cfg = SESSION[s.type] || SESSION["Rest"];
  const isSat = s.day.startsWith("SAT");
  const isRace = s.type === "Race";

  return (
    <div onClick={s.detail ? onClick : undefined}
      style={{
        background: isRace ? "linear-gradient(135deg, #0A1408 0%, #0F1E0A 100%)" : cfg.bg,
        borderRadius: 12,
        overflow: "hidden",
        border: `1px solid ${isExpanded ? cfg.stripe + "66" : isSat ? cfg.stripe + "44" : "#1C2535"}`,
        cursor: s.detail ? "pointer" : "default",
        transition: "border-color 0.2s, transform 0.15s",
      }}>

      <div style={{ height: 3, background: isRace ? `linear-gradient(90deg, ${cfg.stripe}, #C8FF00)` : cfg.stripe, opacity: isSat || isExpanded ? 1 : 0.5 }} />

      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px" }}>
        <div style={{
          minWidth: 44, textAlign: "center",
          background: isSat ? cfg.stripe + "22" : "#0D1424",
          border: `1px solid ${isSat ? cfg.stripe + "55" : "#1C2535"}`,
          borderRadius: 8, padding: "6px 4px",
        }}>
          <div style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 13, fontWeight: 700, color: isSat ? cfg.stripe : C.muted, letterSpacing: "0.05em" }}>{s.day.split(" ")[0]}</div>
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 5 }}>
            <span style={{
              fontFamily: "Barlow Condensed, sans-serif",
              fontSize: 10, fontWeight: 700, letterSpacing: "0.12em",
              color: cfg.badge, background: cfg.badge + "18",
              border: `1px solid ${cfg.badge}33`,
              borderRadius: 4, padding: "2px 7px",
            }}>{cfg.label}</span>
            {(s.key || s.sim) && (
              <span style={{
                fontFamily: "Barlow Condensed, sans-serif",
                fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
                color: s.sim ? "#C8FF00" : "#F97316",
                background: s.sim ? "#C8FF0018" : "#F9731618",
                border: `1px solid ${s.sim ? "#C8FF0033" : "#F9731633"}`,
                borderRadius: 4, padding: "2px 7px",
              }}>{s.sim ? "SIM" : "KEY"}</span>
            )}
          </div>
          <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 15, fontWeight: 600, color: C.text, lineHeight: 1.3 }}>{s.name}</div>
        </div>

        {s.detail && (
          <div style={{ color: C.dim, fontSize: 18, transition: "transform 0.2s", transform: isExpanded ? "rotate(90deg)" : "none", flexShrink: 0 }}>›</div>
        )}
      </div>

      {isExpanded && s.detail && (
        <div style={{ padding: "0 16px 16px 74px", fontFamily: "Outfit, sans-serif", fontSize: 13.5, color: "#8A9BBE", lineHeight: 1.7, borderTop: `1px solid ${cfg.stripe}22`, paddingTop: 12, marginTop: 0 }}>
          {s.detail}
        </div>
      )}
    </div>
  );
}

// ── Plan Tab ──────────────────────────────────────────────────────────────────
function PlanTab() {
  const [activePhase, setActivePhase] = useState(0);
  const [activeWeek,  setActiveWeek]  = useState(0);
  const [expanded,    setExpanded]    = useState(null);
  const phase = PHASES[activePhase];
  const week  = phase.weeks[activeWeek];

  return (
    <div>
      <div style={{ display: "flex", overflowX: "auto", borderBottom: `1px solid ${C.border}`, background: C.surface }}>
        {PHASES.map((p, i) => (
          <button key={p.id} onClick={() => { setActivePhase(i); setActiveWeek(0); setExpanded(null); }}
            style={{
              flex: "0 0 auto", padding: "14px 20px", background: "transparent", border: "none",
              borderBottom: activePhase === i ? `3px solid ${p.color}` : "3px solid transparent",
              cursor: "pointer",
            }}>
            <div style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", color: activePhase === i ? p.color : C.dim, marginBottom: 2 }}>PHASE {p.num}</div>
            <div style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 18, fontWeight: 800, color: activePhase === i ? C.text : C.muted, letterSpacing: "0.02em" }}>{p.name.toUpperCase()}</div>
          </button>
        ))}
      </div>

      <div style={{ padding: "20px 20px 16px", background: C.surface, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 12 }}>
          <div>
            <div style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: "0.15em", color: phase.color, marginBottom: 4 }}>{phase.tagline.toUpperCase()} · {phase.dates}</div>
            <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 14, color: "#8A9BBE", lineHeight: 1.5, maxWidth: 500 }}>{phase.goal}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {phase.benchmarks.map((b, i) => (
            <div key={i} style={{ fontFamily: "Outfit, sans-serif", fontSize: 12, fontWeight: 500, color: phase.color, background: phase.color + "14", border: `1px solid ${phase.color}30`, borderRadius: 6, padding: "4px 10px" }}>✓ {b}</div>
          ))}
        </div>
      </div>

      {phase.weeks.length > 1 && (
        <div style={{ display: "flex", gap: 8, padding: "14px 20px", overflowX: "auto", background: C.bg, borderBottom: `1px solid ${C.border}` }}>
          {phase.weeks.map((w, i) => (
            <button key={w.n} onClick={() => { setActiveWeek(i); setExpanded(null); }}
              style={{
                flexShrink: 0, padding: "8px 16px",
                background: activeWeek === i ? C.surfaceHigh : "transparent",
                border: `1px solid ${activeWeek === i ? C.borderHi : C.border}`,
                borderRadius: 8, cursor: "pointer",
              }}>
              <div style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 14, fontWeight: 700, color: activeWeek === i ? C.text : C.muted, letterSpacing: "0.05em", whiteSpace: "nowrap" }}>{w.label}</div>
              <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 11, color: C.dim, marginTop: 1, whiteSpace: "nowrap" }}>{w.dates}</div>
            </button>
          ))}
        </div>
      )}

      <div style={{ padding: "16px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
        {week.sessions.map((s, i) => (
          <SessionCard key={i} s={s} isExpanded={expanded === i} onClick={() => setExpanded(expanded === i ? null : i)} />
        ))}
      </div>

      <div style={{ margin: "0 20px 28px", background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ padding: "12px 16px", borderBottom: `1px solid ${C.border}`, fontFamily: "Barlow Condensed, sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: "0.18em", color: C.dim }}>DOUBLES RACE STRATEGY</div>
        {[
          { label: "Running",      note: "Both partners run ALL 8×1km together. You're gated by the slower runner — train together, race together." },
          { label: "Stations",     note: "50/50 split by default. Allow 60/40 if one is clearly stronger on a station." },
          { label: "Pacing",       note: "Km 1–3: controlled. Km 4–6: build. Km 7–8: everything left. Going out too hard on km 1 is the #1 killer." },
          { label: "Bangkok heat", note: "~32°C, high humidity. Hydration starts 48 hrs out. Electrolytes, not just water." },
        ].map((item, i, arr) => (
          <div key={i} style={{ padding: "12px 16px", borderBottom: i < arr.length - 1 ? `1px solid ${C.border}` : "none", display: "flex", gap: 12 }}>
            <div style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", color: C.muted, minWidth: 88, paddingTop: 1 }}>{item.label.toUpperCase()}</div>
            <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 13, color: "#8A9BBE", lineHeight: 1.6 }}>{item.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Tracker Tab ───────────────────────────────────────────────────────────────
function TrackerTab() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form,    setForm]    = useState({ type: "full_sim", week: "", result: "", notes: "" });
  const [saving,  setSaving]  = useState(false);
  const [delConfirm, setDelConfirm] = useState(null);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    try {
      const keys = await storage.list("bkk:");
      const out = [];
      for (const k of (keys?.keys || [])) {
        try { const r = await storage.get(k); if (r?.value) out.push({ key: k, ...JSON.parse(r.value) }); } catch {}
      }
      out.sort((a,b) => new Date(b.savedAt) - new Date(a.savedAt));
      setEntries(out);
    } catch { setEntries([]); }
    setLoading(false);
  }

  async function save() {
    if (!form.result.trim() || !form.week.trim()) return;
    setSaving(true);
    try {
      await storage.set(`bkk:${Date.now()}`, JSON.stringify({ ...form, savedAt: new Date().toISOString() }));
      setForm(f => ({ ...f, week: "", result: "", notes: "" }));
      await load();
    } catch {}
    setSaving(false);
  }

  async function del(key) {
    try { await storage.delete(key); setDelConfirm(null); await load(); } catch {}
  }

  const at = BENCHMARK_TYPES.find(b => b.id === form.type);
  const grouped = BENCHMARK_TYPES.map(bt => ({ ...bt, entries: entries.filter(e => e.type === bt.id).sort((a,b) => parseInt(a.week)-parseInt(b.week)) })).filter(g => g.entries.length > 0);

  const inputStyle = { width: "100%", background: C.surfaceHigh, border: `1px solid ${C.borderHi}`, borderRadius: 8, padding: "10px 14px", color: C.text, fontSize: 14, boxSizing: "border-box", fontFamily: "Outfit, sans-serif", outline: "none" };

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 14, padding: 18, marginBottom: 24 }}>
        <div style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: "0.18em", color: C.muted, marginBottom: 16 }}>LOG A RESULT</div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
          {BENCHMARK_TYPES.map(bt => (
            <button key={bt.id} onClick={() => setForm(f => ({...f, type: bt.id}))}
              style={{ padding: "10px 12px", background: form.type === bt.id ? bt.color+"1a" : C.surfaceHigh, border: `1px solid ${form.type===bt.id ? bt.color : C.borderHi}`, borderRadius: 8, cursor: "pointer", textAlign: "left" }}>
              <div style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", color: form.type===bt.id ? bt.color : C.muted }}>{bt.label}</div>
              <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 11, color: C.dim, marginTop: 2 }}>{bt.unit}</div>
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
          <div>
            <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 11, fontWeight: 600, color: C.muted, marginBottom: 6, letterSpacing: "0.05em" }}>WEEK</div>
            <input type="number" min="1" max="14" value={form.week} onChange={e => setForm(f=>({...f,week:e.target.value}))} placeholder="1–14" style={inputStyle} />
          </div>
          <div>
            <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 11, fontWeight: 600, color: C.muted, marginBottom: 6, letterSpacing: "0.05em" }}>RESULT</div>
            <input value={form.result} onChange={e => setForm(f=>({...f,result:e.target.value}))} placeholder={at?.placeholder} style={inputStyle} />
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 11, fontWeight: 600, color: C.muted, marginBottom: 6, letterSpacing: "0.05em" }}>NOTES</div>
          <input value={form.notes} onChange={e => setForm(f=>({...f,notes:e.target.value}))} placeholder="Felt strong, sled was slow, heat was brutal…" style={inputStyle} />
        </div>

        <button onClick={save} disabled={saving || !form.result.trim() || !form.week.trim()}
          style={{
            width: "100%", padding: "12px",
            background: form.result.trim() && form.week.trim() ? at?.color : C.surfaceHigh,
            border: "none", borderRadius: 8,
            color: form.result.trim() && form.week.trim() ? "#000" : C.dim,
            fontFamily: "Barlow Condensed, sans-serif", fontSize: 15, fontWeight: 800, letterSpacing: "0.12em",
            cursor: form.result.trim() && form.week.trim() ? "pointer" : "not-allowed",
          }}>
          {saving ? "SAVING…" : "LOG RESULT"}
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", color: C.dim, fontFamily: "Outfit, sans-serif", padding: 40 }}>Loading…</div>
      ) : grouped.length === 0 ? (
        <div style={{ textAlign: "center", padding: "48px 20px" }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>📋</div>
          <div style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 18, fontWeight: 700, color: C.muted, letterSpacing: "0.05em", marginBottom: 6 }}>NO RESULTS YET</div>
          <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 13, color: C.dim }}>After each key session, log it above to track your progress.</div>
        </div>
      ) : grouped.map(g => {
        const first = toSec(g.entries[0]?.result), last = toSec(g.entries[g.entries.length-1]?.result);
        const totalDiff = first && last && first !== last ? last - first : null;
        return (
          <div key={g.id} style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
              <div style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 20, fontWeight: 800, color: g.color, letterSpacing: "0.03em" }}>{g.label.toUpperCase()}</div>
              <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 12, color: C.muted }}>Target: {g.target}</div>
            </div>

            {totalDiff !== null && (
              <div style={{ background: totalDiff < 0 ? "#84CC1614" : "#EF444414", border: `1px solid ${totalDiff<0?"#84CC1633":"#EF444433"}`, borderRadius: 8, padding: "8px 12px", marginBottom: 10 }}>
                <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 14, fontWeight: 700, color: totalDiff < 0 ? "#84CC16" : "#EF4444" }}>
                  {totalDiff < 0 ? "▼" : "▲"} {fmtDiff(totalDiff)} {totalDiff < 0 ? "improvement" : "regression"} · Wk {g.entries[0].week} → Wk {g.entries[g.entries.length-1].week}
                </span>
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {g.entries.map((entry, i) => {
                const prev = i > 0 ? toSec(g.entries[i-1].result) : null;
                const curr = toSec(entry.result);
                const diff = prev && curr ? curr - prev : null;
                return (
                  <div key={entry.key} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, overflow: "hidden" }}>
                    <div style={{ height: 2, background: g.color, opacity: 0.4 }} />
                    <div style={{ padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                        <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 12, fontWeight: 700, color: C.dim, letterSpacing: "0.08em" }}>WK {entry.week}</span>
                        <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 26, fontWeight: 800, color: g.color, letterSpacing: "-0.01em" }}>{entry.result}</span>
                        {diff !== null && (
                          <span style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 13, fontWeight: 700, color: diff < 0 ? "#84CC16" : "#EF4444" }}>
                            {diff < 0 ? "▼" : "▲"} {fmtDiff(diff)}
                          </span>
                        )}
                      </div>
                      <button onClick={() => setDelConfirm(delConfirm===entry.key ? null : entry.key)}
                        style={{ background: "transparent", border: "none", color: C.dim, cursor: "pointer", fontSize: 16, padding: 4 }}>✕</button>
                    </div>
                    {entry.notes && <div style={{ padding: "0 14px 12px", fontFamily: "Outfit, sans-serif", fontSize: 12, color: C.muted }}>{entry.notes}</div>}
                    {delConfirm === entry.key && (
                      <div style={{ padding: "10px 14px", borderTop: `1px solid ${C.border}`, display: "flex", gap: 8 }}>
                        <button onClick={() => del(entry.key)} style={{ flex: 1, padding: 8, background: "#EF444414", border: "1px solid #EF4444", borderRadius: 6, color: "#EF4444", fontFamily: "Barlow Condensed, sans-serif", fontSize: 13, fontWeight: 700, cursor: "pointer", letterSpacing: "0.08em" }}>DELETE</button>
                        <button onClick={() => setDelConfirm(null)} style={{ flex: 1, padding: 8, background: C.surfaceHigh, border: `1px solid ${C.borderHi}`, borderRadius: 6, color: C.muted, fontFamily: "Barlow Condensed, sans-serif", fontSize: 13, fontWeight: 700, cursor: "pointer", letterSpacing: "0.08em" }}>CANCEL</button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("plan");

  return (
    <div style={{ background: C.bg, minHeight: "100vh", maxWidth: 640, margin: "0 auto" }}>
      <style>{FONTS}</style>

      <div style={{ background: C.surface, borderBottom: `1px solid ${C.border}`, padding: "24px 20px 0" }}>
        <div style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.22em", color: C.muted, marginBottom: 6 }}>MEN'S DOUBLES OPEN · BANGKOK 2026</div>
        <div style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 42, fontWeight: 900, color: C.text, letterSpacing: "-0.01em", lineHeight: 1, marginBottom: 4 }}>
          HYROX
          <span style={{ color: C.lime }}> BKK</span>
        </div>
        <div style={{ fontFamily: "Outfit, sans-serif", fontSize: 13, color: C.muted, marginBottom: 18 }}>Aug 14–16 · QSNCC · Target: Top 10</div>

        <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
          {[
            { label: "WEEKS", val: "14.5" },
            { label: "FROM",  val: "1:05" },
            { label: "TARGET", val: "SUB 57" },
            { label: "LOAD",  val: "~11H" },
          ].map(b => (
            <div key={b.label} style={{ flex: 1, background: C.surfaceHigh, border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 8px", textAlign: "center" }}>
              <div style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 9, fontWeight: 700, letterSpacing: "0.18em", color: C.dim, marginBottom: 3 }}>{b.label}</div>
              <div style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 20, fontWeight: 800, color: C.text, letterSpacing: "-0.01em" }}>{b.val}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", borderTop: `1px solid ${C.border}` }}>
          {[{ id: "plan", label: "TRAINING PLAN" }, { id: "tracker", label: "RESULTS TRACKER" }].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{
                flex: 1, padding: "13px 0",
                background: "transparent", border: "none",
                borderBottom: tab === t.id ? `3px solid ${C.lime}` : "3px solid transparent",
                cursor: "pointer",
                fontFamily: "Barlow Condensed, sans-serif", fontSize: 13, fontWeight: 700,
                letterSpacing: "0.14em",
                color: tab === t.id ? C.lime : C.dim,
              }}>{t.label}</button>
          ))}
        </div>
      </div>

      {tab === "plan" ? <PlanTab /> : <TrackerTab />}
    </div>
  );
}
