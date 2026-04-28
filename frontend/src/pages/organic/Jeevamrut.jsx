import React, { useState } from "react";
import { Link } from "react-router-dom";

// ── Data ─────────────────────────────────────────────────────────

const ingredients = [
  { icon: "🐄", name: "Fresh cow dung", amount: "10 kg" },
  { icon: "💧", name: "Fresh cow urine", amount: "10 liters" },
  { icon: "🍬", name: "Jaggery", amount: "2 tablespoons" },
  {
    icon: "🌾",
    name: "Gram flour (besan) or wheat flour",
    amount: "2 tablespoons",
  },
  { icon: "🪣", name: "Water", amount: "200 liters" },
];

const prepSteps = [
  {
    icon: "🥣",
    label: "Mix",
    title: "Step 1 — Mix the ingredients",
    desc: "Mix cow dung, cow urine, jaggery, and flour in a drum.",
  },
  {
    icon: "🪣",
    label: "Add Water",
    title: "Step 2 — Add water",
    desc: "Add 200 liters of water and stir well.",
  },
  {
    icon: "🪢",
    label: "Cover",
    title: "Step 3 — Cover with cloth",
    desc: "Cover the drum with a cloth to allow air to enter. Do not seal tightly.",
  },
  {
    icon: "🔄",
    label: "Stir",
    title: "Step 4 — Stir daily",
    desc: "Stir the mixture 2–3 times a day for 5–7 days. You will see bubbles forming — this shows microbes are active.",
  },
  {
    icon: "✅",
    label: "Ready",
    title: "Step 5 — Jeevamrut is ready",
    desc: "The Jeevamrut is ready to use when it has a mild sour smell and lots of bubbles.",
  },
];

const quizData = [
  {
    q: "What is Jeevamrut made from?",
    opts: [
      "Chemical fertilizers and water",
      "Cow dung, cow urine, jaggery, flour, and water",
      "Compost and neem leaves only",
      "Rice bran and molasses",
    ],
    ans: 1,
    exp: "✅ Correct! Jeevamrut is made from cow dung, cow urine, jaggery, gram flour (besan) or wheat flour, and 200 liters of water.",
  },
  {
    q: "How long does it take for Jeevamrut to be ready?",
    opts: ["1 day", "2–3 days", "5–7 days", "1 month"],
    ans: 2,
    exp: "✅ Right! Stir the mixture 2–3 times a day for 5–7 days. It's ready when you see lots of bubbles and a mild sour smell.",
  },
  {
    q: "What sign tells you Jeevamrut is ready to use?",
    opts: [
      "It turns bright yellow",
      "It has a mild sour smell and lots of bubbles",
      "It becomes very thick",
      "It has no smell at all",
    ],
    ans: 1,
    exp: "✅ Correct! A mild sour smell and lots of bubbles means the microbes are active and Jeevamrut is ready.",
  },
  {
    q: "How should you dilute Jeevamrut before applying to soil?",
    opts: [
      "Use it directly without diluting",
      "1 liter in 5 liters of water",
      "1 liter in 20 liters of water",
      "Mix equal parts with water",
    ],
    ans: 2,
    exp: "✅ Right! Dilute 1 liter of Jeevamrut in 20 liters of water before applying to the soil at the base of paddy plants.",
  },
  {
    q: "How often should Jeevamrut be applied to paddy plants?",
    opts: [
      "Every day",
      "Once every 15 days",
      "Only once per season",
      "Every 2 months",
    ],
    ans: 1,
    exp: "✅ Correct! Apply to soil at the base of paddy plants once every 15 days for best results.",
  },
];

const checklistData = [
  {
    id: "c1",
    title: "Collected fresh cow dung and urine",
    sub: "10 kg dung + 10 liters urine",
  },
  {
    id: "c2",
    title: "Mixed all ingredients in drum",
    sub: "Dung, urine, jaggery, flour, water",
  },
  {
    id: "c3",
    title: "Covered drum with cloth (not sealed)",
    sub: "Air must enter",
  },
  {
    id: "c4",
    title: "Stirred 2–3 times daily for 5–7 days",
    sub: "Bubbles = microbes active",
  },
  {
    id: "c5",
    title: "First application done on field",
    sub: "1 liter in 20 liters water, every 15 days",
  },
];

// ── Theme ────────────────────────────────────────────────────────

const G_DARK = "#14532d";
const G_MED = "#16a34a";
const G_LIGHT = "#f0fdf4";
const G_BORDER = "#bbf7d0";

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
            color: G_DARK,
            lineHeight: 1.3,
          }}
        >
          {title}
        </div>
        {sub && <div style={{ fontSize: 12, color: "#166534" }}>{sub}</div>}
      </div>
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
        color: "#1a2e1a",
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
            background: "linear-gradient(90deg,#86efac,#22c55e)",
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
          icon="🌱"
          title="What is Jeevamrut?"
          sub="Nature's super drink for your soil"
        />
        <div style={{ fontSize: 14, lineHeight: 1.75, color: "#1a2e1a" }}>
          Jeevamrut is a natural liquid made from cow dung, cow urine, jaggery,
          flour, and water. It is rich in friendly microbes that improve soil
          fertility, help paddy roots grow strong, and increase yield naturally.
          Think of it as a <strong>super drink for your soil!</strong>
        </div>
      </Card>

      <Card>
        <CardHeader
          icon="🧪"
          title="How to Use Jeevamrut"
          sub="Application guide"
        />
        <BulletItem>
          • Dilute 1 liter of Jeevamrut in 20 liters of water.
        </BulletItem>
        <BulletItem>
          • Apply to soil at the base of paddy plants once every 15 days.
        </BulletItem>
        <BulletItem>
          • Can also be used as a foliar spray (sprayed on leaves) to strengthen
          plants.
        </BulletItem>
        <BulletItem>
          • Makes soil alive with microbes, improves root growth, and helps
          plants resist pests naturally.
        </BulletItem>
      </Card>

      <Card>
        <CardHeader icon="💡" title="Tips" sub="Get the best results" />
        <BulletItem>
          • Use fresh cow dung and urine for best results.
        </BulletItem>
        <BulletItem>
          • Always stir Jeevamrut gently — don't shake too hard.
        </BulletItem>
        <BulletItem>
          • Make fresh batches every week for continuous soil health.
        </BulletItem>
        <BulletItem>
          • Avoid using Jeevamrut on very young seedlings — wait until they are
          10–15 days old.
        </BulletItem>
        <BulletItem>
          • Combine with other organic practices like compost for best effect.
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
      {/* Ingredients card */}
      <Card>
        <CardHeader
          icon="🥄"
          title="Ingredients Needed"
          sub="For one batch of Jeevamrut"
        />
        {ingredients.map((ing, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 0",
              borderBottom:
                i < ingredients.length - 1 ? `1px solid ${G_BORDER}` : "none",
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                background: G_LIGHT,
                border: `2px solid ${G_BORDER}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                flexShrink: 0,
              }}
            >
              {ing.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: G_DARK }}>
                {ing.name}
              </div>
            </div>
            <div
              style={{
                background: G_LIGHT,
                border: `1.5px solid ${G_BORDER}`,
                borderRadius: 20,
                padding: "4px 12px",
                fontSize: 13,
                fontWeight: 700,
                color: G_MED,
                flexShrink: 0,
              }}
            >
              {ing.amount}
            </div>
          </div>
        ))}
      </Card>

      {/* Step visualizer */}
      <Card>
        <CardHeader
          icon="🔄"
          title="How to Prepare"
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
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: active === i ? G_MED : G_LIGHT,
                  border: `2.5px solid ${active === i ? G_MED : G_BORDER}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                  transition: "all 0.25s",
                  boxShadow: active === i ? `0 0 0 3px ${G_BORDER}` : "none",
                }}
              >
                {s.icon}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: active === i ? G_DARK : "#166534",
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
            background: G_BORDER,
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
              background: G_MED,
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
            background: G_LIGHT,
            borderRadius: 12,
            padding: 14,
            fontSize: 13,
            color: G_DARK,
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
          sub="All 5 steps at a glance"
        />
        {prepSteps.map((s, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 12,
              padding: "10px 0",
              borderBottom:
                i < prepSteps.length - 1 ? `1px solid ${G_BORDER}` : "none",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: G_LIGHT,
                border: `2px solid ${G_BORDER}`,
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
                  color: G_DARK,
                  marginBottom: 2,
                }}
              >
                {s.title}
              </div>
              <div style={{ fontSize: 13, color: "#1a3a1a", lineHeight: 1.6 }}>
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
              color: G_DARK,
              marginBottom: 8,
            }}
          >
            Quiz Complete!
          </div>
          <div style={{ fontSize: 16, color: "#1a2e1a" }}>
            You scored{" "}
            <strong>
              {score} out of {quizData.length}
            </strong>
          </div>
          <div style={{ margin: "14px 0", fontSize: 14, color: "#166534" }}>
            {score >= 4
              ? "Excellent! You're ready to make Jeevamrut. 🌱"
              : score >= 3
              ? "Good job! Review the Prepare section for more."
              : "Keep learning — check the What section again!"}
          </div>
          <button
            onClick={handleRestart}
            style={{
              background: G_MED,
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
          background: "#86efac",
          color: G_DARK,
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
      <div style={{ fontSize: 12, color: "#166534", marginBottom: 8 }}>
        Question {currQ + 1} of {quizData.length}
      </div>
      <div
        style={{
          fontSize: 15,
          fontWeight: 700,
          color: G_DARK,
          marginBottom: 14,
          lineHeight: 1.5,
        }}
      >
        {q.q}
      </div>

      {q.opts.map((opt, i) => {
        let bg = "#fafafa",
          border = "2px solid #e5e7eb",
          color = "#1a2e1a";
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
            background: G_MED,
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
    { label: "🐄 Ingredients Ready", threshold: 1 },
    { label: "🔄 Batch Brewing", threshold: 3 },
    { label: "🌱 Soil Fed!", threshold: 5 },
  ];

  return (
    <>
      <Card>
        <CardHeader
          icon="📋"
          title="My Jeevamrut Checklist"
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
                    ? `1px solid ${G_BORDER}`
                    : "none",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  border: `2.5px solid ${G_MED}`,
                  background: isChecked ? G_MED : "transparent",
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
                    color: G_DARK,
                    display: "block",
                    textDecoration: isChecked ? "line-through" : "none",
                    opacity: isChecked ? 0.5 : 1,
                  }}
                >
                  {item.title}
                </strong>
                <span style={{ fontSize: 12, color: "#166534" }}>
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
                background: "#86efac",
                color: G_DARK,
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

      <Card style={{ background: G_LIGHT, border: `1px solid ${G_BORDER}` }}>
        <div
          style={{
            fontSize: 14,
            color: "#166534",
            fontWeight: 600,
            marginBottom: 4,
          }}
        >
          Need more help?
        </div>
        <div style={{ fontSize: 13, color: G_DARK }}>
          Contact your local Krishi Vigyan Kendra (KVK) or agriculture extension
          office for guidance.
        </div>
      </Card>
    </>
  );
}

// ── Main ─────────────────────────────────────────────────────────

export default function Jeevamrut() {
  const [activeTab, setActiveTab] = useState("what");
  const [visited, setVisited] = useState(new Set(["what"]));

  function switchTab(tab) {
    setActiveTab(tab);
    setVisited((prev) => new Set([...prev, tab]));
  }

  const tabs = [
    { id: "what", label: "🌱 What is it?" },
    { id: "prepare", label: "🥄 Prepare" },
    { id: "quiz", label: "🧠 Quiz" },
    { id: "checklist", label: "✅ My Batch" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg,#14532d 0%,#16a34a 40%,#15803d 100%)",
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
            color: G_DARK,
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
          🐄🌿🪣🌿🐄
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
          Jeevamrut
        </h1>
        <p
          style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 6 }}
        >
          Feed friendly microbes to the soil and make your paddy crop strong and
          healthy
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
                activeTab === t.id ? "#86efac" : "rgba(255,255,255,0.15)",
              border: `1.5px solid ${
                activeTab === t.id ? "#86efac" : "rgba(255,255,255,0.25)"
              }`,
              borderRadius: 20,
              padding: "8px 16px",
              fontFamily: "inherit",
              fontSize: 13,
              fontWeight: 600,
              color: activeTab === t.id ? G_DARK : "rgba(255,255,255,0.85)",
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

      {/* Back to Organic Practices */}
      <div style={{ textAlign: "center", padding: "0 16px" }}>
        <Link
          to="/organic"
          style={{
            display: "inline-block",
            background: "rgba(255,255,255,0.2)",
            border: "1.5px solid rgba(255,255,255,0.4)",
            borderRadius: 20,
            padding: "10px 24px",
            color: "#fff",
            fontWeight: 700,
            fontSize: 14,
            textDecoration: "none",
            fontFamily: "inherit",
          }}
        >
          ← Back to Organic Practices
        </Link>
      </div>
    </div>
  );
}
