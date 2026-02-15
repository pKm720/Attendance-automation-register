import { useEffect, useState } from "react";
import "./AttendanceSheet.css";

const CLASS_ID = "6985056ebc0500f76c5309b0";
const DATE = "2026-02-05";
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function AttendanceSheet() {
  const [attendance, setAttendance] = useState(null);
  const [iaData, setIaData] = useState([]);
  const [isLocked, setIsLocked] = useState(false);


  const authfetch = (url, options = {}) => {
    return fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });
  };

  /* ================= LOAD DATA ================= */
  useEffect(() => {
    const loadData = async () => {
      try {
        const attendanceRes = await authfetch(
          `${API_URL}/attendance/class/${CLASS_ID}?date=${DATE}`
        );

        if (!attendanceRes.ok) {
          throw new Error(`HTTP ${attendanceRes.status}`);
        }

        const attendanceData = await attendanceRes.json();
        setAttendance(attendanceData);

        const iaRes = await authfetch(
          `${API_URL}/ia/class/${CLASS_ID}`
        );

        if (iaRes.ok) {
          const iaMarks = await iaRes.json();
          setIaData(iaMarks);
        }

      } catch (error) {
        console.error("Load failed:", error.message);
      }
    };

    loadData();
  }, []);

  if (!attendance || !attendance.periods) {
    return <h3>Loading attendance...</h3>;
  }

  const periods = Object.keys(attendance.periods);
  const students = attendance.periods[periods[0]];

  /* ================= ATTENDANCE TOGGLE ================= */
  const toggleAttendance = async (studentId, period, currentStatus) => {
    const newStatus = currentStatus === "P" ? "A" : "P";

    await authfetch(`${API_URL}/attendance/update`, {
      method: "PUT",
      body: JSON.stringify({
        classId: CLASS_ID,
        date: DATE,
        period,
        studentId,
        status: newStatus
      })
    });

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

  /* ================= CALCULATE ATTENDANCE ================= */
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

  /* ================= IA HELPERS ================= */
  const getIA = (studentId) => {
    return iaData.find(r => r.studentId === studentId) || {};
  };

  const updateIA = async (studentId, field, value) => {
    const numericValue = Number(value);

    await authfetch(`${API_URL}/ia/update`, {
      method: "PUT",
      body: JSON.stringify({
        classId: CLASS_ID,
        studentId,
        [field]: numericValue
      })
    });

    setIaData(prev => {
      const existing = prev.find(r => r.studentId === studentId);

      if (existing) {
        return prev.map(r =>
          r.studentId === studentId
            ? { ...r, [field]: numericValue }
            : r
        );
      }

      return [
        ...prev,
        {
          studentId,
          [field]: numericValue
        }
      ];
    });
  };

  /* ================= UI ================= */
  return (
    <div className="attendance-wrapper">
      <header className="attendance-header">
        <div>
          <h1>📊 Attendance Sheet</h1>
          <p>
            Teacher:{" "}
            <strong>
              {JSON.parse(localStorage.getItem("teacher"))?.name}
            </strong>
          </p>
        </div>
        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("teacher");
            window.location.reload();
          }}
        >
          Logout
        </button>
      </header>
      {!isLocked ? (
        <button
          onClick={async () => {
            await authfetch(`${API_URL}/class/lock-ia`, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ classId: CLASS_ID })
            });
            setIsLocked(true);
          }}
        >
          🔒 Submit & Lock IA
        </button>
      ) : (
        <button
          style={{ backgroundColor: "orange" }}
          onClick={async () => {
            await authfetch(`${API_URL}/class/unlock-ia`, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ classId: CLASS_ID })
            });
            setIsLocked(false);
          }}
        >
          🔓 Unlock IA
        </button>
      )}



      <div className="table-container">
        <table className="attendance-table">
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

              {/* IA AFTER ATTENDANCE */}
              <th>IA1 (50)</th>
              <th>IA2 (50)</th>
              <th>IA3 (50)</th>
              <th>Total IA</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s, index) => {
              const stats = calculateAttendance(s.studentId._id);
              const ia = getIA(s.studentId._id);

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
                          backgroundColor:
                            record?.status === "P"
                              ? "#c8f7c5"
                              : "#f7c5c5",
                          cursor: "pointer",
                          fontWeight: "bold"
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
                        stats.percentage < 75
                          ? "red"
                          : "green"
                    }}
                  >
                    {stats.percentage}%
                  </td>

                  {/* IA INPUTS */}
                  <td>
                    <input
                      type="number"
                      min="0"
                      max="50"
                      disabled={isLocked}
                      value={ia.IA1 ?? ""}
                      onChange={(e) => {
                        let value = Number(e.target.value);
                        if (value < 0) value = 0;
                        if (value > 50) value = 50;
                        updateIA(s.studentId._id, "IA1", value);
                      }}
                    />
                  </td>

                  <td>
                    <input
                      type="number"
                      min="0"
                      max="50"
                      disabled={isLocked}
                      value={ia.IA2 ?? ""}
                      onChange={(e) => {
                        let value = Number(e.target.value);
                        if (value < 0) value = 0;
                        if (value > 50) value = 50;
                        updateIA(s.studentId._id, "IA2", value);
                      }}
                    />
                  </td>

                  <td>
                    <input
                      type="number"
                      min="0"
                      max="50"
                      disabled={isLocked}
                      value={ia.IA3 ?? ""}
                      onChange={(e) => {
                        let value = Number(e.target.value);
                        if (value < 0) value = 0;
                        if (value > 50) value = 50;
                        updateIA(s.studentId._id, "IA3", value);
                      }}
                    />
                  </td>

                  <td>
                    {(Number(ia.IA1) || 0) +
                      (Number(ia.IA2) || 0) +
                      (Number(ia.IA3) || 0)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AttendanceSheet;
