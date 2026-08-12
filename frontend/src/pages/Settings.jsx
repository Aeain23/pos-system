// src/pages/Settings.jsx
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Settings() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div
      style={{
        ...styles.container,
        backgroundColor: isDark ? "#1e1e1e" : "#ffffff",
        color: isDark ? "#ffffff" : "#333333",
        borderColor: isDark ? "#333333" : "#e0e0e0",
      }}
    >
      <div style={styles.header}>
        <button
          onClick={() => navigate(-1)}
          style={{
            ...styles.backBtn,
            backgroundColor: isDark ? "#333333" : "#e9ecef",
            color: isDark ? "#ffffff" : "#212529",
          }}
        >
          ← Back
        </button>
        <h2 style={{ margin: 0 }}>Settings</h2>
      </div>

      <hr style={{ borderColor: isDark ? "#333" : "#eee", margin: "16px 0" }} />

      <section style={styles.section}>
        <h3>Appearance</h3>
        <div style={styles.row}>
          <span>
            Theme Mode: <strong>{theme.toUpperCase()}</strong>
          </span>
          <button
            onClick={toggleTheme}
            style={{
              ...styles.themeBtn,
              backgroundColor: isDark ? "#f8f9fa" : "#333333",
              color: isDark ? "#000000" : "#ffffff",
            }}
          >
            {isDark ? "☀️ Switch to Light Mode" : "🌙 Switch to Dark Mode"}
          </button>
        </div>
      </section>

      <hr style={{ borderColor: isDark ? "#333" : "#eee", margin: "16px 0" }} />

      <section style={styles.section}>
        <h3>Account</h3>
        <p style={{ fontSize: "14px", opacity: 0.8 }}>
          Log out of your account to end your current session.
        </p>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          Log Out
        </button>
      </section>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "24px",
    borderRadius: "8px",
    border: "1px solid",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
  },
  header: { display: "flex", alignItems: "center", gap: "16px" },
  backBtn: { border: "none", padding: "8px 14px", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" },
  section: { margin: "20px 0" },
  row: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px" },
  themeBtn: { border: "none", padding: "8px 16px", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" },
  logoutBtn: { backgroundColor: "#dc3545", color: "#ffffff", border: "none", padding: "10px 18px", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", marginTop: "8px" },
};

export default Settings;