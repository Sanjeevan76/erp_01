import Course from "../models/courseModel.js";

export const addCourse = async (req,res)=>{try{const d=await Course.create(req.body);res.json({success:true,d});}catch(e){res.json({error:e.message});}};
export const getCourses = async (req,res)=>{res.json(await Course.find());};
export const getCourse = async (req,res)=>{res.json(await Course.findById(req.params.id));};
export const updateCourse = async (req,res)=>{res.json(await Course.findByIdAndUpdate(req.params.id,req.body,{new:true}));};
export const deleteCourse = async (req,res)=>{await Course.findByIdAndDelete(req.params.id);res.json({message:"Course deleted"});};