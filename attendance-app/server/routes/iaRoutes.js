const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

const {
    updateIAMarks,
    getIAForClass
} = require("../controllers/iaController");

router.put("/update", auth, updateIAMarks);
router.get("/class/:classId", auth, getIAForClass);

module.exports = router;
