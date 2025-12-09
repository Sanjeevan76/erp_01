import Teacher from "../models/teacherModel.js";

export const addTeacher = async (req, res) => {
  // DEBUG LINE
  console.log("REQ BODY =>", req.body);

  try {
    const data = await Teacher.create(req.body);
    res.json({ success: true, data });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getTeachers = async (req, res) => {
  res.json(await Teacher.find());
};

export const getTeacher = async (req, res) => {
  res.json(await Teacher.findById(req.params.id));
};

export const updateTeacher = async (req, res) => {
  res.json(await Teacher.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};

export const deleteTeacher = async (req, res) => {
  await Teacher.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: "Teacher deleted" });
};
