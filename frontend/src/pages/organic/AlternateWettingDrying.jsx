import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const cycleSteps = [
  {
    lbl: "Flood",
    color: "#1e88e5",
    h: 80,
    title: "Step 1 — Flood to 5–7 cm",
    desc: "After transplanting, flood the field to 5–7 cm depth. This gives the young plants a stable start.",
  },
  {
    lbl: "Full",
    color: "#1565c0",
    h: 72,
    title: "Field is full",
    desc: "Field is at full water level. Monitor daily as water starts to drop naturally due to evaporation and seepage.",
  },
  {
    lbl: "Drop",
    color: "#43a047",
    h: 50,
    title: "Water drops naturally",
    desc: "Allow water to drop for 3–5 days. Do not re-flood yet. Soil aeration begins, improving root health.",
  },
  {
    lbl: "Cracks",
    color: "#8bc34a",
    h: 25,
    title: "Soil surface cracks slightly",
    desc: "Soil surface cracks slightly — this is normal and expected. This is when brown planthopper breeding is disrupted.",
  },
  {
    lbl: "Re-flood",
    color: "#1e88e5",
    h: 65,
    title: "Re-flood the field",
    desc: "Re-flood to 5 cm. Repeat this cycle every 5–7 days during tillering and early panicle stage.",
  },
];

const quizData = [
  {
    q: "What is the main pest that AWD helps control naturally?",
    opts: ["Stem borer", "Brown planthopper", "Leaf folder", "Rice gall midge"],
    ans: 1,
    exp: "✅ Correct! AWD kills pests like brown planthoppers naturally by disrupting their moist breeding environment.",
  },
  {
    q: "How deep should you flood the field after transplanting?",
    opts: ["1–2 cm", "5–7 cm", "15–20 cm", "10–12 cm"],
    ans: 1,
    exp: "✅ Right! Flood to 5–7 cm depth after transplanting as the first step of AWD.",
  },
  {
    q: "How often should you repeat the AWD cycle during tillering?",
    opts: [
      "Every 1–2 days",
      "Every 5–7 days",
      "Once per month",
      "Only once per season",
    ],
    ans: 1,
    exp: "✅ Correct! Repeat cycles every 5–7 days during active tillering and early panicle stage.",
  },
  {
    q: "When should you NOT let the soil dry out completely?",
    opts: [
      "During transplanting",
      "During tillering",
      "During flowering",
      "Any time is fine",
    ],
    ans: 2,
    exp: "✅ Correct! Never let soil dry completely during flowering or grain filling — this is the most critical warning in AWD.",
  },
  {
    q: "What simple tool can you use to check water level in the field?",
    opts: [
      "Expensive water meter",
      "Simple field markers or pipes",
      "Measuring tape in open water",
      "No monitoring needed",
    ],
    ans: 1,
    exp: "✅ Right! Simple field markers or pipes are all you need to monitor water level for AWD.",
  },
];

const checklistData = [
  {
    id: "ch1",
    title: "Flood field to 5–7 cm after transplanting",
    sub: "Step 1 of AWD",
  },
  {
    id: "ch2",
    title: "Allow water to drop for 3–5 days",
    sub: "Do not re-flood yet",
  },
  {
    id: "ch3",
    title: "Re-flood when soil surface cracks slightly",
    sub: "Step 3 of AWD",
  },
  {
    id: "ch4",
    title: "Repeat cycles every 5–7 days during tillering",
    sub: "Active tillering and early panicle stage",
  },
  {
    id: "ch5",
    title: "Maintain water during flowering stage",
    sub: "Critical — do not let soil dry during flowering",
  },
];

// ── Sub-components ──────────────────────────────────────────────

function ProgressBar({ visited }) {
  const total = 4;
  const done = Math.min(visited.size, total);
  const pct = Math.round((done / total) * 100);
  return (
    <div style={{ padding: "0 20px" }}>
      <div
        style={{
          background: "rgba(255,255,255,0.2)",
          borderRadius: 20,
          height: 8,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            borderRadius: 20,
            background: "linear-gradient(90deg,#f9c74f,#f8961e)",
            width: `${pct}%`,
            transition: "width 0.6s ease",
          }}
        />
      </div>
      <div
        style={{
          textAlign: "center",
          fontSize: 12,
          color: "rgba(255,255,255,0.7)",
          marginTop: 4,
        }}
      >
        {done} of {total} sections explored
      </div>
    </div>
  );
}

function Card({ children, style = {} }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.95)",
        borderRadius: 20,
        padding: 20,
        color: "#1a2a1a",
        marginBottom: 14,
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function CardHeader({ icon, title, sub }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 12,
      }}
    >
      <div style={{ fontSize: 30, flexShrink: 0 }}>{icon}</div>
      <div>
        <div
          style={{
            fontSize: 17,
            fontWeight: 700,
            color: "#1a4a22",
            lineHeight: 1.3,
          }}
        >
          {title}
        </div>
        {sub && <div style={{ fontSize: 12, color: "#5a7a5a" }}>{sub}</div>}
      </div>
    </div>
  );
}

function HighlightBox({ warn, children }) {
  return (
    <div
      style={{
        background: warn ? "#fff3e0" : "#e8f5e9",
        borderLeft: `4px solid ${warn ? "#f8961e" : "#2d7a3a"}`,
        borderRadius: "0 10px 10px 0",
        padding: "10px 14px",
        margin: "10px 0",
        fontSize: 13,
        color: warn ? "#7a3a00" : "#1a4a22",
        fontWeight: 600,
      }}
    >
      {children}
    </div>
  );
}

function BulletItem({ children }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        padding: "6px 0",
        fontSize: 14,
        color: "#2a3a2a",
      }}
    >
      {children}
    </div>
  );
}

// ── Section: What is AWD ─────────────────────────────────────────

function WhatSection() {
  return (
    <>
      <Card>
        <CardHeader
          icon="💧"
          title="What is Alternate Wetting & Drying?"
          sub="The core method explained"
        />
        <div style={{ fontSize: 14, lineHeight: 1.75, color: "#2a3a2a" }}>
          AWD is a water-saving method where paddy fields are flooded and then
          allowed to dry for a few days. This cycle kills pests like brown
          planthoppers naturally and improves root health without harming the
          rice crop.
        </div>
      </Card>

      <Card>
        <CardHeader icon="🌿" title="Benefits" sub="Why practice AWD?" />
        <BulletItem>
          • Controls pests like brown planthoppers naturally.
        </BulletItem>
        <BulletItem>• Saves water compared to continuous flooding.</BulletItem>
        <BulletItem>• Improves soil aeration and root growth.</BulletItem>
        <BulletItem>• Reduces the need for chemical pesticides.</BulletItem>
        <BulletItem>• Increases yield by keeping plants healthier.</BulletItem>
      </Card>

      <Card>
        <CardHeader icon="⚠️" title="Cautions" sub="Important warnings" />
        <HighlightBox warn>
          ⚠️ Do not let soil dry completely during flowering or grain filling.
        </HighlightBox>
        <HighlightBox warn>
          ⚠️ Avoid AWD in very light sandy soils — roots may dry out.
        </HighlightBox>
        <HighlightBox warn>
          ⚠️ Monitor pest population regularly even with AWD.
        </HighlightBox>
      </Card>
    </>
  );
}

// ── Section: How To ──────────────────────────────────────────────

function CycleSection() {
  const [activeStep, setActiveStep] = useState(null);

  return (
    <>
      <Card>
        <CardHeader
          icon="🔄"
          title="How to Practice AWD"
          sub="Tap each step to explore the cycle"
        />

        {/* Animated bar chart */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 4,
            height: 100,
            margin: "16px 0 8px",
          }}
        >
          {cycleSteps.map((s, i) => (
            <div
              key={i}
              onClick={() => setActiveStep(activeStep === i ? null : i)}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: s.h,
                  background: s.color,
                  borderRadius: "6px 6px 0 0",
                  transition: "all 0.3s",
                  outline: activeStep === i ? "3px solid #f8961e" : "none",
                  outlineOffset: 2,
                }}
              />
              <div
                style={{
                  fontSize: 10,
                  color: "#5a7a5a",
                  fontWeight: 700,
                  textAlign: "center",
                }}
              >
                {s.lbl}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            background: "#f0f7f0",
            borderRadius: 12,
            padding: 12,
            fontSize: 13,
            color: "#1a4a22",
            minHeight: 56,
            transition: "all 0.3s",
          }}
        >
          {activeStep !== null ? (
            <>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>
                {cycleSteps[activeStep].title}
              </div>
              {cycleSteps[activeStep].desc}
            </>
          ) : (
            <>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>
                👆 Tap any step above
              </div>
              See what to do at each stage of the cycle.
            </>
          )}
        </div>
      </Card>

      <Card>
        <CardHeader icon="📋" title="Step by Step" sub="Full instructions" />
        {[
          "Flood field to 5–7 cm depth after transplanting.",
          "Allow water to drop naturally for 3–5 days until soil surface cracks slightly.",
          "Re-flood field to maintain water as needed for crop growth.",
          "Repeat cycles every 5–7 days during active tillering and early panicle stage.",
          "Monitor plant health — do not let soil dry completely during flowering.",
        ].map((step, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 12,
              padding: "10px 0",
              borderBottom: i < 4 ? "1px solid #e8f5e9" : "none",
              alignItems: "flex-start",
            }}
          >
            <div style={{ fontSize: 20, flexShrink: 0 }}>
              {["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣"][i]}
            </div>
            <div style={{ fontSize: 14, color: "#2a3a2a", lineHeight: 1.6 }}>
              {step}
            </div>
          </div>
        ))}
      </Card>

      <Card>
        <CardHeader icon="💡" title="Tips" sub="Practical field advice" />
        <BulletItem>
          • Use simple field markers or pipes to check water level.
        </BulletItem>
        <BulletItem>
          • Adjust cycles depending on rainfall and soil type.
        </BulletItem>
        <BulletItem>
          • Combine with other pest control methods for best results.
        </BulletItem>
        <BulletItem>
          • Maintain 1–2 cm water layer during reproductive stages if necessary.
        </BulletItem>
      </Card>
    </>
  );
}

// ── Section: Quiz ────────────────────────────────────────────────

function QuizSection() {
  const [currQ, setCurrQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(false);
  const [finished, setFinished] = useState(false);

  const q = quizData[currQ];

  function handleSelect(i) {
    if (done) return;
    setSelected(i);
    setDone(true);
    const newScore = i === q.ans ? score + 1 : score;
    if (i === q.ans) setScore(newScore);
  }

  function handleNext() {
    if (currQ + 1 >= quizData.length) {
      setFinished(true);
    } else {
      setCurrQ(currQ + 1);
      setSelected(null);
      setDone(false);
    }
  }

  function handleRestart() {
    setCurrQ(0);
    setScore(0);
    setSelected(null);
    setDone(false);
    setFinished(false);
  }

  if (finished) {
    return (
      <Card>
        <div style={{ textAlign: "center", padding: 20 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🏆</div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "#1a4a22",
              marginBottom: 8,
            }}
          >
            Quiz Complete!
          </div>
          <div style={{ fontSize: 16, color: "#2a3a2a" }}>
            You scored{" "}
            <strong>
              {score} out of {quizData.length}
            </strong>
          </div>
          <div style={{ margin: "14px 0", fontSize: 14, color: "#5a7a5a" }}>
            {score >= 4
              ? "Excellent work! You know AWD well. 🌾"
              : score >= 3
              ? "Good job! Review the How To section for more practice."
              : "Keep learning — check the What is AWD section again!"}
          </div>
          <button
            onClick={handleRestart}
            style={{
              background: "#2d7a3a",
              color: "#fff",
              border: "none",
              borderRadius: 20,
              padding: "11px 26px",
              fontSize: 15,
              fontWeight: 700,
              cursor: "pointer",
              marginTop: 12,
            }}
          >
            Try Again ↺
          </button>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div
        style={{
          background: "#f9c74f",
          color: "#7a4a00",
          fontSize: 13,
          fontWeight: 700,
          borderRadius: 20,
          padding: "4px 14px",
          display: "inline-block",
          marginBottom: 10,
        }}
      >
        Score: {score} / {currQ}
      </div>
      <div style={{ fontSize: 12, color: "#5a7a5a", marginBottom: 8 }}>
        Question {currQ + 1} of {quizData.length}
      </div>
      <div
        style={{
          fontSize: 15,
          fontWeight: 700,
          color: "#1a4a22",
          marginBottom: 14,
          lineHeight: 1.5,
        }}
      >
        {q.q}
      </div>

      {q.opts.map((opt, i) => {
        let bg = "#f5f5f5",
          border = "2px solid #ddd",
          color = "#2a3a2a";
        if (done) {
          if (i === q.ans) {
            bg = "#c8e6c9";
            border = "2px solid #2d7a3a";
            color = "#1a4a22";
          } else if (i === selected) {
            bg = "#ffcdd2";
            border = "2px solid #e53935";
            color = "#7a0000";
          }
        }
        return (
          <button
            key={i}
            disabled={done}
            onClick={() => handleSelect(i)}
            style={{
              background: bg,
              border,
              borderRadius: 12,
              padding: "11px 15px",
              fontSize: 14,
              color,
              cursor: done ? "default" : "pointer",
              width: "100%",
              textAlign: "left",
              marginBottom: 9,
              fontWeight: 600,
              fontFamily: "inherit",
              transition: "all 0.2s",
            }}
          >
            {opt}
          </button>
        );
      })}

      {done && (
        <div
          style={{
            borderRadius: 12,
            padding: "11px 15px",
            fontSize: 13,
            fontWeight: 600,
            marginTop: 8,
            background: selected === q.ans ? "#c8e6c9" : "#ffcdd2",
            color: selected === q.ans ? "#1a4a22" : "#7a0000",
          }}
        >
          {selected === q.ans
            ? q.exp
            : "❌ Not quite. " + q.exp.replace("✅ ", "")}
        </div>
      )}

      {done && (
        <button
          onClick={handleNext}
          style={{
            background: "#2d7a3a",
            color: "#fff",
            border: "none",
            borderRadius: 20,
            padding: "11px 26px",
            fontSize: 15,
            fontWeight: 700,
            cursor: "pointer",
            marginTop: 12,
            fontFamily: "inherit",
          }}
        >
          Next Question →
        </button>
      )}
    </Card>
  );
}

// ── Section: Checklist ───────────────────────────────────────────

function ChecklistSection() {
  const [checked, setChecked] = useState({});

  function toggle(id) {
    const updated = { ...checked, [id]: !checked[id] };
    setChecked(updated);
  }

  const doneCount = Object.values(checked).filter(Boolean).length;
  const badges = [
    { id: "b1", label: "🌱 Started", threshold: 1 },
    { id: "b2", label: "💧 Cycling", threshold: 3 },
    { id: "b3", label: "🌾 AWD Master", threshold: 5 },
  ];

  return (
    <>
      <Card>
        <CardHeader
          icon="📋"
          title="My AWD Field Checklist"
          sub="Tap each step as you complete it"
        />
        {checklistData.map((item) => {
          const isChecked = !!checked[item.id];
          return (
            <div
              key={item.id}
              onClick={() => toggle(item.id)}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                padding: "12px 0",
                borderBottom: "1px solid #e8f5e9",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  border: `2.5px solid #2d7a3a`,
                  background: isChecked ? "#2d7a3a" : "transparent",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.3s",
                  marginTop: 2,
                }}
              >
                {isChecked && (
                  <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
                    <path
                      d="M1 4L4.5 7.5L11 1"
                      stroke="white"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
              <div>
                <strong
                  style={{
                    fontSize: 14,
                    color: "#1a4a22",
                    display: "block",
                    textDecoration: isChecked ? "line-through" : "none",
                    opacity: isChecked ? 0.5 : 1,
                  }}
                >
                  {item.title}
                </strong>
                <span style={{ fontSize: 12, color: "#5a7a5a" }}>
                  {item.sub}
                </span>
              </div>
            </div>
          );
        })}
      </Card>

      <Card>
        <CardHeader icon="🏅" title="Badges" sub="Earn all 3!" />
        <div
          style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 4 }}
        >
          {badges.map((b) => {
            const earned = doneCount >= b.threshold;
            return (
              <div
                key={b.id}
                style={{
                  background: "#f9c74f",
                  color: "#7a4a00",
                  borderRadius: 12,
                  padding: "6px 12px",
                  fontSize: 12,
                  fontWeight: 700,
                  opacity: earned ? 1 : 0.3,
                  transition: "opacity 0.4s",
                  animation: earned ? "none" : "none",
                }}
              >
                {b.label}
              </div>
            );
          })}
        </div>
      </Card>

      <Card style={{ background: "#fffde7" }}>
        <div
          style={{
            fontSize: 14,
            color: "#5a4000",
            fontWeight: 600,
            marginBottom: 4,
          }}
        >
          Need more help?
        </div>
        <div style={{ fontSize: 13, color: "#7a6000" }}>
          Contact your local Krishi Vigyan Kendra (KVK) or agriculture extension
          office for guidance.
        </div>
      </Card>
    </>
  );
}

// ── Main Component ───────────────────────────────────────────────

export default function AlternateWettingDrying() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("what");
  const [visited, setVisited] = useState(new Set(["what"]));

  function switchTab(tab) {
    setActiveTab(tab);
    setVisited((prev) => new Set([...prev, tab]));
  }

  const tabs = [
    { id: "what", label: "📖 What is AWD?" },
    { id: "cycle", label: "💧 How To" },
    { id: "quiz", label: "🧠 Quiz" },
    { id: "checklist", label: "✅ My Field" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg,#1a5c2a 0%,#2d7a3a 40%,#1a4a22 100%)",
        paddingBottom: 60,
        fontFamily: "'Baloo 2', cursive",
        color: "#fff",
      }}
    >
      {/* Load Baloo 2 font */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700&display=swap'); @keyframes sway { from { transform: rotate(-1.5deg); } to { transform: rotate(1.5deg); } }`}</style>

      {/* Top bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 20px 0",
        }}
      >
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "#fff",
            color: "#1a5c2a",
            border: "none",
            borderRadius: 20,
            padding: "8px 18px",
            fontWeight: 700,
            fontSize: 14,
            cursor: "pointer",
            fontFamily: "inherit",
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          }}
        >
          ← Back
        </button>
      </div>

      {/* Hero */}
      <div style={{ textAlign: "center", padding: "20px 20px 16px" }}>
        <span
          style={{
            fontSize: 26,
            letterSpacing: 4,
            marginBottom: 8,
            display: "block",
            animation: "sway 3s ease-in-out infinite alternate",
          }}
        >
          🌾🌾🌾🌾🌾
        </span>
        <h1
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: "#fff",
            textShadow: "0 2px 8px rgba(0,0,0,0.3)",
            lineHeight: 1.3,
            margin: 0,
          }}
        >
          Alternate Wetting & Drying
        </h1>
        <p
          style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 6 }}
        >
          Flood and dry paddy fields in cycles to naturally control pests & save
          water
        </p>
      </div>

      <ProgressBar visited={visited} />

      {/* Nav tabs */}
      <div
        style={{
          display: "flex",
          gap: 8,
          padding: "16px 16px 0",
          overflowX: "auto",
          scrollbarWidth: "none",
        }}
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => switchTab(t.id)}
            style={{
              flexShrink: 0,
              background:
                activeTab === t.id ? "#f9c74f" : "rgba(255,255,255,0.15)",
              border: `1.5px solid ${
                activeTab === t.id ? "#f9c74f" : "rgba(255,255,255,0.25)"
              }`,
              borderRadius: 20,
              padding: "8px 16px",
              fontFamily: "inherit",
              fontSize: 13,
              fontWeight: 600,
              color: activeTab === t.id ? "#1a3d1a" : "rgba(255,255,255,0.85)",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Sections */}
      <div style={{ padding: 16 }}>
        {activeTab === "what" && <WhatSection />}
        {activeTab === "cycle" && <CycleSection />}
        {activeTab === "quiz" && <QuizSection />}
        {activeTab === "checklist" && <ChecklistSection />}
      </div>
    </div>
  );
}
