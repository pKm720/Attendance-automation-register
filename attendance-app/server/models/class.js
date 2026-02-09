const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
    staffId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Staff",
      required: true
    },
    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      required: true
    },
    section: {
      type: String,
      required: true,
      uppercase: true
    },
    academicYear: {
      type: String,
      required: true
    },
    studentIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student"
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Class", classSchema);