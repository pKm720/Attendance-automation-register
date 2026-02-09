const Student = require("../models/Student");

exports.createStudents = async (req, res) => {
  try {
    const students = await Student.insertMany(req.body);
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
