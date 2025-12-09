import Section from "../models/sectionModel.js";

export const addSection = async (req,res)=>{try{const d=await Section.create(req.body);res.json({success:true,d});}catch(e){res.json({error:e.message});}};
export const getSections = async (req,res)=>{res.json(await Section.find());};
export const getSection = async (req,res)=>{res.json(await Section.findById(req.params.id));};
export const updateSection = async (req,res)=>{res.json(await Section.findByIdAndUpdate(req.params.id,req.body,{new:true}));};
export const deleteSection = async (req,res)=>{await Section.findByIdAndDelete(req.params.id);res.json({message:"Section deleted"});};