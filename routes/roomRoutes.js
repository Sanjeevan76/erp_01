import express from "express";
import { addRoom,getRooms,getRoom,updateRoom,deleteRoom } from "../controllers/roomController.js";

const router=express.Router();
router.post("/add",addRoom);
router.get("/",getRooms);
router.get("/:id",getRoom);
router.put("/:id",updateRoom);
router.delete("/:id",deleteRoom);
export default router;