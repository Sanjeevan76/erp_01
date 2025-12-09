import Room from "../models/roomModel.js";

export const addRoom = async (req,res)=>{try{const d=await Room.create(req.body);res.json({success:true,d});}catch(e){res.json({error:e.message});}};
export const getRooms = async (req,res)=>{res.json(await Room.find());};
export const getRoom = async (req,res)=>{res.json(await Room.findById(req.params.id));};
export const updateRoom = async (req,res)=>{res.json(await Room.findByIdAndUpdate(req.params.id,req.body,{new:true}));};
export const deleteRoom = async (req,res)=>{await Room.findByIdAndDelete(req.params.id);res.json({message:"Room deleted"});};