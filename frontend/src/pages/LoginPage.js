// src/pages/LoginPage.js
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "../styles/LoginPage.css"; // custom CSS

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // 🔹 Validation rules
  const validateField = (fieldName, value) => {
    let message = "";

    switch (fieldName) {
      case "email":
        if (!value.trim()) message = "Email is required.";
        else if (!/\S+@\S+\.\S+/.test(value))
          message = "Enter a valid email address.";
        break;

      case "password":
        if (!value.trim()) message = "Password is required.";
        else if (value.length < 6)
          message = "Password must be at least 6 characters.";
        break;

      default:
        break;
    }

    return message;
  };

  // 🔹 Validate all fields
  const validateForm = () => {
    const newErrors = {};
    newErrors.email = validateField("email", email);
    newErrors.password = validateField("password", password);

    Object.keys(newErrors).forEach(
      (key) => !newErrors[key] && delete newErrors[key]
    );

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 🔹 Handle input change (real-time validation)
  const handleChange = (fieldName, value) => {
    if (fieldName === "email") setEmail(value);
    if (fieldName === "password") setPassword(value);

    const message = validateField(fieldName, value);
    setErrors((prev) => ({ ...prev, [fieldName]: message || undefined }));
  };

  // 🔹 Handle submit
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const res = await axios.post("http://localhost:5000/api/users/login", {
        email,
        password,
      });

      // ✅ Save user info with token to localStorage
      localStorage.setItem("userInfo", JSON.stringify(res.data));

      alert("Login successful!");
      navigate("/register-complaint"); // redirect after login
    } catch (error) {
      alert(error.response?.data?.message || "Login failed. Please try again.");
    }
  };

  return (
    <div
      className="login-page d-flex justify-content-center align-items-center"
      style={{
        backgroundImage: "url('/images/hostel1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
      }}
    >
      <div
        className="card shadow p-4 w-100"
        style={{ maxWidth: "420px", borderRadius: "12px" }}
      >
        <h2 className="text-center mb-3">Welcome Back</h2>
        <p className="text-center text-muted mb-4">
          Login to continue to your account
        </p>

        <form onSubmit={handleLogin} noValidate>
          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="Enter your email"
            />
            {errors.email && <div className="error-text">{errors.email}</div>}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                value={password}
                onChange={(e) => handleChange("password", e.target.value)}
                placeholder="Enter your password"
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && (
              <div className="error-text">{errors.password}</div>
            )}
          </div>

          {/* Login Button */}
          <button type="submit" className="btn btn-primary w-100 hd-btn">
            Login
          </button>

          <p className="text-center mt-3">
            Don’t have an account? <Link to="/register">Register here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
