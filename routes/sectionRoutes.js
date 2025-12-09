import express from "express";
import { addSection,getSections,getSection,updateSection,deleteSection } from "../controllers/sectionController.js";

const router=express.Router();
router.post("/add",addSection);
router.get("/",getSections);
router.get("/:id",getSection);
router.put("/:id",updateSection);
router.delete("/:id",deleteSection);
export default router;