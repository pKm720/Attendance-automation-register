const Attendance = require("../models/attendance");
const Student = require("../models/Student");

exports.markAttendance = async (req, res) => {
  try {
    const { classId, date, period, attendance } = req.body;

    let record = await Attendance.findOne({ classId, date });

    if (!record) {
      record = new Attendance({
        classId,
        date,
        periods: {}
      });
    }

    record.periods.set(period, attendance);
    await record.save();

    res.json({ message: "Attendance marked", record });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAttendanceByClassAndDate = async (req, res) => {
  try {
    const { classId } = req.params;
    const { date } = req.query;

    const record = await Attendance.findOne({ classId, date });
    if (!record) return res.json({});

    const studentIds = new Set();
    record.periods.forEach(arr =>
      arr.forEach(a => studentIds.add(a.studentId.toString()))
    );

    const students = await Student.find(
      { _id: { $in: [...studentIds] } },
      "USN name"
    );

    const map = {};
    students.forEach(s => (map[s._id] = s));

    record.periods.forEach(arr =>
      arr.forEach(a => (a.studentId = map[a.studentId]))
    );

    res.json(record);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateAttendanceCell = async (req, res) => {
  try {
    const { classId, date, period, studentId, status } = req.body;

    const record = await Attendance.findOne({ classId, date });
    if (!record) return res.status(404).json({ message: "Not found" });

    const periodArr = record.periods.get(period);
    const entry = periodArr.find(
      e => e.studentId._id.toString() === studentId
    );

    entry.status = status;
    await record.save();

    res.json({ message: "Updated" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
