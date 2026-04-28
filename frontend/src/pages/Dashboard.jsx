import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect } from "react";

const cards = [
  {
    title: "Analyze Your Soil",
    desc: "Upload a soil photo for instant AI-based health analysis.",
    route: "/soilform",
    tag: "AI Tool",
    delay: 0.15,
    accent: "#d97706",
    icon: "🌱",
  },
  {
    title: "Live IoT Monitoring",
    desc: "Real-time sensor readings from field devices (temperature, humidity, soil moisture).",
    route: "/iot-dashboard",
    tag: "IoT Live",
    delay: 0.2,
    accent: "#0ea5e9",
    icon: "📡",
  },
  {
    title: "Organic Farming",
    desc: "Learn sustainable practices for better soil and long-term yield.",
    route: "/organic",
    tag: "Learn",
    delay: 0.25,
    accent: "#16a34a",
    icon: "🌿",
  },
  {
    title: "Weather Updates",
    desc: "Get current and upcoming weather forecasts for your area.",
    route: "/weather",
    tag: "Forecast",
    delay: 0.35,
    accent: "#2563eb",
    icon: "⛅",
  },
  {
    title: "Crop Rotation",
    desc: "Smart crop recommendations based on soil nutrients and rainfall.",
    route: "/crop-rotation",
    tag: "Smart AI",
    delay: 0.45,
    accent: "#7c3aed",
    icon: "🔄",
  },
  {
    title: "Crop Yield Prediction",
    desc: "Estimate how much rice your field can produce this season.",
    route: "/yield",
    tag: "AI Prediction",
    delay: 0.55,
    accent: "#db2777",
    icon: "🌾",
  },
];

export default function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/");
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: "url('/agri.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Barlow', 'Segoe UI', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:wght@400;500;600;700;900&display=swap');

        .dash-overlay {
          position: fixed;
          inset: 0;
          background: linear-gradient(
            160deg,
            rgba(5,20,10,0.72) 0%,
            rgba(8,28,12,0.60) 50%,
            rgba(3,14,6,0.78) 100%
          );
          pointer-events: none;
          z-index: 0;
        }

        .dash-card {
          border-radius: 18px;
          padding: 30px 26px;
          cursor: pointer;
          position: relative;
          width: 100%;
          max-width: 310px;
          text-align: left;
          background: rgba(255,255,255,0.92);
          border: none;
          transition: all 0.22s ease;
          box-shadow: 0 6px 28px rgba(0,0,0,0.20);
        }

        .dash-card:hover {
          transform: translateY(-7px);
          background: rgba(255,255,255,0.97);
          box-shadow: 0 18px 50px rgba(0,0,0,0.28);
        }

        .dash-card:hover .card-cta {
          letter-spacing: 4px;
        }

        .card-cta {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-top: 20px;
          transition: letter-spacing 0.22s;
        }

        .logout-btn {
          background: rgba(220,38,38,0.88);
          border: 2px solid #fca5a5;
          border-radius: 50px;
          padding: 13px 30px;
          color: #fff;
          font-size: 15px;
          font-weight: 800;
          font-family: 'Barlow', sans-serif;
          letter-spacing: 2px;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.18s, transform 0.18s;
        }

        .logout-btn:hover {
          background: #b91c1c;
          transform: scale(1.05);
        }
      `}</style>

      <div className="dash-overlay" />

      {/* ── SIGN OUT — top right only ── */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          justifyContent: "flex-end",
          padding: "22px 40px",
        }}
      >
        <button className="logout-btn" onClick={handleLogout}>
          Sign Out
        </button>
      </motion.div>

      {/* ── MAIN ── */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px 24px 56px",
          gap: 48,
        }}
      >
        {/* ── HERO BANNER ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            background: "rgba(10,35,15,0.78)",
            border: "1.5px solid rgba(255,255,255,0.15)",
            borderTop: "4px solid #16a34a",
            borderRadius: 20,
            padding: "34px 52px",
            textAlign: "center",
            maxWidth: 720,
            width: "100%",
            boxShadow: "0 8px 40px rgba(0,0,0,0.35)",
            backdropFilter: "blur(20px)",
          }}
        >
          <div
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(36px, 4.5vw, 58px)",
              letterSpacing: 2,
              color: "#ffffff",
              lineHeight: 1.1,
              marginBottom: 14,
              textShadow: "0 2px 16px rgba(0,0,0,0.4)",
            }}
          >
            AI Based Soil Analysis for
            <br />
            <span style={{ color: "#4ade80" }}>Enhancing Paddy Farming</span>
          </div>
        </motion.div>

        {/* ── CARDS ── */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 18,
            justifyContent: "center",
            maxWidth: 1100,
            width: "100%",
          }}
        >
          {cards.map((c) => (
            <motion.div
              key={c.route}
              className="dash-card"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, delay: c.delay }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(c.route)}
              style={{ borderTop: `5px solid ${c.accent}` }}
            >
              {/* icon + tag */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: "3px",
                    textTransform: "uppercase",
                    color: c.accent,
                    background: `${c.accent}18`,
                    border: `1.5px solid ${c.accent}55`,
                    borderRadius: 20,
                    padding: "4px 12px",
                  }}
                >
                  {c.tag}
                </div>
                <div
                  style={{
                    fontSize: 28,
                    background: `${c.accent}14`,
                    borderRadius: 10,
                    padding: "5px 9px",
                    lineHeight: 1,
                  }}
                >
                  {c.icon}
                </div>
              </div>

              {/* title */}
              <div
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 30,
                  letterSpacing: 1.5,
                  color: "#111827",
                  lineHeight: 1.05,
                  marginBottom: 10,
                }}
              >
                {c.title}
              </div>

              {/* accent rule */}
              <div
                style={{
                  width: 32,
                  height: 2,
                  background: c.accent,
                  marginBottom: 10,
                  borderRadius: 2,
                }}
              />

              {/* desc */}
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 500,
                  color: "#374151",
                  lineHeight: 1.65,
                }}
              >
                {c.desc}
              </div>

              {/* CTA */}
              <div className="card-cta" style={{ color: c.accent }}>
                Open &nbsp;→
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── FOOTER ── */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        style={{
          position: "relative",
          zIndex: 10,
          background: "rgba(10,30,15,0.75)",
          backdropFilter: "blur(16px)",
          borderTop: "1px solid rgba(255,255,255,0.10)",
          textAlign: "center",
          padding: "18px 48px",
        }}
      >
        <div
          style={{
            fontSize: 16,
            color: "rgba(255,255,255,0.80)",
            fontWeight: 600,
          }}
        >
          Farmer Helpline:{" "}
          <span style={{ color: "#4ade80", fontWeight: 900, fontSize: 18 }}>
            1800-180-1551
          </span>
        </div>
      </motion.footer>
    </div>
  );
}
