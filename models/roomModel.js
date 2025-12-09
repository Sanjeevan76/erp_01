import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
  roomId: { type: String, required: true },
  roomType: { type: String, required: true },
  capacity: { type: Number, required: true }
});

export default mongoose.model("Room", roomSchema);