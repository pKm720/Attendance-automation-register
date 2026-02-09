const Staff = require("../models/Staff");

exports.createStaff = async (req, res) => {
  try {
    const staff = await Staff.create(req.body);
    res.json(staff);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
