import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import soilInfo from "../soilinfo";

/* ─── inline styles ─── */
const S = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(160deg, #0a2e1a 0%, #071a0f 60%, #0d3824 100%)",
    fontFamily: "'Barlow', 'Segoe UI', sans-serif",
    color: "#e8f5ee",
    padding: "0 0 60px",
  },

  /* ── header bar ── */
  header: {
    background: "linear-gradient(135deg, #0f4d2a 0%, #0a2e1a 100%)",
    borderBottom: "3px solid #3ddc6b",
    padding: "24px 40px",
    display: "flex",
    alignItems: "center",
    gap: "16px",
    boxShadow: "0 4px 40px rgba(61,220,107,0.12)",
  },
  headerBadge: {
    width: 52,
    height: 52,
    borderRadius: 12,
    background: "#3ddc6b",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 26,
    boxShadow: "0 0 20px rgba(61,220,107,0.45)",
    flexShrink: 0,
  },
  headerLabel: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "3px",
    color: "#3ddc6b",
    textTransform: "uppercase",
    marginBottom: 3,
  },
  headerTitle: {
    fontFamily: "'Bebas Neue', 'Barlow', sans-serif",
    fontSize: 36,
    letterSpacing: 2,
    color: "#ffffff",
    lineHeight: 1,
  },
  headerTitleSpan: { color: "#3ddc6b" },

  /* ── content wrapper ── */
  content: {
    maxWidth: 860,
    margin: "0 auto",
    padding: "32px 24px",
  },

  /* ── stat pills row ── */
  pillRow: {
    display: "flex",
    gap: 10,
    marginBottom: 28,
    flexWrap: "wrap",
  },
  pill: {
    background: "rgba(61,220,107,0.08)",
    border: "1px solid rgba(61,220,107,0.22)",
    borderRadius: 20,
    padding: "6px 18px",
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  pillNum: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: 22,
    color: "#3ddc6b",
    lineHeight: 1,
  },
  pillLabel: {
    fontSize: 10,
    color: "#b0c8ba",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    lineHeight: 1.3,
  },

  /* ── section label ── */
  secLabel: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "4px",
    color: "#c8a84b",
    textTransform: "uppercase",
    marginBottom: 10,
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  secLabelLine: {
    flex: 1,
    height: 1,
    background: "linear-gradient(90deg, rgba(200,168,75,0.4), transparent)",
  },

  /* ── top two-col ── */
  topGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 16,
    marginBottom: 24,
  },

  /* ── card base ── */
  card: {
    background:
      "linear-gradient(145deg, rgba(15,77,42,0.5) 0%, rgba(10,46,26,0.75) 100%)",
    border: "1px solid rgba(61,220,107,0.18)",
    borderTop: "2px solid #3ddc6b",
    borderRadius: 12,
    padding: "20px 22px",
  },
  cardGold: {
    background:
      "linear-gradient(145deg, rgba(40,34,10,0.6) 0%, rgba(10,46,26,0.75) 100%)",
    border: "1px solid rgba(200,168,75,0.2)",
    borderTop: "2px solid #c8a84b",
    borderRadius: 12,
    padding: "20px 22px",
  },

  /* image card */
  imageCard: {
    borderRadius: 12,
    overflow: "hidden",
    border: "1px solid rgba(61,220,107,0.2)",
    position: "relative",
  },
  soilImage: {
    width: "100%",
    height: 220,
    objectFit: "cover",
    display: "block",
  },
  imageOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    background:
      "linear-gradient(0deg, rgba(10,46,26,0.95) 0%, transparent 100%)",
    padding: "16px 18px 14px",
  },
  imageBadge: {
    display: "inline-block",
    background: "rgba(61,220,107,0.15)",
    border: "1px solid rgba(61,220,107,0.3)",
    borderRadius: 6,
    padding: "3px 10px",
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "1px",
    color: "#3ddc6b",
    textTransform: "uppercase",
    marginBottom: 5,
  },
  imageTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: "#ffffff",
  },

  /* info card content */
  cardLabel: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "2px",
    color: "#3ddc6b",
    textTransform: "uppercase",
    marginBottom: 6,
  },
  cardLabelGold: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "2px",
    color: "#c8a84b",
    textTransform: "uppercase",
    marginBottom: 6,
  },
  cardValue: {
    fontSize: 28,
    fontFamily: "'Bebas Neue', sans-serif",
    color: "#ffffff",
    letterSpacing: 1,
    lineHeight: 1.1,
  },
  cardSub: {
    fontSize: 11,
    color: "#b0c8ba",
    marginTop: 4,
  },
  yieldNum: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: 52,
    color: "#3ddc6b",
    lineHeight: 1,
    letterSpacing: 2,
    textShadow: "0 0 30px rgba(61,220,107,0.3)",
  },
  yieldUnit: {
    fontSize: 14,
    color: "#b0c8ba",
    marginTop: 4,
  },

  /* suitability */
  suitGreen: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    background: "rgba(61,220,107,0.1)",
    border: "1px solid rgba(61,220,107,0.25)",
    borderRadius: 8,
    padding: "8px 14px",
    fontSize: 13,
    fontWeight: 600,
    color: "#3ddc6b",
    marginTop: 12,
  },
  suitYellow: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    background: "rgba(200,168,75,0.1)",
    border: "1px solid rgba(200,168,75,0.25)",
    borderRadius: 8,
    padding: "8px 14px",
    fontSize: 13,
    fontWeight: 600,
    color: "#c8a84b",
    marginTop: 12,
  },
  suitRed: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    background: "rgba(220,61,61,0.1)",
    border: "1px solid rgba(220,61,61,0.25)",
    borderRadius: 8,
    padding: "8px 14px",
    fontSize: 13,
    fontWeight: 600,
    color: "#ff6b6b",
    marginTop: 12,
  },

  /* issues list */
  issuesList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  issueItem: {
    fontSize: 13,
    color: "#c8ddd3",
    lineHeight: 1.5,
    padding: "6px 0 6px 18px",
    position: "relative",
    borderBottom: "1px solid rgba(61,220,107,0.07)",
  },

  /* solution cards */
  solCard: {
    background: "rgba(0,0,0,0.25)",
    border: "1px solid rgba(61,220,107,0.15)",
    borderLeft: "3px solid #3ddc6b",
    borderRadius: "0 8px 8px 0",
    padding: "16px 18px",
    marginBottom: 12,
  },
  solProblem: {
    fontSize: 14,
    fontWeight: 700,
    color: "#ffffff",
    marginBottom: 6,
  },
  solText: {
    fontSize: 12,
    color: "#b0c8ba",
    lineHeight: 1.5,
    marginBottom: 8,
  },
  solRec: {
    fontSize: 11,
    color: "#3ddc6b",
    fontWeight: 600,
    letterSpacing: "0.3px",
  },
  solAction: {
    fontSize: 11,
    color: "#7a9e88",
    fontStyle: "italic",
    marginTop: 4,
  },

  /* buttons */
  btnRow: {
    display: "flex",
    gap: 14,
    marginTop: 32,
  },
  btnPrimary: {
    flex: 1,
    padding: "16px 24px",
    background: "#3ddc6b",
    color: "#0a2e1a",
    fontWeight: 800,
    fontSize: 14,
    letterSpacing: "1px",
    textTransform: "uppercase",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    boxShadow: "0 0 24px rgba(61,220,107,0.3)",
    transition: "transform 0.15s, box-shadow 0.15s",
  },
  btnSecondary: {
    flex: 1,
    padding: "16px 24px",
    background: "rgba(255,255,255,0.05)",
    color: "#b0c8ba",
    fontWeight: 600,
    fontSize: 14,
    letterSpacing: "1px",
    textTransform: "uppercase",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 10,
    cursor: "pointer",
    transition: "transform 0.15s, background 0.15s",
  },
};

/* ─── small helpers ─── */
const SectionLabel = ({ children }) => (
  <div style={S.secLabel}>
    {children}
    <div style={S.secLabelLine} />
  </div>
);

const SuitabilityBadge = ({ text }) => {
  if (!text) return null;
  const style = text.startsWith("✅")
    ? S.suitGreen
    : text.startsWith("⚠️")
    ? S.suitYellow
    : S.suitRed;
  return <div style={style}>{text}</div>;
};

/* ─── main component ─── */
const YieldResult = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [yieldPrediction, setYieldPrediction] = useState(null);
  const [primaryHover, setPrimaryHover] = useState(false);
  const [secondaryHover, setSecondaryHover] = useState(false);

  const district = state?.district;
  const image = state?.image;
  const prediction = state?.prediction;

  const soilMap = {
    "alluvial soil": "alluvial",
    "black soil": "black",
    "red soil": "red",
    "clay soil": "clay",
  };
  const soilKey = soilMap[prediction?.toLowerCase()];
  const info = soilInfo[soilKey];

  useEffect(() => {
    if (!state) navigate("/");
  }, [state, navigate]);

  useEffect(() => {
    if (!district) return;
    const fetchYield = async () => {
      try {
        const res = await fetch("http://127.0.0.1:5000/predict_yield", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ District_Name: district, Area: 20 }),
        });
        const data = await res.json();
        setYieldPrediction(data.predicted_yield);
      } catch (err) {
        console.error(err);
      }
    };
    fetchYield();
  }, [district]);

  if (!state) return null;

  return (
    <div style={S.page}>
      {/* ── HEADER ── */}
      <div style={S.header}>
        <div style={S.headerBadge}>🌱</div>
        <div>
          <div style={S.headerLabel}>AgriSense AI · Soil Analysis</div>
          <div style={S.headerTitle}>
            SOIL <span style={S.headerTitleSpan}>RESULT</span>
          </div>
        </div>
      </div>

      <div style={S.content}>
        {/* ── STAT PILLS ── */}
        <div style={S.pillRow}>
          <div style={S.pill}>
            <div style={S.pillNum}>CNN</div>
            <div style={S.pillLabel}>
              AI
              <br />
              Vision
            </div>
          </div>
          {district && (
            <div style={S.pill}>
              <div style={{ ...S.pillNum, fontSize: 14, letterSpacing: 0 }}>
                {district}
              </div>
              <div style={S.pillLabel}>District</div>
            </div>
          )}
          {yieldPrediction && (
            <div style={S.pill}>
              <div style={S.pillNum}>{yieldPrediction}</div>
              <div style={S.pillLabel}>
                tons
                <br />
                yield
              </div>
            </div>
          )}
          <div style={S.pill}>
            <div style={S.pillNum}>ML</div>
            <div style={S.pillLabel}>
              Powered
              <br />
              Prediction
            </div>
          </div>
        </div>

        {/* ── TOP 2-COL ── */}
        <div style={S.topGrid}>
          {/* soil image */}
          <div style={S.imageCard}>
            <img src={image} alt="Soil sample" style={S.soilImage} />
            <div style={S.imageOverlay}>
              <div style={S.imageBadge}>Analysed Sample</div>
              <div style={S.imageTitle}>{info?.name || prediction}</div>
            </div>
          </div>

          {/* district + soil type + suitability */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={S.card}>
              <div style={S.cardLabel}>📍 District</div>
              <div style={S.cardValue}>{district}</div>
              <div style={S.cardSub}>Analysis region</div>
            </div>

            <div style={S.card}>
              <div style={S.cardLabel}>🧬 Soil Type</div>
              <div style={S.cardValue}>{info?.name || prediction}</div>
              {info?.paddySuitability && (
                <SuitabilityBadge text={info.paddySuitability} />
              )}
            </div>
          </div>
        </div>

        {/* ── YIELD CARD ── */}
        {yieldPrediction && (
          <>
            <SectionLabel>Estimated Crop Yield</SectionLabel>
            <div
              style={{
                ...S.cardGold,
                display: "flex",
                alignItems: "center",
                gap: 32,
                marginBottom: 24,
              }}
            >
              <div style={{ fontSize: 40, lineHeight: 1 }}>🌾</div>
              <div>
                <div style={S.cardLabelGold}>Predicted Output · 20 Acres</div>
                <div style={S.yieldNum}>{yieldPrediction}</div>
                <div style={S.yieldUnit}>metric tons estimated production</div>
              </div>
            </div>
          </>
        )}

        {/* ── ISSUES ── */}
        {info ? (
          <>
            <SectionLabel>Key Soil Issues</SectionLabel>
            <div style={{ ...S.card, marginBottom: 24 }}>
              <ul style={S.issuesList}>
                {info.issues.map((issue, idx) => (
                  <li
                    key={idx}
                    style={{
                      ...S.issueItem,
                      borderBottom:
                        idx === info.issues.length - 1
                          ? "none"
                          : S.issueItem.borderBottom,
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: 0,
                        color: "#3ddc6b",
                        fontWeight: 900,
                        fontSize: 12,
                      }}
                    >
                      ▸
                    </span>
                    {issue}
                  </li>
                ))}
              </ul>
            </div>

            {/* ── SOLUTIONS ── */}
            <SectionLabel>Solutions &amp; Recommendations</SectionLabel>
            <div style={{ marginBottom: 8 }}>
              {Object.values(info.solutions).map((sol, idx) => (
                <div key={idx} style={S.solCard}>
                  <div style={S.solProblem}>{sol.problem}</div>
                  <div style={S.solText}>{sol.solution}</div>
                  <div style={S.solRec}>
                    Recommended: {sol.recommendation.join(" · ")}
                  </div>
                  {sol.action && <div style={S.solAction}>{sol.action}</div>}
                </div>
              ))}
            </div>
          </>
        ) : (
          <p style={{ color: "#7a9e88", fontSize: 13, marginTop: 8 }}>
            No additional information available for this soil type.
          </p>
        )}

        {/* ── BUTTONS ── */}
        <div style={S.btnRow}>
          <button
            style={{
              ...S.btnPrimary,
              transform: primaryHover ? "scale(1.03)" : "scale(1)",
              boxShadow: primaryHover
                ? "0 0 36px rgba(61,220,107,0.5)"
                : S.btnPrimary.boxShadow,
            }}
            onClick={() => navigate("/soilform")}
            onMouseEnter={() => setPrimaryHover(true)}
            onMouseLeave={() => setPrimaryHover(false)}
          >
            🔬 Analyse Another Sample
          </button>
          <button
            style={{
              ...S.btnSecondary,
              transform: secondaryHover ? "scale(1.03)" : "scale(1)",
              background: secondaryHover
                ? "rgba(255,255,255,0.09)"
                : S.btnSecondary.background,
            }}
            onClick={() => navigate("/dashboard")}
            onMouseEnter={() => setSecondaryHover(true)}
            onMouseLeave={() => setSecondaryHover(false)}
          >
            🏠 Return to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default YieldResult;
