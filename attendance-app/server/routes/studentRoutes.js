const express = require("express");
const router = express.Router();
const { createStudents } = require("../controllers/studentController");

router.post("/bulk-create", createStudents);

module.exports = router;
