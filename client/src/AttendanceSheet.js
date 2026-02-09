import { useEffect, useState } from "react";
import "./AttendanceSheet.css";

const CLASS_ID = "6985056ebc0500f76c5309b0"; // replace later
const DATE = "2026-02-05";

function AttendanceSheet() {
  const [attendance, setAttendance] = useState(null);
  const authfetch = (url, options = {}) => {
  return fetch(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });
};


  useEffect(() => {
    authfetch(
      `http://localhost:5000/attendance/class/${CLASS_ID}?date=${DATE}`
    )
    
      .then(res => res.json())
      .then(data => setAttendance(data))
      .catch(err => console.error(err));
  }, []);

  if (!attendance || !attendance.periods) {
    return <h3>Loading attendance...</h3>;
  }

  const periods = Object.keys(attendance.periods);

  // get student list from first period
  const students = attendance.periods[periods[0]];

    const toggleAttendance = async (studentId, period, currentStatus) => {
    const newStatus = currentStatus === "P" ? "A" : "P";

    await authfetch("http://localhost:5000/attendance/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        classId: CLASS_ID,
        date: DATE,
        period,
        studentId,
        status: newStatus
      })
    });

    // Update UI instantly
    setAttendance(prev => {
      const updated = { ...prev };
      const periodArr = updated.periods[period];

      const entry = periodArr.find(
        e => e.studentId._id === studentId
      );

      entry.status = newStatus;
      return { ...updated };
    });
  };
    const calculateAttendance = (studentId) => {
    let present = 0;
    let total = 0;

    Object.values(attendance.periods).forEach(periodArr => {
      const record = periodArr.find(
        r => r.studentId._id === studentId
      );
      if (record) {
        total++;
        if (record.status === "P") present++;
      }
    });

    const percentage =
      total === 0 ? 0 : Math.round((present / total) * 100);

    return { present, total, percentage };
  };



  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
  <div>
    <strong>
      {JSON.parse(localStorage.getItem("teacher"))?.name}
    </strong>
  </div>

  
</div>

      <h2>Attendance Sheet</h2>
      <button
  onClick={() => {
    localStorage.removeItem("token");
    localStorage.removeItem("teacher");
    window.location.reload();
  }}
  style={{
    float: "right",
    marginBottom: "10px",
    fontWeight: "bold"
  }}
>
  Logout
</button>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>USN</th>
            <th>Name</th>
            {periods.map(p => (
              <th key={p}>P{p}</th>
            ))}
            <th>Total</th>
            <th>%</th>
          </tr>
        </thead>

        <tbody>
  {students.map((s, index) => {
    const stats = calculateAttendance(s.studentId._id);

    return (
      <tr key={s.studentId._id}>
        <td>{index + 1}</td>
        <td>{s.studentId.USN}</td>
        <td>{s.studentId.name}</td>

        {periods.map(p => {
          const record = attendance.periods[p].find(
            r => r.studentId._id === s.studentId._id
          );

          return (
            <td
              key={p}
              onClick={() =>
                toggleAttendance(
                  s.studentId._id,
                  p,
                  record.status
                )
              }
              style={{
                textAlign: "center",
                cursor: "pointer",
                fontWeight: "bold",
                backgroundColor:
                  record?.status === "P"
                    ? "#c8f7c5"
                    : "#f7c5c5"
              }}
            >
              {record?.status}
            </td>
          );
        })}

        <td>{stats.present}/{stats.total}</td>
        <td
          style={{
            fontWeight: "bold",
            color:
              stats.percentage < 75 ? "red" : "green"
          }}
        >
          {stats.percentage}%
        </td>
      </tr>
    );
  })}
</tbody>

      </table>
    </div>
  );
}

export default AttendanceSheet;
