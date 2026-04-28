import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Report = () => {
  const location = useLocation();
  const state = location.state;
  const navigate = useNavigate();

  if (!state) {
    navigate("/");
    return null;
  }

  const {
    district,
    prediction,
    image,
    temperature,
    rainfall,
    nutrients,
    nutrient_levels,
    recommended_fertilizers,
  } = state;

  const handlePrint = () => window.print();

  const nutrientColor = (level) => {
    if (!level) return { bg: "#e0f2fe", text: "#0369a1", border: "#7dd3fc" };
    const l = level.toLowerCase();
    if (l === "high")
      return { bg: "#dcfce7", text: "#15803d", border: "#86efac" };
    if (l === "low")
      return { bg: "#fee2e2", text: "#b91c1c", border: "#fca5a5" };
    return { bg: "#fef9c3", text: "#a16207", border: "#fde68a" };
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg,#e0f2fe 0%,#f0f9ff 60%,#dbeafe 100%)",
        padding: "0 0 60px",
        fontFamily: "'Baloo 2', cursive",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }

        .rpt-section {
          background: #fff;
          border-radius: 20px;
          border: 1.5px solid #bae6fd;
          padding: 28px 30px;
          box-shadow: 0 2px 16px rgba(3,105,161,0.07);
          animation: fadeUp 0.5s ease both;
        }

        .rpt-section-title {
          font-size: 22px;
          font-weight: 800;
          color: #0c4a6e;
          margin: 0 0 18px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .rpt-section-title::before {
          content: '';
          display: inline-block;
          width: 5px;
          height: 26px;
          background: linear-gradient(180deg,#0284c7,#38bdf8);
          border-radius: 4px;
          flex-shrink: 0;
        }

        .rpt-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid #e0f2fe;
          gap: 12px;
        }

        .rpt-row:last-child { border-bottom: none; }

        .rpt-lbl {
          font-size: 18px;
          font-weight: 700;
          color: #075985;
        }

        .rpt-val {
          font-size: 19px;
          font-weight: 800;
          color: #0c4a6e;
          text-align: right;
        }

        .rpt-badge {
          border-radius: 20px;
          padding: 4px 16px;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.3px;
        }

        .fert-row {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 13px 0;
          border-bottom: 1px solid #e0f2fe;
          font-size: 19px;
          font-weight: 600;
          color: #0c4a6e;
          line-height: 1.55;
        }

        .fert-row:last-child { border-bottom: none; }

        .fert-dot {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: linear-gradient(135deg,#0284c7,#38bdf8);
          color: #fff;
          font-size: 15px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 1px;
          box-shadow: 0 2px 8px rgba(2,132,199,0.3);
        }

        .rpt-btn {
          flex: 1;
          min-width: 200px;
          padding: 20px 28px;
          font-size: 21px;
          font-weight: 800;
          font-family: 'Baloo 2', cursive;
          border-radius: 50px;
          cursor: pointer;
          border: none;
          transition: transform 0.18s, box-shadow 0.18s;
          letter-spacing: 0.3px;
        }

        .rpt-btn:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 10px 28px rgba(0,0,0,0.18);
        }

        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
        }
      `}</style>

      {/* Hero header strip */}
      <div
        style={{
          background:
            "linear-gradient(135deg,#0c4a6e 0%,#0284c7 60%,#38bdf8 100%)",
          padding: "36px 24px 44px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            top: -40,
            right: -40,
            width: 180,
            height: 180,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.07)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -30,
            left: -30,
            width: 140,
            height: 140,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.07)",
            pointerEvents: "none",
          }}
        />

        <h1
          style={{
            fontSize: "clamp(26px, 5.5vw, 42px)",
            fontWeight: 800,
            color: "#fff",
            margin: 0,
            textShadow: "0 2px 12px rgba(0,0,0,0.2)",
            lineHeight: 1.2,
          }}
        >
          Soil Report
        </h1>

        <p
          style={{
            fontSize: 25,
            color: "rgba(255,255,255,0.75)",
            marginTop: 8,
            fontWeight: 600,
          }}
        >
          {district && `District: ${district}`}
        </p>

        {/* Soil type pill */}
        {prediction && (
          <div
            style={{
              display: "inline-block",
              marginTop: 14,
              background: "rgba(255,255,255,0.2)",
              border: "2px solid rgba(255,255,255,0.4)",
              borderRadius: 50,
              padding: "8px 28px",
              fontSize: 20,
              fontWeight: 800,
              color: "#fff",
            }}
          >
            {prediction}
          </div>
        )}
      </div>

      {/* Content area */}
      <div
        style={{
          maxWidth: 820,
          margin: "0 auto",
          padding: "0 16px",
          display: "flex",
          flexDirection: "column",
          gap: 20,
          marginTop: -20,
        }}
      >
        {/* Soil image card */}
        <div
          className="rpt-section"
          style={{ padding: 0, overflow: "hidden", animationDelay: "0.05s" }}
        >
          <img
            src={image}
            alt="Soil"
            style={{
              width: "100%",
              height: 280,
              objectFit: "cover",
              display: "block",
            }}
          />
          <div
            style={{
              padding: "14px 24px",
              background: "#f0f9ff",
              borderTop: "1.5px solid #bae6fd",
              fontSize: 15,
              fontWeight: 700,
              color: "#0369a1",
            }}
          >
            Uploaded soil sample photo
          </div>
        </div>

        {/* Weather */}
        <div className="rpt-section" style={{ animationDelay: "0.1s" }}>
          <div className="rpt-section-title">Weather Conditions</div>
          <div className="rpt-row">
            <span className="rpt-lbl">Temperature</span>
            <span className="rpt-val">{temperature} °C</span>
          </div>
          <div className="rpt-row">
            <span className="rpt-lbl">Rainfall</span>
            <span className="rpt-val">{rainfall} mm</span>
          </div>
        </div>

        {/* Nutrients */}
        <div className="rpt-section" style={{ animationDelay: "0.15s" }}>
          <div className="rpt-section-title">Soil Nutrient Levels</div>
          {[
            {
              label: "Nitrogen",
              val: nutrients?.nitrogen,
              level: nutrient_levels?.nitrogen,
            },
            {
              label: "Phosphorus",
              val: nutrients?.phosphorus,
              level: nutrient_levels?.phosphorus,
            },
            {
              label: "Potassium",
              val: nutrients?.potassium,
              level: nutrient_levels?.potassium,
            },
          ].map((n) => {
            const c = nutrientColor(n.level);
            return (
              <div className="rpt-row" key={n.label}>
                <span className="rpt-lbl">{n.label}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span className="rpt-val">{n.val}</span>
                  {n.level && (
                    <span
                      className="rpt-badge"
                      style={{
                        background: c.bg,
                        color: c.text,
                        border: `1.5px solid ${c.border}`,
                      }}
                    >
                      {n.level}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
          <div className="rpt-row">
            <span className="rpt-lbl">pH Level</span>
            <span className="rpt-val">{nutrients?.ph}</span>
          </div>
        </div>

        {/* Fertilizers */}
        <div className="rpt-section" style={{ animationDelay: "0.2s" }}>
          <div className="rpt-section-title">Recommended Fertilizers</div>
          {recommended_fertilizers?.map((f, i) => (
            <div key={i} className="fert-row">
              <div className="fert-dot">{i + 1}</div>
              <div>{f}</div>
            </div>
          ))}
        </div>
        
        {/* ---------------- ADVANCED ANALYSIS ---------------- */}

{/* Soil Fertility Index */}
<div className="rpt-section" style={{ animationDelay: "0.22s" }}>
  <div className="rpt-section-title">Soil Fertility Index</div>

  {(() => {
    const normalize = (val, max) => val / max;

    const SFI =
      0.4 * normalize(nutrients?.nitrogen || 0, 100) +
      0.3 * normalize(nutrients?.phosphorus || 0, 100) +
      0.2 * normalize(nutrients?.potassium || 0, 100) +
      0.1 * (nutrients?.ph >= 6 && nutrients?.ph <= 7.5 ? 1 : 0.5);

    const status =
      SFI < 0.3 ? "Poor" : SFI < 0.6 ? "Moderate" : "Fertile";

    return (
      <>
        <div className="rpt-row">
          <span className="rpt-lbl">SFI Score</span>
          <span className="rpt-val">{SFI.toFixed(2)}</span>
        </div>

        <div className="rpt-row">
          <span className="rpt-lbl">Soil Quality</span>
          <span className="rpt-val">{status}</span>
        </div>
      </>
    );
  })()}
</div>

{/* Crop Recommendation */}
<div className="rpt-section" style={{ animationDelay: "0.25s" }}>
  <div className="rpt-section-title">Recommended Crops</div>

  {prediction?.toLowerCase().includes("clay") ? (
    <>
      <div className="rpt-row">
        <span>Rice</span>
        <span>92%</span>
      </div>

      <div className="rpt-row">
        <span>Wheat</span>
        <span>85%</span>
      </div>

      <div className="rpt-row">
        <span>Sugarcane</span>
        <span>78%</span>
      </div>
    </>
  ) : (
    <>
      <div className="rpt-row">
        <span>Maize</span>
      </div>

      <div className="rpt-row">
        <span>Cotton</span>
      </div>
    </>
  )}
</div>

{/* Irrigation Plan */}
<div className="rpt-section" style={{ animationDelay: "0.28s" }}>
  <div className="rpt-section-title">Irrigation Plan</div>

  <div className="rpt-row">
    <span className="rpt-lbl">Recommendation</span>
    <span className="rpt-val">
      {rainfall < 50
        ? "Irrigate every 4–5 days"
        : "Low irrigation required"}
    </span>
  </div>
</div>

{/* Yield Prediction */}
<div className="rpt-section" style={{ animationDelay: "0.3s" }}>
  <div className="rpt-section-title">Yield Prediction</div>

  {(() => {
    const yieldVal = (
      (nutrients?.nitrogen || 0) * 0.02 +
      (nutrients?.phosphorus || 0) * 0.015 +
      (nutrients?.potassium || 0) * 0.01 +
      temperature * 0.02
    ).toFixed(2);

    return (
      <div className="rpt-row">
        <span className="rpt-lbl">Expected Yield</span>
        <span className="rpt-val">{yieldVal} tons/hectare</span>
      </div>
    );
  })()}
</div>

{/* pH Correction */}
<div className="rpt-section" style={{ animationDelay: "0.32s" }}>
  <div className="rpt-section-title">pH Correction</div>

  <div className="rpt-row">
    <span className="rpt-lbl">Recommendation</span>
    <span className="rpt-val">
      {nutrients?.ph < 6
        ? "Add Lime"
        : nutrients?.ph > 7.5
        ? "Add Gypsum"
        : "Optimal pH"}
    </span>
  </div>
</div>

{/* Weather Risk */}
<div className="rpt-section" style={{ animationDelay: "0.35s" }}>
  <div className="rpt-section-title">Weather Risk Analysis</div>

  <div className="rpt-row">
    <span className="rpt-lbl">Risk Level</span>
    <span className="rpt-val">
      {temperature > 35 || rainfall < 30 ? "High" : "Normal"}
    </span>
  </div>
</div>

{/* Fertilizer Optimization */}
<div className="rpt-section" style={{ animationDelay: "0.38s" }}>
  <div className="rpt-section-title">Fertilizer Optimization</div>

  <div className="fert-row">
    <div className="fert-dot">1</div>
    <div>Urea → 50 kg/acre (split dose)</div>
  </div>

  <div className="fert-row">
    <div className="fert-dot">2</div>
    <div>DAP → 25 kg at sowing</div>
  </div>

  <div className="fert-row">
    <div className="fert-dot">3</div>
    <div>MOP → 20 kg during growth</div>
  </div>
</div>

        {/* Buttons */}
        <div
          className="no-print"
          style={{
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
            justifyContent: "center",
            marginTop: 8,
            animation: "fadeUp 0.5s ease 0.25s both",
          }}
        >
          <button
            className="rpt-btn"
            style={{
              background: "linear-gradient(135deg,#0284c7,#0ea5e9)",
              color: "#fff",
              boxShadow: "0 4px 16px rgba(2,132,199,0.3)",
            }}
            onClick={handlePrint}
          >
            Print / Download
          </button>
          <button
            className="rpt-btn"
            style={{
              background: "#0c4a6e",
              color: "#fff",
              boxShadow: "0 4px 16px rgba(12,74,110,0.25)",
            }}
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Report;
