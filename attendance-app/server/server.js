// Main server file
// Setup your Express server here
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cors = require('cors');
const attendanceRoutes = require("./routes/attendanceRoutes");
const staffRoutes = require("./routes/staffRoutes");
const subjectRoutes = require("./routes/subjectRoutes");
const studentRoutes = require("./routes/studentRoutes");
const classRoutes = require("./routes/classRoutes");
const authRoutes = require("./routes/authRoutes");
const iaRoutes = require("./routes/iaRoutes");

// Load environment variables
dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send('Attendance App Server is running');
}
);
app.use("/attendance", attendanceRoutes);
app.use("/staff", staffRoutes);
app.use("/subject", subjectRoutes);
app.use("/student", studentRoutes);
app.use("/class", classRoutes);
app.use("/auth", authRoutes);
app.use("/ia", iaRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}
);