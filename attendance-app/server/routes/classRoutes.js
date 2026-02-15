const express = require("express");
const router = express.Router();
const {
    createClass,
    lockIA,
    unlockIA
} = require("../controllers/classController");

const { updateIAMarks } = require("../controllers/classController");
router.post("/create", createClass);
router.put("/update-ia", updateIAMarks);
router.put("/lock-ia", lockIA);
router.put("/unlock-ia", unlockIA);

module.exports = router;
