import mongoose from "mongoose";

const sectionSchema = new mongoose.Schema({
  sectionId: { type: String, required: true },
  department: { type: String, required: true },
  totalClassesPerWeek: { type: Number, required: true }
});

export default mongoose.model("Section", sectionSchema);