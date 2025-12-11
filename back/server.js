import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API route to save form data as JSON
app.post("/api/admin/save", (req, res) => {
  const data = req.body;

  // Path to save JSON file
  const filePath = path.join(process.cwd(), "adminData.json");

  // Write data to file
  fs.writeFile(filePath, JSON.stringify(data, null, 2), (err) => {
    if (err) {
      console.error("Error saving file:", err);
      return res.status(500).json({ success: false, error: err.message });
    }
    res.json({ success: true, message: "Data saved successfully!" });
  });
});

// API route to fetch the saved data
app.get("/api/admin", (req, res) => {
  const filePath = path.join(process.cwd(), "adminData.json");

  fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
      console.error("Error reading file:", err);
      return res.status(500).json({ success: false, error: err.message });
    }
    res.json({ success: true, data: JSON.parse(data) });
  });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
