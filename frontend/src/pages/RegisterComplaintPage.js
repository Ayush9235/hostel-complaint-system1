// src/pages/RegisterComplaintPage.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function RegisterComplaintPage() {
  const [complaints, setComplaints] = useState([]);
  const [type, setType] = useState("");
  const [otherType, setOtherType] = useState("");
  const [description, setDescription] = useState("");
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  // Redirect if no user is logged in
  useEffect(() => {
    if (!userInfo || !userInfo.token) {
      navigate("/login");
      return;
    }
    if (userInfo.name) {
      setUsername(userInfo.name);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fetch complaints
  const fetchComplaints = async () => {
    if (!userInfo || !userInfo.token) return;
    try {
      const res = await axios.get("http://localhost:5000/api/complaints", {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      });
      setComplaints(res.data);
    } catch (err) {
      console.error("Error fetching complaints:", err);
    }
  };

  useEffect(() => {
    fetchComplaints();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Submit complaint
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userInfo || !userInfo.token) {
      alert("Please log in first!");
      navigate("/login");
      return;
    }

    try {
      const finalType = type === "Other" ? otherType : type;

      await axios.post(
        "http://localhost:5000/api/complaints",
        { type: finalType, description },
        { headers: { Authorization: `Bearer ${userInfo.token}` } }
      );

      alert("Complaint submitted successfully!");
      setType("");
      setOtherType("");
      setDescription("");
      fetchComplaints();
    } catch (err) {
      console.error("Failed to submit complaint:", err);
      alert("Failed to submit complaint");
    }
  };

  return (
    <div className="container mt-4">
      {/* Welcome message */}
      <h2 className="mb-4 text-primary fw-bold">
        Welcome, {username || "User"}! Register A New Complaint
      </h2>

      {/* Complaint Form */}
      <form onSubmit={handleSubmit} className="mb-4 shadow p-4 rounded bg-light">
        {/* Complaint Type Dropdown */}
        <div className="mb-3">
          <label className="form-label">Complaint Type</label>
          <select
            className="form-select"
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
          >
            <option value="">-- Select Complaint Type --</option>
            <option value="Room Cleaning">Room Cleaning</option>
            <option value="Water Supply">Water Supply Issue</option>
            <option value="Electricity">Electricity Issue</option>
            <option value="Mess/Food">Mess / Food Quality</option>
            <option value="Security">Security Concern</option>
            <option value="WiFi">WiFi / Internet Issue</option>
            <option value="Maintenance">Maintenance (Fan/AC/Bed etc.)</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Show input only if "Other" is selected */}
        {type === "Other" && (
          <div className="mb-3">
            <label className="form-label">Please specify</label>
            <input
              type="text"
              className="form-control"
              value={otherType}
              onChange={(e) => setOtherType(e.target.value)}
              placeholder="Enter complaint type"
              required
            />
          </div>
        )}

        {/* Description */}
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
            required
          ></textarea>
        </div>

        <button type="submit" className="btn btn-success w-100">
          Submit Complaint
        </button>
      </form>

      {/* Show registered complaints briefly */}
      <h3>Recently Registered Complaints</h3>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Type</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {complaints.length > 0 ? (
            complaints.map((c) => (
              <tr key={c._id}>
                <td>{c.type}</td>
                <td>{c.description}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="2">No complaints yet</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default RegisterComplaintPage;
