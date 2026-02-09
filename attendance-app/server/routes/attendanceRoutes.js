const express = require("express");
const router = express.Router();

const {
  markAttendance,
  getAttendanceByClassAndDate,
  updateAttendanceCell
} = require("../controllers/attendanceController");

const auth = require("../middleware/authMiddleware");

router.post("/mark", auth, markAttendance);
router.get("/class/:classId", auth, getAttendanceByClassAndDate);
router.put("/update", auth, updateAttendanceCell);


module.exports = router;
