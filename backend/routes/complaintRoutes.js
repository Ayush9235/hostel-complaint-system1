import express from "express";
import {
  createComplaint,
  getComplaints,
  updateComplaint,
  deleteComplaint,
  resolveComplaint,
} from "../controllers/complaintController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All complaint routes require auth
router.use(protect);

router.post("/", createComplaint);
router.get("/", getComplaints);
router.put("/:id", updateComplaint);         // 🔹 Edit complaint
router.delete("/:id", deleteComplaint);      // 🔹 Delete complaint
router.put("/:id/resolve", resolveComplaint); // 🔹 Mark as resolved

export default router;

