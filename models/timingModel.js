import mongoose from "mongoose";

const timingSchema = new mongoose.Schema({
  meetingId: { type: String, required: true },
  timeSlot: { type: String, required: true },
  dayOfWeek: { type: String, required: true }
});

export default mongoose.model("Timing", timingSchema);