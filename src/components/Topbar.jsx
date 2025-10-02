import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Link } from 'react-router-dom';

function getInitials(name) {
  if (!name) return "";
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export default function Topbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(false);
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const hideTimeout = useRef(null);

  const displayName = currentUser?.displayName || currentUser?.email || "";
  const initials = getInitials(displayName);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const newMode = !prev;
      if (newMode) {
        document.documentElement.classList.add("dark-theme");
      } else {
        document.documentElement.classList.remove("dark-theme");
      }
      return newMode;
    });
  };

  const showMenu = () => {
    if (hideTimeout.current) {
      clearTimeout(hideTimeout.current);
      hideTimeout.current = null;
    }
    setIsMenuVisible(true);
  };

  const hideMenuWithDelay = () => {
    hideTimeout.current = setTimeout(() => {
      setIsMenuVisible(false);
    }, 500);
  };

  const handleSignOut = async () => {
    try {
      navigate("/", { replace: true });
    } catch (err) {
      console.error("Error signing out:", err);
    }
  };

  return (
    <div
      className="topbar"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 24px",
        backgroundColor: darkMode ? "#424645" : "#e1eaea",
      }}
    >
      <div className="search">
        <input
          placeholder="Search Class, Documents, Activities..."
          style={{ padding: "6px 12px", borderRadius: 8, border: "none", minWidth: 250 }}
        />
      </div>

      <div className="actions" style={{ display: "flex", alignItems: "center", gap: 16, position: "relative" }}>
        <button title="Toggle Light/Dark Mode" onClick={toggleDarkMode} style={{ cursor: "pointer", fontSize: 18 }}>
          {darkMode ? "🌞" : "🌗"}
        </button>

        <Link to="/settings" style={{ textDecoration: 'none' }}>
          <button title="Settings" style={{ cursor: "pointer", fontSize: 18 }}>
            ⚙️
          </button>
        </Link>

        <div
          className="avatar-container"
          onMouseEnter={showMenu}
          onMouseLeave={hideMenuWithDelay}
          style={{ position: "relative", userSelect: "none" }}
        >
          <div
            className="avatar"
            title={displayName || "User"}
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              backgroundColor: "#62cdb2",
              color: "#fff",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontWeight: "bold",
              fontSize: 16,
              cursor: "default",
            }}
          >
            {initials || "U"}
          </div>
          {isMenuVisible && (
            <button
              onClick={handleSignOut}
              onMouseEnter={showMenu}
              onMouseLeave={hideMenuWithDelay}
              style={{
                position: "absolute",
                top: "calc(100% + 8px)",
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#e55353",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                padding: "6px 12px",
                cursor: "pointer",
                fontWeight: "bold",
                whiteSpace: "nowrap",
                zIndex: 10,
                userSelect: "none",
              }}
            >
              Sign Out
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
