import Complaint from "../models/Complaint.js"; 

// POST /api/complaints  (Private)
export const createComplaint = async (req, res) => {
  try {
    const { type, description } = req.body;

    if (!type || !description) {
      return res.status(400).json({ message: "type and description are required" });
    }
    if (!req.user?._id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const complaint = await Complaint.create({
      user: req.user._id,
      type,
      description,
      status: "Pending",
    });

    return res.status(201).json(complaint);
  } catch (error) {
    console.error("Create complaint error:", error);
    return res.status(500).json({ message: "Server error creating complaint" });
  }
};

// GET /api/complaints  (Private) — only this user's complaints
export const getComplaints = async (req, res) => {
  try {
    if (!req.user?._id) {
      return res.status(401).json({ message: "Not authorized" });
    }
    const complaints = await Complaint.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    return res.json(complaints);
  } catch (error) {
    console.error("Get complaints error:", error);
    return res.status(500).json({ message: "Server error fetching complaints" });
  }
};

// PUT /api/complaints/:id  (Private) — update a complaint
export const updateComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      _id: req.params.id,
      user: req.user._id, // only owner can update
    });

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    complaint.type = req.body.type || complaint.type;
    complaint.description = req.body.description || complaint.description;

    const updatedComplaint = await complaint.save();
    return res.json(updatedComplaint);
  } catch (error) {
    console.error("Update complaint error:", error);
    return res.status(500).json({ message: "Server error updating complaint" });
  }
};

// DELETE /api/complaints/:id  (Private) — delete a complaint
export const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id, // only owner can delete
    });

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    return res.json({ message: "Complaint deleted successfully" });
  } catch (error) {
    console.error("Delete complaint error:", error);
    return res.status(500).json({ message: "Server error deleting complaint" });
  }
};

// PUT /api/complaints/:id/resolve  (Private) — mark complaint as resolved
export const resolveComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findOne({
      _id: req.params.id,
      user: req.user._id, // only owner can resolve
    });

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    complaint.status = "Resolved";
    const updatedComplaint = await complaint.save();

    return res.json(updatedComplaint);
  } catch (error) {
    console.error("Resolve complaint error:", error);
    return res.status(500).json({ message: "Server error resolving complaint" });
  }
};
