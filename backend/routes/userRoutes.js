// backend/routes/userRoutes.js
import express from "express";
import { registerUser, loginUser, getProfile, uploadProfilePic } from "../controllers/userController.js";
import protect from "../middleware/authMiddleware.js";
import upload from "../config/multerConfig.js"; // 👈 multer config

const router = express.Router();

// Auth routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getProfile);

// Profile picture upload route
router.post(
  "/upload-profile-pic",
  protect,
  upload.single("profilePic"), // "profilePic" must match frontend form-data field name
  uploadProfilePic
);

export default router;
