import mongoose from "mongoose";

// Education Subdocument
const EducationSchema = new mongoose.Schema({
  college: String,
  year: String,
  gpa: String,
});

// Main Admin Schema
const AdminSchema = new mongoose.Schema(
  {
    name: String,
    age: String,
    hobby: String,
    education: [EducationSchema],
  },
  {
    collection: "admin"  // <----- YOUR COLLECTION NAME
  }
);

export default mongoose.model("Admin", AdminSchema);
