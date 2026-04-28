import React, { useState, useEffect } from "react";

function CropRotation() {
  const [previousCrop, setPreviousCrop] = useState("");
  const [district, setDistrict] = useState("");
  const [districts, setDistricts] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      setError("Please login first");
      return;
    }
    fetch("http://127.0.0.1:5000/districts", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (data.districts) setDistricts(data.districts);
        else setError("Invalid district data");
      })
      .catch(() => setError("Failed to load districts"));
  }, [token]);

  const handleSubmit = async () => {
    setError("");
    setResult(null);
    if (!previousCrop || !district) {
      setError("Please fill all fields");
      return;
    }
    if (!token) {
      setError("Please login first");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:5000/crop-rotation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ previous_crop: previousCrop, district }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Something went wrong");
        return;
      }
      setResult(data);
    } catch {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  /* ── shared style helpers ── */
  const inputStyle = (hasValue) => ({
    width: "100%",
    padding: "20px 22px",
    background: "#f5f0ff",
    border: "2px solid #c4b0f0",
    borderRadius: 14,
    color: hasValue ? "#1e0a4a" : "#9b8abf",
    fontSize: 22,
    fontWeight: 800,
    outline: "none",
    boxSizing: "border-box",
    cursor: "pointer",
    appearance: "none",
    fontFamily: "'Barlow','Segoe UI',sans-serif",
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='10'%3E%3Cpath d='M1 1l7 7 7-7' stroke='%237c3aed' stroke-width='2.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 22px center",
    transition: "border-color .2s, box-shadow .2s",
  });

  const labelStyle = {
    display: "block",
    fontSize: 17,
    fontWeight: 900,
    color: "#3b1a7a",
    textTransform: "uppercase",
    letterSpacing: "1.5px",
    marginBottom: 12,
    fontFamily: "'Barlow','Segoe UI',sans-serif",
  };

  const secDivider = (color) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        fontSize: 15,
        fontWeight: 900,
        letterSpacing: "4px",
        color,
        textTransform: "uppercase",
        marginBottom: 26,
        fontFamily: "'Barlow','Segoe UI',sans-serif",
      }}
    >
      Your Crop Details
      <div
        style={{
          flex: 1,
          height: 2,
          background: `linear-gradient(90deg,${color},transparent)`,
        }}
      />
    </div>
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(145deg, #ede8ff 0%, #e4dcff 40%, #ede8ff 100%)",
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
              color: "#1e0a4a",
              lineHeight: 1,
            }}
          >
            CROP <span style={{ color: "#7c3aed" }}>ROTATION</span>
          </div>

          <p
            style={{
              color: "#4a3080",
              fontSize: 20,
              marginTop: 14,
              fontWeight: 600,
              lineHeight: 1.6,
            }}
          >
            Get the best next crop based on your soil nutrients
            <br />
            and district region
          </p>
        </div>

        {/* ── INPUT CARD ── */}
        <div
          style={{
            background: "#fdfcff",
            border: "2px solid #c4b0f0",
            borderTop: "6px solid #7c3aed",
            borderRadius: 24,
            padding: "40px 36px",
            marginBottom: 28,
            boxShadow: "0 8px 40px rgba(124,58,237,0.10)",
          }}
        >
          {secDivider("#7c3aed")}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 28,
              marginBottom: 30,
            }}
          >
            {/* Previous Crop */}
            <div>
              <label style={labelStyle}>Previous Crop</label>
              <div style={{ position: "relative" }}>
                <select
                  value={previousCrop}
                  onChange={(e) => setPreviousCrop(e.target.value)}
                  style={inputStyle(!!previousCrop)}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#7c3aed";
                    e.target.style.boxShadow =
                      "0 0 0 4px rgba(124,58,237,0.15)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#c4b0f0";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  <option value="">-- Select previous crop --</option>
                  <option value="rice">Rice</option>
                  <option value="wheat">Wheat</option>
                  <option value="maize">Maize</option>
                  <option value="legume">Legume</option>
                </select>
              </div>
              <div
                style={{
                  fontSize: 15,
                  color: "#7a6aaa",
                  marginTop: 9,
                  fontWeight: 600,
                }}
              >
                What crop did you grow last season?
              </div>
            </div>

            {/* District */}
            <div>
              <label style={labelStyle}>Your District</label>
              <div style={{ position: "relative" }}>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  style={inputStyle(!!district)}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#7c3aed";
                    e.target.style.boxShadow =
                      "0 0 0 4px rgba(124,58,237,0.15)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#c4b0f0";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  <option value="">-- Choose your district --</option>
                  {districts.map((d, i) => (
                    <option key={i} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div
                style={{
                  fontSize: 15,
                  color: "#7a6aaa",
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
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: "100%",
              padding: "22px",
              background: loading ? "#b8a0e8" : "#7c3aed",
              color: "#ffffff",
              fontWeight: 900,
              fontSize: 20,
              letterSpacing: "3px",
              textTransform: "uppercase",
              border: "none",
              borderRadius: 14,
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: loading ? "none" : "0 6px 24px rgba(124,58,237,0.35)",
              fontFamily: "'Barlow','Segoe UI',sans-serif",
              transition: "all .2s",
            }}
            onMouseEnter={(e) => {
              if (!loading) e.target.style.background = "#6d28d9";
            }}
            onMouseLeave={(e) => {
              if (!loading) e.target.style.background = "#7c3aed";
            }}
          >
            {loading ? "Recommending..." : "Recommend My Crop"}
          </button>
        </div>

        {/* ── ERROR ── */}
        {error && (
          <div
            style={{
              background: "#fef2f2",
              border: "2px solid #fca5a5",
              borderRadius: 14,
              padding: "18px 24px",
              fontSize: 17,
              fontWeight: 700,
              color: "#b91c1c",
              textAlign: "center",
              marginBottom: 20,
            }}
          >
            {error}
          </div>
        )}

        {/* ── RESULT CARD ── */}
        {result && (
          <div
            style={{
              background: "#fdfcff",
              border: "2px solid #c4b0f0",
              borderTop: "6px solid #7c3aed",
              borderRadius: 24,
              padding: "40px 36px",
              boxShadow: "0 8px 40px rgba(124,58,237,0.10)",
            }}
          >
            <div
              style={{
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: "4px",
                color: "#7c3aed",
                textTransform: "uppercase",
                marginBottom: 28,
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              Recommendation Result
              <div
                style={{
                  flex: 1,
                  height: 2,
                  background: "linear-gradient(90deg,#7c3aed,transparent)",
                }}
              />
            </div>

            {/* Recommended crop — big hero */}
            <div
              style={{
                background: "linear-gradient(135deg, #7c3aed, #5b21b6)",
                borderRadius: 20,
                padding: "32px 28px",
                textAlign: "center",
                marginBottom: 28,
                boxShadow: "0 8px 30px rgba(124,58,237,0.30)",
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 900,
                  letterSpacing: "4px",
                  color: "rgba(255,255,255,0.70)",
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}
              >
                Recommended Crop For Next Season
              </div>
              <div
                style={{
                  fontFamily: "'Bebas Neue','Barlow',sans-serif",
                  fontSize: 56,
                  fontWeight: 900,
                  color: "#ffffff",
                  letterSpacing: 4,
                  lineHeight: 1,
                }}
              >
                {result.recommended_crop}
              </div>
            </div>

            {/* Soil stats grid */}
            <div
              style={{
                fontSize: 15,
                fontWeight: 900,
                letterSpacing: "3px",
                color: "#5b21b6",
                textTransform: "uppercase",
                marginBottom: 18,
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              Soil Nutrient Levels
              <div
                style={{
                  flex: 1,
                  height: 2,
                  background: "linear-gradient(90deg,#7c3aed,transparent)",
                }}
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                marginBottom: 0,
              }}
            >
              {[
                {
                  label: "Nitrogen (N)",
                  val: result.adjusted_n,
                  unit: "mg/kg",
                  color: "#16a34a",
                  bg: "#f0fdf4",
                  border: "#86efac",
                },
                {
                  label: "Phosphorus (P)",
                  val: result.adjusted_p,
                  unit: "mg/kg",
                  color: "#d97706",
                  bg: "#fffbeb",
                  border: "#fcd34d",
                },
                {
                  label: "Potassium (K)",
                  val: result.adjusted_k,
                  unit: "mg/kg",
                  color: "#7c3aed",
                  bg: "#f5f3ff",
                  border: "#c4b5fd",
                },
                {
                  label: "Rainfall",
                  val: `${result.rainfall}`,
                  unit: "mm",
                  color: "#0369a1",
                  bg: "#f0f9ff",
                  border: "#7dd3fc",
                },
              ].map((s) => (
                <div
                  key={s.label}
                  style={{
                    background: s.bg,
                    border: `2px solid ${s.border}`,
                    borderRadius: 16,
                    padding: "22px 20px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 6,
                    boxShadow: `0 2px 12px ${s.border}55`,
                  }}
                >
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 800,
                      color: s.color,
                      textTransform: "uppercase",
                      letterSpacing: "2px",
                    }}
                  >
                    {s.label}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Bebas Neue','Barlow',sans-serif",
                      fontSize: 42,
                      fontWeight: 900,
                      color: s.color,
                      lineHeight: 1,
                      letterSpacing: 1,
                    }}
                  >
                    {s.val}
                  </span>
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: s.color,
                      opacity: 0.7,
                    }}
                  >
                    {s.unit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CropRotation;
