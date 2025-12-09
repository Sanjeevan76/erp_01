import express from "express";
import { addTiming,getTimings,getTiming,updateTiming,deleteTiming } from "../controllers/timingController.js";

const router=express.Router();
router.post("/add",addTiming);
router.get("/",getTimings);
router.get("/:id",getTiming);
router.put("/:id",updateTiming);
router.delete("/:id",deleteTiming);
export default router;