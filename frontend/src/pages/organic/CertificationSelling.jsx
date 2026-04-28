import React, { useState } from "react";
import { Link } from "react-router-dom";

// ── Data ─────────────────────────────────────────────────────────

const processSteps = [
  {
    icon: "👥",
    label: "Join PGS",
    title: "Step 1 — Join a PGS Group",
    desc: "PGS (Participatory Guarantee System) is a local farmer group that helps each other get organic certification.",
  },
  {
    icon: "🌱",
    label: "Prepare Farm",
    title: "Step 2 — Prepare your Farm",
    desc: "Follow organic practices on your field. Keep records of compost, organic sprays, and pest control methods.",
  },
  {
    icon: "🔍",
    label: "Inspection",
    title: "Step 3 — Inspection",
    desc: "The PGS group members inspect each other's farms to ensure rules are followed. This is simpler than government certification.",
  },
  {
    icon: "📜",
    label: "Certificate",
    title: "Step 4 — Certification",
    desc: "Once approved, you get an official PGS certificate showing your rice is organic.",
  },
  {
    icon: "💰",
    label: "Sell Direct",
    title: "Step 5 — Selling Directly",
    desc: "Sell rice at local organic markets, online platforms, or directly to shops and customers. You keep most of the profit.",
  },
];

const quizData = [
  {
    q: "What does PGS stand for?",
    opts: [
      "Paddy Growth System",
      "Participatory Guarantee System",
      "Paid Government Scheme",
      "Punjab Grain Standard",
    ],
    ans: 1,
    exp: "✅ Correct! PGS stands for Participatory Guarantee System — a local farmer group that helps each other get organic certification.",
  },
  {
    q: "Why is direct selling better than using a middleman?",
    opts: [
      "It is faster to sell",
      "Middlemen pay higher prices",
      "You keep most of the profit yourself",
      "Less work is involved",
    ],
    ans: 2,
    exp: "✅ Right! When you sell directly to customers or markets, there are no middlemen taking a share — so you earn more.",
  },
  {
    q: "What records should you keep for organic certification?",
    opts: [
      "Rainfall and temperature only",
      "Compost, organic sprays, and pest control methods",
      "Seed purchase receipts only",
      "No records are needed",
    ],
    ans: 1,
    exp: "✅ Correct! Keep records of compost, organic sprays, and pest control methods to support your certification process.",
  },
  {
    q: "Who inspects farms in the PGS system?",
    opts: [
      "Government officers only",
      "International auditors",
      "PGS group members inspect each other's farms",
      "No inspection is needed",
    ],
    ans: 2,
    exp: "✅ Right! In PGS, group members inspect each other's farms. This is simpler than government certification.",
  },
  {
    q: "Where can you sell your certified organic rice?",
    opts: [
      "Only at government mandis",
      "Local organic markets, online platforms, or directly to shops and customers",
      "Only through FCI",
      "Only export markets",
    ],
    ans: 1,
    exp: "✅ Correct! You can sell at local organic markets, online platforms, or directly to shops and customers.",
  },
];

const checklistData = [
  {
    id: "c1",
    title: "Joined or contacted a PGS group",
    sub: "First step to certification",
  },
  {
    id: "c2",
    title: "Started keeping farm records",
    sub: "Compost, sprays, pest control",
  },
  {
    id: "c3",
    title: "Farm inspection completed",
    sub: "By fellow PGS members",
  },
  {
    id: "c4",
    title: "PGS certificate received",
    sub: "Official organic proof",
  },
  { id: "c5", title: "First direct sale made", sub: "Market, online, or shop" },
];

// ── Shared UI ────────────────────────────────────────────────────

const ORANGE_DARK = "#7c2d12";
const ORANGE_MED = "#ea580c";
const ORANGE_LIGHT = "#fff7ed";
const ORANGE_BORDER = "#fed7aa";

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
            color: ORANGE_DARK,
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

function BulletItem({ children }) {
  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        padding: "6px 0",
        fontSize: 14,
        color: "#2a1a0a",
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
            background: "linear-gradient(90deg,#fcd34d,#f97316)",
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

// ── Section: Why ─────────────────────────────────────────────────

function WhySection() {
  return (
    <>
      <Card>
        <CardHeader
          icon="🏅"
          title="Why Certification & Direct Selling?"
          sub="The core idea"
        />
        <div style={{ fontSize: 14, lineHeight: 1.75, color: "#2a1a0a" }}>
          Certification proves your rice is organic. Selling directly to
          customers or markets increases your income because there are no
          middlemen taking a share.
        </div>
      </Card>

      <Card>
        <CardHeader icon="🌟" title="Benefits" sub="What you gain" />
        <BulletItem>• Get better prices for your organic rice.</BulletItem>
        <BulletItem>• Certification builds trust with buyers.</BulletItem>
        <BulletItem>
          • Join farmer groups for shared support and guidance.
        </BulletItem>
      </Card>

      <Card>
        <CardHeader icon="💡" title="Tips" sub="Practical advice" />
        <BulletItem>
          • Keep simple records of your organic practices.
        </BulletItem>
        <BulletItem>
          • Join farmer networks to share buyers and knowledge.
        </BulletItem>
        <BulletItem>
          • Promote your rice as healthy & chemical-free to attract customers.
        </BulletItem>
      </Card>

      <Card
        style={{ background: "#fff7ed", border: `1px solid ${ORANGE_BORDER}` }}
      >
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
        <div style={{ fontSize: 13, color: "#7c2d12" }}>
          Contact your local Krishi Vigyan Kendra (KVK) or the Maharashtra
          agriculture helpline <strong>020-2612 3648</strong> for guidance.
        </div>
      </Card>
    </>
  );
}

// ── Section: Process ─────────────────────────────────────────────

function ProcessSection() {
  const [active, setActive] = useState(null);

  return (
    <>
      <Card>
        <CardHeader
          icon="🛠️"
          title="Step-by-Step Process"
          sub="Tap each step to learn more"
        />

        {/* Step bubbles */}
        <div
          style={{
            display: "flex",
            gap: 6,
            justifyContent: "space-between",
            margin: "12px 0 8px",
          }}
        >
          {processSteps.map((s, i) => (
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
                  background: active === i ? ORANGE_MED : ORANGE_LIGHT,
                  border: `2.5px solid ${
                    active === i ? ORANGE_MED : ORANGE_BORDER
                  }`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                  transition: "all 0.25s",
                  boxShadow: active === i ? "0 0 0 3px #fed7aa" : "none",
                }}
              >
                {s.icon}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: active === i ? ORANGE_DARK : "#92400e",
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

        {/* Connector line */}
        <div
          style={{
            position: "relative",
            height: 3,
            background: ORANGE_BORDER,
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
              background: ORANGE_MED,
              width:
                active !== null
                  ? `${((active + 1) / processSteps.length) * 100}%`
                  : "0%",
              transition: "width 0.4s ease",
            }}
          />
        </div>

        <div
          style={{
            background: "#fff7ed",
            borderRadius: 12,
            padding: 14,
            fontSize: 13,
            color: ORANGE_DARK,
            minHeight: 60,
            transition: "all 0.3s",
          }}
        >
          {active !== null ? (
            <>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>
                {processSteps[active].title}
              </div>
              {processSteps[active].desc}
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
          title="Full Process"
          sub="All 5 steps at a glance"
        />
        {processSteps.map((s, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 12,
              padding: "10px 0",
              borderBottom:
                i < processSteps.length - 1 ? "1px solid #fed7aa" : "none",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: ORANGE_LIGHT,
                border: `2px solid ${ORANGE_BORDER}`,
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
                  color: ORANGE_DARK,
                  marginBottom: 2,
                }}
              >
                {s.title}
              </div>
              <div style={{ fontSize: 13, color: "#5a3010", lineHeight: 1.6 }}>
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
              color: ORANGE_DARK,
              marginBottom: 8,
            }}
          >
            Quiz Complete!
          </div>
          <div style={{ fontSize: 16, color: "#2a1a0a" }}>
            You scored{" "}
            <strong>
              {score} out of {quizData.length}
            </strong>
          </div>
          <div style={{ margin: "14px 0", fontSize: 14, color: "#92400e" }}>
            {score >= 4
              ? "Excellent! You're ready to get certified. 🏅"
              : score >= 3
              ? "Good job! Review the Process section for more."
              : "Keep learning — check the Why section again!"}
          </div>
          <button
            onClick={handleRestart}
            style={{
              background: ORANGE_MED,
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
          background: "#fcd34d",
          color: "#7c2d12",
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
          color: ORANGE_DARK,
          marginBottom: 14,
          lineHeight: 1.5,
        }}
      >
        {q.q}
      </div>

      {q.opts.map((opt, i) => {
        let bg = "#fafafa",
          border = "2px solid #e5e7eb",
          color = "#2a1a0a";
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
            background: ORANGE_MED,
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
    { label: "🌱 Beginner", threshold: 1 },
    { label: "📜 Certified", threshold: 3 },
    { label: "💰 Direct Seller", threshold: 5 },
  ];

  return (
    <>
      <Card>
        <CardHeader
          icon="✅"
          title="My Certification Checklist"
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
                    ? `1px solid ${ORANGE_BORDER}`
                    : "none",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  border: `2.5px solid ${ORANGE_MED}`,
                  background: isChecked ? ORANGE_MED : "transparent",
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
                    color: ORANGE_DARK,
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
                background: "#fcd34d",
                color: "#7c2d12",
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

      <Card
        style={{ background: "#fff7ed", border: `1px solid ${ORANGE_BORDER}` }}
      >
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
        <div style={{ fontSize: 13, color: ORANGE_DARK }}>
          Contact your local Krishi Vigyan Kendra (KVK) or the Maharashtra
          agriculture helpline <strong>020-2612 3648</strong> for guidance.
        </div>
      </Card>
    </>
  );
}

// ── Main ─────────────────────────────────────────────────────────

export default function CertificationSelling() {
  const [activeTab, setActiveTab] = useState("why");
  const [visited, setVisited] = useState(new Set(["why"]));

  function switchTab(tab) {
    setActiveTab(tab);
    setVisited((prev) => new Set([...prev, tab]));
  }

  const tabs = [
    { id: "why", label: "🏅 Why Certify?" },
    { id: "process", label: "🛠️ Process" },
    { id: "quiz", label: "🧠 Quiz" },
    { id: "checklist", label: "✅ My Progress" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg,#7c2d12 0%,#c2410c 40%,#9a3412 100%)",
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
            color: ORANGE_DARK,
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
          🏅📜💰📜🏅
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
          Certification & Direct Selling
        </h1>
        <p
          style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 6 }}
        >
          Get your rice certified as organic and earn more by selling directly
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
                activeTab === t.id ? "#fcd34d" : "rgba(255,255,255,0.15)",
              border: `1.5px solid ${
                activeTab === t.id ? "#fcd34d" : "rgba(255,255,255,0.25)"
              }`,
              borderRadius: 20,
              padding: "8px 16px",
              fontFamily: "inherit",
              fontSize: 13,
              fontWeight: 600,
              color: activeTab === t.id ? "#7c2d12" : "rgba(255,255,255,0.85)",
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
        {activeTab === "why" && <WhySection />}
        {activeTab === "process" && <ProcessSection />}
        {activeTab === "quiz" && <QuizSection />}
        {activeTab === "checklist" && <ChecklistSection />}
      </div>
    </div>
  );
}
