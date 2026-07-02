// src/pages/ProfilePage.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/ProfilePage.css";

export default function ProfilePage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ total: 0, pending: 0, resolved: 0 });

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    if (!userInfo) {
      navigate("/login");
      return;
    }

    // fetch user profile
    axios
      .get("/api/users/me", {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      })
      .then((res) => setUser(res.data))
      .catch(() => navigate("/login"));

    // fetch complaints for summary
    axios
      .get("/api/complaints", {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      })
      .then((res) => {
        const total = res.data.length;
        const pending = res.data.filter((c) => c.status === "Pending").length;
        const resolved = res.data.filter((c) => c.status === "Resolved").length;
        setStats({ total, pending, resolved });
      })
      .catch((err) => console.error("Error fetching complaints:", err));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  if (!user) return <div className="container py-5">Loading...</div>;

  return (
    <div className="container py-5 profile-page">
      <h2 className="text-center mb-4">My Profile</h2>

      <div className="row">
        {/* Left: User Info + Profile Pic */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm">
            <div className="card-header bg-dark text-white">
              User Information
            </div>
            <div className="card-body text-center">
              <img
                src={user.profilePic || "/default-avatar.png"}
                alt="Profile"
                className="rounded-circle mb-3 profile-pic"
              />
              <p>
                <strong>Name:</strong> {user.name}
              </p>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              <p>
                <strong>Hostel:</strong> {user.hostel || "Not provided"}
              </p>
              <p>
                <strong>Room No:</strong> {user.room || "Not provided"}
              </p>
              <p>
                <strong>Contact:</strong> {user.contact || "Not provided"}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Account Info */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm">
            <div className="card-header bg-dark text-white">Account Info</div>
            <div className="card-body">
              <p>
                <strong>Registered On:</strong>{" "}
                {new Date(user.createdAt).toLocaleDateString()}
              </p>
              <p>
                <strong>Last Login:</strong>{" "}
                {user.lastLogin
                  ? new Date(user.lastLogin).toLocaleString()
                  : "Not available"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Complaint Summary */}
      <div className="row">
        <div className="col-md-12 mb-4">
          <div className="card shadow-sm">
            <div className="card-header bg-dark text-white">
              Complaint Summary
            </div>
            <div className="card-body d-flex justify-content-around text-center">
              <div>
                <h5>{stats.total}</h5>
                <p>Total Complaints</p>
              </div>
              <div>
                <h5>{stats.pending}</h5>
                <p>Pending</p>
              </div>
              <div>
                <h5>{stats.resolved}</h5>
                <p>Resolved</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="text-center mt-4">
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}
