import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const router = express.Router();

// Fix __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataFile = path.join(__dirname, "..", "data", "adminData.json");

// Save data
router.post("/save", (req, res) => {
  const data = req.body;

  try {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
    res.json({ success: true, message: "Saved successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to save" });
  }
});

// Get data
router.get("/get", (req, res) => {
  try {
    const raw = fs.readFileSync(dataFile);
    const json = JSON.parse(raw);
    res.json({ success: true, data: json });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error reading data" });
  }
});

export default router;
