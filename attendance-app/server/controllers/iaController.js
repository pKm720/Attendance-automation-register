const IAMarks = require("../models/IAMarks");

/* Create or Update IA */
exports.updateIAMarks = async (req, res) => {
    try {
        const { classId, studentId, IA1, IA2, IA3 } = req.body;

        let record = await IAMarks.findOne({ classId, studentId });

        if (!record) {
            record = await IAMarks.create({
                classId,
                studentId,
                IA1,
                IA2,
                IA3
            });
        } else {
            if (IA1 !== undefined) record.IA1 = IA1;
            if (IA2 !== undefined) record.IA2 = IA2;
            if (IA3 !== undefined) record.IA3 = IA3;
            await record.save();
        }

        res.json({ message: "IA marks saved successfully" });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/* Get IA for class */
exports.getIAForClass = async (req, res) => {
    try {
        const { classId } = req.params;

        const records = await IAMarks.find({ classId });

        res.json(records);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
