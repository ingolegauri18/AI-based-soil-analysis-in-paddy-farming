import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SoilForm = () => {
  const navigate = useNavigate();
  const [district, setDistrict] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!district) {
      alert("Please select a district.");
      return;
    }
    if (!image) {
      alert("Please upload an image.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must be logged in to analyze soil.");
      navigate("/login");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("image", image);
    formData.append("district", district);

    try {
      const res = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await res.json();
      if (res.ok) {
        navigate("/result", {
          state: {
            image: URL.createObjectURL(image),
            prediction: data.soil_type,
            district: data.district,
            temperature: data.temperature,
            rainfall: data.rainfall,
            nutrients: data.nutrients,
            nutrient_levels: data.nutrient_levels,
            recommended_fertilizers: data.recommended_fertilizers,
          },
        });
      } else {
        alert(data.error || "Prediction failed.");
        if (res.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
        }
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to backend.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg,#451a03 0%,#92400e 50%,#451a03 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0 16px 60px",
        fontFamily: "'Baloo 2', cursive",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .soil-card { animation: fadeUp 0.5s ease 0.1s both; }

        .soil-label {
          display: block;
          font-size: 18px;
          font-weight: 700;
          color: #fde68a;
          margin-bottom: 8px;
        }

        .soil-select {
          width: 100%;
          padding: 18px 48px 18px 20px;
          font-size: 19px;
          font-family: 'Baloo 2', cursive;
          font-weight: 600;
          border-radius: 16px;
          border: 2.5px solid #fcd34d;
          background: rgba(255,255,255,0.97);
          color: #78350f;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          box-sizing: border-box;
          appearance: none;
          cursor: pointer;
        }

        .soil-select:focus {
          border-color: #f59e0b;
          box-shadow: 0 0 0 4px rgba(245,158,11,0.22);
        }

        .upload-label {
          display: block;
          width: 100%;
          box-sizing: border-box;
          border: 2.5px dashed #fcd34d;
          border-radius: 16px;
          background: rgba(255,255,255,0.06);
          padding: 32px 20px;
          text-align: center;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s;
        }

        .upload-label:hover {
          background: rgba(255,255,255,0.1);
          border-color: #fde68a;
        }

        .submit-btn {
          width: 100%;
          padding: 20px;
          font-size: 24px;
          font-weight: 800;
          font-family: 'Baloo 2', cursive;
          background: #d97706;
          color: #fff;
          border: 3px solid #fcd34d;
          border-radius: 50px;
          cursor: pointer;
          transition: transform 0.18s, background 0.18s, box-shadow 0.18s;
        }

        .submit-btn:hover:not(:disabled) {
          background: #b45309;
          transform: scale(1.02);
          box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        }

        .submit-btn:disabled { opacity: 0.7; cursor: default; }

        .back-btn {
          width: 100%;
          padding: 18px;
          font-size: 20px;
          font-weight: 700;
          font-family: 'Baloo 2', cursive;
          background: rgba(255,255,255,0.12);
          color: #fff;
          border: 2px solid rgba(255,255,255,0.3);
          border-radius: 50px;
          cursor: pointer;
          transition: background 0.18s, transform 0.18s;
        }

        .back-btn:hover {
          background: rgba(255,255,255,0.2);
          transform: scale(1.02);
        }

        .logout-btn {
          background: rgba(220,38,38,0.88);
          border: 2.5px solid #fca5a5;
          border-radius: 50px;
          padding: 12px 28px;
          color: #fff;
          font-size: 18px;
          font-weight: 700;
          font-family: 'Baloo 2', cursive;
          cursor: pointer;
          transition: background 0.18s, transform 0.18s;
        }

        .logout-btn:hover { background: #b91c1c; transform: scale(1.04); }
      `}</style>

      {/* Navbar */}
      <div
        style={{
          width: "100%",
          maxWidth: 720,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "24px 0 0",
          animation: "fadeUp 0.4s ease both",
        }}
      >
        <span
          style={{
            fontSize: 24,
            fontWeight: 800,
            color: "#fff",
            textShadow: "0 2px 8px rgba(0,0,0,0.4)",
          }}
        ></span>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Heading */}
      <div
        style={{
          textAlign: "center",
          marginTop: 32,
          marginBottom: 28,
          animation: "fadeUp 0.45s ease 0.05s both",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(28px, 6vw, 44px)",
            fontWeight: 800,
            color: "#fff",
            margin: 0,
            textShadow: "0 2px 12px rgba(0,0,0,0.4)",
            lineHeight: 1.2,
          }}
        >
          Soil Health Analysis
        </h1>
        <p
          style={{
            fontSize: 17,
            color: "rgba(255,255,255,0.7)",
            marginTop: 8,
            fontWeight: 600,
          }}
        ></p>
      </div>

      {/* Card */}
      <div
        className="soil-card"
        style={{
          width: "100%",
          maxWidth: 720,
          background: "rgba(255,255,255,0.07)",
          backdropFilter: "blur(12px)",
          border: "1.5px solid rgba(255,255,255,0.15)",
          borderRadius: 28,
          padding: "36px 32px",
          boxShadow: "0 12px 40px rgba(0,0,0,0.35)",
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: 28 }}
        >
          {/* District */}
          <div>
            <label className="soil-label">Select District</label>
            <div style={{ position: "relative" }}>
              <select
                className="soil-select"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
              >
                <option value="">-- Select District --</option>
                <option value="Sangli">Sangli</option>
                <option value="Kolhapur">Kolhapur</option>
                <option value="Pune">Pune</option>
                <option value="Solapur">Solapur</option>
                <option value="Satara">Satara</option>
              </select>
              <div
                style={{
                  position: "absolute",
                  right: 18,
                  top: "50%",
                  transform: "translateY(-50%)",
                  pointerEvents: "none",
                  fontSize: 16,
                  color: "#d97706",
                  fontWeight: 700,
                }}
              >
                ▼
              </div>
            </div>
          </div>

          {/* Image upload */}
          <div>
            <label className="soil-label">Upload Soil Image</label>
            <label className="upload-label" htmlFor="soil-img">
              <input
                id="soil-img"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                style={{ display: "none" }}
              />
              {preview ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <img
                    src={preview}
                    alt="Soil preview"
                    style={{
                      width: "100%",
                      maxHeight: 200,
                      objectFit: "cover",
                      borderRadius: 12,
                    }}
                  />
                  <div
                    style={{ fontSize: 16, color: "#fde68a", fontWeight: 700 }}
                  >
                    {image?.name}
                  </div>
                  <div style={{ fontSize: 14, color: "rgba(255,255,255,0.5)" }}>
                    Tap to change image
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: "50%",
                      background: "rgba(253,211,77,0.15)",
                      border: "2px solid #fcd34d",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 30,
                      color: "#fcd34d",
                      fontWeight: 700,
                      lineHeight: 1,
                    }}
                  >
                    +
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 700, color: "#fff" }}>
                    Tap to upload photo
                  </div>
                  <div style={{ fontSize: 15, color: "rgba(255,255,255,0.5)" }}>
                    JPG, PNG, or any image file
                  </div>
                </div>
              )}
            </label>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Analyzing Soil..." : "Analyze Soil"}
          </button>

          <button
            type="button"
            className="back-btn"
            onClick={() => navigate("/dashboard")}
          >
            Return to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};

export default SoilForm;
