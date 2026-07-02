// src/pages/MyComplaintsPage.js
import React, { useState, useEffect } from "react";
import axios from "axios";

function MyComplaintsPage() {
  const [complaints, setComplaints] = useState([]);
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editType, setEditType] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const [statusFilter, setStatusFilter] = useState(
    localStorage.getItem("statusFilter") || "All"
  );
  const [typeFilter, setTypeFilter] = useState(
    localStorage.getItem("typeFilter") || "All"
  );
  const [searchTerm, setSearchTerm] = useState(
    localStorage.getItem("searchTerm") || ""
  );

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const fetchComplaints = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/complaints", {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      });
      setComplaints(res.data);
      setFilteredComplaints(res.data);
    } catch (err) {
      console.error("Error fetching complaints:", err);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  // Apply filters & search
  useEffect(() => {
    let filtered = complaints;

    if (statusFilter !== "All") {
      filtered = filtered.filter((c) => c.status === statusFilter);
    }
    if (typeFilter !== "All") {
      filtered = filtered.filter((c) => c.type === typeFilter);
    }
    if (searchTerm.trim() !== "") {
      filtered = filtered.filter(
        (c) =>
          c._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredComplaints(filtered);
    localStorage.setItem("statusFilter", statusFilter);
    localStorage.setItem("typeFilter", typeFilter);
    localStorage.setItem("searchTerm", searchTerm);
  }, [statusFilter, typeFilter, searchTerm, complaints]);

  // Edit complaint
  const handleEdit = (c) => {
    setEditingId(c._id);
    setEditType(c.type);
    setEditDescription(c.description);
  };

  const handleSaveEdit = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/complaints/${id}`,
        { type: editType, description: editDescription },
        { headers: { Authorization: `Bearer ${userInfo.token}` } }
      );
      setEditingId(null);
      fetchComplaints();
    } catch (err) {
      console.error("Update failed", err);
      alert("Update failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this complaint?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/complaints/${id}`, {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      });
      fetchComplaints();
    } catch (err) {
      console.error("Delete failed", err);
      alert("Delete failed");
    }
  };

  const uniqueTypes = ["All", ...new Set(complaints.map((c) => c.type))];

  return (
    <div className="container mt-4">
      <h2>My Complaints</h2>

      {/* Search & Filters */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <input
          type="text"
          placeholder="Search by ID, type, or description"
          className="form-control me-2"
          style={{ maxWidth: "300px" }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="form-select me-2"
          style={{ maxWidth: "180px" }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Resolved">Resolved</option>
        </select>

        <select
          className="form-select"
          style={{ maxWidth: "180px" }}
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          {uniqueTypes.map((t, i) => (
            <option key={i} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Complaint ID</th>
            <th>Type</th>
            <th>Description</th>
            <th>Status</th>
            <th>Created</th>
            <th>Updated</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredComplaints.length > 0 ? (
            filteredComplaints.map((c) => (
              <tr key={c._id}>
                <td>{c._id}</td>
                <td>
                  {editingId === c._id ? (
                    <input
                      className="form-control"
                      value={editType}
                      onChange={(e) => setEditType(e.target.value)}
                    />
                  ) : (
                    c.type
                  )}
                </td>
                <td>
                  {editingId === c._id ? (
                    <textarea
                      className="form-control"
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                    />
                  ) : (
                    c.description
                  )}
                </td>
                <td>{c.status}</td>
                <td>{new Date(c.createdAt).toLocaleString()}</td>
                <td>{new Date(c.updatedAt).toLocaleString()}</td>
                <td>
                  {editingId === c._id ? (
                    <>
                      <button
                        className="btn btn-sm btn-primary me-2"
                        onClick={() => handleSaveEdit(c._id)}
                      >
                        Save
                      </button>
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => handleEdit(c)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(c._id)}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No complaints found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MyComplaintsPage;
