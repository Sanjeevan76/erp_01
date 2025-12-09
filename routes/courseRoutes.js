import express from "express";
import { addCourse,getCourses,getCourse,updateCourse,deleteCourse } from "../controllers/courseController.js";

const router=express.Router();
router.post("/add",addCourse);
router.get("/",getCourses);
router.get("/:id",getCourse);
router.put("/:id",updateCourse);
router.delete("/:id",deleteCourse);
export default router;