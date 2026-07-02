import React, { useEffect, useState } from "react";
import axios from "axios";

function StatusPage() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/complaints");
        setComplaints(res.data);
      } catch (err) {
        alert("Failed to load complaints");
      }
    };

    fetchComplaints();
  }, []);

  return (
    <div className="container mt-5">
      <h3>Complaint Status</h3>
      {complaints.map((complaint, index) => (
        <div className="card mb-2" key={index}>
          <div className="card-body">
            <h5>{complaint.type}</h5>
            <p>{complaint.description}</p>
            <p>Status: <strong>{complaint.status}</strong></p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatusPage;
