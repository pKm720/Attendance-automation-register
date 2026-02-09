const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    USN: {
        type: String,
        required: true,
        unique: true,
        uppercase: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    semester: {
        type: Number,
        required: true
    },
    section : {
        type: String,
        required: true,
        uppercase: true
    }
}, 
{timestamps: true}
);

module.exports = mongoose.model('Student', studentSchema);