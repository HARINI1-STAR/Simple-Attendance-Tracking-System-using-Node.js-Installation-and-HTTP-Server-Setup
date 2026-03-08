import { useState } from "react";

function Attendance() {
  const [students, setStudents] = useState([
    { name: "Varshini", present: false },
    { name: "sahana", present: false },
    { name: "rethanisha", present: false },
  ]);

  const toggleAttendance = (index) => {
    const updatedStudents = [...students];
    updatedStudents[index].present = !updatedStudents[index].present;
    setStudents(updatedStudents);
  };

  const presentCount = students.filter((s) => s.present).length;
  const absentCount = students.length - presentCount;

  return (
    <div className="app">
      <div className="card">
        <h1> Attendance Tracker </h1>
        <div className="stats">
          <div className="present">Present: {presentCount}</div>
          <div className="absent">Absent: {absentCount}</div>
        </div>
        <ul>
          {students.map((student, index) => (
            <li key={index}>
              <span> {student.name}</span>
              <button
                className={student.present ? "btn-present" : "btn-absent"}
                onClick={() => toggleAttendance(index)}
              >
                {student.present ? "Present" : "Absent"}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Attendance;
