import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import sochLogo from "../assets/sojh.svg"; // Adjust path to your SVG logo

const colors = {
  primary: "#62cdb2",
  secondary: "#d9e7e7",
  error: "#e55353",
  success: "#2e7d32",
  background: "#f7faf9",
  textPrimary: "#1a1a1a",
  textSecondary: "#555",
};

export default function Login() {
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await login(email, password);
      setMessage("Login successful!");
      setMessageType("success");
      setTimeout(() => {
        navigate("/dashboard", { replace: true }); // Changed redirect path here to /dashboard
      }, 1000);
    } catch (err) {
      const errMsg =
        err.code === "auth/wrong-password" || err.code === "auth/user-not-found"
          ? "Invalid email or password"
          : err.message;
      setMessage(errMsg);
      setMessageType("error");
    }
  };

  const handleGoogleLogin = async () => {
    setMessage("");
    try {
      await loginWithGoogle();
      setMessage("Login successful!");
      setMessageType("success");
      setTimeout(() => {
        navigate("/dashboard", { replace: true }); // Changed redirect path here to /dashboard
      }, 1000);
    } catch (err) {
      setMessage(err.message);
      setMessageType("error");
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
        padding: 30,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <img
        src={sochLogo}
        alt="Soch Logo"
        style={{ alignSelf: "flex-start", width: 180, height: "auto", marginBottom: 40 }}
      />

      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "#fff",
          padding: 40,
          borderRadius: 16,
          boxShadow: "0 0 40px rgba(0, 0, 0, 0.08)",
          maxWidth: 400,
          width: "100%",
          boxSizing: "border-box",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: colors.primary, marginBottom: 30, fontWeight: "bold" }}>Login</h2>

        {message && (
          <p
            style={{
              backgroundColor: messageType === "error" ? "#fdecea" : "#e6f4ea",
              color: messageType === "error" ? colors.error : colors.success,
              padding: 12,
              borderRadius: 8,
              marginBottom: 24,
              fontWeight: 600,
            }}
          >
            {message}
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
            padding: 14,
            marginBottom: 20,
            borderRadius: 12,
            border: `2px solid ${colors.primary}`,
            fontSize: 16,
            boxSizing: "border-box",
            outline: "none",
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
            padding: 14,
            marginBottom: 30,
            borderRadius: 12,
            border: `2px solid ${colors.primary}`,
            fontSize: 16,
            boxSizing: "border-box",
            outline: "none",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: 18,
            borderRadius: 20,
            backgroundColor: colors.primary,
            color: "#fff",
            border: "none",
            fontWeight: "700",
            fontSize: 18,
            cursor: "pointer",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#53b4a1")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = colors.primary)}
        >
          Log In
        </button>

        <p style={{ margin: 30, color: colors.textSecondary, fontWeight: 600 }}>OR</p>

        <button
          type="button"
          onClick={handleGoogleLogin}
          style={{
            width: "100%",
            padding: 18,
            borderRadius: 20,
            backgroundColor: "#fff",
            color: colors.primary,
            border: `2px solid ${colors.primary}`,
            fontWeight: "700",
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
          Log In with Google
        </button>
      </form>
    </div>
  );
}
