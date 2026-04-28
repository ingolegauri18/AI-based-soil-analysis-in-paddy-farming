import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://127.0.0.1:5000/signup", {
        username: email,
        password: password,
      });
      if (res.status === 200 || res.status === 201) {
        alert(res.data.message || "Account created successfully!");
        navigate("/login");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(160deg,#052e16 0%,#14532d 50%,#052e16 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 16px",
        fontFamily: "'Baloo 2', cursive",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .signup-card { animation: fadeUp 0.5s ease both; }

        .signup-input {
          width: 100%;
          padding: 16px 20px;
          font-size: 18px;
          font-family: 'Baloo 2', cursive;
          font-weight: 600;
          border-radius: 16px;
          border: 2.5px solid #bbf7d0;
          background: rgba(255,255,255,0.97);
          color: #14532d;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          box-sizing: border-box;
        }

        .signup-input:focus {
          border-color: #16a34a;
          box-shadow: 0 0 0 4px rgba(22,163,74,0.18);
        }

        .signup-input::placeholder {
          color: #86a88e;
          font-weight: 400;
        }

        .submit-btn {
          width: 100%;
          padding: 18px;
          font-size: 22px;
          font-weight: 800;
          font-family: 'Baloo 2', cursive;
          background: #16a34a;
          color: #fff;
          border: 3px solid #86efac;
          border-radius: 50px;
          cursor: pointer;
          transition: transform 0.18s, background 0.18s, box-shadow 0.18s;
          letter-spacing: 0.3px;
          margin-top: 4px;
        }

        .submit-btn:hover:not(:disabled) {
          background: #15803d;
          transform: scale(1.03);
          box-shadow: 0 8px 24px rgba(0,0,0,0.25);
        }

        .submit-btn:disabled { opacity: 0.7; cursor: default; }

        .login-link {
          background: none;
          border: none;
          color: #86efac;
          font-size: 18px;
          font-weight: 700;
          font-family: 'Baloo 2', cursive;
          cursor: pointer;
          text-decoration: underline;
          padding: 0;
        }

        .login-link:hover { color: #fff; }

        .back-btn {
          background: rgba(255,255,255,0.12);
          border: 1.5px solid rgba(255,255,255,0.3);
          border-radius: 50px;
          padding: 10px 24px;
          color: #fff;
          font-size: 15px;
          font-weight: 700;
          font-family: 'Baloo 2', cursive;
          cursor: pointer;
          transition: background 0.18s;
          margin-bottom: 24px;
          align-self: flex-start;
        }

        .back-btn:hover { background: rgba(255,255,255,0.22); }
      `}</style>

      {/* Back button */}
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>

      {/* Card */}
      <div
        className="signup-card"
        style={{
          background: "rgba(255,255,255,0.07)",
          backdropFilter: "blur(12px)",
          border: "1.5px solid rgba(255,255,255,0.15)",
          borderRadius: 28,
          padding: "36px 28px",
          width: "100%",
          maxWidth: 420,
          boxShadow: "0 12px 40px rgba(0,0,0,0.35)",
        }}
      >
        {/* Icon + heading */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 52, marginBottom: 8 }}></div>
          <h2
            style={{
              fontSize: 34,
              fontWeight: 800,
              color: "#fff",
              margin: 0,
              textShadow: "0 2px 8px rgba(0,0,0,0.3)",
            }}
          >
            Create Account
          </h2>
          <p
            style={{
              fontSize: 15,
              color: "rgba(255,255,255,0.65)",
              marginTop: 6,
              fontWeight: 600,
            }}
          ></p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSignup}
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
        >
          {/* Name */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: 15,
                fontWeight: 700,
                color: "#86efac",
                marginBottom: 6,
              }}
            >
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="signup-input"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Email */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: 15,
                fontWeight: 700,
                color: "#86efac",
                marginBottom: 6,
              }}
            >
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="signup-input"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div>
            <label
              style={{
                display: "block",
                fontSize: 15,
                fontWeight: 700,
                color: "#86efac",
                marginBottom: 6,
              }}
            >
              Password
            </label>
            <input
              type="password"
              placeholder="Create a password"
              className="signup-input"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Creating account..." : " Sign Up"}
          </button>
        </form>

        {/* Divider */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            margin: "24px 0 20px",
          }}
        >
          <div
            style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.15)" }}
          />
          <span
            style={{
              fontSize: 13,
              color: "rgba(255,255,255,0.45)",
              fontWeight: 600,
            }}
          >
            OR
          </span>
          <div
            style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.15)" }}
          />
        </div>

        {/* Login link */}
        <p
          style={{
            textAlign: "center",
            fontSize: 18,
            color: "rgba(255,255,255,0.75)",
            fontWeight: 600,
            margin: 0,
          }}
        >
          Already have an account?{" "}
          <button
            type="button"
            className="login-link"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}
