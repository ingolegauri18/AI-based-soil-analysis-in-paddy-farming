import React, { useState } from "react";

const DISTRICT_META = {
  Pune: { avg: 2.8, lastSeason: 2.5 },
  Kolhapur: { avg: 3.4, lastSeason: 3.0 },
  Satara: { avg: 3.1, lastSeason: 2.8 },
  Sangli: { avg: 2.5, lastSeason: 2.2 },
  Solapur: { avg: 2.2, lastSeason: 1.9 },
};

/* ──────────────────────────────────────────
   GAUGE
────────────────────────────────────────── */
function YieldGauge({ value, max = 6 }) {
  const pct = Math.min(Math.max(value / max, 0), 1);
  const START = -220;
  const SWEEP = 260;

  const polar = (deg, r) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: 160 + r * Math.cos(rad), y: 165 + r * Math.sin(rad) };
  };

  const arc = (a1, a2, r) => {
    const s = polar(a1, r),
      e = polar(a2, r);
    const large = a2 - a1 > 180 ? 1 : 0;
    return `M${s.x},${s.y} A${r},${r} 0 ${large} 1 ${e.x},${e.y}`;
  };

  const s0 = START;
  const s1 = START + SWEEP * 0.33;
  const s2 = START + SWEEP * 0.66;
  const s3 = START + SWEEP;
  const needleDeg = START + SWEEP * pct;
  const np = polar(needleDeg, 90);

  const zone =
    pct < 0.33
      ? { label: "Low Yield", color: "#c0392b", bg: "#fdecea" }
      : pct < 0.66
      ? { label: "Average Yield", color: "#d35400", bg: "#fef3e2" }
      : { label: "High Yield", color: "#1e8449", bg: "#eafaf1" };

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const deg = START + SWEEP * t;
    const outer = polar(deg, 115);
    const inner = polar(deg, 102);
    const lbl = polar(deg, 130);
    return { outer, inner, lbl, val: (t * max).toFixed(1) };
  });

  return (
    <div
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <svg viewBox="0 0 320 230" style={{ width: "100%", maxWidth: 420 }}>
        {/* shadow ring */}
        <path
          d={arc(s0, s3, 108)}
          fill="none"
          stroke="rgba(0,0,0,0.06)"
          strokeWidth={32}
          strokeLinecap="round"
        />
        {/* track */}
        <path
          d={arc(s0, s3, 108)}
          fill="none"
          stroke="#f0d9cc"
          strokeWidth={28}
          strokeLinecap="round"
        />
        {/* zones */}
        <path
          d={arc(s0, s1, 108)}
          fill="none"
          stroke="#e74c3c"
          strokeWidth={28}
          strokeLinecap="round"
        />
        <path
          d={arc(s1, s2, 108)}
          fill="none"
          stroke="#e67e22"
          strokeWidth={28}
          strokeLinecap="round"
        />
        <path
          d={arc(s2, s3, 108)}
          fill="none"
          stroke="#27ae60"
          strokeWidth={28}
          strokeLinecap="round"
        />

        {/* zone labels on arc */}
        <text
          x="54"
          y="175"
          textAnchor="middle"
          fill="#c0392b"
          fontSize="16"
          fontWeight="900"
          fontFamily="Barlow,sans-serif"
        >
          LOW
        </text>
        <text
          x="160"
          y="44"
          textAnchor="middle"
          fill="#d35400"
          fontSize="16"
          fontWeight="900"
          fontFamily="Barlow,sans-serif"
        >
          AVERAGE
        </text>
        <text
          x="266"
          y="175"
          textAnchor="middle"
          fill="#1e8449"
          fontSize="16"
          fontWeight="900"
          fontFamily="Barlow,sans-serif"
        >
          HIGH
        </text>

        {/* tick marks */}
        {ticks.map((t, i) => (
          <g key={i}>
            <line
              x1={t.inner.x}
              y1={t.inner.y}
              x2={t.outer.x}
              y2={t.outer.y}
              stroke="#999"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <text
              x={t.lbl.x}
              y={t.lbl.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#6b4c3b"
              fontSize="13"
              fontWeight="700"
              fontFamily="Barlow,sans-serif"
            >
              {t.val}
            </text>
          </g>
        ))}

        {/* needle shadow */}
        <line
          x1="162"
          y1="167"
          x2={np.x + 2}
          y2={np.y + 2}
          stroke="rgba(0,0,0,0.15)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* needle */}
        <line
          x1="160"
          y1="165"
          x2={np.x}
          y2={np.y}
          stroke="#2c1a0e"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="160" cy="165" r="12" fill="#2c1a0e" />
        <circle cx="160" cy="165" r="6" fill="#fff8f4" />

        {/* value display */}
        <rect
          x="100"
          y="182"
          width="120"
          height="38"
          rx="10"
          fill={zone.bg}
          stroke={zone.color}
          strokeWidth="2"
        />
        <text
          x="160"
          y="197"
          textAnchor="middle"
          fill={zone.color}
          fontSize="11"
          fontWeight="800"
          fontFamily="Barlow,sans-serif"
          letterSpacing="2"
        >
          {zone.label.toUpperCase()}
        </text>
        <text
          x="160"
          y="213"
          textAnchor="middle"
          fill="#1a1a1a"
          fontSize="15"
          fontWeight="900"
          fontFamily="'Bebas Neue',Barlow,sans-serif"
        >
          {value} TONS
        </text>
      </svg>

      {/* legend */}
      <div
        style={{
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
          justifyContent: "center",
          marginTop: 4,
        }}
      >
        {[
          { color: "#e74c3c", bg: "#fdecea", label: "Low  (0 – 2 tons)" },
          { color: "#e67e22", bg: "#fef3e2", label: "Average  (2 – 4 tons)" },
          { color: "#27ae60", bg: "#eafaf1", label: "High  (4 – 6 tons)" },
        ].map((z, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              background: z.bg,
              border: `2px solid ${z.color}`,
              borderRadius: 30,
              padding: "9px 20px",
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: z.color,
                flexShrink: 0,
              }}
            />
            <span style={{ fontSize: 15, fontWeight: 700, color: "#2c1a0e" }}>
              {z.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────
   MAIN
────────────────────────────────────────── */
export default function YieldPrediction() {
  const [area, setArea] = useState("");
  const [district, setDistrict] = useState("");
  const [yieldValue, setYieldValue] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    if (!area || !district) {
      alert("Please fill all fields");
      return;
    }
    try {
      setLoading(true);
      const res = await fetch("http://127.0.0.1:5000/predict_yield", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          District_Name: district,
          Area: parseFloat(area),
        }),
      });
      const data = await res.json();
      if (data.predicted_yield) setYieldValue(data.predicted_yield);
      else alert("Prediction failed");
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(145deg, #fde8d8 0%, #fddfc8 40%, #fce8d5 100%)",
        fontFamily: "'Barlow','Segoe UI',sans-serif",
        padding: "48px 20px 80px",
      }}
    >
      <div style={{ maxWidth: 840, margin: "0 auto" }}>
        {/* ── PAGE HEADER ── */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div
            style={{
              fontFamily: "'Bebas Neue','Barlow',sans-serif",
              fontSize: 62,
              letterSpacing: 4,
              color: "#2c1a0e",
              lineHeight: 1,
            }}
          >
            RICE YIELD <span style={{ color: "#c0392b" }}>PREDICTION</span>
          </div>

          <p
            style={{
              color: "#6b3a22",
              fontSize: 20,
              marginTop: 14,
              fontWeight: 600,
              lineHeight: 1.6,
            }}
          >
            Enter your field details below to instantly see
            <br />
            how much rice your land can produce
          </p>
        </div>

        {/* ── INPUT CARD ── */}
        <div
          style={{
            background: "#fffaf7",
            border: "2px solid #f0b89a",
            borderTop: "6px solid #e07b39",
            borderRadius: 24,
            padding: "40px 36px",
            marginBottom: 32,
            boxShadow: "0 8px 40px rgba(200,100,50,0.12)",
          }}
        >
          <div
            style={{
              fontSize: 15,
              fontWeight: 900,
              letterSpacing: "4px",
              color: "#b84a10",
              textTransform: "uppercase",
              marginBottom: 30,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            Your Field Details
            <div
              style={{
                flex: 1,
                height: 2,
                background: "linear-gradient(90deg,#e07b39,transparent)",
              }}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 28,
              marginBottom: 30,
            }}
          >
            {/* Area */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: 17,
                  fontWeight: 900,
                  color: "#6b3a22",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                  marginBottom: 12,
                }}
              >
                Field Area
              </label>
              <input
                type="number"
                placeholder="Enter acres (e.g. 20)"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                style={{
                  width: "100%",
                  padding: "20px 22px",
                  background: "#fff5ef",
                  border: "2px solid #f0b89a",
                  borderRadius: 14,
                  color: "#2c1a0e",
                  fontSize: 24,
                  fontWeight: 800,
                  outline: "none",
                  boxSizing: "border-box",
                  transition: "border-color .2s, box-shadow .2s",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#e07b39";
                  e.target.style.boxShadow = "0 0 0 4px rgba(224,123,57,0.15)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#f0b89a";
                  e.target.style.boxShadow = "none";
                }}
              />
              <div
                style={{
                  fontSize: 15,
                  color: "#9c6040",
                  marginTop: 9,
                  fontWeight: 600,
                }}
              >
                How many acres is your rice field?
              </div>
            </div>

            {/* District */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: 17,
                  fontWeight: 900,
                  color: "#6b3a22",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                  marginBottom: 12,
                }}
              >
                Your District
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                style={{
                  width: "100%",
                  padding: "20px 22px",
                  background: "#fff5ef",
                  border: "2px solid #f0b89a",
                  borderRadius: 14,
                  color: district ? "#2c1a0e" : "#bb9080",
                  fontSize: 20,
                  fontWeight: 800,
                  outline: "none",
                  boxSizing: "border-box",
                  cursor: "pointer",
                  appearance: "none",
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='10'%3E%3Cpath d='M1 1l7 7 7-7' stroke='%23e07b39' stroke-width='2.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 22px center",
                  transition: "border-color .2s, box-shadow .2s",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#e07b39";
                  e.target.style.boxShadow = "0 0 0 4px rgba(224,123,57,0.15)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#f0b89a";
                  e.target.style.boxShadow = "none";
                }}
              >
                <option value="">-- Choose your district --</option>
                {Object.keys(DISTRICT_META).map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <div
                style={{
                  fontSize: 15,
                  color: "#9c6040",
                  marginTop: 9,
                  fontWeight: 600,
                }}
              >
                Which district is your farm in?
              </div>
            </div>
          </div>

          {/* Button */}
          <button
            onClick={handlePredict}
            disabled={loading}
            style={{
              width: "100%",
              padding: "22px",
              background: loading ? "#e8a882" : "#c0392b",
              color: "#ffffff",
              fontWeight: 900,
              fontSize: 20,
              letterSpacing: "3px",
              textTransform: "uppercase",
              border: "none",
              borderRadius: 14,
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: loading ? "none" : "0 6px 24px rgba(192,57,43,0.35)",
              transition: "all .2s",
            }}
            onMouseEnter={(e) => {
              if (!loading) e.target.style.background = "#a93226";
            }}
            onMouseLeave={(e) => {
              if (!loading) e.target.style.background = "#c0392b";
            }}
          >
            {loading ? "Calculating Your Yield..." : "Calculate My Yield"}
          </button>
        </div>

        {/* ── GAUGE RESULT ── */}
        {yieldValue && (
          <div
            style={{
              background: "#fffaf7",
              border: "2px solid #f0b89a",
              borderTop: "6px solid #27ae60",
              borderRadius: 24,
              padding: "40px 36px",
              boxShadow: "0 8px 40px rgba(200,100,50,0.10)",
            }}
          >
            <div
              style={{
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: "4px",
                color: "#1e8449",
                textTransform: "uppercase",
                marginBottom: 22,
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              Your Yield Result
              <div
                style={{
                  flex: 1,
                  height: 2,
                  background: "linear-gradient(90deg,#27ae60,transparent)",
                }}
              />
            </div>

            <p
              style={{
                fontSize: 18,
                color: "#4a2c1a",
                fontWeight: 600,
                lineHeight: 1.8,
                marginBottom: 30,
              }}
            >
              The meter below shows how good your yield is.{" "}
              <strong style={{ color: "#c0392b" }}>Red = Low yield.</strong>{" "}
              <strong style={{ color: "#d35400" }}>
                Orange = Average yield.
              </strong>{" "}
              <strong style={{ color: "#1e8449" }}>Green = High yield.</strong>{" "}
              A higher yield means more rice harvested from your field.
            </p>

            <YieldGauge value={yieldValue} max={6} />

            {/* Summary box */}
            <div
              style={{
                marginTop: 32,
                background: "#fff0e6",
                border: "2px solid #f0b89a",
                borderRadius: 16,
                padding: "22px 28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 16,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 15,
                    color: "#9c6040",
                    fontWeight: 700,
                    marginBottom: 4,
                  }}
                >
                  Field Size
                </div>
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 900,
                    color: "#2c1a0e",
                    fontFamily: "'Bebas Neue',sans-serif",
                    letterSpacing: 1,
                  }}
                >
                  {area} ACRES
                </div>
              </div>
              <div style={{ width: 2, height: 50, background: "#f0b89a" }} />
              <div>
                <div
                  style={{
                    fontSize: 15,
                    color: "#9c6040",
                    fontWeight: 700,
                    marginBottom: 4,
                  }}
                >
                  District
                </div>
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 900,
                    color: "#2c1a0e",
                    fontFamily: "'Bebas Neue',sans-serif",
                    letterSpacing: 1,
                  }}
                >
                  {district.toUpperCase()}
                </div>
              </div>
              <div style={{ width: 2, height: 50, background: "#f0b89a" }} />
              <div>
                <div
                  style={{
                    fontSize: 15,
                    color: "#9c6040",
                    fontWeight: 700,
                    marginBottom: 4,
                  }}
                >
                  Predicted Yield
                </div>
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 900,
                    color: "#c0392b",
                    fontFamily: "'Bebas Neue',sans-serif",
                    letterSpacing: 1,
                  }}
                >
                  {yieldValue} TONS
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
