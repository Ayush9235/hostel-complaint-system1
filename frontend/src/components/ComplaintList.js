import React from 'react';

const ComplaintList = ({ complaints }) => {
  return (
    <div>
      <h3>Your Complaints</h3>
      <ul>
        {complaints.map((c) => (
          <li key={c._id}>
            <strong>{c.title}</strong> - {c.status}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ComplaintList;
