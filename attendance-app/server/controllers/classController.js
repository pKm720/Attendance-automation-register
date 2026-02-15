const Class = require("../models/class");

exports.createClass = async (req, res) => {
  try {
    const newClass = await Class.create(req.body);
    res.json(newClass);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.updateIAMarks = async (req, res) => {
  try {
    const { classId, studentId, IA1, IA2, IA3 } = req.body;

    const classDoc = await Class.findById(classId);

    const student = classDoc.students.find(
      s => s.studentId.toString() === studentId
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    student.IA1 = IA1 ?? student.IA1;
    student.IA2 = IA2 ?? student.IA2;
    student.IA3 = IA3 ?? student.IA3;

    await classDoc.save();

    res.json({ message: "IA marks updated successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.lockIA = async (req, res) => {
  try {
    const { classId } = req.body;

    const classDoc = await Class.findById(classId);

    if (!classDoc) {
      return res.status(404).json({ message: "Class not found" });
    }

    classDoc.IA_locked = true;
    await classDoc.save();

    res.json({ message: "IA locked successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.unlockIA = async (req, res) => {
  try {
    const { classId } = req.body;

    const classDoc = await Class.findById(classId);

    if (!classDoc) {
      return res.status(404).json({ message: "Class not found" });
    }

    classDoc.IA_locked = false;
    await classDoc.save();

    res.json({ message: "IA unlocked successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

