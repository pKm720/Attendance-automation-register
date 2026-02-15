const express = require("express");
const router = express.Router();
const { createClass } = require("../controllers/classController");
const { updateIAMarks } = require("../controllers/classController");
router.post("/create", createClass);
router.put("/update-ia", updateIAMarks);
module.exports = router;
