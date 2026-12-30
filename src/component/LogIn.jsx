
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaShoppingBag
} from "react-icons/fa";

const LogIn = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please enter email and password.");
      return;
    }

    // Demo login only. Connect this to your backend API later.
    setError("");
    alert("Login form submitted successfully!");
    navigate("/profile");
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginCard}>

        <div style={styles.logo}>
          <FaShoppingBag />
          <h2>SONU <span style={{ color: "#2563eb" }}>MART</span></h2>
        </div>

        <h2 style={styles.heading}>Welcome Back!</h2>
        <p style={styles.subtitle}>
          Login to continue shopping with us.
        </p>

        <form onSubmit={handleSubmit}>

          <label style={styles.label}>Email Address</label>
          <div style={styles.inputBox}>
            <FaUser style={styles.icon} />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <label style={styles.label}>Password</label>
          <div style={styles.inputBox}>
            <FaLock style={styles.icon} />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              style={styles.input}
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              style={styles.eyeIcon}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <div style={styles.options}>
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <Link to="/forgot-password" style={styles.forgot}>
              Forgot Password?
            </Link>
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.loginBtn}>
            Login
          </button>

        </form>

        <p style={styles.registerText}>
          Don't have an account?
          <Link to="/register" style={styles.registerLink}>
            {" "}Create Account
          </Link>
        </p>

      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "80vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f1f5f9",
    padding: "30px 15px"
  },
  loginCard: {
    width: "100%",
    maxWidth: "430px",
    background: "#ffffff",
    padding: "35px",
    borderRadius: "15px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.10)"
  },
  logo: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    color: "#0f172a",
    fontSize: "20px",
    marginBottom: "25px"
  },
  heading: {
    textAlign: "center",
    color: "#0f172a",
    marginBottom: "8px"
  },
  subtitle: {
    textAlign: "center",
    color: "#64748b",
    marginBottom: "30px"
  },
  label: {
    display: "block",
    marginBottom: "8px",
    marginTop: "18px",
    fontWeight: "600",
    color: "#334155"
  },
  inputBox: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    padding: "0 12px",
    height: "48px"
  },
  icon: {
    color: "#64748b",
    marginRight: "10px"
  },
  input: {
    flex: 1,
    width: "100%",
    border: "none",
    outline: "none",
    fontSize: "15px"
  },
  eyeIcon: {
    cursor: "pointer",
    color: "#64748b"
  },
  options: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "13px",
    marginTop: "18px",
    color: "#475569",
    gap: "8px"
  },
  forgot: {
    color: "#2563eb",
    textDecoration: "none"
  },
  error: {
    color: "#dc2626",
    fontSize: "14px"
  },
  loginBtn: {
    width: "100%",
    padding: "13px",
    marginTop: "25px",
    background: "linear-gradient(135deg, #2563eb, #1e40af)",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer"
  },
  registerText: {
    textAlign: "center",
    marginTop: "25px",
    color: "#64748b",
    fontSize: "14px"
  },
  registerLink: {
    color: "#2563eb",
    fontWeight: "bold",
    textDecoration: "none"
  }
};

export default LogIn;
