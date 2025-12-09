import Timing from "../models/timingModel.js";

export const addTiming = async (req,res)=>{try{const d=await Timing.create(req.body);res.json({success:true,d});}catch(e){res.json({error:e.message});}};
export const getTimings = async (req,res)=>{res.json(await Timing.find());};
export const getTiming = async (req,res)=>{res.json(await Timing.findById(req.params.id));};
export const updateTiming = async (req,res)=>{res.json(await Timing.findByIdAndUpdate(req.params.id,req.body,{new:true}));};
export const deleteTiming = async (req,res)=>{await Timing.findByIdAndDelete(req.params.id);res.json({message:"Timing deleted"});};