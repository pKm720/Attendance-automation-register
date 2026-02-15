const mongoose = require("mongoose");

const iaSchema = new mongoose.Schema({
    classId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Class",
        required: true
    },
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
        required: true
    },
    IA1: { type: Number, default: 0 },
    IA2: { type: Number, default: 0 },
    IA3: { type: Number, default: 0 }
}, { timestamps: true });

module.exports =
    mongoose.models.IAMarks ||
    mongoose.model("IAMarks", iaSchema);
