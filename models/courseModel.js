import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  courseId: { type: String, required: true },
  courseName: { type: String, required: true },
  maxStudents: { type: Number, required: true },
  requiredRoomType: { type: String, required: true },
  timeSlotCount: { type: Number, required: true },
  assignedTeacher: { type: String, required: true },
  classesPerWeek: { type: Number, required: true }
});

export default mongoose.model("Course", courseSchema);