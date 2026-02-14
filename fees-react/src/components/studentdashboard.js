import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function StudentDashboard() {
  const { pin } = useParams();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/fees")
      .then(res => res.json())
      .then(data => {
        const s = data.find(f => f.PIN && pin && f.PIN.trim() === pin.trim());
        setStudent(s || null);
      })
      .catch(err => console.error("Error fetching fees:", err));
  }, [pin]);

  if (!student) return <p>No student found with this PIN.</p>;

  return (
    <div className="box">
      <h2>Student Fee Details</h2>
      <p><strong>Name:</strong> {student.Student_Name}</p>
      <p><strong>PIN:</strong> {student.PIN}</p>
      <p><strong>Branch:</strong> {student.Branch}</p>
      <p><strong>Due:</strong> ₹{student.first_Year_Due}</p>
    </div>
  );
}

export default StudentDashboard;