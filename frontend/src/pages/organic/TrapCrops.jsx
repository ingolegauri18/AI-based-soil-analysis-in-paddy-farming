import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// ── Data ─────────────────────────────────────────────────────────

const howToSteps = [
  {
    icon: "🌿",
    label: "Trap Crops",
    title: "Step 1 — Choose Trap Crops",
    desc: "Plant sunn hemp, marigold, or green gram along field edges to attract pests.",
  },
  {
    icon: "🧄",
    label: "Companions",
    title: "Step 2 — Plant Companion Plants",
    desc: "Crops like garlic, chili, or basil near paddy repel harmful insects.",
  },
  {
    icon: "📅",
    label: "Timing",
    title: "Step 3 — Timing is key",
    desc: "Sow trap/companion crops 1–2 weeks before rice transplanting to be effective.",
  },
  {
    icon: "🔍",
    label: "Monitor",
    title: "Step 4 — Monitor regularly",
    desc: "Check trap crops regularly. Remove or treat pests collected on these crops to prevent them spreading back to rice.",
  },
];

const cropCards = [
  {
    icon: "🌻",
    name: "Marigold",
    type: "Trap crop",
    role: "Attracts pests away from rice along field edges",
  },
  {
    icon: "🌱",
    name: "Sunn Hemp",
    type: "Trap crop",
    role: "Lures pests to field edges, also improves soil",
  },
  {
    icon: "🫘",
    name: "Green Gram",
    type: "Trap crop",
    role: "Attracts pests + improves soil nitrogen",
  },
  {
    icon: "🧄",
    name: "Garlic",
    type: "Companion",
    role: "Repels harmful insects near paddy",
  },
  {
    icon: "🌶️",
    name: "Chili",
    type: "Companion",
    role: "Repels harmful insects near paddy",
  },
  {
    icon: "🌿",
    name: "Basil",
    type: "Companion",
    role: "Repels harmful insects near paddy",
  },
];

const quizData = [
  {
    q: "What is the main purpose of a trap crop?",
    opts: [
      "To provide extra food for farmers",
      "To lure pests away from the main rice crop",
      "To add nitrogen to the soil only",
      "To provide shade to rice plants",
    ],
    ans: 1,
    exp: "✅ Correct! Trap crops are grown around or near the paddy field to lure pests away from the main crop.",
  },
  {
    q: "Which of these is a companion plant that repels harmful insects?",
    opts: ["Sunn hemp", "Green gram", "Garlic", "Marigold"],
    ans: 2,
    exp: "✅ Right! Crops like garlic, chili, or basil near paddy repel harmful insects. Marigold and sunn hemp are trap crops.",
  },
  {
    q: "When should you sow trap and companion crops?",
    opts: [
      "After rice harvest",
      "At the same time as transplanting",
      "1–2 weeks before rice transplanting",
      "Only during flowering stage",
    ],
    ans: 2,
    exp: "✅ Correct! Sow trap/companion crops 1–2 weeks before rice transplanting to be effective.",
  },
  {
    q: "Which trap crop also improves soil nitrogen?",
    opts: ["Marigold", "Sunn hemp", "Green gram", "Basil"],
    ans: 2,
    exp: "✅ Right! Green gram attracts pests as a trap crop AND also improves soil nitrogen — a double benefit!",
  },
  {
    q: "What should you do after pests collect on trap crops?",
    opts: [
      "Leave them — they will disappear on their own",
      "Remove or treat pests on trap crops to prevent spreading back to rice",
      "Immediately uproot the trap crops",
      "Spray the main rice field directly",
    ],
    ans: 1,
    exp: "✅ Correct! Check trap crops regularly and remove or treat pests collected on them to prevent spreading back to rice.",
  },
];

const checklistData = [
  {
    id: "c1",
    title: "Chosen trap crops (sunn hemp, marigold, or green gram)",
    sub: "To be planted along field edges",
  },
  {
    id: "c2",
    title: "Chosen companion plants (garlic, chili, or basil)",
    sub: "To repel insects near paddy",
  },
  {
    id: "c3",
    title: "Sowed trap/companion crops 1–2 weeks before transplanting",
    sub: "Timing is critical",
  },
  {
    id: "c4",
    title: "Field margins kept wide enough for trap crops",
    sub: "Space for effective pest attraction",
  },
  {
    id: "c5",
    title: "Monitoring trap crops regularly for pests",
    sub: "Remove/treat before pests spread to rice",
  },
];

// ── Theme ────────────────────────────────────────────────────────

const L_DARK = "#1a2e05";
const L_MED = "#65a30d";
const L_LIGHT = "#f7fee7";
const L_BORDER = "#d9f99d";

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
            color: L_DARK,
            lineHeight: 1.3,
          }}
        >
          {title}
        </div>
        {sub && <div style={{ fontSize: 12, color: "#3d5a0a" }}>{sub}</div>}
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
        color: "#1a2e05",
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
            background: "linear-gradient(90deg,#d9f99d,#84cc16)",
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
          icon="🌿"
          title="What are Trap Crops?"
          sub="Nature's decoy system"
        />
        <div style={{ fontSize: 14, lineHeight: 1.75, color: "#1a2e05" }}>
          Trap crops are plants grown around or near the paddy field to{" "}
          <strong>lure pests away</strong> from the main crop. Companion plants
          can also repel certain insects naturally. This reduces pesticide use
          and keeps rice healthy.
        </div>
      </Card>

      <Card>
        <CardHeader
          icon="🌟"
          title="Benefits"
          sub="Why use trap and companion crops?"
        />
        <BulletItem>• Attracts pests away from rice → fewer losses.</BulletItem>
        <BulletItem>• Companion plants repel insects naturally.</BulletItem>
        <BulletItem>
          • Reduces chemical sprays → safer for environment.
        </BulletItem>
        <BulletItem>
          • Some trap crops (like green gram) also improve soil nitrogen.
        </BulletItem>
        <BulletItem>
          • Extra crop yield or income from trap/companion plants.
        </BulletItem>
      </Card>

      <Card>
        <CardHeader icon="⚠️" title="Cautions" sub="Watch out for these" />
        <WarnBox>
          ⚠️ Some trap crops may become hosts for other pests → monitor
          carefully.
        </WarnBox>
        <WarnBox>
          ⚠️ Companion plants must not compete for nutrients or sunlight with
          rice.
        </WarnBox>
        <WarnBox>
          ⚠️ Avoid planting too close to main crop to prevent accidental pest
          transfer.
        </WarnBox>
      </Card>
    </>
  );
}

// ── Section: How To ──────────────────────────────────────────────

function HowToSection() {
  const [active, setActive] = useState(null);

  return (
    <>
      {/* Crop reference cards */}
      <Card>
        <CardHeader
          icon="🌱"
          title="Trap & Companion Crops"
          sub="What to plant and where"
        />
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}
        >
          {cropCards.map((c, i) => (
            <div
              key={i}
              style={{
                background: c.type === "Trap crop" ? L_LIGHT : "#fff7ed",
                border: `1.5px solid ${
                  c.type === "Trap crop" ? L_BORDER : "#fed7aa"
                }`,
                borderRadius: 14,
                padding: "10px 12px",
              }}
            >
              <div style={{ fontSize: 22, marginBottom: 4 }}>{c.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: L_DARK }}>
                {c.name}
              </div>
              <div
                style={{
                  display: "inline-block",
                  fontSize: 10,
                  fontWeight: 700,
                  background: c.type === "Trap crop" ? L_BORDER : "#fed7aa",
                  color: c.type === "Trap crop" ? "#3d5a0a" : "#7c2d12",
                  borderRadius: 8,
                  padding: "2px 8px",
                  margin: "3px 0 4px",
                }}
              >
                {c.type}
              </div>
              <div style={{ fontSize: 11, color: "#3d5a0a", lineHeight: 1.5 }}>
                {c.role}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Step visualizer */}
      <Card>
        <CardHeader
          icon="🛠️"
          title="How to Use Trap & Companion Crops"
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
          {howToSteps.map((s, i) => (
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
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: active === i ? L_MED : L_LIGHT,
                  border: `2.5px solid ${active === i ? L_MED : L_BORDER}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                  transition: "all 0.25s",
                  boxShadow: active === i ? `0 0 0 3px ${L_BORDER}` : "none",
                }}
              >
                {s.icon}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: active === i ? L_DARK : "#3d5a0a",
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

        <div
          style={{
            position: "relative",
            height: 3,
            background: L_BORDER,
            borderRadius: 2,
            margin: "0 24px 12px",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              height: "100%",
              borderRadius: 2,
              background: L_MED,
              width:
                active !== null
                  ? `${((active + 1) / howToSteps.length) * 100}%`
                  : "0%",
              transition: "width 0.4s ease",
            }}
          />
        </div>

        <div
          style={{
            background: L_LIGHT,
            borderRadius: 12,
            padding: 14,
            fontSize: 13,
            color: L_DARK,
            minHeight: 60,
          }}
        >
          {active !== null ? (
            <>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>
                {howToSteps[active].title}
              </div>
              {howToSteps[active].desc}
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
          title="Full Steps"
          sub="All 4 steps at a glance"
        />
        {howToSteps.map((s, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 12,
              padding: "10px 0",
              borderBottom:
                i < howToSteps.length - 1 ? `1px solid ${L_BORDER}` : "none",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: L_LIGHT,
                border: `2px solid ${L_BORDER}`,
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
                  color: L_DARK,
                  marginBottom: 2,
                }}
              >
                {s.title}
              </div>
              <div style={{ fontSize: 13, color: "#2a4a05", lineHeight: 1.6 }}>
                {s.desc}
              </div>
            </div>
          </div>
        ))}
      </Card>

      {/* Tips */}
      <Card>
        <CardHeader icon="💡" title="Tips for Success" sub="Practical advice" />
        <BulletItem>
          • Choose local trap crops suited to your region.
        </BulletItem>
        <BulletItem>
          • Mix flowering plants to attract beneficial insects like ladybugs.
        </BulletItem>
        <BulletItem>
          • Keep field margins wider to allow space for trap crops.
        </BulletItem>
        <BulletItem>
          • Harvest trap crops carefully to avoid spreading pests.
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
              color: L_DARK,
              marginBottom: 8,
            }}
          >
            Quiz Complete!
          </div>
          <div style={{ fontSize: 16, color: "#1a2e05" }}>
            You scored{" "}
            <strong>
              {score} out of {quizData.length}
            </strong>
          </div>
          <div style={{ margin: "14px 0", fontSize: 14, color: "#3d5a0a" }}>
            {score >= 4
              ? "Excellent! You're ready to plant trap crops. 🌿"
              : score >= 3
              ? "Good job! Review the How To section for more."
              : "Keep learning — check the What section again!"}
          </div>
          <button
            onClick={handleRestart}
            style={{
              background: L_MED,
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
          background: L_BORDER,
          color: L_DARK,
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
      <div style={{ fontSize: 12, color: "#3d5a0a", marginBottom: 8 }}>
        Question {currQ + 1} of {quizData.length}
      </div>
      <div
        style={{
          fontSize: 15,
          fontWeight: 700,
          color: L_DARK,
          marginBottom: 14,
          lineHeight: 1.5,
        }}
      >
        {q.q}
      </div>

      {q.opts.map((opt, i) => {
        let bg = "#fafafa",
          border = "2px solid #e5e7eb",
          color = "#1a2e05";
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
            background: L_MED,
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
    { label: "🌱 Planted", threshold: 1 },
    { label: "🌿 Protecting", threshold: 3 },
    { label: "🛡️ Field Defender", threshold: 5 },
  ];

  return (
    <>
      <Card>
        <CardHeader
          icon="📋"
          title="My Trap Crop Checklist"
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
                    ? `1px solid ${L_BORDER}`
                    : "none",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  border: `2.5px solid ${L_MED}`,
                  background: isChecked ? L_MED : "transparent",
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
                    color: L_DARK,
                    display: "block",
                    textDecoration: isChecked ? "line-through" : "none",
                    opacity: isChecked ? 0.5 : 1,
                  }}
                >
                  {item.title}
                </strong>
                <span style={{ fontSize: 12, color: "#3d5a0a" }}>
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
                background: L_BORDER,
                color: L_DARK,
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

      <Card style={{ background: L_LIGHT, border: `1px solid ${L_BORDER}` }}>
        <div
          style={{
            fontSize: 14,
            color: "#3d5a0a",
            fontWeight: 600,
            marginBottom: 4,
          }}
        >
          Need more help?
        </div>
        <div style={{ fontSize: 13, color: L_DARK }}>
          Contact your local Krishi Vigyan Kendra (KVK) or agriculture extension
          office for guidance.
        </div>
      </Card>
    </>
  );
}

// ── Main ─────────────────────────────────────────────────────────

export default function TrapCrops() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("what");
  const [visited, setVisited] = useState(new Set(["what"]));

  function switchTab(tab) {
    setActiveTab(tab);
    setVisited((prev) => new Set([...prev, tab]));
  }

  const tabs = [
    { id: "what", label: "🌿 What is it?" },
    { id: "howto", label: "🛠️ How To" },
    { id: "quiz", label: "🧠 Quiz" },
    { id: "checklist", label: "✅ My Field" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg,#1a2e05 0%,#4d7c0f 40%,#365314 100%)",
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
            color: L_DARK,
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
          🌿🌻🧄🌻🌿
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
          Trap Crops & Companion Plants
        </h1>
        <p
          style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 6 }}
        >
          Plant special crops around your paddy to attract pests away and
          improve soil health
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
                activeTab === t.id ? L_BORDER : "rgba(255,255,255,0.15)",
              border: `1.5px solid ${
                activeTab === t.id ? L_BORDER : "rgba(255,255,255,0.25)"
              }`,
              borderRadius: 20,
              padding: "8px 16px",
              fontFamily: "inherit",
              fontSize: 13,
              fontWeight: 600,
              color: activeTab === t.id ? L_DARK : "rgba(255,255,255,0.85)",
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
