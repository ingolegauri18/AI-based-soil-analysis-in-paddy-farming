import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// ── Data ─────────────────────────────────────────────────────────

const implementSteps = [
  {
    icon: "🌊",
    label: "Prepare",
    title: "Step 1 — Field Preparation",
    desc: "Ensure the field is properly leveled and flooded.",
  },
  {
    icon: "🐟",
    label: "Add Fish",
    title: "Step 2 — Introducing Fish",
    desc: "Choose local species like carp or tilapia. Add 200–500 fish per acre depending on size.",
  },
  {
    icon: "🦆",
    label: "Add Ducks",
    title: "Step 3 — Introducing Ducks",
    desc: "Add 4–6 ducks per 100 sq. m. Wait until seedlings are 15–20 days old to avoid damage.",
  },
  {
    icon: "🌿",
    label: "Feeding",
    title: "Step 4 — Feeding",
    desc: "Ducks and fish usually feed on natural pests and weeds. Only minimal feed is needed.",
  },
  {
    icon: "🧺",
    label: "Harvest",
    title: "Step 5 — Harvest",
    desc: "Collect fish and ducks when rice matures. They provide additional income.",
  },
];

const quizData = [
  {
    q: "What do fish do when introduced into paddy fields?",
    opts: [
      "They eat rice seedlings",
      "They eat larvae and pests",
      "They provide shade to crops",
      "They aerate the soil only",
    ],
    ans: 1,
    exp: "✅ Correct! Fish eat larvae and pests in the flooded paddy field, naturally reducing pest pressure.",
  },
  {
    q: "How many ducks should be added per 100 sq. m.?",
    opts: ["1–2 ducks", "4–6 ducks", "10–15 ducks", "20+ ducks"],
    ans: 1,
    exp: "✅ Right! Add 4–6 ducks per 100 sq. m. Too many can damage the seedlings.",
  },
  {
    q: "When should ducks be introduced into the field?",
    opts: [
      "On the same day as transplanting",
      "When rice is fully mature",
      "When seedlings are 15–20 days old",
      "Only during harvest",
    ],
    ans: 2,
    exp: "✅ Correct! Wait until seedlings are 15–20 days old before introducing ducks to avoid damage to young plants.",
  },
  {
    q: "What benefit do fish and duck droppings provide?",
    opts: [
      "They repel insects",
      "They act as natural fertilizer",
      "They reduce water usage",
      "They prevent flooding",
    ],
    ans: 1,
    exp: "✅ Right! Fish and duck droppings act as natural fertilizer, helping crops grow strong.",
  },
  {
    q: "Which fish species are recommended for paddy fields?",
    opts: [
      "Salmon or tuna",
      "Carp or tilapia",
      "Catfish or shark",
      "Any deep-sea fish",
    ],
    ans: 1,
    exp: "✅ Correct! Local species like carp or tilapia are recommended — add 200–500 fish per acre depending on size.",
  },
];

const checklistData = [
  {
    id: "c1",
    title: "Field leveled and flooded properly",
    sub: "Step 1 — preparation",
  },
  {
    id: "c2",
    title: "Fish introduced (200–500 per acre)",
    sub: "Carp or tilapia",
  },
  {
    id: "c3",
    title: "Seedlings are 15–20 days old",
    sub: "Before adding ducks",
  },
  {
    id: "c4",
    title: "Ducks added (4–6 per 100 sq. m.)",
    sub: "Step 3 — ducks in field",
  },
  {
    id: "c5",
    title: "Fish and ducks harvested at rice maturity",
    sub: "Additional income collected",
  },
];

// ── Theme ─────────────────────────────────────────────────────────

const R_DARK = "#7f1d1d";
const R_MED = "#dc2626";
const R_LIGHT = "#fff1f2";
const R_BORDER = "#fecaca";

// ── Shared UI ────────────────────────────────────────────────────

function Card({ children, style = {} }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.95)",
        borderRadius: 20,
        padding: 20,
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
            color: R_DARK,
            lineHeight: 1.3,
          }}
        >
          {title}
        </div>
        {sub && <div style={{ fontSize: 12, color: "#991b1b" }}>{sub}</div>}
      </div>
    </div>
  );
}

function WarnBox({ children }) {
  return (
    <div
      style={{
        background: "#fff3e0",
        borderLeft: "4px solid #f8961e",
        borderRadius: "0 10px 10px 0",
        padding: "10px 14px",
        margin: "10px 0",
        fontSize: 13,
        color: "#7a3a00",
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
        color: "#2a0a0a",
      }}
    >
      {children}
    </div>
  );
}

function ProgressBar({ visited }) {
  const done = Math.min(visited.size, 4);
  const pct = Math.round((done / 4) * 100);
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
            background: "linear-gradient(90deg,#fca5a5,#ef4444)",
            width: `${pct}%`,
            transition: "width 0.6s ease",
          }}
        />
      </div>
      <div
        style={{
          textAlign: "center",
          fontSize: 12,
          color: "rgba(255,255,255,0.75)",
          marginTop: 4,
        }}
      >
        {done} of 4 sections explored
      </div>
    </div>
  );
}

// ── Section: What ────────────────────────────────────────────────

function WhatSection() {
  return (
    <>
      <Card>
        <CardHeader
          icon="🐟"
          title="What is Fish & Duck Farming?"
          sub="The core idea"
        />
        <div style={{ fontSize: 14, lineHeight: 1.75, color: "#2a0a0a" }}>
          This method involves introducing <strong>fish or ducks</strong> into
          flooded paddy fields. Fish eat larvae and pests, while ducks eat weeds
          and insects. Their droppings act as{" "}
          <strong>natural fertilizer</strong>, helping crops grow strong.
        </div>
      </Card>

      <Card>
        <CardHeader icon="🌟" title="Benefits" sub="What you gain" />
        <BulletItem>
          • Reduces pests naturally → less chemical spray needed.
        </BulletItem>
        <BulletItem>• Ducks eat weeds, reducing manual labor.</BulletItem>
        <BulletItem>
          • Fish and duck droppings improve soil fertility.
        </BulletItem>
        <BulletItem>• Extra income from fish or duck meat/eggs.</BulletItem>
        <BulletItem>
          • Encourages biodiversity → healthier farm ecosystem.
        </BulletItem>
      </Card>

      <Card>
        <CardHeader icon="💡" title="Tips" sub="Practical advice" />
        <BulletItem>
          • Use young seedlings for ducks to avoid damage.
        </BulletItem>
        <BulletItem>
          • Ensure water is at safe depth for both rice and animals.
        </BulletItem>
        <BulletItem>
          • Introduce ducks gradually to reduce stress on crops.
        </BulletItem>
        <BulletItem>
          • Rotate species between seasons to prevent disease buildup.
        </BulletItem>
      </Card>

      <Card>
        <CardHeader icon="⚠️" title="Cautions" sub="Watch out for these" />
        <WarnBox>⚠️ Too many ducks can damage seedlings.</WarnBox>
        <WarnBox>⚠️ Fish may require proper oxygen levels in water.</WarnBox>
        <WarnBox>⚠️ Avoid overcrowding to prevent disease.</WarnBox>
      </Card>
    </>
  );
}

// ── Section: How To ──────────────────────────────────────────────

function HowToSection() {
  const [active, setActive] = useState(null);

  return (
    <>
      <Card>
        <CardHeader
          icon="🛠️"
          title="How to Implement"
          sub="Tap each step to learn more"
        />

        <div
          style={{
            display: "flex",
            gap: 6,
            justifyContent: "space-between",
            margin: "12px 0 8px",
          }}
        >
          {implementSteps.map((s, i) => (
            <div
              key={i}
              onClick={() => setActive(active === i ? null : i)}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: active === i ? R_MED : R_LIGHT,
                  border: `2.5px solid ${active === i ? R_MED : R_BORDER}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                  transition: "all 0.25s",
                  boxShadow: active === i ? "0 0 0 3px #fecaca" : "none",
                }}
              >
                {s.icon}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: active === i ? R_DARK : "#991b1b",
                  fontWeight: 700,
                  textAlign: "center",
                  lineHeight: 1.2,
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Progress connector */}
        <div
          style={{
            position: "relative",
            height: 3,
            background: R_BORDER,
            borderRadius: 2,
            margin: "0 22px 12px",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              height: "100%",
              borderRadius: 2,
              background: R_MED,
              width:
                active !== null
                  ? `${((active + 1) / implementSteps.length) * 100}%`
                  : "0%",
              transition: "width 0.4s ease",
            }}
          />
        </div>

        <div
          style={{
            background: R_LIGHT,
            borderRadius: 12,
            padding: 14,
            fontSize: 13,
            color: R_DARK,
            minHeight: 60,
          }}
        >
          {active !== null ? (
            <>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>
                {implementSteps[active].title}
              </div>
              {implementSteps[active].desc}
            </>
          ) : (
            <>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>
                👆 Tap any step above
              </div>
              See what to do at each stage.
            </>
          )}
        </div>
      </Card>

      <Card>
        <CardHeader
          icon="📋"
          title="Full Steps"
          sub="All 5 steps at a glance"
        />
        {implementSteps.map((s, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 12,
              padding: "10px 0",
              borderBottom:
                i < implementSteps.length - 1
                  ? `1px solid ${R_BORDER}`
                  : "none",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: R_LIGHT,
                border: `2px solid ${R_BORDER}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                flexShrink: 0,
                marginTop: 2,
              }}
            >
              {s.icon}
            </div>
            <div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: R_DARK,
                  marginBottom: 2,
                }}
              >
                {s.title}
              </div>
              <div style={{ fontSize: 13, color: "#5a1010", lineHeight: 1.6 }}>
                {s.desc}
              </div>
            </div>
          </div>
        ))}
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
    if (i === q.ans) setScore((s) => s + 1);
  }

  function handleNext() {
    if (currQ + 1 >= quizData.length) {
      setFinished(true);
      return;
    }
    setCurrQ((c) => c + 1);
    setSelected(null);
    setDone(false);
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
              color: R_DARK,
              marginBottom: 8,
            }}
          >
            Quiz Complete!
          </div>
          <div style={{ fontSize: 16, color: "#2a0a0a" }}>
            You scored{" "}
            <strong>
              {score} out of {quizData.length}
            </strong>
          </div>
          <div style={{ margin: "14px 0", fontSize: 14, color: "#991b1b" }}>
            {score >= 4
              ? "Excellent! You're ready to start fish & duck farming. 🐟🦆"
              : score >= 3
              ? "Good job! Review the How To section for more."
              : "Keep learning — check the What section again!"}
          </div>
          <button
            onClick={handleRestart}
            style={{
              background: R_MED,
              color: "#fff",
              border: "none",
              borderRadius: 20,
              padding: "11px 26px",
              fontSize: 15,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "inherit",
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
          background: "#fca5a5",
          color: R_DARK,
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
      <div style={{ fontSize: 12, color: "#991b1b", marginBottom: 8 }}>
        Question {currQ + 1} of {quizData.length}
      </div>
      <div
        style={{
          fontSize: 15,
          fontWeight: 700,
          color: R_DARK,
          marginBottom: 14,
          lineHeight: 1.5,
        }}
      >
        {q.q}
      </div>

      {q.opts.map((opt, i) => {
        let bg = "#fafafa",
          border = "2px solid #e5e7eb",
          color = "#2a0a0a";
        if (done) {
          if (i === q.ans) {
            bg = "#dcfce7";
            border = "2px solid #16a34a";
            color = "#14532d";
          } else if (i === selected) {
            bg = "#fee2e2";
            border = "2px solid #dc2626";
            color = "#7f1d1d";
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
            background: selected === q.ans ? "#dcfce7" : "#fee2e2",
            color: selected === q.ans ? "#14532d" : "#7f1d1d",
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
            background: R_MED,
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
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const doneCount = Object.values(checked).filter(Boolean).length;
  const badges = [
    { label: "🌊 Field Ready", threshold: 1 },
    { label: "🐟 Fish In", threshold: 3 },
    { label: "🦆 Full Farm", threshold: 5 },
  ];

  return (
    <>
      <Card>
        <CardHeader
          icon="📋"
          title="My Field Checklist"
          sub="Tap each step as you complete it"
        />
        {checklistData.map((item, idx) => {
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
                borderBottom:
                  idx < checklistData.length - 1
                    ? `1px solid ${R_BORDER}`
                    : "none",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  border: `2.5px solid ${R_MED}`,
                  background: isChecked ? R_MED : "transparent",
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
                    color: R_DARK,
                    display: "block",
                    textDecoration: isChecked ? "line-through" : "none",
                    opacity: isChecked ? 0.5 : 1,
                  }}
                >
                  {item.title}
                </strong>
                <span style={{ fontSize: 12, color: "#991b1b" }}>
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
          {badges.map((b) => (
            <div
              key={b.label}
              style={{
                background: "#fca5a5",
                color: R_DARK,
                borderRadius: 12,
                padding: "6px 12px",
                fontSize: 12,
                fontWeight: 700,
                opacity: doneCount >= b.threshold ? 1 : 0.3,
                transition: "opacity 0.4s",
              }}
            >
              {b.label}
            </div>
          ))}
        </div>
      </Card>

      <Card style={{ background: R_LIGHT, border: `1px solid ${R_BORDER}` }}>
        <div
          style={{
            fontSize: 14,
            color: "#991b1b",
            fontWeight: 600,
            marginBottom: 4,
          }}
        >
          Need more help?
        </div>
        <div style={{ fontSize: 13, color: R_DARK }}>
          Contact your local Krishi Vigyan Kendra (KVK) or agriculture extension
          office for guidance.
        </div>
      </Card>
    </>
  );
}

// ── Main ─────────────────────────────────────────────────────────

export default function FishDuckFarming() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("what");
  const [visited, setVisited] = useState(new Set(["what"]));

  function switchTab(tab) {
    setActiveTab(tab);
    setVisited((prev) => new Set([...prev, tab]));
  }

  const tabs = [
    { id: "what", label: "🐟 What is it?" },
    { id: "howto", label: "🛠️ How To" },
    { id: "quiz", label: "🧠 Quiz" },
    { id: "checklist", label: "✅ My Field" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg,#7f1d1d 0%,#b91c1c 40%,#991b1b 100%)",
        paddingBottom: 60,
        fontFamily: "'Baloo 2', cursive",
        color: "#fff",
      }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700&display=swap'); @keyframes sway { from { transform: rotate(-1.5deg); } to { transform: rotate(1.5deg); } }`}</style>

      {/* Top bar */}
      <div style={{ padding: "20px 20px 0" }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "#fff",
            color: R_DARK,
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
          🐟🦆🌾🦆🐟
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
          Fish & Duck in Fields
        </h1>
        <p
          style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 6 }}
        >
          Natural pest control, less labor, and extra income from your paddy
          field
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
                activeTab === t.id ? "#fca5a5" : "rgba(255,255,255,0.15)",
              border: `1.5px solid ${
                activeTab === t.id ? "#fca5a5" : "rgba(255,255,255,0.25)"
              }`,
              borderRadius: 20,
              padding: "8px 16px",
              fontFamily: "inherit",
              fontSize: 13,
              fontWeight: 600,
              color: activeTab === t.id ? R_DARK : "rgba(255,255,255,0.85)",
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
        {activeTab === "howto" && <HowToSection />}
        {activeTab === "quiz" && <QuizSection />}
        {activeTab === "checklist" && <ChecklistSection />}
      </div>
    </div>
  );
}
