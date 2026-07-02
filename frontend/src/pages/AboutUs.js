import React from "react";

function AboutUs() {
  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">About Us</h2>
      <p className="lead text-center">
        Welcome to the <strong>Online Complaint Management System for Hostel Users</strong>.
      </p>
      <p>
        Our system is designed to help hostel residents easily register and manage their complaints online.
        Instead of relying on manual registers or word of mouth, students can now submit complaints
        directly through this portal, track their status, and ensure transparency in the resolution process.
      </p>
      <h4>✨ Key Features:</h4>
      <ul>
        <li>Register complaints online quickly and securely.</li>
        <li>Track complaint status in real-time.</li>
        <li>Edit, update, or delete complaints as needed.</li>
        <li>Filter complaints by type and status for easier management.</li>
        <li>User-friendly interface built with React and Bootstrap.</li>
      </ul>
      <p>
        This project is part of an initiative to modernize hostel management and provide
        students with a reliable platform for their needs.
      </p>
    </div>
  );
}

export default AboutUs;
