// backend/controllers/userController.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

// ✅ Register User
export const registerUser = async (req, res) => {
  try {
    const { name, room, hostel, contact, email, password } = req.body;

    if (!name || !room || !email || !password) {
      return res.status(400).json({ message: "Name, Room, Email, and Password are required" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "User already exists" });

    const user = await User.create({ name, room, hostel, contact, email, password });

    return res.status(201).json({
      _id: user._id,
      name: user.name,
      room: user.room,
      hostel: user.hostel || "",
      contact: user.contact || "",
      email: user.email,
      profilePic: user.profilePic || "",
      token: generateToken(user._id),
    });
  } catch (err) {
    console.error("Register error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ✅ Login User
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      return res.json({
        _id: user._id,
        name: user.name,
        room: user.room,
        hostel: user.hostel || "",
        contact: user.contact || "",
        email: user.email,
        profilePic: user.profilePic || "",
        token: generateToken(user._id),
      });
    }
    return res.status(401).json({ message: "Invalid credentials" });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get Profile
export const getProfile = async (req, res) => {
  try {
    const me = await User.findById(req.user._id).select("-password");
    return res.json(me);
  } catch (err) {
    console.error("Profile error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ✅ Upload Profile Picture
export const uploadProfilePic = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Save uploaded file path to user
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.profilePic = `/uploads/${req.file.filename}`;
    await user.save();

    return res.json({
      message: "Profile picture uploaded successfully",
      profilePic: user.profilePic,
    });
  } catch (err) {
    console.error("Upload profile pic error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
