// src/pages/RegisterPage.js
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // 👁️ React Icons
import "../styles/RegisterPage.css"; // custom CSS

function RegisterPage() {
  const [name, setName] = useState("");
  const [room, setRoom] = useState("");
  const [hostel, setHostel] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // Validation rules
  const validateField = (fieldName, value) => {
    let message = "";
    switch (fieldName) {
      case "name":
        if (!value.trim()) message = "Full name is required.";
        else if (value.length < 3)
          message = "Name must be at least 3 characters.";
        else if (!/^[A-Za-z\s]+$/.test(value))
          message = "Name can only contain letters and spaces.";
        break;

      case "room":
        if (!value.trim()) message = "Room number is required.";
        break;

      case "hostel":
        if (!value.trim()) message = "Hostel name is required.";
        break;

      case "contact":
        if (!value.trim()) message = "Contact number is required.";
        else if (!/^[6-9]\d{9}$/.test(value))
          message = "Enter a valid 10-digit mobile number starting with 6-9.";
        break;

      case "email":
        if (!value.trim()) message = "Email is required.";
        else if (
          !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(value.toLowerCase())
        )
          message = "Enter a valid email address.";
        break;

      case "password":
        if (!value.trim()) message = "Password is required.";
        else if (
          !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
            value
          )
        ) {
          message =
            "Password must be 8+ chars, include uppercase, lowercase, number, and special character.";
        }
        break;

      case "confirmPassword":
        if (!value.trim()) message = "Confirm password is required.";
        else if (value !== password) message = "Passwords do not match.";
        break;

      default:
        break;
    }
    return message;
  };

  // Validate all fields
  const validateForm = () => {
    const newErrors = {};
    newErrors.name = validateField("name", name);
    newErrors.room = validateField("room", room);
    newErrors.hostel = validateField("hostel", hostel);
    newErrors.contact = validateField("contact", contact);
    newErrors.email = validateField("email", email);
    newErrors.password = validateField("password", password);
    newErrors.confirmPassword = validateField("confirmPassword", confirmPassword);

    Object.keys(newErrors).forEach(
      (key) => !newErrors[key] && delete newErrors[key]
    );
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input change (real-time validation)
  const handleChange = (fieldName, value) => {
    switch (fieldName) {
      case "name":
        setName(value);
        break;
      case "room":
        setRoom(value);
        break;
      case "hostel":
        setHostel(value);
        break;
      case "contact":
        setContact(value);
        break;
      case "email":
        setEmail(value);
        break;
      case "password":
        setPassword(value);
        break;
      case "confirmPassword":
        setConfirmPassword(value);
        break;
      default:
        break;
    }
    const message = validateField(fieldName, value);
    setErrors((prev) => ({ ...prev, [fieldName]: message || undefined }));
  };

  // Submit handler
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      await axios.post("http://localhost:5000/api/users/register", {
        name,
        room,
        hostel,
        contact,
        email,
        password,
      });
      alert("Registration successful. Please log in.");
      navigate("/login");
    } catch (error) {
      alert(
        error.response?.data?.message || "Registration failed. Please try again."
      );
    }
  };

  return (
    <div
      className="register-page d-flex flex-column justify-content-start align-items-center text-light"
      style={{
        backgroundImage: "url('/images/hostel1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      {/* Heading & Message */}
      <div className="text-center mb-4">
        <h2 className="fw-bold">Join Our Hostel Community</h2>
        <p className="lead">
          Register now to submit complaints, track status, and stay updated
          easily.
        </p>
      </div>

      {/* Registration Form */}
      <div
        className="card shadow p-4 w-100"
        style={{
          maxWidth: "480px",
          borderRadius: "12px",
          background: "rgba(255,255,255,0.9)",
          color: "#000",
        }}
      >
        <h2 className="text-center mb-4">Create an Account</h2>
        <form onSubmit={handleRegister} noValidate>
          {/* Full Name */}
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              value={name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Enter your full name"
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          {/* Room Number */}
          <div className="mb-3">
            <label className="form-label">Room Number</label>
            <input
              type="text"
              className={`form-control ${errors.room ? "is-invalid" : ""}`}
              value={room}
              onChange={(e) => handleChange("room", e.target.value)}
              placeholder="Enter your room number"
            />
            {errors.room && (
              <div className="invalid-feedback">{errors.room}</div>
            )}
          </div>

          {/* Hostel */}
          <div className="mb-3">
            <label className="form-label">Hostel</label>
            <input
              type="text"
              className={`form-control ${errors.hostel ? "is-invalid" : ""}`}
              value={hostel}
              onChange={(e) => handleChange("hostel", e.target.value)}
              placeholder="Enter your hostel name"
            />
            {errors.hostel && (
              <div className="invalid-feedback">{errors.hostel}</div>
            )}
          </div>

          {/* Contact */}
          <div className="mb-3">
            <label className="form-label">Contact Number</label>
            <input
              type="tel"
              className={`form-control ${errors.contact ? "is-invalid" : ""}`}
              value={contact}
              onChange={(e) => handleChange("contact", e.target.value)}
              placeholder="Enter your contact number"
            />
            {errors.contact && (
              <div className="invalid-feedback">{errors.contact}</div>
            )}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              value={email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="Enter your email"
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                className={`form-control ${errors.password ? "is-invalid" : ""}`}
                value={password}
                onChange={(e) => handleChange("password", e.target.value)}
                placeholder="Enter a strong password"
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
              <div className="invalid-feedback d-block">{errors.password}</div>
            )}
          </div>

          {/* Confirm Password */}
          <div className="mb-3">
            <label className="form-label">Confirm Password</label>
            <div className="input-group">
              <input
                type={showConfirmPassword ? "text" : "password"}
                className={`form-control ${
                  errors.confirmPassword ? "is-invalid" : ""
                }`}
                value={confirmPassword}
                onChange={(e) =>
                  handleChange("confirmPassword", e.target.value)
                }
                placeholder="Re-enter your password"
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.confirmPassword && (
              <div className="invalid-feedback d-block">
                {errors.confirmPassword}
              </div>
            )}
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Register
          </button>

          <p className="text-center mt-3">
            Already registered? <Link to="/login">Login here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default RegisterPage;
