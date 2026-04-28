import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import GaugeComponent from "react-gauge-component";

const IoTDashboard = () => {
  const [iotData, setIotData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5000/iot-data", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        setIotData(data);
        setLastUpdated(new Date().toLocaleTimeString());
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, [navigate]);

  // ---------------- STATUS ----------------
  const getStatus = (type, value) => {
    if (type === "temperature") {
      if (value > 35) return { text: "High", color: "#ef4444" };
      if (value < 20) return { text: "Low", color: "#3b82f6" };
      return { text: "Optimal", color: "#22c55e" };
    }

    if (type === "humidity") {
      if (value > 80) return { text: "High", color: "#eab308" };
      if (value < 40) return { text: "Dry", color: "#ef4444" };
      return { text: "Good", color: "#22c55e" };
    }

    if (type === "moisture") {
      if (value < 30) return { text: "Dry Soil", color: "#ef4444" };
      if (value < 60) return { text: "Moderate", color: "#22c55e" };
      return { text: "Wet Soil", color: "#3b82f6" };
    }
  };

  // ---------------- GAUGE CARD ----------------
  const GaugeCard = ({ title, value, type }) => {
    const config = {
      temperature: {
        min: 0,
        max: 50,
        unit: "°C",
        ranges: [
          { limit: 20, color: "#3b82f6" },
          { limit: 35, color: "#22c55e" },
          { limit: 50, color: "#ef4444" },
        ],
      },
      humidity: {
        min: 0,
        max: 100,
        unit: "%",
        ranges: [
          { limit: 30, color: "#ef4444" },
          { limit: 70, color: "#22c55e" },
          { limit: 100, color: "#eab308" },
        ],
      },
      moisture: {
        min: 0,
        max: 100,
        unit: "%",
        ranges: [
          { limit: 30, color: "#ef4444" },
          { limit: 60, color: "#22c55e" },
          { limit: 100, color: "#3b82f6" },
        ],
      },
    }[type];

    const status = getStatus(type, value);

    return (
      <div
        style={{
          background: "rgba(15,23,42,0.7)",
          borderRadius: 18,
          padding: 24,
          width: 280,
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
        }}
      >
        <h3
          style={{
            color: "#e5e7eb",
            marginBottom: 10,
            fontWeight: 600,
          }}
        >
          {title}
        </h3>

        <GaugeComponent
          type="semicircle"
          value={value}
          minValue={config.min}
          maxValue={config.max}
          arc={{ subArcs: config.ranges }}
          labels={{
            valueLabel: {
              formatTextValue: (val) => `${val}${config.unit}`,
              style: { fill: "#fff", fontSize: "22px", fontWeight: "bold" },
            },
          }}
        />

        <p
          style={{
            marginTop: 15,
            fontWeight: 700,
            color: status.color,
            fontSize: 15,
          }}
        >
          {status.text}
        </p>
      </div>
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background:
          "linear-gradient(135deg,#020617 0%,#0f172a 60%,#1e293b 100%)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* MAIN */}
      <div style={{ flex: 1, padding: "50px 20px", textAlign: "center" }}>
        <h1
          style={{
            color: "#38bdf8",
            fontSize: 36,
            fontWeight: 800,
          }}
        >
          Real-Time IoT Monitoring
        </h1>

        <p style={{ color: "#cbd5f5" }}>
          Live environmental sensor readings
        </p>

        {/* FIXED WARNING (USED NOW) */}
        <p style={{ color: "#94a3b8", marginBottom: 40 }}>
          Last updated: {lastUpdated} | Auto refresh: 10s
        </p>

        {loading ? (
          <p style={{ color: "#fff" }}>Loading...</p>
        ) : (
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 30,
                flexWrap: "wrap",
                marginBottom: 50,
              }}
            >
              <GaugeCard
                title="Temperature"
                value={iotData.temperature}
                type="temperature"
              />
              <GaugeCard
                title="Humidity"
                value={iotData.humidity}
                type="humidity"
              />
              <GaugeCard
                title="Soil Moisture"
                value={iotData.moisture}
                type="moisture"
              />
            </div>

            {(iotData.temperature > 35 || iotData.moisture < 30) && (
              <div
                style={{
                  background: "rgba(239,68,68,0.15)",
                  border: "1px solid rgba(239,68,68,0.4)",
                  padding: 14,
                  borderRadius: 10,
                  color: "#fecaca",
                  fontWeight: 600,
                  maxWidth: 600,
                  margin: "0 auto 60px",
                }}
              >
                Field conditions need attention
              </div>
            )}

            {/* SMART SUGGESTIONS */}
            <div
              style={{
                marginTop: 60,
                background: "rgba(15,23,42,0.7)",
                backdropFilter: "blur(10px)",
                padding: 30,
                borderRadius: 18,
                maxWidth: 650,
                marginInline: "auto",
                textAlign: "left",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <h3
                style={{
                  marginBottom: 20,
                  color: "#e5e7eb",
                  fontWeight: 700,
                }}
              >
                Smart Suggestions
              </h3>

              <p style={{ color: "#cbd5f5", marginBottom: 12 }}>
                <strong>Irrigation:</strong>{" "}
                {iotData.moisture < 30
                  ? "Increase watering"
                  : iotData.moisture < 60
                  ? "Moderate watering"
                  : "No irrigation needed"}
              </p>

              <p style={{ color: "#cbd5f5" }}>
                <strong>Risk:</strong>{" "}
                {iotData.temperature > 35
                  ? "High temperature stress"
                  : iotData.humidity > 80
                  ? "High humidity disease risk"
                  : "Normal conditions"}
              </p>
            </div>
          </>
        )}
      </div>

      {/* FOOTER */}
      <div style={{ padding: 20, textAlign: "center" }}>
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            padding: "14px 32px",
            borderRadius: 40,
            border: "none",
            background: "#38bdf8",
            color: "#000",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default IoTDashboard;