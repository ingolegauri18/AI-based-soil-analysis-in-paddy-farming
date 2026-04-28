import { Link } from "react-router-dom";

const practices = [
  {
    to: "/organic/jeevamrut",
    title: "Jeevamrut",
    subtitle: "Boost Soil Health",
    desc: "Feed friendly microbes to make soil fertile and crops stronger.",
    bg: "linear-gradient(135deg,#14532d,#16a34a)",
    accent: "#86efac",
    tag: "Soil",
  },
  {
    to: "/organic/paddy-husk-ash",
    title: "Paddy-Husk Ash",
    subtitle: "Strengthen Plants",
    desc: "Add mineral-rich ash to improve plant strength and pest resistance.",
    bg: "linear-gradient(135deg,#713f12,#ca8a04)",
    accent: "#fde68a",
    tag: "Minerals",
  },
  {
    to: "/organic/fish-duck-farming",
    title: "Fish & Duck",
    subtitle: "Natural Pest Control",
    desc: "Fish and ducks eat pests and weeds while fertilizing the field.",
    bg: "linear-gradient(135deg,#7f1d1d,#dc2626)",
    accent: "#fca5a5",
    tag: "Pests",
  },
  {
    to: "/organic/trap-crops",
    title: "Trap Crops",
    subtitle: "Protect Paddy",
    desc: "Plant crops around paddy to lure pests away from the main crop.",
    bg: "linear-gradient(135deg,#1a2e05,#4d7c0f)",
    accent: "#d9f99d",
    tag: "Protection",
  },
  {
    to: "/organic/alternate-wetting-drying",
    title: "Wet & Dry",
    subtitle: "Reduce Pests",
    desc: "Flood and dry fields alternately to control pests naturally.",
    bg: "linear-gradient(135deg,#0c4a6e,#0284c7)",
    accent: "#bae6fd",
    tag: "Water",
  },
  {
    to: "/organic/certification-selling",
    title: "Certification & Selling",
    subtitle: "Earn More",
    desc: "Get certified and sell directly to earn better prices for rice.",
    bg: "linear-gradient(135deg,#7c2d12,#c2410c)",
    accent: "#fed7aa",
    tag: "Income",
  },
];

export default function OrganicFarming() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg,#052e16 0%,#14532d 50%,#052e16 100%)",
        fontFamily: "'Baloo 2', cursive",
        padding: "0 0 60px",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-6px); }
        }

        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }

        .practice-card {
          border-radius: 24px;
          padding: 24px;
          cursor: pointer;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          position: relative;
          overflow: hidden;
          text-decoration: none;
          display: block;
        }

        .practice-card:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
        }

        .practice-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255,255,255,0.06);
          opacity: 0;
          transition: opacity 0.25s;
        }

        .practice-card:hover::before { opacity: 1; }

        .card-emoji {
          animation: float 4s ease-in-out infinite;
          display: inline-block;
        }

        .home-btn:hover {
          background: rgba(255,255,255,0.25) !important;
          transform: scale(1.03);
        }
      `}</style>

      {/* Hero header */}
      <div
        style={{
          textAlign: "center",
          padding: "48px 20px 32px",
          animation: "fadeUp 0.6s ease both",
        }}
      >
        {/* Decorative row */}
        <div
          style={{
            fontSize: 28,
            letterSpacing: 6,
            marginBottom: 14,
            opacity: 0.9,
          }}
        ></div>

        <h1
          style={{
            fontSize: "clamp(26px, 6vw, 42px)",
            fontWeight: 800,
            color: "#fff",
            margin: "0 0 10px",
            lineHeight: 1.2,
            textShadow: "0 2px 12px rgba(0,0,0,0.4)",
            background: "linear-gradient(90deg,#86efac,#fff,#fde68a)",
            backgroundSize: "200%",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "shimmer 4s linear infinite",
          }}
        >
          Organic Farming Practices
        </h1>

        <p
          style={{
            fontSize: 15,
            color: "rgba(255,255,255,0.75)",
            maxWidth: 400,
            margin: "0 auto",
            lineHeight: 1.6,
          }}
        >
          Select a topic to learn, practice, and get certified
        </p>

        {/* Divider */}
        <div
          style={{
            width: 60,
            height: 3,
            borderRadius: 2,
            background: "linear-gradient(90deg,#86efac,#fde68a)",
            margin: "16px auto 0",
          }}
        />
      </div>

      {/* Cards grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 16,
          maxWidth: 960,
          margin: "0 auto",
          padding: "0 16px",
        }}
      >
        {practices.map((p, i) => (
          <Link
            key={p.to}
            to={p.to}
            className="practice-card"
            style={{
              background: p.bg,
              animation: `fadeUp 0.5s ease ${0.1 + i * 0.08}s both`,
              boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
            }}
          >
            {/* Tag pill */}
            <div
              style={{
                position: "absolute",
                top: 16,
                right: 16,
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.25)",
                borderRadius: 20,
                padding: "3px 10px",
                fontSize: 11,
                fontWeight: 700,
                color: "#fff",
                letterSpacing: 0.5,
              }}
            >
              {p.tag}
            </div>

            {/* Emoji */}
            <div
              className="card-emoji"
              style={{
                fontSize: 44,
                marginBottom: 12,
                animationDelay: `${i * 0.3}s`,
                display: "block",
              }}
            >
              {p.emoji}
            </div>

            {/* Title */}
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: "#fff",
                lineHeight: 1.2,
                marginBottom: 2,
              }}
            >
              {p.title}
            </div>

            {/* Subtitle accent */}
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: p.accent,
                marginBottom: 10,
                textTransform: "uppercase",
                letterSpacing: 0.8,
              }}
            >
              {p.subtitle}
            </div>

            {/* Description */}
            <div
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.82)",
                lineHeight: 1.65,
              }}
            >
              {p.desc}
            </div>

            {/* Arrow */}
            <div
              style={{
                marginTop: 16,
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 13,
                fontWeight: 700,
                color: p.accent,
              }}
            >
              Start learning
              <span style={{ fontSize: 16 }}>→</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Return to Home */}
      <div style={{ textAlign: "center", marginTop: 36 }}>
        <Link
          to="/dashboard"
          className="home-btn"
          style={{
            display: "inline-block",
            background: "rgba(255,255,255,0.12)",
            border: "1.5px solid rgba(255,255,255,0.3)",
            borderRadius: 24,
            padding: "12px 28px",
            color: "#fff",
            fontWeight: 700,
            fontSize: 15,
            textDecoration: "none",
            transition: "all 0.2s",
            fontFamily: "inherit",
          }}
        >
          ← Return to Home
        </Link>
      </div>
    </div>
  );
}
