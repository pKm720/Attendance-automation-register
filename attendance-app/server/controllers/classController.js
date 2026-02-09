const Class = require("../models/Class");

exports.createClass = async (req, res) => {
  try {
    const newClass = await Class.create(req.body);
    res.json(newClass);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
