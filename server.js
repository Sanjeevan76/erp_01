import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://localhost:27017/", { dbName: "ERP_DATA" })
  .then(() => console.log("mongodb connected"))
  .catch(err => console.log(err));

import teacherRoutes from "./routes/teacherRoutes.js";
import roomRoutes from "./routes/roomRoutes.js";
import timingRoutes from "./routes/timingRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import departmentRoutes from "./routes/departmentRoutes.js";
import sectionRoutes from "./routes/sectionRoutes.js";

app.use("/api/teachers", teacherRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/timings", timingRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/sections", sectionRoutes);

app.get("/", (req, res) => {
  res.send("ERP API running 🚀");
});

const port = 1000;
app.listen(port, () => console.log(`Server running on port ${port}`));
