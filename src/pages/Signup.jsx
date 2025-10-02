import React, { useState } from "react";
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebaseAuth"; // Adjust path if needed
import { useNavigate } from "react-router-dom";
import sochLogo from "../assets/sojh.svg"; 

const colors = {
  primary: "#62bdb2",
  secondary: "#d9e9e7",
  background: "#f7faf9",
  error: "#e55353",
  textPrimary: "#1f1f1f",
  textSecondary: "#616161",
};

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  const handleGoogleSignup = async () => {
    setError("");
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: colors.background,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: 24,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <img
        src={sochLogo}
        alt="Soch Logo"
        style={{ alignSelf: "flex-start", marginBottom: 32, width: 120, height: "auto" }}
      />

      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "#fff",
          padding: "40px 32px",
          borderRadius: 16,
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
          maxWidth: 400,
          width: "100%",
          boxSizing: "border-box",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: colors.primary, marginBottom: 30, fontWeight: 700 }}>Sign Up</h2>
        {error && (
          <p
            style={{
              backgroundColor: "#fdecea",
              color: colors.error,
              padding: 12,
              borderRadius: 8,
              marginBottom: 24,
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            {error}
          </p>
        )}
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: 20,
            border: `1.5px solid ${colors.primary}`,
            borderRadius: 12,
            fontSize: 16,
            boxSizing: "border-box",
          }}
        />
        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: 20,
            border: `1.5px solid ${colors.primary}`,
            borderRadius: 12,
            fontSize: 16,
            boxSizing: "border-box",
          }}
        />
        <input
          type="password"
          placeholder="Confirm Password"
          required
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: 30,
            border: `1.5px solid ${colors.primary}`,
            borderRadius: 12,
            fontSize: 16,
            boxSizing: "border-box",
          }}
        />
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "16px",
            backgroundColor: colors.primary,
            border: "none",
            borderRadius: 16,
            color: "#fff",
            fontWeight: "700",
            fontSize: 18,
            cursor: "pointer",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#53b4a1")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = colors.primary)}
        >
          Create Account
        </button>

        <p style={{ margin: 30, color: colors.textSecondary, fontSize: 14, fontWeight: 600 }}>OR</p>

        <button
          type="button"
          onClick={handleGoogleSignup}
          style={{
            width: "100%",
            padding: 16,
            borderRadius: 16,
            border: `2px solid ${colors.primary}`,
            backgroundColor: "#fff",
            color: colors.primary,
            fontWeight: 700,
            fontSize: 18,
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = colors.primary;
            e.currentTarget.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#fff";
            e.currentTarget.style.color = colors.primary;
          }}
        >
          Sign Up with Google
        </button>

        <button
        type="button"
        onClick={() => navigate("/login")}
        style={{
          marginTop: 24,
          padding: "12px 24px",
          borderRadius: 10,
          border: `2px solid #62cdb2`,
          color: "#62cdb2",
          background: "#fff",
          fontWeight: 700,
          fontSize: 16,
          cursor: "pointer",
        }}
      >
        Go to Login
      </button>
      </form>
    </div>
  );
}
