import React, { useState } from "react";
import { Link } from "react-router-dom";

// ── Data ─────────────────────────────────────────────────────────

const prepSteps = [
  {
    icon: "🌾",
    label: "Collect",
    title: "Step 1 — Collect dry husks",
    desc: "Collect dry paddy husks or leftover stubble.",
  },
  {
    icon: "🔥",
    label: "Burn",
    title: "Step 2 — Burn to ash",
    desc: "Burn them in a safe area until fully reduced to fine ash.",
  },
  {
    icon: "❄️",
    label: "Cool",
    title: "Step 3 — Let ash cool",
    desc: "Let the ash cool completely before using.",
  },
  {
    icon: "🪣",
    label: "Store",
    title: "Step 4 — Store dry",
    desc: "Store in a dry container to prevent it from getting wet.",
  },
];

const quizData = [
  {
    q: "What is Paddy-Husk Ash made from?",
    opts: [
      "Chemical compounds mixed with water",
      "Burned paddy husks and leftover stubble",
      "Cow dung and neem leaves",
      "Rice flour and jaggery",
    ],
    ans: 1,
    exp: "✅ Correct! Paddy-Husk Ash is what you get after burning paddy husks and leftover stubble.",
  },
  {
    q: "Which mineral in paddy-husk ash strengthens rice stems?",
    opts: ["Calcium", "Iron", "Silica", "Potassium"],
    ans: 2,
    exp: "✅ Right! Ash contains silica, which makes rice stems stronger and helps protect crops from pests like stem borers naturally.",
  },
  {
    q: "How much ash should you apply per 10 square meters?",
    opts: ["100–200 grams", "1–2 kg", "5–10 kg", "Just a pinch"],
    ans: 1,
    exp: "✅ Correct! Sprinkle 1–2 kg of ash per 10 square meters of field before transplanting or after harvest.",
  },
  {
    q: "When should you NOT spread paddy-husk ash?",
    opts: [
      "Before transplanting",
      "After harvest",
      "On very wet fields",
      "During dry weather",
    ],
    ans: 2,
    exp: "✅ Right! Avoid spreading on very wet fields to prevent the ash from washing away before plants can absorb it.",
  },
  {
    q: "What should you NEVER burn together with paddy husks?",
    opts: [
      "Dry stubble",
      "Leftover straw",
      "Chemicals or plastics",
      "Dry leaves",
    ],
    ans: 2,
    exp: "✅ Correct! Do not burn with chemicals or plastics — it can harm the soil.",
  },
];

const checklistData = [
  {
    id: "c1",
    title: "Collected dry paddy husks or stubble",
    sub: "Only dry husks — wet ones produce uneven ash",
  },
  {
    id: "c2",
    title: "Burned safely to fine ash",
    sub: "No chemicals or plastics mixed in",
  },
  {
    id: "c3",
    title: "Ash cooled completely",
    sub: "Before handling or storing",
  },
  {
    id: "c4",
    title: "Stored in dry covered container",
    sub: "Keep ash dry until use",
  },
  {
    id: "c5",
    title: "Applied 1–2 kg per 10 sq. m.",
    sub: "Mixed lightly with soil",
  },
];

// ── Theme ────────────────────────────────────────────────────────

const Y_DARK = "#713f12";
const Y_MED = "#ca8a04";
const Y_LIGHT = "#fefce8";
const Y_BORDER = "#fde68a";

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
            color: Y_DARK,
            lineHeight: 1.3,
          }}
        >
          {title}
        </div>
        {sub && <div style={{ fontSize: 12, color: "#92400e" }}>{sub}</div>}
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
        color: "#2a1a00",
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
            background: "linear-gradient(90deg,#fde68a,#eab308)",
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
          icon="🌾"
          title="What is Paddy-Husk Ash?"
          sub="Nature's mineral booster"
        />
        <div style={{ fontSize: 14, lineHeight: 1.75, color: "#2a1a00" }}>
          <strong>Paddy-Husk Ash</strong> is what you get after burning paddy
          husks and leftover stubble. It contains minerals like{" "}
          <strong>silica</strong>, which make rice stems stronger and help
          protect crops from pests like stem borers naturally.
        </div>
      </Card>

      <Card>
        <CardHeader
          icon="🌟"
          title="Benefits"
          sub="What it does for your crop"
        />
        <BulletItem>
          • Strengthens rice stems to reduce lodging (falling over).
        </BulletItem>
        <BulletItem>
          • Makes plants more resistant to pests like stem borers.
        </BulletItem>
        <BulletItem>• Adds minerals naturally without chemicals.</BulletItem>
        <BulletItem>• Uses farm residues, reducing waste.</BulletItem>
      </Card>

      <Card>
        <CardHeader
          icon="📌"
          title="How to Apply on Fields"
          sub="Application guide"
        />
        <BulletItem>
          • Sprinkle 1–2 kg of ash per 10 square meters of field before
          transplanting or after harvest.
        </BulletItem>
        <BulletItem>
          • Mix lightly with soil to help plants absorb minerals.
        </BulletItem>
        <BulletItem>
          • Avoid spreading on very wet fields to prevent washing away.
        </BulletItem>
      </Card>

      <Card>
        <CardHeader icon="💡" title="Tips" sub="Get the best results" />
        <BulletItem>
          • ✅ Use dry husks only — wet husks produce smoke and uneven ash.
        </BulletItem>
        <BulletItem>
          • ✅ Apply after compost or Jeevamrut for better nutrient absorption.
        </BulletItem>
        <BulletItem>
          • ✅ Do not burn with chemicals or plastics; it can harm soil.
        </BulletItem>
        <BulletItem>
          • ✅ Store ash in a covered container to keep it dry.
        </BulletItem>
      </Card>
    </>
  );
}

// ── Section: Prepare ─────────────────────────────────────────────

function PrepareSection() {
  const [active, setActive] = useState(null);

  return (
    <>
      <Card>
        <CardHeader
          icon="🔥"
          title="How to Prepare Ash"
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
          {prepSteps.map((s, i) => (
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
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: active === i ? Y_MED : Y_LIGHT,
                  border: `2.5px solid ${active === i ? Y_MED : Y_BORDER}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  transition: "all 0.25s",
                  boxShadow: active === i ? `0 0 0 3px ${Y_BORDER}` : "none",
                }}
              >
                {s.icon}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: active === i ? Y_DARK : "#92400e",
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
            background: Y_BORDER,
            borderRadius: 2,
            margin: "0 26px 12px",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              height: "100%",
              borderRadius: 2,
              background: Y_MED,
              width:
                active !== null
                  ? `${((active + 1) / prepSteps.length) * 100}%`
                  : "0%",
              transition: "width 0.4s ease",
            }}
          />
        </div>

        <div
          style={{
            background: Y_LIGHT,
            borderRadius: 12,
            padding: 14,
            fontSize: 13,
            color: Y_DARK,
            minHeight: 60,
          }}
        >
          {active !== null ? (
            <>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>
                {prepSteps[active].title}
              </div>
              {prepSteps[active].desc}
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

      {/* Full steps list */}
      <Card>
        <CardHeader
          icon="📋"
          title="Full Preparation Steps"
          sub="All 4 steps at a glance"
        />
        {prepSteps.map((s, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 12,
              padding: "10px 0",
              borderBottom:
                i < prepSteps.length - 1 ? `1px solid ${Y_BORDER}` : "none",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: Y_LIGHT,
                border: `2px solid ${Y_BORDER}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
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
                  color: Y_DARK,
                  marginBottom: 2,
                }}
              >
                {s.title}
              </div>
              <div style={{ fontSize: 13, color: "#5a3a00", lineHeight: 1.6 }}>
                {s.desc}
              </div>
            </div>
          </div>
        ))}
      </Card>

      <WarnBox>
        ⚠️ Never burn paddy husks together with chemicals or plastics — it
        damages the soil.
      </WarnBox>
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
              color: Y_DARK,
              marginBottom: 8,
            }}
          >
            Quiz Complete!
          </div>
          <div style={{ fontSize: 16, color: "#2a1a00" }}>
            You scored{" "}
            <strong>
              {score} out of {quizData.length}
            </strong>
          </div>
          <div style={{ margin: "14px 0", fontSize: 14, color: "#92400e" }}>
            {score >= 4
              ? "Excellent! You're ready to use paddy-husk ash. 🌾"
              : score >= 3
              ? "Good job! Review the Prepare section for more."
              : "Keep learning — check the What section again!"}
          </div>
          <button
            onClick={handleRestart}
            style={{
              background: Y_MED,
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
          background: Y_BORDER,
          color: Y_DARK,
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
      <div style={{ fontSize: 12, color: "#92400e", marginBottom: 8 }}>
        Question {currQ + 1} of {quizData.length}
      </div>
      <div
        style={{
          fontSize: 15,
          fontWeight: 700,
          color: Y_DARK,
          marginBottom: 14,
          lineHeight: 1.5,
        }}
      >
        {q.q}
      </div>

      {q.opts.map((opt, i) => {
        let bg = "#fafafa",
          border = "2px solid #e5e7eb",
          color = "#2a1a00";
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
            background: Y_MED,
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
    { label: "🌾 Husks Collected", threshold: 1 },
    { label: "🔥 Ash Ready", threshold: 3 },
    { label: "💪 Stems Strong", threshold: 5 },
  ];

  return (
    <>
      <Card>
        <CardHeader
          icon="📋"
          title="My Paddy-Husk Ash Checklist"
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
                    ? `1px solid ${Y_BORDER}`
                    : "none",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  border: `2.5px solid ${Y_MED}`,
                  background: isChecked ? Y_MED : "transparent",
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
                    color: Y_DARK,
                    display: "block",
                    textDecoration: isChecked ? "line-through" : "none",
                    opacity: isChecked ? 0.5 : 1,
                  }}
                >
                  {item.title}
                </strong>
                <span style={{ fontSize: 12, color: "#92400e" }}>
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
                background: Y_BORDER,
                color: Y_DARK,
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

      <Card style={{ background: Y_LIGHT, border: `1px solid ${Y_BORDER}` }}>
        <div
          style={{
            fontSize: 14,
            color: "#92400e",
            fontWeight: 600,
            marginBottom: 4,
          }}
        >
          Need more help?
        </div>
        <div style={{ fontSize: 13, color: Y_DARK }}>
          Call the Maharashtra agriculture helpline{" "}
          <strong>020-2612 3648</strong> or contact your local Krishi Vigyan
          Kendra (KVK) for guidance.
        </div>
      </Card>
    </>
  );
}

// ── Main ─────────────────────────────────────────────────────────

export default function PaddyHuskAsh() {
  const [activeTab, setActiveTab] = useState("what");
  const [visited, setVisited] = useState(new Set(["what"]));

  function switchTab(tab) {
    setActiveTab(tab);
    setVisited((prev) => new Set([...prev, tab]));
  }

  const tabs = [
    { id: "what", label: "🌾 What is it?" },
    { id: "prepare", label: "🔥 Prepare" },
    { id: "quiz", label: "🧠 Quiz" },
    { id: "checklist", label: "✅ My Field" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg,#713f12 0%,#ca8a04 40%,#854d0e 100%)",
        paddingBottom: 60,
        fontFamily: "'Baloo 2', cursive",
        color: "#fff",
      }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700&display=swap'); @keyframes sway { from { transform: rotate(-1.5deg); } to { transform: rotate(1.5deg); } }`}</style>

      {/* Top bar */}
      <div style={{ padding: "20px 20px 0" }}>
        <Link
          to="/organic"
          style={{
            background: "#fff",
            color: Y_DARK,
            borderRadius: 20,
            padding: "8px 18px",
            fontWeight: 700,
            fontSize: 14,
            textDecoration: "none",
            display: "inline-block",
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          }}
        >
          ← Back
        </Link>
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
          🌾🔥🪣🔥🌾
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
          Paddy-Husk Ash
        </h1>
        <p
          style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 6 }}
        >
          Use mineral-rich ash to make your plants stronger and more resistant
          to pests naturally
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
                activeTab === t.id ? Y_BORDER : "rgba(255,255,255,0.15)",
              border: `1.5px solid ${
                activeTab === t.id ? Y_BORDER : "rgba(255,255,255,0.25)"
              }`,
              borderRadius: 20,
              padding: "8px 16px",
              fontFamily: "inherit",
              fontSize: 13,
              fontWeight: 600,
              color: activeTab === t.id ? Y_DARK : "rgba(255,255,255,0.85)",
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
        {activeTab === "prepare" && <PrepareSection />}
        {activeTab === "quiz" && <QuizSection />}
        {activeTab === "checklist" && <ChecklistSection />}
      </div>
    </div>
  );
}
