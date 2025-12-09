import Department from "../models/departmentModel.js";

export const addDepartment = async (req,res)=>{try{const d=await Department.create(req.body);res.json({success:true,d});}catch(e){res.json({error:e.message});}};
export const getDepartments = async (req,res)=>{res.json(await Department.find());};
export const getDepartment = async (req,res)=>{res.json(await Department.findById(req.params.id));};
export const updateDepartment = async (req,res)=>{res.json(await Department.findByIdAndUpdate(req.params.id,req.body,{new:true}));};
export const deleteDepartment = async (req,res)=>{await Department.findByIdAndDelete(req.params.id);res.json({message:"Department deleted"});};