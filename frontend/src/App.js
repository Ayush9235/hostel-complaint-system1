import React from "react";
// src/App.js
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import RegisterComplaintPage from "./pages/RegisterComplaintPage";
import MyComplaintsPage from "./pages/MyComplaintsPage";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import ProfilePage from "./pages/ProfilePage";
import HomePage from "./pages/HomePage"; // if you have one

function App() {
  return (
    <BrowserRouter>
      <Navbar /> {/* always visible */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
       <Route path="/register-complaint" element={<RegisterComplaintPage />} />
<Route path="/my-complaints" element={<MyComplaintsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
