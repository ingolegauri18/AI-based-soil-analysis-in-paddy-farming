import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import soilInfo from "../soilinfo";

const Result = () => {
  const location = useLocation();
  const data = location.state;
  const navigate = useNavigate();

  if (!data) {
    navigate("/");
    return null;
  }

  const { district, image, prediction } = data;

  const soilMap = {
    "alluvial soil": "alluvial",
    "black soil": "black",
    "red soil": "red",
    "clay soil": "clay",
  };

  const normalizedPrediction = prediction?.toLowerCase().trim();
  const soilKey = soilMap[normalizedPrediction];
  const info = soilInfo[soilKey];

  console.log("Prediction from backend:", prediction);
  console.log("Normalized:", normalizedPrediction);
  console.log("Mapped Key:", soilKey);

  const suitabilityColor = info?.paddySuitability?.startsWith("✅")
    ? "#15803d"
    : info?.paddySuitability?.startsWith("⚠️")
    ? "#b45309"
    : "#b91c1c";

  const suitabilityBg = info?.paddySuitability?.startsWith("✅")
    ? "#dcfce7"
    : info?.paddySuitability?.startsWith("⚠️")
    ? "#fef9c3"
    : "#fee2e2";

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg,#fdf6e3 0%,#fef3c7 50%,#fdf6e3 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 16px 60px",
        fontFamily: "'Baloo 2', cursive",
        color: "#78350f",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .result-section { animation: fadeUp 0.5s ease both; }

        .sol-card {
          background: #fff;
          border: 1.5px solid #fcd34d;
          border-radius: 20px;
          padding: 24px 26px;
          box-shadow: 0 2px 12px rgba(120,53,15,0.08);
          transition: box-shadow 0.2s;
        }

        .sol-card:hover { box-shadow: 0 6px 24px rgba(120,53,15,0.15); }

        .action-btn {
          flex: 1;
          padding: 20px;
          font-size: 21px;
          font-weight: 800;
          font-family: 'Baloo 2', cursive;
          border-radius: 50px;
          cursor: pointer;
          transition: transform 0.18s, box-shadow 0.18s;
          letter-spacing: 0.3px;
        }

        .action-btn:hover {
          transform: scale(1.03);
          box-shadow: 0 8px 24px rgba(0,0,0,0.18);
        }
      `}</style>

      {/* Page title */}
      <h1
        style={{
          fontSize: "clamp(28px, 6vw, 46px)",
          fontWeight: 800,
          color: "#78350f",
          textAlign: "center",
          margin: "0 0 8px",
          animation: "fadeUp 0.4s ease both",
        }}
      >
        Soil Analysis Result
      </h1>

      {district && (
        <div
          style={{
            fontSize: 17,
            color: "#92400e",
            fontWeight: 600,
            marginBottom: 28,
            animation: "fadeUp 0.4s ease 0.05s both",
          }}
        >
          District: {district}
        </div>
      )}

      {/* Soil image */}
      <div
        className="result-section"
        style={{
          animationDelay: "0.1s",
          marginBottom: 28,
          borderRadius: 24,
          overflow: "hidden",
          boxShadow: "0 8px 32px rgba(120,53,15,0.2)",
          border: "2px solid #fcd34d",
          width: "100%",
          maxWidth: 460,
        }}
      >
        <img
          src={image}
          alt="Soil"
          style={{
            width: "100%",
            height: 300,
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>

      {/* Prediction */}
      <div
        className="result-section"
        style={{
          animationDelay: "0.15s",
          textAlign: "center",
          marginBottom: 12,
        }}
      >
        <div
          style={{
            fontSize: 15,
            color: "#92400e",
            fontWeight: 700,
            marginBottom: 4,
            letterSpacing: 1,
          }}
        >
          PREDICTED SOIL TYPE
        </div>
        <h2
          style={{
            fontSize: "clamp(24px, 5vw, 36px)",
            fontWeight: 800,
            color: "#78350f",
            margin: 0,
          }}
        >
          {info?.name || prediction}
        </h2>
      </div>

      {/* Paddy suitability */}
      {info?.paddySuitability && (
        <div
          className="result-section"
          style={{
            animationDelay: "0.2s",
            background: suitabilityBg,
            border: `2px solid ${suitabilityColor}`,
            borderRadius: 16,
            padding: "12px 28px",
            fontSize: 18,
            fontWeight: 700,
            color: suitabilityColor,
            marginBottom: 32,
            textAlign: "center",
            maxWidth: 600,
            width: "100%",
          }}
        >
          {info.paddySuitability}
        </div>
      )}

      {/* Info section */}
      {info ? (
        <div
          className="result-section"
          style={{
            animationDelay: "0.25s",
            width: "100%",
            maxWidth: 760,
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          {/* Key Issues */}
          <div
            style={{
              background: "#fff",
              border: "1.5px solid #fcd34d",
              borderRadius: 24,
              padding: "28px 28px",
              boxShadow: "0 2px 12px rgba(120,53,15,0.08)",
            }}
          >
            <h3
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: "#78350f",
                margin: "0 0 16px",
              }}
            >
              Key Issues
            </h3>
            <ul
              style={{
                margin: 0,
                padding: "0 0 0 20px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {info.issues.map((issue, idx) => (
                <li
                  key={idx}
                  style={{ fontSize: 18, color: "#44200a", lineHeight: 1.65 }}
                >
                  {issue}
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: "#78350f",
                margin: "0 0 16px",
              }}
            >
              Solutions & Recommendations
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {Object.values(info.solutions).map((sol, idx) => (
                <div key={idx} className="sol-card">
                  <h4
                    style={{
                      fontSize: 20,
                      fontWeight: 800,
                      color: "#78350f",
                      margin: "0 0 10px",
                    }}
                  >
                    {sol.problem}
                  </h4>
                  <p
                    style={{
                      fontSize: 17,
                      color: "#44200a",
                      margin: "0 0 10px",
                      lineHeight: 1.65,
                    }}
                  >
                    {sol.solution}
                  </p>
                  <p
                    style={{
                      fontSize: 16,
                      color: "#92400e",
                      margin: "0 0 8px",
                      fontWeight: 700,
                    }}
                  >
                    Recommendations:{" "}
                    <span style={{ color: "#44200a", fontWeight: 600 }}>
                      {sol.recommendation.join(", ")}
                    </span>
                  </p>
                  <p
                    style={{
                      fontSize: 15,
                      color: "#a16207",
                      fontStyle: "italic",
                      margin: 0,
                    }}
                  >
                    {sol.action}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <p style={{ fontSize: 18, color: "#92400e", marginTop: 16 }}>
          No additional information available for this soil type.
        </p>
      )}

      {/* Action buttons */}
      <div
        className="result-section"
        style={{
          animationDelay: "0.3s",
          display: "flex",
          flexDirection: "row",
          gap: 16,
          flexWrap: "wrap",
          width: "100%",
          maxWidth: 760,
          marginTop: 36,
        }}
      >
        <button
          className="action-btn"
          style={{
            background: "#16a34a",
            color: "#fff",
            border: "3px solid #bbf7d0",
          }}
          onClick={() =>
            navigate("/report", {
              state: data, // send the full backend response
            })
          }
        >
          Generate Full Report
        </button>
        <button
          className="action-btn"
          style={{
            background: "#d97706",
            color: "#fff",
            border: "3px solid #fcd34d",
          }}
          onClick={() => navigate("/soilform")}
        >
          Analyze Another
        </button>
        <button
          className="action-btn"
          style={{
            background: "#fff",
            color: "#78350f",
            border: "2px solid #fcd34d",
          }}
          onClick={() => navigate("/dashboard")}
        >
          Return to Home
        </button>
      </div>
    </div>
  );
};

export default Result;
