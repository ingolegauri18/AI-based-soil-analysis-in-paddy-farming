import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Home() {
  const navigate = useNavigate();

  const handleLanguageClick = (lang) => {
    let langCode = "en";
    if (lang === "Hindi") langCode = "hi";
    else if (lang === "Marathi") langCode = "mr";

    const googleFrame = document.querySelector(".goog-te-combo");
    if (googleFrame) {
      googleFrame.value = langCode;
      googleFrame.dispatchEvent(new Event("change"));
      localStorage.setItem("preferredLang", langCode);
    } else {
      console.warn("Google Translate not loaded yet");
    }
  };

  useEffect(() => {
    const savedLang = localStorage.getItem("preferredLang");
    if (savedLang && document.querySelector(".goog-te-combo")) {
      const googleFrame = document.querySelector(".goog-te-combo");
      googleFrame.value = savedLang;
      googleFrame.dispatchEvent(new Event("change"));
    }
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: "url('/welcome.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "'Baloo 2', cursive",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800&display=swap');

        /* Dark overlay for readability */
        .home-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(0,0,0,0.45) 0%,
            rgba(0,0,0,0.25) 40%,
            rgba(0,0,0,0.55) 100%
          );
          pointer-events: none;
        }

        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes pulse-ring {
          0%   { box-shadow: 0 0 0 0 rgba(255,255,255,0.4); }
          70%  { box-shadow: 0 0 0 12px rgba(255,255,255,0); }
          100% { box-shadow: 0 0 0 0 rgba(255,255,255,0); }
        }

        .lang-btn {
          border: none;
          border-radius: 50px;
          padding: 10px 22px;
          font-size: 17px;
          font-weight: 700;
          font-family: 'Baloo 2', cursive;
          cursor: pointer;
          transition: transform 0.18s, opacity 0.18s;
          box-shadow: 0 4px 14px rgba(0,0,0,0.3);
          animation: fadeDown 0.5s ease both;
        }

        .lang-btn:hover { transform: scale(1.07); opacity: 0.92; }

        .action-btn {
          border-radius: 50px;
          padding: 18px 52px;
          font-size: 22px;
          font-weight: 800;
          font-family: 'Baloo 2', cursive;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          border: 3px solid rgba(255,255,255,0.6);
          letter-spacing: 0.5px;
        }

        .action-btn:hover {
          transform: scale(1.06);
          box-shadow: 0 10px 32px rgba(0,0,0,0.4);
        }

        .login-btn {
          background: rgba(20,20,20,0.85);
          color: #fff;
          animation: fadeUp 0.55s ease 0.3s both;
          animation: pulse-ring 2.5s ease-out 1.2s 3, fadeUp 0.55s ease 0.3s both;
        }

        .signup-btn {
          background: #16a34a;
          color: #fff;
          border-color: #86efac;
          animation: fadeUp 0.55s ease 0.45s both;
        }

        .signup-btn:hover { background: #15803d; }
        .login-btn:hover  { background: rgba(0,0,0,0.95); }
      `}</style>

      {/* Overlay */}
      <div className="home-overlay" />

      {/* Language buttons — top right */}
      <div
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          display: "flex",
          gap: 10,
          zIndex: 10,
          flexWrap: "wrap",
          justifyContent: "flex-end",
        }}
      >
        <button
          className="lang-btn"
          style={{
            background: "#2563eb",
            color: "#fff",
            animationDelay: "0.05s",
          }}
          onClick={() => handleLanguageClick("English")}
        >
          English
        </button>
        <button
          className="lang-btn"
          style={{
            background: "#dc2626",
            color: "#fff",
            animationDelay: "0.15s",
          }}
          onClick={() => handleLanguageClick("Hindi")}
        >
          हिंदी
        </button>
        <button
          className="lang-btn"
          style={{
            background: "#ea580c",
            color: "#fff",
            animationDelay: "0.25s",
          }}
          onClick={() => handleLanguageClick("Marathi")}
        >
          मराठी
        </button>
      </div>

      {/* Welcome heading */}
      <div
        style={{
          zIndex: 10,
          textAlign: "center",
          marginTop: "clamp(80px, 18vh, 140px)",
          padding: "0 20px",
          animation: "fadeDown 0.6s ease both",
        }}
      >
        {/* Decorative rice row */}
        <div
          style={{
            fontSize: 32,
            letterSpacing: 8,
            marginBottom: 14,
            filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.5))",
          }}
        ></div>

        <h1
          style={{
            fontSize: "clamp(40px, 9vw, 72px)",
            fontWeight: 800,
            color: "#fff",
            textShadow: "0 3px 16px rgba(0,0,0,0.6), 0 1px 4px rgba(0,0,0,0.8)",
            margin: 0,
            lineHeight: 1.15,
            letterSpacing: "-0.5px",
          }}
        >
          Welcome Kisan
        </h1>

        <p
          style={{
            fontSize: "clamp(16px, 3vw, 22px)",
            color: "rgba(255,255,255,0.88)",
            marginTop: 12,
            textShadow: "0 1px 6px rgba(0,0,0,0.7)",
            fontWeight: 600,
            letterSpacing: 0.3,
          }}
        ></p>
      </div>

      {/* Login / Signup buttons */}
      <div
        style={{
          zIndex: 10,
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 20px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            alignItems: "center",
            width: "100%",
            maxWidth: 360,
          }}
        >
          <button
            className="action-btn login-btn"
            style={{ width: "100%" }}
            onClick={() => navigate("/login")}
          >
            Login
          </button>
          <button
            className="action-btn signup-btn"
            style={{ width: "100%" }}
            onClick={() => navigate("/signup")}
          >
            Signup
          </button>
        </div>
      </div>

      {/* Bottom tagline */}
      <div
        style={{
          zIndex: 10,
          marginBottom: 28,
          textAlign: "center",
          padding: "0 20px",
          animation: "fadeUp 0.6s ease 0.6s both",
        }}
      >
        <div
          style={{
            background: "rgba(0,0,0,0.35)",
            backdropFilter: "blur(6px)",
            borderRadius: 50,
            padding: "8px 24px",
            display: "inline-block",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
        >
          <span
            style={{
              fontSize: 15,
              color: "rgba(255,255,255,0.85)",
              fontWeight: 600,
            }}
          ></span>
        </div>
      </div>
    </div>
  );
}
