import express from "express";
import Admin from "../models/Profile.js";

const router = express.Router();

// Save / Update Data
router.post("/save", async (req, res) => {
  try {
    const data = req.body;

    // update the only document in the admin collection
    const saved = await Admin.findOneAndUpdate({}, data, {
      upsert: true,
      new: true,
    });

    res.json({ success: true, data: saved });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Fetch Data
router.get("/", async (req, res) => {
  try {
    const profile = await Admin.findOne({});
    res.json({ success: true, data: profile });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
