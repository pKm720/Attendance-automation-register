const Staff = require("../models/staff");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* REGISTER TEACHER (one-time / admin use) */
exports.registerTeacher = async (req, res) => {
  try {
    const { name, email, password, department } = req.body;

    const exists = await Staff.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Teacher already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const teacher = await Staff.create({
      name,
      email,
      password: hashedPassword,
      department
    });

    res.json({ message: "Teacher registered successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* LOGIN TEACHER */
exports.loginTeacher = async (req, res) => {
  try {
    const { email, password } = req.body;

    const teacher = await Staff.findOne({ email });
    if (!teacher) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, teacher.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: teacher._id },
      "SECRET_KEY",
      { expiresIn: "1d" }
    );

    res.json({
      token,
      teacher: {
        id: teacher._id,
        name: teacher.name,
        email: teacher.email
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
