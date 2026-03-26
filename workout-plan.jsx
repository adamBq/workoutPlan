import { useState } from "react";

const plan = {
  meta: {
    name: "Power Recomp Protocol",
    duration: "16 weeks",
    frequency: "4 days/week",
    split: "Upper/Lower — Modified Conjugate",
  },
  profile: {
    stats: [
      { label: "Age", value: "22" },
      { label: "Height", value: "6'4\"" },
      { label: "Weight", value: "90 kg" },
    ],
    lifts: [
      { name: "Squat", current: 100, target: 150, unit: "kg" },
      { name: "Bench", current: 105, target: 120, unit: "kg" },
      { name: "Deadlift", current: 150, target: 200, unit: "kg" },
    ],
  },
  days: [
    {
      id: "D1",
      label: "Day 1",
      tag: "Monday",
      title: "Lower — Max Effort",
      accent: "#e8ff47",
      focus: "Squat & Posterior Chain Strength",
      note: "Work up to a heavy top set each week. Rotate the main movement every 3–4 weeks (low bar squat → box squat → SSB squat).",
      exercises: [
        {
          name: "Low Bar Back Squat",
          sets: "Ramp + 1 top set + 1 back-off",
          reps: "1–3 top / 3–5 back-off",
          intensity: "Top set 95%+ → Back-off 80–85%",
          notes: "Ramp example: 60×5, 75×3, 87.5×2, 95×1, 100×1–3 (top), 82.5×3–5 (back-off). Keep jumps smaller as you approach the top set. Back-off should feel crisp, not grinding. Film weekly.",
          tag: "MAIN",
        },
        {
          name: "Romanian Deadlift",
          sets: "4",
          reps: "6–8",
          intensity: "65–70% DL 1RM",
          notes: "Hinge at hip, feel hamstring stretch. Slow eccentric (3s).",
          tag: "STRENGTH",
        },
        {
          name: "Leg Press",
          sets: "3",
          reps: "10–12",
          intensity: "Moderate",
          notes: "Full range. Feet shoulder-width.",
          tag: "HYPERTROPHY",
        },
        {
          name: "Walking Lunges",
          sets: "3",
          reps: "12 each leg",
          intensity: "Bodyweight / Light DB",
          notes: "Drive through heel. Maintain torso upright.",
          tag: "HYPERTROPHY",
        },
        {
          name: "Leg Curl (Machine)",
          sets: "3",
          reps: "12–15",
          intensity: "RPE 8",
          notes: "Isolate hamstrings. Control the return.",
          tag: "ACCESSORY",
        },
        {
          name: "Standing Calf Raise",
          sets: "4",
          reps: "15–20",
          intensity: "Heavy",
          notes: "Full ROM, pause at bottom.",
          tag: "ACCESSORY",
        },
        {
          name: "Ab Wheel Rollout",
          sets: "3",
          reps: "8–12",
          intensity: "Bodyweight",
          notes: "Neutral spine, no lower back arch.",
          tag: "CORE",
        },
      ],
    },
    {
      id: "D2",
      label: "Day 2",
      tag: "Tuesday",
      title: "Upper — Max Effort",
      accent: "#ff6b4a",
      focus: "Bench Press & Upper Body Strength",
      note: "Rotate bench variation every 3–4 weeks (flat barbell → close-grip → 2-board press). Ramp to a top set, then hit a back-off at 80–85% for clean reps. Push hard, not sloppy.",
      exercises: [
        {
          name: "Flat Barbell Bench Press",
          sets: "Ramp + 1 top set + 1 back-off",
          reps: "1–3 top / 3–5 back-off",
          intensity: "Top set 95%+ → Back-off 80–85%",
          notes: "Ramp example: 60×5, 80×3, 95×2, 102.5×1, 105×1–3 (top), 87.5×3–5 (back-off). Arch setup, leg drive, full grip. Pause at chest on back-off sets.",
          tag: "MAIN",
        },
        {
          name: "Incline Dumbbell Press",
          sets: "4",
          reps: "8–10",
          intensity: "RPE 8",
          notes: "30–45° incline. Control the eccentric.",
          tag: "STRENGTH",
        },
        {
          name: "Barbell Row (Pendlay or Bent-Over)",
          sets: "4",
          reps: "6–8",
          intensity: "70% bench 1RM",
          notes: "Pull to lower chest. Squeeze lats at top.",
          tag: "STRENGTH",
        },
        {
          name: "Overhead Press (Barbell)",
          sets: "3",
          reps: "6–8",
          intensity: "RPE 8",
          notes: "Strict press. No hip drive. Bar travels over crown.",
          tag: "HYPERTROPHY",
        },
        {
          name: "Weighted Pull-Ups",
          sets: "4",
          reps: "5–6",
          intensity: "Add 5–15kg",
          notes: "Full dead hang to chin over bar. Better lat recruitment than pulldown — carryover to deadlift lockout and bench stability. Scale weight to keep reps clean.",
          tag: "HYPERTROPHY",
        },
        {
          name: "Cable Lateral Raise",
          sets: "3",
          reps: "15–20",
          intensity: "Light",
          notes: "Cables keep tension through full ROM.",
          tag: "ACCESSORY",
        },
        {
          name: "Tricep Pushdown (Rope)",
          sets: "3",
          reps: "12–15",
          intensity: "RPE 8",
          notes: "Flare at bottom. Elbows pinned.",
          tag: "ACCESSORY",
        },
        {
          name: "Face Pulls",
          sets: "3",
          reps: "15–20",
          intensity: "Light",
          notes: "External rotation emphasis. Shoulder health.",
          tag: "ACCESSORY",
        },
      ],
    },
    {
      id: "D3",
      label: "Day 3",
      tag: "Thursday",
      title: "Lower — Dynamic / Volume",
      accent: "#4affb4",
      focus: "Deadlift & Squat Volume",
      note: "Speed deadlifts: 8 sets of 2 reps at 60–70% of your 1RM (~90–105kg). Rest only 45–60s between sets. The goal is maximum bar acceleration — this trains your nervous system to fire harder off the floor, which is where tall lifters lose heavy pulls. Rotate to sumo every 4th week.",
      exercises: [
        {
          name: "Conventional Deadlift — Speed Sets",
          sets: "8",
          reps: "2",
          intensity: "60–70% 1RM (~90–105kg)",
          notes: "8 sets of 2 reps. 45–60s rest only. Pull the bar like it weighs 200kg — max intent every rep. This builds rate of force development for your heavy pulls. Technique must be identical to your heavy days.",
          tag: "MAIN",
        },
        {
          name: "Back Squat (Volume)",
          sets: "5",
          reps: "5",
          intensity: "75–80% 1RM",
          notes: "Controlled, no grinding. Think technical practice under load.",
          tag: "STRENGTH",
        },
        {
          name: "Good Morning",
          sets: "4",
          reps: "8–10",
          intensity: "Light–Moderate",
          notes: "Spinal erectors & hamstrings. Do not round. Slow and deliberate.",
          tag: "STRENGTH",
        },
        {
          name: "Bulgarian Split Squat",
          sets: "3",
          reps: "10 each",
          intensity: "Dumbbell or barbell",
          notes: "Rear foot elevated. Front knee tracks over toe.",
          tag: "HYPERTROPHY",
        },
        {
          name: "Leg Extension",
          sets: "3",
          reps: "15",
          intensity: "Moderate",
          notes: "Full ROM. Squeeze at top.",
          tag: "HYPERTROPHY",
        },
        {
          name: "Seated Calf Raise",
          sets: "4",
          reps: "15–20",
          intensity: "Heavy",
          notes: "Soleus focus. Pause at stretch.",
          tag: "ACCESSORY",
        },
        {
          name: "Hanging Leg Raise",
          sets: "3",
          reps: "10–15",
          intensity: "Bodyweight",
          notes: "No swing. Control eccentric.",
          tag: "CORE",
        },
      ],
    },
    {
      id: "D4",
      label: "Day 4",
      tag: "Friday",
      title: "Upper — Dynamic / Volume",
      accent: "#b47aff",
      focus: "Bench Volume & Back Mass",
      note: "Dynamic bench: bar speed and technique. Volume on upper back and chest builds the mass needed to support your strength numbers at 6'4\".",
      exercises: [
        {
          name: "Bench Press (Speed Sets)",
          sets: "8 × 3",
          reps: "3",
          intensity: "55–65% 1RM",
          notes: "Use bands or chains if available. Full leg drive. Explosive.",
          tag: "MAIN",
        },
        {
          name: "Dumbbell Floor Press",
          sets: "4",
          reps: "10–12",
          intensity: "RPE 8",
          notes: "Eliminates leg drive, isolates pec & tricep lockout.",
          tag: "STRENGTH",
        },
        {
          name: "Weighted Pull-Ups — Volume",
          sets: "4",
          reps: "6–8",
          intensity: "Add 5–10kg (lighter than Day 2)",
          notes: "Slightly lighter than Day 2 — this is volume work, not strength work. Focus on a slow 2s eccentric and full hang. Builds lat thickness that supports both bench arch stability and deadlift lockout.",
          tag: "STRENGTH",
        },
        {
          name: "Chest-Supported DB Row",
          sets: "4",
          reps: "10–12",
          intensity: "Heavy",
          notes: "Eliminates lower back fatigue. Strict pull.",
          tag: "HYPERTROPHY",
        },
        {
          name: "Dumbbell Shoulder Press",
          sets: "3",
          reps: "10–12",
          intensity: "RPE 7",
          notes: "Seated or standing. Full lockout overhead.",
          tag: "HYPERTROPHY",
        },
        {
          name: "EZ-Bar Curl",
          sets: "3",
          reps: "10–12",
          intensity: "Moderate",
          notes: "Full ROM. Squeeze at top.",
          tag: "ACCESSORY",
        },
        {
          name: "Skull Crushers",
          sets: "3",
          reps: "10–12",
          intensity: "Moderate",
          notes: "Elbows in. Lower to forehead. Key bench accessory.",
          tag: "ACCESSORY",
        },
        {
          name: "Band Pull-Aparts",
          sets: "3",
          reps: "25",
          intensity: "Light band",
          notes: "Shoulder health & rear delt. Can superset.",
          tag: "ACCESSORY",
        },
      ],
    },
  ],
  progression: [
    {
      phase: "Phase 1 — Accumulation",
      weeks: "Weeks 1–4",
      desc: "Build work capacity. Keep ME sets at RPE 8–9, not true maxes. Get comfortable with volume.",
    },
    {
      phase: "Phase 2 — Intensification",
      weeks: "Weeks 5–10",
      desc: "Push ME sets harder. Begin true 1–2 RM attempts. Reduce volume slightly, add intensity.",
    },
    {
      phase: "Phase 3 — Peak & Test",
      weeks: "Weeks 11–14",
      desc: "Ramp to peak. Test maxes in week 13–14. Taper volume down in final two weeks.",
    },
    {
      phase: "Deload",
      weeks: "Week 15–16",
      desc: "Cut volume by 40–50%. Keep intensity. Recover, then start next block.",
    },
  ],
  nutrition: [
    { key: "Calories", value: "Slight surplus ~200–300 kcal above TDEE (~3,200–3,400 kcal)" },
    { key: "Protein", value: "2.2g per kg bodyweight → ~200g/day minimum" },
    { key: "Carbs", value: "Priority on training days — rice, oats, potatoes" },
    { key: "Sleep", value: "8–9 hrs. Non-negotiable for recomp at 22." },
    { key: "Hydration", value: "3–4L/day. Dehydration tanks strength output by 5–10%" },
  ],
};

const tagColors = {
  MAIN: { bg: "rgba(232,255,71,0.15)", border: "#e8ff47", text: "#e8ff47" },
  STRENGTH: { bg: "rgba(255,107,74,0.1)", border: "#ff6b4a", text: "#ff6b4a" },
  HYPERTROPHY: { bg: "rgba(74,255,180,0.1)", border: "#4affb4", text: "#4affb4" },
  ACCESSORY: { bg: "rgba(255,255,255,0.06)", border: "#888", text: "#aaa" },
  CORE: { bg: "rgba(180,122,255,0.1)", border: "#b47aff", text: "#b47aff" },
};

function ProgressBar({ current, target, accent }) {
  const pct = Math.round((current / target) * 100);
  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#777", marginBottom: 5 }}>
        <span>{current} kg</span>
        <span style={{ color: accent }}>{target} kg goal</span>
      </div>
      <div style={{ background: "#1a1a1a", borderRadius: 99, height: 6, overflow: "hidden" }}>
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${accent}88, ${accent})`,
            borderRadius: 99,
            transition: "width 1s ease",
          }}
        />
      </div>
      <div style={{ fontSize: 10, color: "#555", marginTop: 3 }}>{pct}% to goal</div>
    </div>
  );
}

function ExerciseRow({ ex, accent }) {
  const [open, setOpen] = useState(false);
  const tc = tagColors[ex.tag] || tagColors.ACCESSORY;
  return (
    <div
      onClick={() => setOpen(!open)}
      style={{
        border: "1px solid #222",
        borderLeft: `3px solid ${open ? accent : "#2a2a2a"}`,
        borderRadius: 6,
        padding: "12px 16px",
        marginBottom: 8,
        cursor: "pointer",
        background: open ? "rgba(255,255,255,0.03)" : "transparent",
        transition: "all 0.2s",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: 1,
              padding: "2px 6px",
              borderRadius: 3,
              background: tc.bg,
              border: `1px solid ${tc.border}`,
              color: tc.text,
              fontFamily: "monospace",
            }}
          >
            {ex.tag}
          </span>
          <span style={{ color: "#e0e0e0", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 14 }}>
            {ex.name}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ color: "#666", fontSize: 12, fontFamily: "monospace" }}>
            {ex.tag === "MAIN" ? ex.reps : `${ex.sets} × ${ex.reps}`}
          </span>
          <span style={{ color: "#444", fontSize: 12 }}>{open ? "▲" : "▼"}</span>
        </div>
      </div>
      {open && (
        <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid #1e1e1e" }}>
          <div style={{ display: "flex", gap: 24, marginBottom: 8 }}>
            <div>
              <div style={{ fontSize: 10, color: "#555", letterSpacing: 1, marginBottom: 2 }}>SETS × REPS</div>
              <div style={{ color: accent, fontFamily: "monospace", fontSize: 14 }}>
                {ex.sets} × {ex.reps}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: "#555", letterSpacing: 1, marginBottom: 2 }}>INTENSITY</div>
              <div style={{ color: "#ccc", fontFamily: "monospace", fontSize: 13 }}>{ex.intensity}</div>
            </div>
          </div>
          <div style={{ color: "#888", fontSize: 13, lineHeight: 1.6, fontStyle: "italic" }}>💬 {ex.notes}</div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [activeDay, setActiveDay] = useState(0);
  const day = plan.days[activeDay];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0a",
        color: "#e0e0e0",
        fontFamily: "'DM Sans', sans-serif",
        padding: "0 0 80px",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=Bebas+Neue&family=DM+Mono&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; } 
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 99px; }
      `}</style>

      {/* Header */}
      <div
        style={{
          borderBottom: "1px solid #1a1a1a",
          padding: "32px 32px 24px",
          background: "linear-gradient(180deg, #111 0%, #0a0a0a 100%)",
        }}
      >
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: "#555", marginBottom: 4, fontFamily: "monospace" }}>
            POWER RECOMP PROTOCOL — 16 WEEKS
          </div>
          <h1
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(42px, 8vw, 72px)",
              letterSpacing: 2,
              margin: 0,
              lineHeight: 1,
              background: "linear-gradient(135deg, #fff 40%, #555)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            4-Day Strength Program
          </h1>
          <div style={{ marginTop: 12, display: "flex", gap: 20, flexWrap: "wrap" }}>
            {plan.profile.stats.map((s) => (
              <div key={s.label} style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <span style={{ color: "#444", fontSize: 12 }}>{s.label}</span>
                <span style={{ color: "#aaa", fontFamily: "monospace", fontSize: 13 }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 20px" }}>
        {/* Target Lifts */}
        <div style={{ marginTop: 32, marginBottom: 32 }}>
          <div style={{ fontSize: 10, letterSpacing: 3, color: "#555", marginBottom: 16, fontFamily: "monospace" }}>
            TARGET LIFTS
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {plan.profile.lifts.map((lift, i) => {
              const accents = ["#e8ff47", "#4affb4", "#ff6b4a"];
              const a = accents[i];
              return (
                <div
                  key={lift.name}
                  style={{
                    background: "#111",
                    border: "1px solid #1e1e1e",
                    borderTop: `3px solid ${a}`,
                    borderRadius: 8,
                    padding: "16px 18px",
                  }}
                >
                  <div style={{ fontFamily: "'Bebas Neue'", fontSize: 22, letterSpacing: 1, color: "#fff" }}>
                    {lift.name}
                  </div>
                  <ProgressBar current={lift.current} target={lift.target} accent={a} />
                  <div style={{ marginTop: 10, fontSize: 12, color: "#555" }}>
                    +{lift.target - lift.current} kg needed
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Day Selector */}
        <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
          {plan.days.map((d, i) => (
            <button
              key={d.id}
              onClick={() => setActiveDay(i)}
              style={{
                background: activeDay === i ? d.accent : "transparent",
                color: activeDay === i ? "#000" : "#666",
                border: `1px solid ${activeDay === i ? d.accent : "#2a2a2a"}`,
                borderRadius: 6,
                padding: "8px 20px",
                cursor: "pointer",
                fontFamily: "'Bebas Neue'",
                fontSize: 16,
                letterSpacing: 1,
                transition: "all 0.2s",
              }}
            >
              {d.label} — {d.tag}
            </button>
          ))}
        </div>

        {/* Day Card */}
        <div
          key={day.id}
          style={{
            background: "#0f0f0f",
            border: "1px solid #1e1e1e",
            borderRadius: 12,
            overflow: "hidden",
            marginBottom: 32,
          }}
        >
          <div
            style={{
              padding: "24px 28px",
              borderBottom: "1px solid #1a1a1a",
              background: `linear-gradient(135deg, ${day.accent}10 0%, transparent 60%)`,
            }}
          >
            <div
              style={{
                fontSize: 11,
                letterSpacing: 3,
                color: day.accent,
                marginBottom: 6,
                fontFamily: "monospace",
              }}
            >
              {day.tag.toUpperCase()} — {day.focus}
            </div>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 32, letterSpacing: 1 }}>{day.title}</div>
            <div
              style={{
                marginTop: 10,
                padding: "10px 14px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid #222",
                borderRadius: 6,
                fontSize: 13,
                color: "#888",
                lineHeight: 1.6,
              }}
            >
              {day.note}
            </div>
          </div>

          <div style={{ padding: "20px 28px" }}>
            <div style={{ fontSize: 10, letterSpacing: 3, color: "#444", marginBottom: 14, fontFamily: "monospace" }}>
              EXERCISES — CLICK TO EXPAND
            </div>
            {day.exercises.map((ex, i) => (
              <ExerciseRow key={i} ex={ex} accent={day.accent} />
            ))}
          </div>
        </div>

        {/* Progression */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 10, letterSpacing: 3, color: "#555", marginBottom: 16, fontFamily: "monospace" }}>
            PERIODISATION PHASES
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
            {plan.progression.map((p, i) => {
              const colors = ["#e8ff47", "#ff6b4a", "#4affb4", "#b47aff"];
              return (
                <div
                  key={i}
                  style={{
                    background: "#111",
                    border: "1px solid #1e1e1e",
                    borderRadius: 8,
                    padding: "16px 18px",
                    borderLeft: `3px solid ${colors[i]}`,
                  }}
                >
                  <div style={{ fontFamily: "'Bebas Neue'", fontSize: 18, letterSpacing: 1, color: colors[i] }}>
                    {p.phase}
                  </div>
                  <div style={{ fontSize: 11, color: "#555", fontFamily: "monospace", marginBottom: 8 }}>
                    {p.weeks}
                  </div>
                  <div style={{ fontSize: 13, color: "#888", lineHeight: 1.6 }}>{p.desc}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Nutrition */}
        <div>
          <div style={{ fontSize: 10, letterSpacing: 3, color: "#555", marginBottom: 16, fontFamily: "monospace" }}>
            NUTRITION & RECOVERY
          </div>
          <div
            style={{
              background: "#111",
              border: "1px solid #1e1e1e",
              borderRadius: 8,
              overflow: "hidden",
            }}
          >
            {plan.nutrition.map((n, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 16,
                  padding: "14px 20px",
                  borderBottom: i < plan.nutrition.length - 1 ? "1px solid #1a1a1a" : "none",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    minWidth: 100,
                    fontSize: 11,
                    color: "#555",
                    fontFamily: "monospace",
                    letterSpacing: 1,
                    paddingTop: 1,
                  }}
                >
                  {n.key.toUpperCase()}
                </div>
                <div style={{ fontSize: 13, color: "#bbb", lineHeight: 1.6 }}>{n.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer note */}
        <div
          style={{
            marginTop: 32,
            padding: "16px 20px",
            background: "rgba(232,255,71,0.04)",
            border: "1px solid rgba(232,255,71,0.15)",
            borderRadius: 8,
            fontSize: 13,
            color: "#777",
            lineHeight: 1.7,
          }}
        >
          <span style={{ color: "#e8ff47", fontWeight: 600 }}>Progression rule:</span> Add 2.5kg to main lifts every 2–3 weeks when the top set feels RPE ≤8 AND the back-off set feels clean. If a session fails, repeat the same weight. The back-off set is your honesty check — if it feels like a grind, you went too heavy. At 6'4" with long levers, technique and consistency beat ego loading every time. Film your squats and deadlifts monthly.
        </div>
      </div>
    </div>
  );
}
