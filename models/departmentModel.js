import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
  departmentName: { type: String, required: true },
  courseOffers: [{ type: String, required: true }]
});

export default mongoose.model("Department", departmentSchema);