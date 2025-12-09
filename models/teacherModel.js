import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
  teacherId: { type: String, required: true },
  teacherName: { type: String, required: true }
});

export default mongoose.model("Teacher", teacherSchema);