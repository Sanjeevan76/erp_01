import express from "express";
import { addTeacher,getTeachers,getTeacher,updateTeacher,deleteTeacher } from "../controllers/teacherController.js";

const router=express.Router();
router.post("/add",addTeacher);
router.get("/",getTeachers);
router.get("/:id",getTeacher);
router.put("/:id",updateTeacher);
router.delete("/:id",deleteTeacher);
export default router;