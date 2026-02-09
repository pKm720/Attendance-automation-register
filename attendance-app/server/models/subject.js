const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
    subjectname : {
        type: String,
        required: true
    },
    subjectcode : {
        type: String,
        required: true,
        uppercase: true
    },
    semester : {
        type: Number,
        required: true
    },
    credits : {
        type: Number,
        required: true
    }
},
{timestamps: true}
);

module.exports = mongoose.model('Subject', subjectSchema);