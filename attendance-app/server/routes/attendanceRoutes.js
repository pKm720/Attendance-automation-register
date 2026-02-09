const express = require("express");
const router = express.Router();

const {
  markAttendance,
  getAttendanceByClassAndDate,
  updateAttendanceCell
} = require("../controllers/attendanceController");

router.post("/mark", markAttendance);
router.get("/class/:classId", getAttendanceByClassAndDate);
router.put("/update", updateAttendanceCell);

module.exports = router;
