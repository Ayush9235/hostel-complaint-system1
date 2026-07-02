import React, { useState } from 'react';
import axios from 'axios';

const ComplaintForm = ({ refreshComplaints }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  const submitComplaint = async () => {
    try {
      await axios.post(
        'http://localhost:5000/api/complaints',
        { title, description },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );
      setTitle('');
      setDescription('');
      refreshComplaints();
    } catch (err) {
      alert('Error submitting complaint.');
    }
  };

  return (
    <div>
      <h3>Submit a Complaint</h3>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button onClick={submitComplaint}>Submit</button>
    </div>
  );
};

export default ComplaintForm;
